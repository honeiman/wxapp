/*
 * @Description: 福利选择页面
 * @Version: 1.0.0
 * mikahuang
 */
<template>
	<view class="business-page">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="企业福利"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="business-list flex" :style="{height:`calc(100vh - 50px - 40px - ${statusBarHeight}px);`}">
			<scroll-view class="flex-1 left" scroll-y>
				<skeleton
				  avatar=""
				  :row="18"
				  title
				  animate
				  :loading="loading"
				>
				<view v-for="(item, idx) in list" :key="idx" :class="[activeIdx === idx ? 'active' : '', 'card']" @tap="tapBusiness(item, idx)">
					<view class="text-ellipsis" v-if="activeIdx !== idx">{{ item.welfare.name }}</view>
					<color-view v-else>{{ item.welfare.name }}</color-view>
				</view>
				</skeleton>
			</scroll-view>
			<scroll-view class="flex-2 right" scroll-y>
				<skeleton
				  avatar=""
				  :row="18"
				  title
				  animate
				  :loading="loading"
				>
				<view class="list">
					<view class="card" >
						<view class="card-list">
							<link-view class="tag text-ellipsis" v-for="(item, idx) in list[activeIdx].welfare.c" :key="idx" @tap="checkTag(item, idx)" :click="item.check ? true :false">
								{{ item.value }}
							</link-view>
						</view>
					</view>
				</view>
				</skeleton>
			</scroll-view>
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
		applet_welfare_list
	} from "@/api/common";
	//import skeleton from "@/components/xinyi-skeleton/skeleton.vue";



	export default {
		data() {
			return {
				//福利list
				list: [],
				//福利item子项
				children: [],
				// 行业
				activeIdx: 0,
				// 上个页面传过来的值
				params: {
					backUrl: "",
				},
				//loading效果
				loading:true,
				// 单选/多选模式
				single:false,
				//选中项
				checkList:[]

			};
		},
		components:{
			//skeleton
		},
		watch: {
			//监控welfareList
			welfareList:{
				handler(n,o){
					//new有值
					if(n.length){
						this.list = [...n];
						this.children = n[0].welfare.c
						// 页面选择数据回显
						let checkwelfareList = uni.getStorageSync('checkwelfareList')
						const arr = checkwelfareList  ? JSON.parse(checkwelfareList) : [];
						//checkwelfareList有值
						if(checkwelfareList && arr.length){
							this.list.forEach((item,idx) => {
								item.welfare.c.forEach(c => {
									arr.forEach((child,i) => {
										if(c.id === child.id){
											c.check = true
										}
									})
								})
							})
							
							this.calcCheckList()
							this.$forceUpdate()
							uni.removeStorageSync('checkwelfareList')
						}
					}
				},
				immediate: true
			},
		},
		//页面onload事件
		onLoad({single}) {
			single ? this.single = single:''
		},
		computed: {
			...mapState({
				//企业福利
				welfareList: state => state.common.welfareList,
				//计算statusBar高度
				statusBarHeight(state) {
					return state.common.systemInfo.statusBarHeight || 0;
				},
			}),
		},
		methods: {
			//获取企业福利
			getwelfarelist() {
				return applet_welfare_list().then(res=> {
					//console.log(res)
				})
			},
			//返回
			toBack(){
				uni.navigateBack({
					delta: 1
				})
				uni.removeStorageSync('checkwelfareList')
			},
			//反选数据
			calcCheckList(){
				const arr = []
				this.list.forEach((item, idx) => {
					item.welfare.c.forEach((child, i) => {
						    //child被选中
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
			//检测是否选中
			checkTag(item, i) {
				const {
					activeIdx,
					list,
					single
				} = this;
				//单选
				if(single){
					this.backPostData(item)
					return false
				}
				// 判断当前按钮是否选中，如果选中则反选
				if(list[activeIdx].welfare.c[i].check){
					list[activeIdx].welfare.c[i].check = false;
					this.$set(this.list, activeIdx, list[activeIdx]);
						this.calcCheckList()
					return false
				}

				// 判断checkList 长度 如果为3 则中断执行
				const {checkList} = this
				// if(checkList.length === 3){
				// 	this.toast('最多可选3个')
				// 	return false
				// }
				
				// 将当前选择的list 对应下标的item.check 置为true
				list[activeIdx].welfare.c[i].check = !list[activeIdx].welfare.c[i].check;
				this.list = list
				this.$forceUpdate()
				this.calcCheckList()
			},
			// 确定
			confirm() {
				const {
					checkList
				} = this
				// 如果一个没选则无法保存
				const len = checkList.length;
				//没有选择项目
				if(!len){
					this.toast('最少选择一个');
					return false;
				}
				this.backPostData(checkList)
			},
			//选择完成返回事件,naigateto back event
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
				uni.removeStorageSync('checkwelfareList')

			},
			// 删除选中
			clear(item) {
				const {
					idxs
				} = item
				const {list} = this
				this.list[idxs[0]].welfare.c[idxs[1]].check = false;
				this.$forceUpdate()
				this.calcCheckList()
			}
		},
		created() {},
		//onShow获取企业福利数据
		onShow() {
			this.$store.dispatch('common/applet_welfare_list',(list) => {
				//list为空
				if(!list.length){
					this.loading = true;
				}
			}).finally(() => this.loading = false)
			// this.getwelfarelist()
		},
	};
</script>

<style lang="scss">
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
				height: 100%;
			}
	
			.left {
				width: 30vw;
				box-sizing: border-box;
				border-right: 1px solid #ececec;
				margin-top: 20px;
				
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
</style>

