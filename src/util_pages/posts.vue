<!-- 陈步升 2020年11月23日 选择职位页面 -->
/*
* @Description: 	选择职位页面
* @Version: 1.0.0
* 李松阳
*/
<template>
	<view class="posts-page">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="选择职位"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="search-box">
		  <uni-search-bar @confirm="search" @input="input" ref='searchBar' placeholder="搜索职位名称" clearButton="auto" cancelButton="none"></uni-search-bar>
		  <view v-if="seachlist.length" class="resultList">
		  	<scroll-view class="sList" scroll-y >
		      <view v-for="item in seachlist" :key='item.id' class="searchItem flex center-v" @tap="selectTag(item)">{{item.name}}</view>
		  	</scroll-view>
		  </view>
		</view>
		<view class="posts-list flex" :style="{height:`calc(100vh - 75px - 40px - ${statusBarHeight}px);`}">
			<scroll-view class="flex-1 left" scroll-y :style="{'height': single ? '100%' :''}">
				<skeleton avatar="" :row="18" title animate :loading="loading">
					<view v-for="(item, idx) in list" :key="idx" :class="[activeIdx === idx ? 'active' : '', 'card']" @tap="tapBusiness(item, idx)">
						<text v-if="activeIdx !== idx">{{ item.industry.p.name }}</text>
						<color-view v-else>{{ item.industry.p.name }}</color-view>
					</view>
				</skeleton>
			</scroll-view>
			<scroll-view class="flex-2 right" scroll-y :style="{'height': single ? '100%' :''}">
				<skeleton avatar="" :row="18" title animate :loading="loading">
					<view class="list">
						<view class="card" v-for="(item, idx) in list[activeIdx].position" :key="idx">
							<view class="title">
								{{ item.p.name }}
							</view>
							<view class="card-list">
								<link-view class="tag text-ellipsis"
                :class="{'customTag':child.isCustom&&!child.check}"
                @tap="checkTag(child, idx,i)" v-for="(child, i) in item.c"
                :key="i" :click="child.check ? true :false"
                @longpress="delCustomTag(child,idx)"
                >
									{{ child.name }}
								</link-view>
							</view>
						</view>
            <view class="card">
            	<view class="title" style="line-height: 60rpx;">
            		未找到匹配职位？
                <text style="display: block;font-size: 12px;font-weight: 500;">
                  tips：自定义标签后续可以长按删除
                </text>
            	</view>
            	<view class="card-list">
            		<link-view class="tag addCustom text-ellipsis" @tap="showModal = true">
            			自定义职位+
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
          <text class="title">请输入新增职位名称</text>
          <input type="text" value="" auto-focus="true" v-model="postName" />
        </view>
        <view class="btn-group flex">
          <button type="default" @tap="cancleAdd">取消</button>
          <button type="default" @tap="addTag">确认</button>
        </view>
      </view>
    </view>
		<view class="check-list flex center-v" v-if="!single">
			<view class=" checked-box">
				<scroll-view scroll-x="true" class="checked-list">
					<view class="checked-card" v-for="(item,idx) in checkList" :key="idx" @tap="clear(item)">
						<text>{{item.name}}</text>
						<icon type="clear" size="12" color="#e9e9e9" />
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
    addCustomIndustryPosition,
    removeCustomIndustryPosition
	} from "@/api/common";
	//import skeleton from "@/components/xinyi-skeleton/skeleton.vue";



	export default {
		data() {
			return {
				list: [],
				children: [],
				// 行业
				activeIdx: 0,
				// 上个页面传过来的值
				params: {
					backUrl: "",
				},
				loading: true,
				// 单选/多选模式
				single: false,
				isParter: false,//是否是合伙人的职位选择
				checkList: [] ,//已选择的职位列表
				seachlist: [],
        // 自定义职位弹窗
        showModal: false,
        postName: ''
			};
		},
		watch: {
			postList: {
				handler(n, o) {
					if(this.isParter) return;
					if (n.length) {
						this.list = [...n];
						this.children = n[0].position
						// 页面选择数据回显，如果有已选择的职位数据则显示为已选择
						let checkBusinessList = uni.getStorageSync('checkPostsList')
						const arr = checkBusinessList && checkBusinessList !== 'null' ? JSON.parse(checkBusinessList) : []
						if (checkBusinessList && arr.length) {
							this.list.forEach((item, idx) => {
								item.position.forEach(c => {
									c.c.forEach(d => {
										arr.forEach((child, i) => {
											if (d.id === child.id) {
												d.check = true
											}
										})
									})
								})

							})
							//计算已选择的职位数据列表
							this.$forceUpdate()
							this.calcCheckList()
						}
					}
				},
				immediate: true,
			},
			postParterList: {
				handler(n, o) {
					if(!this.isParter) return;
					if (n.length) {
						this.list = [...n];
						this.children = n[0].position
						// 页面选择数据回显
						let checkBusinessList = uni.getStorageSync('checkPostsList')
						const arr = checkBusinessList && checkBusinessList !== 'null' ? JSON.parse(checkBusinessList) : []
						if (checkBusinessList && arr.length) {
							this.list.forEach((item, idx) => {
								item.position.forEach(c => {
									c.c.forEach(d => {
										arr.forEach((child, i) => {
											if (d.id === child.id) {
												d.check = true
											}
										})
									})
								})

							})
							//计算已选择的职位数据列表
							this.$forceUpdate()
							this.calcCheckList()
						}
					}
				},
				immediate: true,
			}
		},
		computed: {
			...mapState({
				statusBarHeight(state) {
					return state.common.systemInfo.statusBarHeight || 0;
				},
        //职位数据列表
				postList: state => state.common.postList,
        //合伙人职位数据列表
				postParterList: state => state.common.postParterList
			}),
		},
		onLoad({
			single,
			isParter
		}) {
		  //单双选控制和合伙人控制
			single ? this.single = true : false
			isParter ? this.isParter = true : false
		},
		methods: {
      // 获取输入数据用于搜索
			input(e) {
        let value = e.value.trim()
        this.toSearch(value)
			},
			search(e) {
				let value = e.value.trim()
				this.toSearch(value)
			},
      // 对关键词进行搜索
      toSearch(keyWord) {
        this.seachlist = []
        let {seachlist} = this
        // console.log(e.value)
        if (!keyWord.length) return
        this.list.map(item => {
        	item.position.map(child => {
        		// console.log(child);
        		child.c.map(childItem => {
        			let reg = new RegExp(keyWord,'i')
        			if(childItem.name.search(reg) !== -1) {
        				seachlist.push(childItem)
        			}
        		})
        	})
        })
        if(!this.seachlist.length) {
          this.toast('暂无相关职位')
        }
        // console.log(this.seachlist);
      },
      // 点选相关职位
      selectTag(item) {
        if (this.single) {
        	this.backPostData(item)
        	return false
        }
        if (this.checkList.length === 3) {
        	this.toast('最多可选3个职位')
        	return false
        }
        this.list.forEach((listItem, idx) => {
          listItem.position.forEach(c => {
            c.c.forEach(d => {
              if (d.id === item.id) {
                d.check = true
              }
            })
          })
        })
        // 清空搜索列表，清楚输入框数据
        this.seachlist = []
        this.$refs.searchBar.clear()
        //计算已选择的职位数据列表
        this.$forceUpdate()
        this.calcCheckList()
      },
      addTag() {
        if(!this.postName) {
          return this.toast('职位不可为空！')
        }
        this.showModal = false
        let params = {}
        let rootId = this.list[this.activeIdx].id
        params = {
          rootId,
          customName:this.postName.trim().replace(' ','')
        }
        return this.addTaReq(params)
      },
      // 取消新增清空输入
      cancleAdd() {
        this.showModal = false
        this.postName = ''
      },
      addTaReq(params) {
        uni.showLoading({
          title:'加载中...',
          mask:true
        })
        return addCustomIndustryPosition(params).then(result => {
          this.cancleAdd()
          this.toast('新增成功！')
          uni.removeStorageSync('posts_list')
          this.$store.dispatch('common/get_post_list', (list) => {
            //如果列表不为空则显示加载
          	if (!list.length) {
          		this.loading = true;
          	}
          }).finally(() => this.loading = false)
        })
        .finally(() => {
          uni.hideLoading()
        })
      },
      // 删除自定义职位标签
      delCustomTag(item,idx) {
        // debugger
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
              removeCustomIndustryPosition({customId:item.id})
              .then(res => {
                uni.removeStorageSync('posts_list')
                this.$store.dispatch('common/get_post_list', (list) => {
                  //如果列表不为空则显示加载
                	if (!list.length) {
                		this.loading = true;
                	}
                }).finally(() => this.loading = false)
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
		  //计算出已选择的职位列表
			calcCheckList() {
				const {
					list
				} = this
				const arr = []
				list.forEach((item, idx) => {
					item.position.forEach((child, i) => {
						child.c.forEach((a, index) => {
							if (a.check && a.check === true) {
								a.idxs = [idx, i, index]
								arr.push(a);
							}
						})
					})
				})
				this.checkList = [...arr]
			},
      //返回上级页面并清空已选择数据
			toBack() {
				this.back();
				uni.removeStorageSync('checkPostsList')
				this.clearData()
			},
			clearData() {
				// 确定之后清空原来的选择
				this.list.forEach((item, idx) => {
					item.position.forEach(c => {
						c.c.forEach(d => {
							d.check = false
						})

					})

				})
			},
			// 行业选择
			tapBusiness(item, idx) {
				this.activeIdx = idx;
			},
			// 选择职位
			checkTag(item, idx, i) {
				const {
					activeIdx,
					list,
					single
				} = this;
				//如果是单选模式则直接确认选中
				if (single) {
					this.backPostData(item)
					return false
				}
				// 判断当前按钮是否选中，如果选中则反选
				if (list[activeIdx].position[idx].c[i].check) {
					list[activeIdx].position[idx].c[i].check = false;
					this.$set(this.list, activeIdx, list[activeIdx]);
					this.calcCheckList()
					return false
				}
				const {
					checkList
				} = this;
        // 判断checkList 长度 如果为3 则中断执行
				if (checkList.length === 3) {
					this.toast('最多可选3个')
					return false
				}

				// 将当前选择的list 对应下标的item.check 置为true
				this.list[activeIdx].position[idx].c[i].check = !list[activeIdx].position[idx].c[i].check;
				this.$forceUpdate()
				this.calcCheckList()

			},
			// 职位的选中确定事件
			confirm() {
				const {
					checkList
				} = this;
				const len = checkList.length;
        // 如果一个没选则无法保存
				if (!len) {
					this.toast('最少选择一个');
					return false;
				}
				this.backPostData(checkList)
				this.clearData()

			},
      //返回商业页面并触发上级页面传递的回调函数
			backPostData(data) {
				const eventChannel = this.getOpenerEventChannel()
				eventChannel.emit('postPostsData', {
					data: data
				});
				uni.navigateBack({
					delta: 1
				});
				uni.removeStorageSync('checkPostsList')
			},
			// 删除选中
			clear(item) {
				const {
					idxs
				} = item
				const {
					list
				} = this;
				this.list[idxs[0]].position[idxs[1]].c[idxs[2]].check = !list[idxs[0]].position[idxs[1]].c[idxs[2]].check;
				this.$forceUpdate()
				this.calcCheckList()
			}
		},
		created() {},
		onShow() {
      //请求职位列表和合伙人职位列表
			this.$store.dispatch('common/get_post_parter_list', (list) => {});
			this.$store.dispatch('common/get_post_list', (list) => {
			  //如果列表不为空则显示加载
				if (!list.length) {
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
        max-height: 100vh;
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
	.posts-page {
		position: relative;
		height: 100vh;

		.posts-list {
			width: 100vw;
			box-sizing: border-box;

			.check-list {
				height: 54.34rpx;
			}

			.left,
			.right {
				height: 95%;
			}

			.left {
				width: 30vw;
				box-sizing: border-box;
				/* margin-top: 20px; */
				border-right: 1px solid #ececec;

				.card {
					font-size: 12px;
					line-height: 72.46rpx;
					margin-left: 27.17rpx;

					text,
					view {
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
				font-size: 12px;
				line-height:30px;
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
			background-color: #fff;

			position: fixed;
			left: 0;
			right: 0;
			bottom: 0;
			padding: 18.11rpx 27.17rpx;
			border-top: 1px solid #F1F1F1;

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
					line-height: 30px;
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
