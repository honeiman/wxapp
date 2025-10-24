/**
 * @author 钟洋
 * @desc hr审核
 * @date 2021/7/2
 */
<template>
	<view class="video-review">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="招聘者审核管理"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>

		<view class="review-detail">
			<view class="title flex between">
				<view :class="{act:item.check}" v-for="(item,index) in titleList" :key="index" @tap="click(index)">
					{{item.name}}
				</view>
			</view>
			<view class="form-con" v-for="(item,idx) in titleList" v-if="item.check">
				<view class="review-meg flex between" v-for="(child,index) in item.list">
					<view class="left flex">
						<view class="img" @tap="navToUser(child)">
							<image :src="child.avatar" mode=""></image>
						</view>
						<view class="meg">
							<view class="name flex center-v">
							<!-- 	<image src="@/static/components/video-like-card/VIP.png" mode="" style=""></image> -->
							<text v-if="!child.isEnterpriseFounder">{{child.realName + "(" + child.nickName + ")"}}</text>
							<text v-else>{{child.realName}}</text>
							</view>
							<!-- <view class="jl">
								<text>{{jobdetail(child)}}</text>
							</view>
							<view class="gz">
								<text class="same">{{child.followCount}}关注 | {{child.videoCount}}个视频</text>
							</view> -->
							<view class="data">
								<text class="same">申请时间：{{child.cTime | formatTimeS}}</text>
							</view>
						</view>
					</view>

					<view class="right text-center">
						<button type="default" v-if="item.listType === 1" @tap.stop="examine(0,child.userid,child)">通过</button>
						<button type="default" :style="{'backgroundColor': child.isAdmin ? '#9B9B9B' : '','color':child.isAdmin ?'#fff':''}"
             v-if="item.listType === 2" @tap.stop="examine(3,child.userid,child)">撤销</button>
						<button type="default"  v-if="item.listType === 3" @tap.stop="examine(4,child.userid,child)">删除</button>
						<text style="font-size: 13px;color: #9B9B9B;" v-if="item.listType === 1"  @tap.stop="examine(2,child.userid,child)">忽略</text>
					</view>

				</view>
				<loading v-model="item.loading" />
				<view class="no-data-box" v-if="!item.list.length">
					<no-data />
				</view>
			</view>
		</view>

	</view>
</template>

