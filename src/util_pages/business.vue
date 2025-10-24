<!-- 陈步升 2020年11月23日 选择行业页面 -->
/*
* @Description: 	选择行业页面
* @Version: 1.0.0
* 李松阳
*/
<template>
	<view class="business-page">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="选择行业"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
    <view class="search-box">
      <uni-search-bar @confirm="search" @input="input" ref='searchBar' placeholder="搜索行业名称" clearButton="auto" cancelButton="none"></uni-search-bar>
      <view v-if="seachlist.length" class="resultList">
      	<scroll-view class="sList" scroll-y >
          <view v-for="item in seachlist" :key='item.id' class="searchItem flex center-v" @tap="selectTag(item)">{{item.value}}</view>
      	</scroll-view>
      </view>
    </view>
		<view class="business-list flex" :style="{height:`calc(100vh - 50px - 40px - ${statusBarHeight}px);`}">
			<scroll-view class="flex-1 left" scroll-y :style="{'height': single ? '100%' :''}">
				<skeleton
				  avatar=""
				  :row="14"
				  animate
				  :loading="loading"
				>
				<view v-for="(item, idx) in list" :key="idx" :class="[activeIdx === idx ? 'active' : '', 'card']" @tap="tapBusiness(item, idx)">
					<view class="text-ellipsis" >{{ item.industry.name }}</view>
				</view>
				</skeleton>
			</scroll-view>
			<scroll-view class="flex-2 right" scroll-y :style="{'height': single ? '100%' :''}">
				<skeleton
				  avatar=""
				  :row="14"
				  animate
				  :loading="loading"
				>
				<view class="list">
					<view class="card" >
						<view class="card-list">
							<link-view class="tag text-ellipsis"
              :class="{'customTag':item.isCustom&&!item.check}"
              v-for="(item, idx) in list[activeIdx].industry.c"
              :key="idx"
              @tap="checkTag(item, idx)"
              :click="item.check ? true :false"
              @longpress="delCustomTag(item,idx)"
              >
								{{ item.value }}
							</link-view>
						</view>
            <view class="card-list">
              <view style="margin-bottom: 17.17rpx;font-weight: bold;">
                未找到匹配行业?
                <text style="display: block;font-size: 12px;line-height: 54.34rpx;font-weight: 500;">
                  tips：自定义标签后续可以长按删除
                </text>
              </view>
            	<link-view class="tag addCustom text-ellipsis" @tap="showModal = true" :click="item.check ? true :false">
            		自定义行业+
            	</link-view>
            </view>
					</view>
				</view>
				</skeleton>
			</scroll-view>
		</view>
    <!-- 模态框 -->
    <view v-if="showModal" class="modal">
      <!-- 模态框内容 -->
      <view class="modal-content" style="margin: auto;">
        <view class="content-top">
          <text class="title">请输入新增行业名称</text>
          <input type="text" value="" auto-focus="true" v-model="businessName" />
        </view>
        <view class="btn-group flex">
          <button type="default" @tap='cancleAdd'>取消</button>
          <button type="default" @tap="addTag">确认</button>
        </view>
      </view>
    </view>
		<view class="check-list flex" v-if="!single">
			<view class=" checked-box">
				<scroll-view scroll-x="true" class="checked-list flex center-v">
					<view class="checked-card" v-for="(item,idx) in checkList" :key="idx" @tap="clear(item)">
						<text>{{item.value}}</text>
						<icon type="clear" size="12" color="#e9e9e9"  />
					</view>
				</scroll-view>
			</view>
			<view class="btn-group" v-if="!loading">
				<view class="btn-box">
					<bg-view>
						<button @tap="confirm">保存</button>
					</bg-view>
				</view>
			</view>
		</view>

	</view>
</template>

