<!-- 李松阳 2021年07月05日 职位详情页面 -->
<template>
	<view id="root">
		<uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="职位详情" @clickLeft="toBack"
			color="#ffffff" :border="false" :status-bar="true" />
		<loading v-model="loading" v-if="loading === 'loading'"></loading>
		<view v-if="jdData.length" :class="[jdData.length?'':'flex','user-nav-postJob-component','flex-start']">
			<view class="edit">
				<view :class="[item.openStatus === 1 ?'mask':'','form-con']" v-for="(item,idx) in jdData" :key="idx">
					<view class="card">
						<view class="header">
							<view class="left flex center-v">
								<template v-if="isPersonPostJd">
									<view class="type-name">个人推荐职位</view>
									<view class="icon iconfont icon-gerentuijianzhiwei" style="color: #D24630">
									</view>
								</template>
								<template v-else>
									<view class="type-name">招聘职位</view>
									<view class="icon iconfont icon-zhaopinzhiwei1" style="color: #D6D6D6">
										<view style="color: #000;  top: 0 ">聘</view>
									</view>
								</template>
							</view>
							<view class="right">
								<text user-select>薪资范围: {{item.positionSalary}}</text>
							</view>
						</view>
						<view class="jdt-name">{{item.jdPosition}}</view>
						<view class="flex footer between">
							<view class="flex">
								<view class="mid">{{item.jobPlace||'暂无信息'}}</view>
								<view class="mid">{{item.jobYear||'暂无信息'}}</view>
								<view class="mid">{{item.positionDegree||'暂无信息'}}</view>
							</view>
							<view class="flex center-v collect" @tap="toCollect">
								<!-- <view class="iconfont icon-a-lujing218 icon"></view> -->
								<view
									:class="[item.isFavorited ? 'active iconfont icon-a-shoucangdianji' :'iconfont icon-a-lujing218','icon']">
								</view>
								<view>收藏</view>
							</view>
							<view class="flex center-v collect" @tap="editfankui()">
								<view :class="['iconfont icon-bianji','icon']"></view>
								<view>反馈</view>
							</view>
							<view class="flex center-v collect" @tap="closeMask(1)">
								<view :class="['iconfont icon-zhuanfa','icon']"></view>
								<view>转发</view>
							</view>
						</view>
					</view>
					<view class="title">职位详情</view>
					<view class="zw-detail">
						<view class="pay">
							<view class="pay-title">工作职责</view>
							<text user-select>{{item.jobDuty || "暂无信息"}}</text>
						</view>
						<view class="pay">
							<view class="pay-title">岗位要求</view>
							<text user-select>{{item.jdRequirements || "暂无信息"}}</text>
						</view>
					</view>
					<view class="title">招聘企业</view>
					<view class="company" id="company">
						<view class="company-title">
							<view class="iconfont icon-morentouxiang icon-company"></view>
							<view class="title-content">
								<!-- <view class="iconfont icon-qiye" style="color:#EE9900;"></view> -->
								<view>{{item.companyName}}</view>
							</view>
						</view>
						<text class="company-description">{{item.companyDescription || "暂无信息"}}</text>
					</view>
				</view>
			</view>
			<view class="submit">
				<button class="submit-button"
					@tap.stop="togglePostJd"><text>{{isPosted ? '已投递': '直接投递'}}</text></button>
			</view>
			<view class="jdc-box" v-if="jdData[0].relate">
				<view class="jdc-name">相似推荐</view>
				<view class="job-card" v-for="(item, index) in jdData[0].relate" :key="item.id"
					@tap="navigateToJobDetail(item, index)">
					<view class="job-label flex between">
						<view :class="[
                  'detail-box',
                  'flex',
                  postedJdModalList[index] ? 'tip' : '',
                ]">
							<view class="position flex">
								<view class="position-detail flex">
									<view class="companyAvatar" @tap="navigateToJobDetail(item, index)">
										<image v-if="item.avatar" :src="item.avatar"></image>
										<image v-else src="https://qiniu.chinardr.net/static/jdLogo.jpg"></image>
										<!-- <view class="selected" v-if="jdSelectList[index]">
                        <view class="iconfont icon-gouxuan"></view>
                      </view>
                      <view class="un-selected"/> -->
									</view>
									<view>
										<view class="job-name">{{ item.position }}
											<text v-if="item.postedTime" class="post-time">
												{{parsePostedTime(item.postedTime)+(parseInt(item.postedType,10)===1?'投递':'自动投递')}}
											</text>
										</view>
										<view class="company-name">{{ item.companyName }}</view>
										<view class="location">
											<text v-if="item.workplace">{{ item.workplace }}</text>
											<text v-if="item.trainee">{{ item.trainee }}</text>
											<text v-if="item.degree">{{ item.degree }}</text>
										</view>
									</view>
								</view>
							</view>
							<view class="post-button flex center-v">
								<button v-if="item.is_posted === 1" class="flex center posted"
									@tap.stop="togglePostedJd(item, index)">
									<text>已投递</text>
								</button>
								<button v-else class="flex center post" @tap.stop="togglePostJds(item, index)">
									<text v-if="item.is_posted === 0">直接投递</text>
									<text v-if="item.is_posted === 1">已投递</text>
									<text v-if="item.is_posted === 2">重复投递</text>
								</button>
							</view>
						</view>
					</view>
				</view>
			</view>
			<!-- <view class="qrcode-cover" v-if="qrMask">
      	<view class="popcode">
      		<view class="video-flag" style="background-color: #fff;padding: 10px;">
      			<tki-qrcode	:val="qrUrl" class="code" onval="true" @result = result
      						size="400" loadMake=ture background="#ffffff"></tki-qrcode>
      		</view>
      		<view class="close">
            <bg-view>
              <button type="default" @tap.stop="sharImg">转发</button>
            </bg-view>
            <button type="default" @tap="closeMask(0)">关闭</button>
      		</view>
      	</view>
      </view>
      <view class="qrFlag">
        <image src="https://qiniu.chinardr.net/60347c5ad754736721e4c691_20220418154854.png" mode=""
        @tap="closeMask(1)"></image>
      </view> -->
		</view>
		<uni-popup ref="popup" type="dialog">
			<uni-popup-dialog type="input" title="提示" :content="popupTitle" :duration="2000" :before-close="true"
				@close="closeConfirm" @confirm="popConfirm"></uni-popup-dialog>
		</uni-popup>
		<!--添加反馈弹窗-->
		<view class="popCover flex center" v-show="linkPop" @tap.stop="editfankui()">
			<view class="popView">
				<view class="inputBox" @tap.stop>
					<uni-title title="反馈" type="h3"></uni-title>
					<view class="inputItem flex center-v">
						<!-- <input type="text" v-model="linkUrl.url" placeholder="在此处填写反馈意见"/> -->
						<textarea class="description-content" v-model="description" type="text" placeholder="在此处填写反馈意见"
							maxlength="300" placeholder-class="placeholder" />
					</view>
				</view>
				<view class="toolButton flex between">
					<button type="default" @tap.stop="cancelfeed()">取消</button>
					<button type="default" @tap.stop="submitfeed()">提交</button>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import store from "@/store";
	const {
		commit,
		state
	} = store;
	import {
		mapState
	} from 'vuex';
	import {
		applet_jdBoard_detail,
		applet_jdBoard_postPosition,
		applet_jdBoard_getPostedCount,
		applet_collectForJd
	} from "@/api/jdboard";
	import {
		get_my_cardInfo,
		applet_feedback_add,
		post_getMyJobSeekInfo
	} from "@/api/user";
	import dayjs from "dayjs";

	export default {

		data() {
			return {
				fromType: '',
				loading: 'loading',
				popupTitle: "", //提示语
				id: '', //职位id
				jdData: [], //职位详情数据
				isPosted: 0, //是否已投递
				isPersonPostJd: 0,
				haveCareer: false, //是否填写求职信息
				haveResume: false, //是否上传求职简历
				index: 0, //页面显示职位在看板职位列表中的下标
				// qr蒙层显示控制
				qrMask: false,
				// 二维码链接
				qrUrl: '',
				// 二维码图片临时地址
				qrTmpPath: '',
				// 反馈弹窗控制
				linkPop: false,
				//反馈描述
				description: '',
				//自动获取反馈人电话号码
				userNumber: '',
				//图片列表
				picList: [],
				postedJdModalList: [], //已投递职位点击提示的标记数组
			};
		},
		computed: {
			...mapState({

			}),
		},
		onShareAppMessage(res) {
			if (res.from === 'menu') { // 来自页面内分享按钮
				return {
					title: '职位分享',					path: this.makeSharePath({						jumpUrl: `/me-pages/jobDetail?id=${this.id}&isPosted=${this.isPosted}&index=${this.index}`,						channel: "weixin_share"					}),
					// path: `/me-pages/jobDetail?id=${this.id}&isPosted=${this.isPosted}&index=${this.index}`,
					type: 5,
				}
			}
		},
		methods: {
			//打开编辑反馈弹窗
			editfankui() {
				this.linkPop = true
			},
			parsePostedTime(postTime) {
				const time = dayjs(postTime).locale('zh-cn').format('MM月DD日 HH:mm');
				return time;
			},
			//已投递职位点击提示记录列表修改
			togglePostedJd(item, index) {
				uni.showToast({
					title: "该职位已投递，48小时内不能重复投递",
					icon: "none",
				});
			},
			//投递改职位相关职位事件
			togglePostJds(item, index) {
				const {
					hasAuth
				} = store.state.user;
				if (!hasAuth) {
					this.$store.commit('user/setTapPop', true)
					return false;
				}
				const self = this;
				const role = uni.getStorageSync("role");
				//投递的合法性检查
				if (role == "recruiter") {
					uni.showToast({
						icon: "none",
						title: "招聘者身份无法投递",
					});
					return false;
				}
				//投递的合法性检查
				if (!this.haveResume) {
					this.popupTitle = '您的简历还未上传,是否去上传简历';
					this.$refs.popup.open();
					return
				} else if (!this.haveCareer) {
					this.popupTitle = '您的求职信息还未完善,是否去完善求职信息';
					this.$refs.popup.open();
					return
				}
				//投递的合法性检查
				if (item.is_posted === 1) {
					uni.showToast({
						title: "该职位已投递，48小时内不能重复投递",
						icon: "none",
					});
					return false;
				}
				uni.showModal({
					title: "提示",
					content: "确定要投递?",
					success: (res) => {
						if (res.confirm) {
							applet_jdBoard_getPostedCount()
								.then(count => {
									if (count <= 0) {
										uni.showToast({
											icon: 'none',
											title: '您今日已到达投递职位上限，请明日再来投递'
										})
										return;
									}
									applet_jdBoard_postPosition({
										jdidArr: [item.id],
									}).then((res) => {

										if (res == 0)
											uni.showToast({
												icon: 'none',
												title: "职位不存在或已关闭",
											});
										else {
											item.is_posted = 1;
											item.postedTime = dayjs();
											uni.showToast({
												title: "投递成功",
											});
											// self.$set(self.jdInfoList[index], 'postedType', res)
										};
									});
								})
						}
					},
				});
			},
			//跳转到职位详情页面
			navigateToJobDetail(item, index) {
				const {
					hasAuth
				} = store.state.user;
				if (!hasAuth) {
					this.$store.commit('user/setTapPop', true)
					return false;
				}
				const self = this;
				let isPersonPostJd = 0
				console.log(item)
				if ((item.createFrom == 1 || item.createFrom == 2) && item.id && item
					.hrUserId) { // createFrom1 并且企业id存在 即true 企业发布的职位 ，id不存在就是个人发布的
					uni.navigateTo({
						url: `/pages/enterprise/jd?enterpriseJdId=${item.id}&index=${index}`
					})
				} else { //个人和爬虫跳转这个页面
					// if(item.createFrom == 1 && !item.enterpriseId) {
					//   isPersonPostJd = 1
					// }else {
					//   isPersonPostJd = 0
					// }
					isPersonPostJd = 0
					uni.navigateTo({
						//给职位详情页传入职位ID，职位投递状态，职位列表的下标
						url: `./jobDetail?id=${item.id}&isPosted=${item.is_posted}&index=${index}&isPersonPostJd=${isPersonPostJd}`,
					});
				}
			},
			//取消反馈
			cancelfeed() {
				this.description = ''
				this.linkPop = false;
			},
			//提交反馈
			submitfeed() {
				const userId = uni.getStorageSync('userid');
				if (this.description.length > 6) {
					//获取用户手机号码
					post_getMyJobSeekInfo().then((res) => {
						const userNumber = res.phoneNumber
						const enterpriseName = this.jdData[0].companyName
						const reportDesc = `针对"${enterpriseName}"企业不规范行为反馈：${this.description}`
						var that = this
						applet_feedback_add({
							userid: userId,
							reportType: {
								id: "60ab4ea60849000044000855",
								name: "其他问题"
							},
							contactPhone: userNumber,
							reportDesc,
							reportPics: that.picList,
						}).then(res => {
							uni.showToast({
								title: '提交成功',
								success() {
									that.description = ''
									that.linkPop = false
								}
							});
						}).catch(res => {
							uni.showToast({
								title: '提交失败',
								icon: 'none',
							})
						})
					})
				} else {
					uni.showToast({
						title: '请输入六个字及以上的描述',
						icon: 'none'
					})
				}
			},
			toBack() {
				uni.navigateBack({
					success: () => { //存在上一个页面
						console.log('success')
					},
					fail: () => { //不存在上一个页面 即转发进入 则跳转到公益招聘页面
						this.$store.commit('common/setScreenJobDetail', this.jdData[0])
						uni.switchTab({
							url: '/tabBar/rdr/index'
						})
					}
				})
			},
			// 收藏职位
			toCollect() {
				uni.showLoading({
					mask: true,
					title: '请稍候...'
				})
				let params = {
					jdId: this.id,
					extData: {
						source: 'reptile'
					}
				}
				return applet_collectForJd(params).then(res => {
						// console.log(res);
						if (res) {
							this.jdData[0].isFavorited = !this.jdData[0].isFavorited
							return
						}
						throw new Error('发生错误')
					})
					.catch(err => {
						this.toast('网络错误，请重试！')
					})
					.finally(() => {
						uni.hideLoading()
					})
			},
			//完善职位信息弹窗
			popConfirm() {
				const url = this.haveResume ? '/me-pages/job-seek-info' : '/me-pages/upload-resume'
				uni.navigateTo({
					url,
					success: () => {
						this.closeConfirm();
					},
				});
			},
			// 更改二维码蒙层状态
			closeMask(status) {
				uni.navigateTo({
					url: `/util_pages/JobPoster?JdId=${this.id}&type=third`
				})
				// if(status) {
				//   this.qrMask = true
				// }else {
				//   this.qrMask = false
				// }
			},
			// 获取二维码临时地址
			result(e) {
				//console.log(e);
				this.qrTemPath = e
			},
			// 分享/保存职位二维码
			sharImg() {
				this.closeMask(0)
				wx.showShareImageMenu({
					path: this.qrTemPath
				})
			},
			closeConfirm() {
				// 弹窗关闭
				this.$refs.popup.close();
			},
			//获取求职信息
			getUserInfo() {
				//如果没有求职数据或者简历数据，就向后台请求
				if (!this.haveCareer || !this.haveResume) {
					//获取信息
					get_my_cardInfo().then((res1) => {
						if (res1 && res1.myCardInfo) {
							this.haveCareer = !!res1.myCardInfo.haveCareer;
							this.haveResume = !!res1.myCardInfo.haveResume;
						}
					});
				}
			},
			//投递简历函数
			togglePostJd() {
				//判断招聘者角色，招聘者无法投递
				const role = uni.getStorageSync('role')
				if (role == "recruiter") {
					uni.showToast({
						icon: "none",
						title: "招聘者身份无法投递"
					})
					return;
				}
				//isPosted==1表明职位已投递，提示用户。
				if (this.isPosted == 1) {
					uni.showToast({
						title: '该职位已投递，48小时内不能重复投递',
						icon: "none"
					})
					return;
				}
				if (!this.haveResume) {
					this.popupTitle = '您的简历还未上传，是否去上传简历';
					this.$refs.popup.open();
					return
				} else if (!this.haveCareer) {
					this.popupTitle = '您的求职信息还未完善，是否去完善求职信息';
					this.$refs.popup.open();
					return
				}
				uni.showModal({
					title: "提示",
					content: "确定要投递?",
					success: (res) => {
						if (res.confirm) {
							applet_jdBoard_getPostedCount()
								.then(count => {
									if (count <= 0) {
										uni.showToast({
											icon: 'none',
											title: '您今日已到达投递职位上限，请明日再来投递'
										})
										return;
									}
									//简历投递函数，参数传入职位id
									return applet_jdBoard_postPosition({
										jdidArr: [this.id]
									}).then(res => {
										this.isPosted = 1;
										this.toast('投递成功');
										const time = dayjs();
										//修改看板职位列表的投递状态
										console.log(this.fromType)
										if (this.fromType == 'map') {
											this.$store.commit('user/changeMapJdInfoList', {
												index: this.index,
												isPosted: 1,
												time,
												postedType: 1
											});
										} else {
											this.$store.commit('user/changeJdInfoList', {
												index: this.index,
												isPosted: 1,
												time,
												postedType: 1
											});
										}
									});
								})
						}
					},
				});
			},
			//获取岗位数据函数
			getResumDetail() {
				if (!this.id) {
					return;
				}
				//向后台获取职位详情数据
				applet_jdBoard_detail({
						id: this.id
					})
					.then((res) => {
						if (res.length !== 0) {
							this.jdData = res;
							this.loading = 'more'
						}
					});
			},
		},
		onLoad(option) {
			uni.$on('uploadResumeStatus', resumeStatus => {
				this.haveResume = resumeStatus
			})
			//拿到上个页面传过来的职位id，投递状态和职位列表下标，并请求职位数据和个人求职信息。
			this.id = option.id;
			this.isPersonPostJd = parseInt(option.isPersonPostJd);
			this.isPosted = parseInt(option.isPosted);
			this.index = option.index;
			this.fromType = option.from
			this.getResumDetail();
			this.getUserInfo();
			const upid = uni.getStorageSync('userid')
			const upchannel = "weixin_qrcode"
			this.qrUrl = 'https://wxapp.chinardr.net/qr2?upid=' + upid + `&jumpUrl=/me-pages/jobDetail?id=${this.id}`

		},


		onReady() {},
		mounted() {},
		updated() {}
	}