<script>
	import {
		applet_enterprise_getApproveListForHrJoinEnterprise,
		applet_enterprise_approveJoinEnterprise
	} from '@/api/enterprise/index.js'
	export default {
		data() {
			return {  				// 状态列表
				titleList: [{
						name: '未处理',
						listType: 1,
						check: true,
						list: [],
						currentPage: 1,
						loading: 'more'
					},
					{
						name: '已通过',
						listType: 2,
						check: false,
						list: [],
						currentPage: 1,
						loading: 'more'
					},
					{
						name: '未通过',
						listType: 3,
						check: false,
						list: [],
						currentPage: 1,
						loading: 'more'
					},
				],
				enterpriseId: '',  // 企业id
			};
		},
		// 获取当前状态类型进行数据加载
		onLoad({
			activeEnterpriseId
		}) {
			this.enterpriseId = activeEnterpriseId
			const {
				listType
			} = this.getCheckTab()
			const {
				enterpriseId
			} = this
			this.getData({
				listType,
				enterpriseId
			}).then(({list}) => {
				this.titleList[0].list = list
				this.$forceUpdate()
			})
		},
		// 上拉加载更多数据
		onReachBottom() {
			const {
				enterpriseId
			} = this
			let {
				listType,
				list,
				currentPage
			} = this.getCheckTab()
			const idx = this.titleList.findIndex(item => item.check)
			if(this.titleList[idx].loading !== 'loading'){
				this.titleList[idx].loading = 'loading'
				this.titleList[idx].currentPage = ++currentPage
				this.$forceUpdate()
				this.getData({
					listType,
					enterpriseId,
					currentPage: this.titleList[idx].currentPage
				}).then((res) => {
					const list = [...this.titleList[idx].list]
					this.titleList[idx].list = [...list, ...res.list]
				}).finally(() => {
					this.titleList[idx].loading = 'more'
					this.$forceUpdate()
				})
			}

		},
		methods: {
      // 处理职业信息
      jobdetail(jobInfo) {
        let arr = [jobInfo.jobTitle,jobInfo.jobYear,jobInfo.degree]
        let jobText = ''
        // 处理工作信息
        arr.map((item,index) => {
          if(item&&index!=0&&arr[index-1]) {
            jobText += ' | '+item
          }else if(item&&index!=0&&arr[index-2]) {
            jobText += ' | '+item
          }else {
            jobText += item
          }
        })
        return jobText
      },
			// 执行通过，删除，撤销操作
			examine(approveStatus,hrUserId,child){
        if(approveStatus== 3 && child && child.isAdmin){
          uni.showToast({
            icon: "none",
            duration: 5000,
            title: "该用户为企业管理员,如需撤销操作请先移除用户的管理员角色",
          });
          return false;
        }

        uni.showModal({
          title: "提示",
          content: "确定要执行此操作?",
          success: (res) => {
            if (res.confirm) {


             const {enterpriseId} = this
             // 用户申请加入企业
             applet_enterprise_approveJoinEnterprise({
             	enterpriseId,
             	hrUserId,
             	approveStatus
             }).then(res => {
             	this.toast('操作成功')
             	// 重新加载当前列表数据
             	const idx = this.titleList.findIndex(item => item.check)
             	const {
             		enterpriseId
             	} = this
             	const {
             		listType
             	} = this.getCheckTab()
             	this.getData({
             			listType,
             			enterpriseId
             		}).then(({list}) => {
             			this.titleList[idx].list = list
             			this.$forceUpdate()
             		})
             })


            }
          },
        });





			},
			// 获取当前选中的状态
			getCheckTab() {
				return this.titleList.find(item => item.check)
			},
			// 点击切换当前选中状态，加载对应状态数据
			click(index) {


        this.titleList.map(item => item.check = false)
        this.titleList[index].check = true
        this.$forceUpdate()
        const {
        	enterpriseId
        } = this
        const {
        	listType,
        	list
        } = this.getCheckTab()
        // 判断list如果length为0
        	uni.showLoading({
        		title: '加载中'
        	})
        	this.getData({
        		enterpriseId,
        		listType,
        		currentPage:1
        	}).then(({list}) => {
        		this.titleList[index].list = list
        		this.$forceUpdate()
        	}).finally(() => uni.hideLoading())






			},
			// 获取选中类型数据
			getData(params) {
				return applet_enterprise_getApproveListForHrJoinEnterprise({
					currentPage: 1,
					pageSize: 10,
					...params
				})
			}
		}
	}
</script>

<style lang="scss">
	.video-review {
		min-height: 100vh;
		background: #f1f1f1;
		.no-data-box {
			height: calc(100vh - 55px - 120rpx - 40rpx);
		}

		.review-detail {
			padding: 0 28.98rpx;

			.title {
				line-height: 45.28rpx;
				font-size: 18px;
				color: #9B9B9B;
				margin: 0 79.71rpx 30.79rpx;
				padding-top: 41.66rpx;
			}

			.act {
				font-weight: 600;
				color: #000000;
			}

			.form-con {
				width: 693.84rpx;
				height: auto;
				box-sizing: border-box;
				border-radius: 9.05rpx;
				margin-top: 38.04rpx;
				.review-meg {
					padding: 36.23rpx 50.72rpx 36.23rpx;
					margin-bottom: 36.23rpx;
					background-color: #ffffff;

					.left {
						.img {
							width: 68.84rpx;
							height: 68.84rpx;
							overflow: hidden;
							border-radius: 36.23rpx;

							image {
								width: 68.84rpx;
								height: 68.84rpx;
							}
						}

						.meg {
							margin-left: 23.55rpx;
              width: 380rpx;
							.name {
								font-size: 13px;
								color: #5a5a5a;

								// text {
								// 	margin-left: 9.05rpx;
								// }

								image {
									width: 35rpx;
									height: 35rpx;
									border-radius: 50%;
								}
							}

							.jl {
								font-size: 13px;
								font-weight: 500;
								color: #000000;
							}

							.same {
								font-size: 11px;
								color: #5a5a5a;
							}
						}
					}

					.right {
						width: 108.69rpx;

						// height: 45.28rpx;
						button {
							padding:0;
							font-size: 13px;
							font-weight: 600;
							color: #4a4a4a;
							border-radius: 36.23rpx;
							background: #F9DEBD;
							margin-bottom: 45.28rpx;

							&:after {
								display: none;
							}
						}
					}

					.video {
						margin-top: 23.55rpx;
					}
				}

			}
		}

	}
</style>