<script>
	import {
		mapState
	} from "vuex";
	import {
		get_business_list,
    addCustomIndustry,
    removeCustomIndustry
	} from "@/api/common";



	export default {
		data() {
			return {
			  //是否允许不选
			  zero: false,
				list: [],
				children: [],
				// 行业
				activeIdx: 0,
				// 上个页面传过来的值
				params: {
					backUrl: "",
				},
				loading:true,
				// 单选/多选模式
				single:false,
        //选中的列表
				checkList:[],
        seachlist:[],
        // 自定义职位弹窗
        showModal: false,
        businessName: ''
			};
		},
		components:{
			//skeleton
		},
		watch: {
		  //行业数据列表的change事件，刚加载时会触发
			businessList:{
				handler(n,o){
					if(n.length){
						this.list = [...n];
						this.children = n[0].industry.c
						// 页面选择数据回显
						let checkBusinessList = uni.getStorageSync('checkBusinessList')
						const arr = checkBusinessList ? JSON.parse(checkBusinessList) : []
            //判断行业选择列表存在且不会空
						if(checkBusinessList && arr.length){
						  //遍历行业数据列表，
							this.list.forEach((item,idx) => {
								item.industry.c.forEach(c => {
									arr.forEach((child,i) => {
									  //如果该行业已被选中则设置其check属性为true
										if(c.id === child.id){
											c.check = true
										}
									})
								})
							})
              //计算已选中的数据列表
							this.calcCheckList()
							this.$forceUpdate()
							//uni.removeStorageSync('checkBusinessList')
						}
					}
				},
				immediate: true
			},
		},
    //判断是单选还是多选
		onLoad({single, zero}) {
		  zero? this.zero = true:'';
			single ? this.single = single:''
		},
		computed: {
			...mapState({
				businessList: state => state.common.businessList,//行业数据列表
				statusBarHeight(state) {//页面顶部栏高度
					return state.common.systemInfo.statusBarHeight || 0;
				},
			}),
		},
		methods: {
      // 获取输入数据用于搜索
      input(e) {
        let value = e.value.trim()
        this.debounce(this.toSearch(value),2000)
      },
      search(e) {
      	let value = e.value.trim()
      	this.toSearch(value)
      },
      // 对关键词进行搜索
      toSearch(keyWord) {
        this.seachlist = []
        let {seachlist} = this
        if (!keyWord.length) return
        this.list.map(item => {
        	item.industry.c.map(child => {
            let reg = new RegExp(keyWord,'i')
            if(child.value.search(reg) !== -1) {
            	seachlist.push(child)
            }
        	})
        })
       //console.log(seachlist);
        if(!this.seachlist.length) {
          this.toast('暂无相关行业')
        }
      },
      // 取消新增清空输入
      cancleAdd() {
        this.showModal = false
        this.businessName = ''
      },
      addTag() {
        // console.table(this.list[this.activeIdx].industry.c);
        if(!this.businessName) {
          return this.toast('行业不能为空！')
        }
        this.showModal = false
        uni.showLoading({
          title:'请稍侯...',
          mask:true
        })
        let rootId = this.list[this.activeIdx].id
        const params = {
          rootId,
          customName:this.businessName.trim().replace(' ','')
        }
        return addCustomIndustry(params).then(result => {
          this.cancleAdd()
          uni.removeStorageSync('business_list')
          this.$store.dispatch('common/get_business_list',(list) => {
            //list长度不为0则显示加载状态
          	if(!list.length){
          		this.loading = true;
          	}
          }).finally(() => this.loading = false)
          this.toast('新增成功！')
        })
        .finally(() => {
          uni.hideLoading()
        })
      },
      // 删除自定义行业
      delCustomTag(item,idx) {
        // debugger
        // 非自定义标签不可删除
        if(!item?.isCustom) {
          return
        }
        uni.showActionSheet({
          itemList:['删除'],
          success: (res) => {
            if(res.tapIndex === 0) {
              uni.showLoading({
                title:'加载中...'
              })
              removeCustomIndustry({customId:item.id})
              .then(res => {
                uni.removeStorageSync('business_list')
                this.$store.dispatch('common/get_business_list',(list) => {
                  //list长度不为0则显示加载状态
                	if(!list.length){
                		this.loading = true;
                	}
                }).finally(() => this.loading = false)
                this.toast('删除成功！')
                // console.log(res);
              })
              .catch(err => {
                uni.showModal({
                  showCancel:false,
                  content:'删除失败，请重试！'
                })
              })
              .finally(() => {
                uni.hideLoading()
              })
            }
            // console.log(res.tapIndex);
          }
        })
      },
      // 点选相关行业
      selectTag(item) {
        if (this.single) {
        	this.backPostData(item)
        	return false
        }
        if (this.checkList.length === 3) {
        	this.toast('最多可选3个行业')
        	return false
        }
        this.list.map((listItem,idx) => {
        	listItem.industry.c.map(c => {
            if(c.id === item.id){
              c.check = true
            }
        	})
        })
        // 清空搜索列表，清楚输入框数据
        this.seachlist = []
        this.$refs.searchBar.clear()
        //计算已选择的行业数据列表
        this.$forceUpdate()
        this.calcCheckList()
      },
		  //返回上级页面
			toBack(){
				uni.navigateBack({
					delta: 1
				})
				uni.removeStorageSync('checkBusinessList')
			},
      //计算已选中的行业列表
			calcCheckList(){
				const arr = []
        //遍历列表，并选出选中的行业
				this.list.forEach((item, idx) => {
					item.industry.c.forEach((child, i) => {
							if (child.check && child.check === true) {
								child.idxs = [idx, i]
								arr.push(child);
							}
					})
				})
				this.checkList = [...arr]
			},
			// 行业选择
			tapBusiness(item, idx) {
				this.activeIdx = idx;
			},
      //行业标签的点击交互事件
			checkTag(item, i) {
				const {
					activeIdx,
					list,
					single
				} = this;
				//如果是单选模式则直接触发确认选中
				if(single){
					this.backPostData(item)
					return false
				}

				// 判断当前按钮是否选中，如果选中则反选
				if(list[activeIdx].industry.c[i].check){
					list[activeIdx].industry.c[i].check = false;
					this.$set(this.list, activeIdx, list[activeIdx]);
						this.calcCheckList()
					return false
				}
				const {checkList} = this;
        // 判断checkList 长度 如果为3 则中断执行
				if(checkList.length === 3){
					this.toast('最多可选3个')
					return false
				}

				// 将当前选择的list 对应下标的item.check 置为true
				list[activeIdx].industry.c[i].check = !list[activeIdx].industry.c[i].check;
				this.list = list
				this.$forceUpdate()
				this.calcCheckList()
			},
			// 确定选中
			confirm() {
				const {
					checkList
				} = this
				const len = checkList.length
        //如果没有选中行业则无法保存并提示
				if(!len&&!this.zero){
					this.toast('最少选择一个');
					return false;
				}
				this.backPostData(checkList)
			},
      //返回选中的上级页面并触发传入组件的确认选择回调函数
			backPostData(data){
				const eventChannel = this.getOpenerEventChannel()
				eventChannel.emit('postBusinessData', {
					data: data
				});
				uni.navigateBack({
					delta: 1
				});
				console.log('backPostData', data)
				// console.log('checkBusinessList', checkBusinessList)
				uni.removeStorageSync('checkBusinessList')
			},
			// 取消选中
			clear(item) {
				const {
					idxs
				} = item
				const {list} = this
        //取消选中并更新选中列表和视图
				this.list[idxs[0]].industry.c[idxs[1]].check = false;
				this.$forceUpdate()
				this.calcCheckList()
			}
		},
		created() {},
    //加载行业列表
		onShow() {
			this.$store.dispatch('common/get_business_list',(list) => {
			  //list长度不为0则显示加载状态
				if(!list.length){
					this.loading = true;
				}
			}).finally(() => this.loading = false)

		},
	};
