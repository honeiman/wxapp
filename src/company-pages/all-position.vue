/*
* @Description: 	展示hr所有职位页面
* @Version: 1.0.0
* @lc
*/
<template>
	<view class="editPosition">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" :leftText="role == 'talents'?'已推荐职位':'已发布职位'"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>

		<view class="search-ipt flex between">
      <view class="search-out flex center-v">
        <color-view class="icon flex center" @tap="confirm">
          <i class="iconfont icon-sousuodianjihou" size="16"></i>
        </color-view>
        <input class="flex-1" type="text" confirm-type="search" :adjust-position="false" v-model="params.keyWord" @confirm="confirm"
               placeholder="搜索职位名称" :focus="focus" maxlength="15"/>
        <i class="iconfont icon-danchuhou" v-if="params.keyWord" @tap="clear"></i>
      </view>
      <text class="cancel flex center-v" @tap="tapSearch()">搜索</text>
    </view>
		<view class="edit" v-if="list.length">
			<view :class="[item.openStatus === 1 ?'mask':'','form-con']" v-for="(item,idx) in list" :key="idx" @tap.stop="toJobDetail(item)">
				<view class="card flex between">
					<view class="left">
						<view class="zw">{{item.jdPosition}}</view>
						<view class="company flex center-v">
							<!-- <view class="iconfont icon-qiye" style="font-size:22px;color:#EE9900;"></view> -->
							<view>{{item.enterpriseName}}</view>
						</view>
						<view class="history flex">
							<view class="mid">{{item.jobPlace}}</view>
							<view class="mid">{{item.jobYear}}</view>
							<view class="mid">{{item.positionDegree}}</view>
              <view class="mid">{{item.jdWorkType == 1 ? "全职": (item.jdWorkType == 2 ? "兼职" : "实习") }}</view>
						</view>
					</view>
					<view class="right">
						<text>{{item.positionSalary}}</text>
					</view>
				</view>

        <view class="mask-box"></view>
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
		applet_enterpriseJd_switch,
		applet_enterpriseJd_delete,
		applet_enterpriseJd_editPositionList,
		applet_enterpriseJd_jdlist,
	} from '@/api/enterprise'

	import {mapState} from 'vuex'
	export default {
		data() {
			return {
				showVideoIdx: -1,
				list: [], // 职位列表
				params: {  // 分页参数
          queryMySelf:1,
					pageSize: 6,
					currentPage: 1,
					enterpriseId:"",
          jdId:"",
					keyWord:"",
				},
				loadingMore: 'noMore', // loading控制
				enterpriseId: '',
        jdId:""
			};
		},
		computed: {
			...mapState({
				// 当前用户角色
				role:state => state.user.role
			}),
		},
    onLoad(option){
		  if(option&&option.enterpriseId){
		    this.enterpriseId = option.enterpriseId || "";
        this.params.enterpriseId = this.enterpriseId;
		  }
      if(option&&option.jdId){
        this.jdId = option.jdId || "";
        this.params.jdId = this.jdId;
      }
    },
		onShow() {   // 显示时加载职位数据
			this.params.currentPage = 1
			this.getList().then(({
				list
			}) => {
				this.list = list
			})
		},
		// 下拉刷新
		onPullDownRefresh() {
      if(this.params.jdId){
        wx.stopPullDownRefresh()
        return;
      }
			this.params.currentPage = 1
			this.getList().then(({
				list
			}) => {
				this.list = list
			})
		},
		// 上拉加载更多
		onReachBottom() {
      if(this.params.jdId){
        return;
      }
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
			// 播放视频
			play(idx) {
				this.showVideoIdx = idx
			},
			// 获取职位列表
			getList() {
				//调用公司招聘职位列表
				this.params.searchKey = this.params.keyWord
				return applet_enterpriseJd_jdlist(this.params).then((res) => {
					res.list.forEach(item => {
						item.loading = false
					})
					return res
				})
			},
			// 清除搜索关键词置空结果列表
	    clear(){
	      this.params.keyWord = ''
				this.params.currentPage = 1
				this.getList().then(({
					list
				}) => {
					this.list = list
				})
	    },
			// 根据关键词搜索，使用获取的list.length判断是否还有下一页
	    confirm() {
	      // const {
	      // 	params
	      // } = this;
	      if(!this.params.keyWord.trim()) {
	        this.toast('请输入搜索关键词')
	        return
	      }
				this.params.currentPage = 1
				this.getList().then(({
					list
				}) => {
					this.list = list
				})
			},
			// 根据传入的关键词设置搜索参数
	    tapSearch(key){
	      this.showNoData = false;
	      this.params.currentPage = 1
	      this.confirm();
	    },
      // 打开职位详情
      toJobDetail(jdInfo) {
        uni.navigateTo({
          url: `/pages/enterprise/jd?enterpriseJdId=${jdInfo.enterpriseJdId}`
        })
      },
			// 打开，关闭职位
			switchJob({
				enterpriseJdId,
				idx
			}) {
				this.list[idx].loading = true
				return applet_enterpriseJd_switch({
					enterpriseJdId
				}).then(() => {
				    uni.$emit("refreshBoardJdList")

					if(this.list[idx].openStatus == 1){
						this.list[idx].openStatus = 0
					}
					else{
						this.list[idx].openStatus = 1
					}
					this.$forceUpdate()
					const publishesJobNumber = this.list.filter((item)=>{return item.openStatus == 0}).length
					this.$store.commit('user/setPublishesJobNumber',publishesJobNumber)
				}).finally(() => this.list[idx].loading = false)
			},
			// 删除职位
			deleteJob({
				enterpriseJdId,
				idx
			}) {
				const vthis = this
				uni.showModal({
					title: '提示',
					content: '是否要删除您发布的职位?',
					success: function (res) {
						if (res.confirm) {
							uni.showLoading({
								title: '加载中'
							})
							return applet_enterpriseJd_delete({
								enterpriseJdId
							}).then(() => {
								uni.hideLoading()
								uni.$emit('refreshBoardJdList')
								vthis.list.splice(idx, 1)
								const publishesJobNumber = vthis.list.filter((item)=>{return item.status == 1}).length
								vthis.$store.commit('user/setPublishesJobNumber',publishesJobNumber)
							}).finally(() => {
								vthis.list[idx].loading = false
							})
						}
					}
				})
			},
			submit() {

			},
			// 重新编辑职位
			toModif({
				enterpriseJdId
			}) {
				uni.navigateTo({
					url: `/company-pages/post-job?enterpriseJdId=${enterpriseJdId}&enterpriseId=${this.enterpriseId}`
				})
			}
		}
	}
