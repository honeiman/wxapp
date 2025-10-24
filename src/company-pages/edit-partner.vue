/*
* @Description: 	合伙人编辑页面
* @Version: 1.0.0
* 李松阳
*/
<template>
	<view class="editPosition">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="编辑已发布合伙人"
				@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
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
				</view>

				<view class="submit">
					<view class="submit-box">
						<bg-view>
							<button @tap="toModif(item)"> 重新编辑 </button>
						</bg-view>
					</view>
					<view class="submit-box submit-box2">
						<bg-view v-if="item.openStatus == 0">
							<button :loading="item.loading" @tap="switchJob({enterpriseJdId:item.enterpriseJdId,idx})"> 关闭合伙人 </button>
						</bg-view>
						<button v-else class="open-job" :loading="item.loading" @tap="switchJob({enterpriseJdId:item.enterpriseJdId,idx})">
							打开合伙人 </button>

					</view>
					<view class="del text-center" @tap="deleteJob({enterpriseJdId:item.enterpriseJdId,idx})">
						<text>删除</text>
					</view>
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
	/*李亚威 合伙人jd编辑 */
	import {
		applet_partnerJd_switch,
		applet_partnerJd_delete,
		applet_partnerJd_list,
	} from '@/api/enterprise'
	export default {
		data() {
			return {
				list: [], // 合伙人jd列表
				params: { // 分页参数
          isPartnerJd:1,
          queryMySelf:1,
					pageSize: 6,
					currentPage: 1,
          enterpriseId: ''
				},
				loadingMore: 'noMore',
        enterpriseId: ''
			};
		},
    onLoad(option){
      if(option && option.enterpriseId){
        this.enterpriseId = option.enterpriseId || "";
        this.params.enterpriseId = this.enterpriseId;
      }
    },
		// 获取合伙人jd列表
		onShow() {
			this.params.currentPage = 1
			this.getList().then(({
				list
			}) => {
				this.list = list
			})
		},
		// 下拉刷新
		onPullDownRefresh() {
			this.params.currentPage = 1
			this.getList().then(({
				list
			}) => {
				this.list = list
			})
		},
		// 上拉加载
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
			// 获取合伙人jd列表
			getList() {
				return applet_partnerJd_list(this.params).then((res) => {
					res.list.forEach(item => {
						item.loading = false
					})
					return res
				})
			},
			// 切换关闭，打开职位
			switchJob({
				enterpriseJdId,
				idx
			}) {
				this.list[idx].loading = true
				return applet_partnerJd_switch({
					enterpriseJdId
				}).then(() => {
					if(this.list[idx].openStatus == 1){
						this.list[idx].openStatus = 0
					}
					else{
						this.list[idx].openStatus = 1
					}
					this.$forceUpdate()
				}).finally(() => this.list[idx].loading = false)
			},
			// 删除职位
			deleteJob({
				enterpriseJdId,
				idx
			}) {
				return applet_partnerJd_delete({
					enterpriseJdId
				}).then(() => {
					this.list.splice(idx, 1)
				}).finally(() => this.list[idx].loading = false)
			},
			submit() {

			},
			// 前往重新编辑职位
			toModif({
				enterpriseJdId
			}) {
				uni.navigateTo({
          url: `/company-pages/post-partner?enterpriseJdId=${enterpriseJdId}&enterpriseId=${this.enterpriseId}`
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
						video {
							width: 100%;
						}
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