</script>
<style lang='scss'>
  .search-box {
    position: relative;
    .resultList {
      position: absolute;
      z-index: 999;
      height:85vh;
      background-color: rgba(0,0,0,0.5);
      .sList {
        width: 100vw;
        max-height: 95vh;
        background-color: #FFF;
        overflow: hidden;
      }
      .searchItem {
        box-sizing: border-box;
        height: 90.57rpx;
        width: 100%;
        padding: 18.11rpx 36.23rpx;
        border-bottom: 1px solid #f4f4f4;
      }
    }
  }
	.business-page {
		position: relative;
		height: 100vh;
		.business-list {
			width: 100vw;
			box-sizing: border-box;
			.check-list {
				height: 54.34rpx;
				background: #ffffff;
			}

			.left,
			.right {
				height: 92%;
			}

			.left {
				width: 30vw;
				box-sizing: border-box;
				border-right: 1px solid #ececec;
				margin-top: 16px;

				.card {
					font-size: 12px;
					margin-left: 27.17rpx;
					.color-view,.text-ellipsis {
						height: 72.46rpx !important;
						-webkit-line-clamp: 1;
						-webkit-box-orient: vertical;
						line-height: 72.46rpx;
						overflow: hidden;
						white-space: nowrap;
						text-overflow: ellipsis;
						padding-right: 9.05rpx;
						font-size: 12px;
					}
					&.active {
						color: red;
					}
				}
			}
			.right {
				.title {
					font-weight: 600;
					padding-left: 18.11rpx;
					line-height: 72.46rpx;
				}
				.card-list {
					padding-left: 18.11rpx;
					margin-top: 36.23rpx;
					.tag {
						background: #ececec;
						width: 217.39rpx;
						display: inline-block;
						// padding: 0 18.11rpx;
						margin-bottom: 18.11rpx;
						text-align: center;
						border-radius: 5.43rpx;
						overflow: hidden;

						view {
							font-size: 12px;
							line-height: 30px;
							height: 30px;
						}

						&:nth-of-type(even) {
							margin-left: 18.11rpx;
						}
					}
          .addCustom {
            color: #034462;
          }
          .customTag {
            box-sizing: border-box;
            border-bottom: 1.81rpx solid #034462;
          }
				}
			}
		}
		.checked-box {
			white-space: nowrap;
		}
		.checked-list {
			height: 30px;
			.checked-card {
				display: inline-block;
				height: 30px;
				margin-right: 18.11rpx;
				padding: 0 9.05rpx;
				border-radius: 27.17rpx;
				font-size: 14px;
				line-height: 30px;
				icon {
					font-size: 24px;
				}
				text {
					height: 30px;
					line-height: 30px;
					display: inline-block;

				}
			}
		}

		.check-list {
			height: 50px;
			box-sizing: border-box;
			position: fixed;
			left: 0;
			right: 0;
			bottom: 0;
			padding: 18.11rpx 27.17rpx;
			border-top: 1px solid #F1F1F1;
			background-color: #fff;
			.checked-box {
				width: 80vw;
			}
			.btn-group {
				width: 20vw;
			}
			.btn-box {
				height: 30px;
				border-radius: 5.43rpx;
				overflow: hidden;
				button {
					font-size: 14px;
					line-height:30px;
					padding: 0;
				}
			}
		}

	}
  .modal {
    display: flex; /* 默认显示 */
    position: fixed; /* 定位 */
    width: 100vw; /* 蒙层撑满 */
    height: 100vh;
    z-index: 1; /* 在顶层 */
    left: 0;
    top: 0;
    background-color: rgba($color: #c8c8c8, $alpha: 0.5);
    .modal-content {
      margin: auto;
      width: 80vw;
      height: 25vh;
      background-color: #FFF;
      border-radius: 10px;
      overflow: hidden;
    }
    .content-top {
      height: 70%;
      padding: 20px;
      box-sizing: border-box;
      .title {
        font-size: 18px;
        font-weight: bold;
        display: block;
        margin-bottom: 10%;
        text-align: center;
      }
      input {
        background-color: #eaeaea;
        height: 35%;
        padding: 0 10px;
      }
    }
    .btn-group {
      height: 30%;
      border-top: 1px solid #E5E5E5;
      button {
        width: 100%;
        height: 100%;
        background-color: #FFF;
        font-weight: bold;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 0;
      }
      button:after {
        border: none;
      }
      button:nth-child(1) {
        border-right: 1px solid #E5E5E5;
      }
      button:nth-child(2) {
        color: rgb(87,107,149);
      }
    }
  }
</style>