</script>

<style lang="scss">
	.search-ipt {
		padding: 17px 0 10px 30.79rpx;
		box-sizing: border-box;
		.search-out {
			width: 612.31rpx;
			box-sizing: border-box;
			height: 40px;
			border-radius: 18px;
			border: solid 1px #f1f1f1;
			background-color: #ffffff;
			padding: 0 12.68rpx;
			i {
				font-size: 24px !important;
			}
			.icon {
				height: 30px;

				i {
					line-height: 30px;
					font-size: 20px;
				}
			}
			input {
				line-height: 54.34rpx;
				font-size: 14px;
				color: #9b9b9b;
				margin-left: 18.11rpx;
			}
		}

		.cancel {
			color: #5a5a5a;
			font-size: 13px;
			line-height: 60rpx;
			padding: 0 20.98rpx;
			flex-wrap: nowrap;
		}
	}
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

				//&.mask:after {
				//	position: absolute;
				//	left: 0;
				//	right: 0;
				//	bottom: 0;
				//	top: 0;
				//	background: rgba($color: #000000, $alpha: .5);
				//	content: '';
				//	display: block;
				//	border-radius: 9.05rpx;
				//}

				&.mask {
          .mask-box{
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
					.submit {
						z-index: 100;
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
							padding: 12rpx 0;
						}

						.company {
							font-size: 13px;
							color: #5A5A5A;
							padding: 12rpx 0;
						}

						.history {
							font-size: 12px;
							color: #5A5A5A;
							font-weight: 400;
							padding: 12rpx 0;

							.mid {
								margin-right: 20rpx;
								padding: 10rpx 20rpx;
								border-radius: 10%;
								background-color: #e9e9e9;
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
						font-size: 15px;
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
							padding: 30rpx 10rpx;
							display: block;
						}
						.video-info{
							position: relative;
							video {
								width: 100%;
							}
							.cover {
								display: block;
								width: 100%;
							}
							.play {
								width:110rpx;
								height: 110rpx;
								position: absolute;
								left: 50%;
								top: 50%;
								margin-left: -55rpx;
								margin-top: -55rpx;
							}
						}

						.desc-info{
							font-size: 23.55rpx;
							color: #5a5a5a;
							padding:25.36rpx 0;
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
						width: 271.73rpx;
						margin: 9.05rpx auto 0;
						border-radius: 36.23rpx;
						overflow: hidden;
						margin-top: 27.17rpx;
						color: #BBBABB;
						button {
							line-height: 72.46rpx;
							font-size: 16px;
							font-weight: 600;
						}
					}
				}
			}
		}
	}
</style>
