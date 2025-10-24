/*
  * @Description: 校友圈消息通知
  * @Version: 1.0.0
  * LYW
  */
<template>
	<view class="notice">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="通知"
		@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="schoolmate" v-if="noticeList.length">
			<view class="title flex right center-v" @tap="cleanNotice">清空</view>
			<view class="slide-list">
				<view>
					<view :class="[noticeList.length > index ? 'card' : 'card-last' , 'flex center-v between']"
					 v-for="(item, index) in noticeList" :key="index" @tap.stop="toDetail(item)">
						<view class="flex">
							<image class="icon" :src="item.optUser.avatar" mode="aspectFill"></image>
							<view class="content">
								<view class="info flex">
									<view class="name flex"><text class="text-ellipsis">{{item.optUser.realName||item.optUser.nickName}}</text></view>
									<view class="time">
										<text v-if="item.month == new Date().getMonth() + 1 && item.day == new Date().getDate()">
											{{item.optTime  | formatTime('HH:mm')}}
										</text>
										<text v-else>
											{{item.optTime  | formatTime('MM月DD日 HH:mm')}}
										</text>
									</view>
								</view>
								<view class="movement flex center-v">
									<i class="iconfont icon-xindong-dianjihou"
									 v-if="item.optType == 'like'" style="color: #D24630;"></i>
									<i class="iconfont icon-pinglun-dianjiqian" v-else></i>
									<view class="words text-ellipsis">
										<text>{{item.optContent}}</text>
									</view>
								</view>
							</view>
						</view>
						<image class="picture" :src="item.messageInfo.images[0] || item.messageInfo.videos[0].url+'?vframe/jpg/offset/0'" mode="aspectFill"></image>
						<!-- <video class="picture" :src="item.messageInfo.images[0]" mode="aspectFill"></video> -->
					</view>
					
				</view>
			</view>
		</view>
		<no-data v-if="!noticeList.length" style="height: calc(100vh - 60px);"></no-data>
	</view>
</template>

<script>
	import {
		get_notice_list,
		clear_notice_list
	} from '../api/friend/index.js'
	export default {
		data() {
			return {
				noticeList:[],
				currentPage:1,
				pageSize:10
			}
		},
		onLoad() {
			// wx.getSetting({   // 修改授权逻辑
			//   success (res) {
			//    //console.log(res.authSetting)
			//     // res.authSetting = {
			//     //   "scope.userInfo": true,
			//     //   "scope.userLocation": true
			//     // }
			//   }
			// })
		},
		onShow() {
			this.currentPage = 1
			this.noticeList = []
			this.getNotice()
		},
		methods: {
			// 清除通知，打开提示框
			cleanNotice() {
				uni.showModal({
					title:'',
					content:'确认清空当前页通知信息？',
					success: (res) => {
						let noticeIdList = []
						if(res.confirm) {
							this.noticeList.forEach(item => {
								noticeIdList.push(item.noticeId)
							})
							return clear_notice_list({noticeIdList:noticeIdList}).then(e => {
								this.noticeList = []
								this.currentPage = 1
								this.getNotice()
							})
						} else if(res.cancel) {
							// 做点啥
						}
					}
				})
			},
			// 
			getNotice() {
				let {
					currentPage,
					pageSize,
				} = this
				let params = {
					currentPage,
					pageSize,
				}
				return get_notice_list(params).then(res => {
					// this.noticeList = res
					if(res.length) {
						this.currentPage += 1
						this.noticeList.push(...res)
						this.noticeList.forEach(item => {
							item.month = new Date(item.optTime).getMonth()+1
							item.day = new Date(item.optTime).getDate()
							// console.log(item.day);
						})
					}
					// console.log(this.noticeList)
				})
			},
			toDetail(item) {
				uni.navigateTo({
					url:`monents-item?msgId=${item.messageInfo._id}`
				})
				// console.log(item)
			}
		},
		onReachBottom() {
			this.getNotice()
		}
	}
</script>

<style lang="scss">
	.notice {
		height: 90vh;
		.schoolmate {
			padding: 0 54.34rpx 54.34rpx;
			.title {
				width: 100%;
				height: 97.89rpx;
				font-size: 16px;
				font-weight: bold;
			}
			.slide-list {
				border-bottom: solid 1px #ECECEC;
				.card {
					padding: 30.79rpx 0 30.79rpx 0;
					border-top: solid 1px #ECECEC;
					.icon {
						height: 97.82rpx;
						width: 97.82rpx;
						border-radius: 50%;
						margin-left: 7.24rpx;
						margin-right: 28.98rpx;
					}
					.content {
						margin-right: auto;
						// width: calc(100vw - 469.1rpx);
						.info {
							.name {
								font-size: 16px;
								font-weight: bold;
								letter-spacing: 1.81rpx;
								box-sizing: border-box;
								padding-left: 7.43rpx;
								overflow: hidden;
								width: 108.69rpx;
								text {
									text-overflow: ellipsis;
									width: 100%;
								}
							}
							.time {
								font-size: 12px;
								color: #919191;
								margin: 9.05rpx 0 0 10.86rpx;
							}
						}
						.movement {
							margin-top: 16.3rpx;
							.iconfont {
								font-size: 26px;
								color: #8a8a8a;
							}
							.words {
								line-height: 50.72rpx;
								margin-left: 23.55rpx;
								font-size: 13px;
								width: 219.2rpx;
							}
						}
					}
					.picture {
						height: 97.82rpx;
						width: 110.5rpx;
						// margin-left: 97.82rpx;
						margin-right: 14.49rpx;
					}
				}
				.card-last {
					@extend .card;
					border-bottom: solid 1px #ECECEC;
				}
			}
		}
	}
</style>