</script>

<style lang="scss">
	page {
		height: 100%;
		background: #f1f1f1;
	}

	.qrcode-cover {
		height: 100vh;
		background-color: rgba(0, 0, 0, 0.6);
		z-index: 9998;
		position: fixed;
		top: 0;
		left: 0;
		right: 0;

		.popcode {
			z-index: 9999;
			position: fixed;
			top: 35%;
			left: 159.42rpx;

			.close {
				margin-top: 72.46rpx;
				border-radius: 40.23rpx;

				button {
					width: 65%;
					margin-bottom: 36.23rpx;
					border-radius: 45.28rpx;
				}
			}
		}
	}

	.qrFlag {
		position: fixed;
		right: 0;
		bottom: 20%;

		image {
			width: 144.92rpx;
			height: 144.92rpx;
			opacity: 0.5;
		}
	}

	#root {
		// height: 100%;
		min-height: 100vh;
	}

	.flex-start {
		align-items: flex-start;
	}

	.active {
		color: #d24630;
	}

	.jdt-name {
		font-size: 15px;
		font-weight: bold;
		color: #000000;
		padding: 18rpx 0;
	}

	.jdc-box {
		padding: 0 28.98rpx 0;

		.jdc-name {
			margin-top: 8rpx;
			font-size: 15px;
			font-weight: 600;
			color: #5a5a5a;
			padding: 27.17rpx 0;
		}

		.companyText {
			padding: 27.17rpx;
			border-radius: 15.11rpx;
			box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
			background-color: #ffffff;
			font-size: 27.17rpx;
			line-height: 42.47rpx;
			font-weight: 500;
		}

		.job-card {
			.job-label {
				min-height: 180rpx;
				overflow: hidden;
				align-items: center;
				position: relative;
				box-sizing: border-box;
				padding: 5rpx 27.17rpx;
				border-radius: 9.05rpx;
				background-color: #ffffff;

				.detail-box {
					width: -webkit-fill-available;
					justify-content: space-between;

					.Avatar {
						width: 59.78rpx;
						height: 68.84rpx;
					}

					.position-detail {
						padding: 20rpx 0rpx;

						.companyAvatar {
							position: relative;
							margin: 10rpx;
							flex-shrink: 0;
							width: 68.84rpx;
							height: 68.84rpx;
							border-radius: 50%;
							overflow: hidden;
							background: #cccccc no-repeat;
							background-size: 100% 100%;

							image {
								position: absolute;
								width: 100%;
								height: 100%;
							}

						}

						.job-name {
							font-size: 15px;
							font-weight: bold;

							.post-time {
								font-size: 12px;
								color: #37A2EB;
								background-color: #FFFFFF;
							}
						}

						.company-name {
							margin: 3.62rpx auto 14.49rpx;
							font-size: 13px;
						}

						text {
							background-color: #e9e9e9;
							margin-right: 18.11rpx;
							padding: 1.81rpx 14.49rpx;
							font-size: 12px;
							color: #5a5a5a;
							border-radius: 5.43rpx;
						}
					}

					.post-button {
						button {
							margin-left: 20rpx;
							padding: 7.24rpx 12.68rpx;
							width: 124rpx;
							height: 56rpx;
							padding: 0;
							border-radius: 9.05rpx;
							font-size: 12px;
							color: #ffffff;
							font-weight: bold;
						}

						.posted {
							background-color: #e9e9e9;
							color: #5a5a5a;
						}

						.post {
							background-color: #37a2eb;
						}

						.qrcode {
							background-color: #034462;
						}
					}
				}

				.tip {
					position: relative;
					left: -210rpx;
				}

				.tip-box {
					display: flex;
					align-items: center;
					position: absolute;
					right: 0rpx;
					height: 180rpx;
					width: 190rpx;
					background-color: rgb(249, 157, 36);
					color: azure;
					padding: 0rpx 6rpx;
				}
			}

			box-sizing: border-box;
			padding: 5rpx 20rpx;
			border-radius: 9.05rpx;
			background-color: #ffffff;
			border-bottom: 1px solid #ececec;
		}
	}

	.user-nav-postJob-component {
		background: #f1f1f1;
		min-height: 82%;

		// overflow-y: scroll;
		.no-data {
			height: 100%;
			margin: auto;
		}

		.edit {
			padding: 42.46rpx 28.98rpx 0;

			.form-con {
				width: 693.84rpx;
				height: auto;
				box-sizing: border-box;
				border-radius: 4%;
				margin-bottom: 38.04rpx;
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
					border-radius: 10%;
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
					.header {
						display: flex;
						justify-content: space-between;
						justify-items: center;

						.left {
							.type-name {
								margin-right: 16rpx;
							}

							.icon {
								margin-top: 2rpx;
								font-size: 16px;
								position: relative;

								view {
									font-weight: bold;
									position: absolute;
									font-size: 12px;
									left: 6rpx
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

					.footer {
						font-size: 12px;
						color: #5A5A5A;
						font-weight: 400;

						.collect {
							font-size: 14px;
							color: #666666;

							.icon {
								margin-right: 7rpx;
							}
						}

						.mid {
							margin-right: 20rpx;
							padding: 3.6rpx 14.49rpx;
							border-radius: 5.43rpx;
							background-color: #e9e9e9;
						}
					}
				}

				.title {
					margin-top: 8rpx;
					font-size: 15px;
					font-weight: 600;
					color: #5a5a5a;
					padding: 27.17rpx 0;
				}

				.zw-detail {
					padding: 12rpx;
					border-radius: 15.11rpx;
					background-color: #ffffff;

					.pay {
						margin: 15rpx auto;

						.pay-title {
							font-size: 14px;
							font-weight: 600;
							color: #000000;
						}

						text {
							font-size: 13px;
							color: #5A5A5A;
							padding: 20rpx 10rpx;
							display: block;
							overflow-wrap: anywhere;
							word-break: break-all;
							line-height: 1.5;
						}
					}
				}

				.company {
					padding: 20rpx;
					border-radius: 15.11rpx;
					background-color: #ffffff;

					.company-title {
						font-size: 13px;
						font-weight: 600;
						color: #000000;
						display: flex;
						align-items: flex-start;
						margin-bottom: 20rpx;

						.icon-company {
							height: auto;
							width: 100rpx;
						}

						.title-content {
							display: flex;
							align-items: center;

							.icon-qiye {
								font-size: 20px;
								margin: 0rpx 18rpx;
							}
						}
					}

					.company-description {
						font-size: 13px;
						color: #5A5A5A;
						line-height: 1.5;
						overflow-wrap: anywhere;
						word-break: break-all;
					}
				}
			}
		}
	}

	.submit {
		padding: 24rpx;
		height: 65rpx;

		.submit-button {
			font-size: 15px;
			border-radius: 15.11rpx;
			line-height: 65rpx;
			font-weight: 500;
			color: white;
			letter-spacing: 4rpx;
			background-color: #37a2eb;
		}

		.qrcode {
			background-color: #034462;
		}
	}

	.popCover {
		z-index: 1000;
		position: fixed;
		left: 0;
		right: 0;
		top: 0;
		height: 100vh;
		background-color: rgba(136, 136, 136, 0.56);

		.popView {
			width: 90vw;
			box-sizing: border-box;
			background-color: #FFF;
			border-radius: 25rpx;
			padding: 20rpx 18.11rpx 0;

			.inputBox {
				margin: 10rpx;

				// margin-bottom: 25.34rpx;
				.inputItem {
					margin-top: 15rpx;
					height: 200rpx;

					.description-content {
						padding: 10rpx;
						// width: 80vw;
						height: 200rpx;
						line-height: 32.6rpx;
						font-size: 13px;
						text-align: left;
						border-radius: 20rpx;
						border: 1px solid #dedede;
						background-color: #E6E6E6;
					}
				}
			}

			.toolButton {
				margin: 40rpx;

				button {
					width: 30%;
					// padding: 0rpx 12.68rpx;
					font-size: 12px;
					border-radius: 5px;
					color: #ffffff;
					background-color: #034462;
					line-height: 60rpx;
				}
			}
		}
	}
</style>