/*
 * @Description: 	职位列表
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="editPosition">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="已发布职位"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<user-tabs current="4"></user-tabs>
		<view class="edit" v-if="list.length">
			<view :class="[item.openStatus === 1 ?'mask':'','form-con']" v-for="(item,idx) in list" :key="idx">
				<view class="card flex between">
					<view class="left">
						<view class="zw">{{item.jdPosition}}</view>
						<view class="company flex center-v">
							<image src="https://qiniu.chinardr.net/static/components/video-like-card/VIP-1.png" mode="" style="width: 34.42rpx; height: 34.42rpx;"></image>
							{{item.enterpriseName}}
						</view>
						<view class="history flex">
							<view class="mid">{{item.jobPlace}}</view>
							<view class="mid">{{item.jobYear}}</view>
							<view class="mid">{{item.positionDegree}}</view>
						</view>
					</view>
					<view class="right">
						<text>{{item.positionSalary}}</text>
					</view>
				</view>

				<view class="zw-detail">
					<view class="title">职位详情</view>
					<view class="pay">
						<view class="pay-title">【工作职责】</view>
						<text>{{item.jobDuty}}</text>
					</view>
					<view class="pay">
						<view class="pay-title">【岗位要求】</view>
						<text>{{item.jdRequirements}}</text>
					</view>
					<view class="video" v-if="item.videoDetail">
						<video :src="item.videoDetail.videoUrl  | qiniuUrlDecrypt" controls></video>
						<view>{{item.videoDetail.videoDesc}}</view>
					</view>

					<view class="flex between video-czbox">
						<view class="position flex center-v">
							<i class="rdr rdrweizhi"></i> {{item.videoDetail.location}}
						</view>
						<view class="cz-box flex">
							<view class="like flex center-v" @tap.stop="like">
								<i :class="[item.videoDetail.isFonded ? 'active':'', item.videoDetail.isFonded ? 'iconfont icon-xindong-dianjihou':'iconfont icon-xindong-dianjiqian',  'flex center rdr']"></i>
								{{item.videoDetail.fondedCount}}
							</view>
							<view class="share flex center-v">
								<i class="iconfont icon-zhuanfa-dianjiqian"></i>
								{{item.videoDetail.transpondCount}}
							</view>
							<view class="talk flex center-v">
								<i class="iconfont icon-pinglun-dianjiqian"></i>
								{{item.videoDetail.commentCount}}
							</view>
						</view>
					</view>
					<!--  -->
				</view>
			</view>
			<loading v-model="loadingMore"></loading>
		</view>
		<view class="no-data flex center" v-if="!list.length">
			<no-data></no-data>
		</view>
<!-- 		<slider-bottom-pannal>
			<talk-list ref="talkList" />
		</slider-bottom-pannal> -->
	</view>
</template>

<script>
	import {
		applet_enterpriseHrJd_list,
	} from '@/api/enterprise'
	export default {
		data() {
			return {
				list: [], // 接收获取到的岗位数据
				params: { // 分页参数
					pageSize: 6,
					currentPage: 1
				},
				loadingMore: 'noMore' // loading 控制
			};
		},
		onShow() {
			// 设置当前页码为1请求岗位数据
			this.params.currentPage = 1
			this.getList().then(({
				list
			}) => {
				this.list = list
			})
		},
		// 下拉刷新数据
		onPullDownRefresh() {
			this.params.currentPage = 1
			this.getList().then(({
				list
			}) => {
				this.list = list
			})
		},
		// 上拉加载更多数据
		onReachBottom() {
			const {
				loadingMore
			} = this
			if (loadingMore === 'loading') {
				return false
			}
			this.loadingMore = 'loading'
				++this.params.currentPage
			this.getList().then(({
				list
			}) => {
				this.list.push(...list)
			}).finally(() => this.loadingMore = 'noMore')
		},
		methods: {
			// 根据分页参数获取对应数据
			getList() {
				return applet_enterpriseHrJd_list(this.params).then((res) => {
					res.list.forEach(item => {
						item.loading = false
					})
					return res
				})
			},
			// switchJob({
			// 	enterpriseJdId,
			// 	idx
			// }) {
			// 	this.list[idx].loading = true
			// 	return applet_enterpriseJd_switch({
			// 		enterpriseJdId
			// 	}).then(() => {
			// 		this.params.currentPage = 1
			// 		this.getList().then(({
			// 			list
			// 		}) => {
			// 			this.list = list
			// 		})
			// 	}).finally(() => this.list[idx].loading = false)
			// },
			// deleteJob({
			// 	enterpriseJdId,
			// 	idx
			// }) {
			// 	return applet_enterpriseJd_delete({
			// 		enterpriseJdId
			// 	}).then(() => {
			// 		this.params.currentPage = 1
			// 		this.getList().then(({
			// 			list
			// 		}) => {
			// 			this.list = list
			// 		})
			// 	}).finally(() => this.list[idx].loading = false)
			// },
			// 跳转编辑职位
			toModif({
				enterpriseJdId
			}) {
				uni.navigateTo({
					url: '/company-pages/post-job?enterpriseJdId=' + enterpriseJdId
				})
			}
		}
	}
</script>

<style lang="scss">
	.editPosition {
		min-height: 100vh;
		background: #f1f1f1;
		padding-bottom: 36.23rpx;

		.no-data {
			height: calc(100vh - 90px);
		}

		.edit {
			padding: 0 28.98rpx;
			margin-top: 108.69rpx;

			.form-con {
				width: 693.84rpx;
				height: auto;
				box-sizing: border-box;
				padding: 36.23rpx 50.72rpx 36.23rpx;
				border-radius: 9.05rpx;
				background-color: #ffffff;
				margin-top: 38.04rpx;
				position: relative;

				&.mask:after {
					position: absolute;
					left: 0;
					right: 0;
					bottom: 0;
					top: 0;
					background: rgba($color: #000000, $alpha: .5);
					content: '';
					display: block;
					border-radius: 9.05rpx;
				}

				&.mask {
					.submit {
						z-index: 1000;
						position: absolute;
						left: 0;
						right: 0;
						bottom: 18.11rpx;
					}
				}

				.card {
					margin-bottom: 32.6rpx;

					.left {
						.zw {
							font-size: 15px;
							font-weight: bold;
							color: #000000;
							margin-bottom: 10.86rpx;
						}

						.company {
							font-size: 13px;
							color: #5A5A5A;
							margin-bottom: 18.11rpx;
						}

						.history {
							font-size: 12px;
							color: #5A5A5A;
							font-weight: 400;

							.mid {
								margin-right: 18.11rpx;
								background-color: #E9E9E9;
								padding: 0 14.49rpx;
							}

						}
					}

					.right {
						text {
							font-size: 15px;
							font-weight: bold;
							color: #D81A00;
						}
					}
				}

				.zw-detail {
					.title {
						font-weight: 600;
						color: #5A5A5A;
					}

					.pay {
						margin: 27.17rpx auto;

						.pay-title {
							font-size: 13px;
							font-weight: 600;
							color: #000000;
						}

						text {
							font-size: 13px;
							color: #5A5A5A;
						}
					}

					.video {
						view {
							font-size: 13px;
							color: #5A5A5A;
						}
					}

					.video-czbox {
						margin-top: 18.11rpx;
						font-size: 13px;
						color: #8A8A8A;

						.share {
							margin: auto 27.17rpx;
						}
					}
				}

				.submit {
					margin: 97.82rpx 41.66rpx auto;

					.submit-box {
						width: 271.73rpx;
						margin: 9.05rpx auto 0;
						border-radius: 36.23rpx;
						overflow: hidden;

						.open-job {
							background-color: #F9DEBD;
						}

						button {
							line-height: 72.46rpx;
							font-size: 16px;
							font-weight: 600;
						}
					}

					.submit-box2 {
						margin-top: 25.36rpx;
					}

					.del {
						margin-top: 27.17rpx;
						font-size: 16px;
						font-weight: 600;
						color: #BBBABB;
					}
				}
			}
		}
	}
</style>
