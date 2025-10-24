<template>
	<view class="upload-page" :style="{'padding-bottom': keyboardH ? keyboardH+'rpx' : ''}">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="发布视频内容"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="upload-form">
			<view class="flex between tit center-v">
				<view class="title"> 请上传本地制作好的视频</view>

				<view class="auth_location" v-if="!auth">
					<button type="default" open-type="openSetting" bindopensetting="bindopensetting">去授权位置信息</button>
				</view>
			</view>

			<view class="form-con">
				<view class="flex card">
					<view class="label"> 上传视频 </view>
					<view class="info">
						<view class="upload-btn">
							<bg-view>
								<button @tap="chooseVideo" :loading="loadingUpload">
									{{loadingUpload ? progress + '%' : '上传'}}
								</button>
							</bg-view>
						</view>
						<view class="video-box">
							<video v-if="uploadUrl" :src="uploadUrl" style="width: 100%"></video>
						</view>
					</view>
				</view>
				<view class="flex card center-v">
					<view class="label"> 描述 </view>
					<view class="info">
						<textarea maxlength="100" v-model="videoDesc" :adjust-position="false"
            placeholder="请填写视频描述" @focus="inputFocus" @blur="inputblur" auto-height></textarea>
					</view>
				</view>
				<view class="flex card" v-if="isOfficialUser">
					<view class="label"> 手机号 </view>
					<view class="info flex between">
						<input type="number" v-model="phoneNumber" placeholder="请输入此视频需要绑定的手机号" />
					</view>
				</view>

				<view class="city flex center-v" v-if="location">
					<i class="rdr rdrweizhi"></i> {{location}}
				</view>
				<view class="submit-box">
					<bg-view>
						<button @tap="submit" type="default" :disabled="disabled">确认发布</button>
					</bg-view>
				</view>
			</view>

			<uni-popup ref="popup" type="dialog">
				<uni-popup-dialog type="input" title="提示" :content="popupTitle" :duration="2000" :before-close="true"
					@close="close" @confirm="confirm"></uni-popup-dialog>
			</uni-popup>

		</view>
	</view>
</template>

<script>
	import {
		mapState
	} from "vuex";
	import {
		applet_video_publish2, applet_video_upload2
	} from "@/api/video";
	import {
		check_user_isOfficalUser
	} from '@/api/user';
  import {
    applet_qqMap_getMapGeocoder
  } from "@/api/common";
	import {
		baseURL
	} from '@/utils/const.js';
	import qiniuUploader from "@/utils/qiniuUploader";
	import dayjs from 'dayjs';

	export default {
		data() {
			return {
				jdId: '', // 发布的职位jdId
				videoId: '', // 视频id
				videoDesc: '', // 视频描述
				permSet: 0, // 是否仅对招聘者开放
				check: false, // 仅对招聘者开放的checkbox是否已被选中
				stop: true, // 视频描述敏感词检测
				location: '', // 用户授权的位置信息
				loadingUpload: false, // 上传loading圈
				uploadUrl: '', // 视频上传后返回的url地址
				videoType: '', // 视频类型：企业招聘（个人发布推荐职位 + 企业HR发布职位）
				auth: true, // 用户微信是否已授权小程序
				progress: 0, // 上传进度
				flag: true, // 是否有填写基础信息
				isOfficialUser: false, // 人大人官方账号标识，默认值为false
				jdPosition: {}, // 发布的职位信息
        keyboardH: null,
				info: {}, // 个人中心的数据信息
				popupTitle: '', // 未填写个人基本信息弹窗标题
			};
		},
		computed: {
			...mapState({
				role: state => state.user.role,
        roleValue: state => state.user.roleValue,
				token: state => state.user.token,
				hasAuth: state => state.user.hasAuth,
				userCardInfo: state => state.user.userCardInfo
			}),
			disabled() {
				const {
					videoId,
					videoDesc,
					flag
				} = this;
				if (!videoId || !videoDesc || !flag) {
					return true
				}
				return false
			}
		},
		onLoad({
			jdPositionname,
			jdPositionid,
			jdId
		}) {
			const id = jdPositionid
			const name = jdPositionname
			this.jdPosition = {
				id,
				name
			}
			this.jdId = jdId
			//this.checkOfficialUser();
			//qiniuUploader.initQiniu(baseURL);
		},
		onShow() {
			//qiniu token会过期
			qiniuUploader.initQiniu(baseURL);
      let res = this.userCardInfo || {};
      const{haveCareer,userRole} = res.myCardInfo;
      if(userRole && (userRole === 1 || userRole === 2)){
      	if(!haveCareer){
      		if(userRole === 1){
      			this.popupTitle = '您还未填写求职信息，请先完善求职信息'
      			this.$refs.popup.open()
      		} else {
      			this.popupTitle = '您还未填写基础信息，请先完善基础信息'
      			this.$refs.popup.open()
      		}
      		this.flag = false
      	}
      }
      
      
			uni.getSetting({
				success: (res) => {
					if (!res.authSetting['scope.userLocation']) {
						this.auth = false
						wx.authorize({
							scope: 'scope.userLocation',
							success: () => {
								this.auth = true
								this.getLocation()
							}
						})
					} else {
						this.auth = true
						this.getLocation()
					}
				},
				fail: () => {
					this.auth = false
				}
			})

		},
		methods: {
      inputFocus(e) {
        if(this.uploadUrl) {
          this.keyboardH = e.detail.height
          setTimeout(() => {
            uni.pageScrollTo({
              scrollTop: this.keyboardH
            })
          },200)
        }
      },
      inputblur() {
        this.keyboardH = null
      },
			// 判断是否是人大人官方账号
			checkOfficialUser() {
				return check_user_isOfficalUser().then(res => {
					this.isOfficialUser = res.isOfficialUser
				})
			},

			// 操作成功之后跳转页面
			confirm() {
				uni.switchTab({
					url: '/tabBar/me/index'
				})
			},
			// 关闭弹窗
			close() {
				this.$refs.popup.close()
				this.back()
			},

			// 打开授权页面回调
			bindopensetting() {},
			// 获取定位
			getLocation(call) {
				uni.getLocation({
					success: (result) => {
						const {
							latitude,
							longitude
						} = result
            //坐标反解析
            applet_qqMap_getMapGeocoder({lat:latitude,lng:longitude})
            .then(res => {
              this.location = res.geoInfo.city
              uni.setStorageSync('location', res.geoInfo)
            },
            err => {
             //console.log(err);
              this.toast('拒绝授权获取位置信息可能导致无法发布视频')
              this.auth = false
            })
					},
					fail: err => {
						// 开启自定义授权
						this.auth = false
					}
				})
			},
			// 提交
			async submit() {
				uni.showLoading({
					mask:true,
					title:'请稍后'
				})
				const {
					jdId,
					videoId,
					permSet,
					check,
					videoDesc,
					location
				} = this;
				// 参数校验
				if (!videoId || !videoDesc) {
					this.toast('表单信息不能为空');
					return false;
				}
				if (check) {
					permSet = 1;
				}
				// 参数校验：敏感词检测
				const msg = videoDesc
				this.stop = await this.sensitiveDetection(msg)
				if (!this.stop) {
					return false;
				}
				//雇主
				if(this.roleValue == 2){
				  //雇主招聘视频60079631281159267dc2e88b
				   this.videoType = '60079631281159267dc2e88b';
				}
				else{
				  //人才推荐视频60e594a531dea82ab33b7d44
				   this.videoType = '60e594a531dea82ab33b7d44';
				}
				// 前端传给后端的参数
				const params = {
					jdId,
					videoId: this.videoId,
					type: this.videoType, // 视频类型是企业招聘类型
					videoDesc: this.videoDesc,
					position: this.jdPosition,
					permSet,
					location
				};
				
				applet_video_publish2(params).then(res => {
					uni.hideLoading()
					this.toast('发布成功')
					const userid = uni.getStorageSync('userid')
					this.$store.commit('video/delete_userVideoList',userid)
					setTimeout(()=> {
						uni.navigateBack()
					},1000)
				});
			},
			toggleCheck() {
				this.check = !this.check;
			},
			// 选择视频上传
			chooseVideo() {
				this.toUpload();
				// this.getAuthorization().then(() => {
				// 	this.toUpload();
				// }).catch(() => {
				// 	// 未登录 跳转到我的页面
				// 	uni.switchTab({
				// 		url: '/tabBar/me/index'
				// 	})
				// })

			},
			upload(event,compressResult) {
				let videoWidth = event.width;
				let videoHeight = event.height;
				let videoDuration = event.duration;
				let videoSize = event.size;
				let uploadFileName = event.tempFilePath;

				if(compressResult && compressResult.size && compressResult.tempFilePath){
					videoSize = compressResult.size * 1024;
					uploadFileName = compressResult.tempFilePath;
				}


				if(!uploadFileName){
					this.toast('上传失败,文件名无效,请重试');
					this.progress = 0;
					this.loadingUpload = false;
					this.uploadUrl ="";
					this.isShowCover = false;
					getApp().logTrack.track('error',{errorType:'videoUpload',errorDesc:'文件名无效',errorMsg:''});
					return;
				}

				//let _uploadFileNameKey = uploadFileName.split('/').pop().replace("tmp_","");
				//let extName = _uploadFileNameKey.split('.').pop();
				let userid = uni.getStorageSync('userid');
				let _uploadFileNameKey = "video_"+ userid + "_" + dayjs().format('YYYYMMDDHHmmss');
				let uploadFileNameKey = _uploadFileNameKey + ".mp4";
				qiniuUploader.upload(uploadFileName, (res) => {
						if(!res || !res.fileURL || res.fileURL.indexOf("undefined") > -1){
							 this.toast('上传失败,七牛云fileURL异常,请重试');
							 this.progress = 0;
							 this.loadingUpload = false;
							 this.uploadUrl ="";
							 this.isShowCover = false;
							 console.log(res);
							 getApp().logTrack.track('error',{errorType:'videoUpload',errorDesc:'七牛云fileURL异常',errorMsg:JSON.stringify(res)});
							 return;
						}
						//console.log('file url is: ' + res.fileURL);
						let uploadUrl = res.fileURL;
						let videoName = uploadFileNameKey;
						let videoUrl = uploadUrl;
						let videoCover = uploadUrl + "?vframe/jpg/offset/0";
						//上传七牛云后在插入上传记录
						let appletVideoUpload2 = () => {
							applet_video_upload2({
								videoName,
								videoUrl,
								videoCover,
								videoWidth,
								videoHeight,
								videoDuration,
								videoSize
							}).then(res => {
								this.uploadUrl = res.videoUrl;
								this.videoId = res._id;
								this.loadingUpload = false;
								this.progress = 0;
								this.toast('上传成功');
							});
						};

						// //如果没有获取到视频宽高,检测视频封面的宽高
						// if(videoWidth == 0 || videoHeight == 0){

						// }
						// else{
						// 	appletVideoUpload2();
						// }
						wx.getImageInfo({
						  src: videoCover,
						  success (data) {
								if(videoWidth == 0 || videoHeight == 0){
									videoWidth = data.width;
									videoHeight = data.height;
								}
								let jpgPath = data.path;
								let uploadFileNameKeyJpg = _uploadFileNameKey + ".jpg";
								qiniuUploader.upload(jpgPath, (res) => {
									appletVideoUpload2();
								},(error) => {
									appletVideoUpload2();
								},{key: uploadFileNameKeyJpg},(progress) => {}, cancelTask => {});
						  },
						  fail(){
								appletVideoUpload2();
						  }
						});
					},
					(error) => {
						this.toast('上传失败,七牛云异常,请重试');
						this.progress = 0;
						this.loadingUpload = false;
						this.uploadUrl ="";
						this.isShowCover = false;
						console.error('error: ' + JSON.stringify(error));
						getApp().logTrack.track('error',{errorType:'videoUpload',errorDesc:'上传失败,七牛云异常',errorMsg:JSON.stringify(error)});
					},
					{
						key: uploadFileNameKey
					},
					(progress) => {
						this.progress = progress.progress;
						//console.log('上传进度', progress.progress);
						//console.log('已经上传的数据长度', progress.totalBytesSent);
						//console.log('预期需要上传的数据总长度', progress.totalBytesExpectedToSend);
					},
					cancelTask => {
						//that.setData({ cancelTask })
					}
				);
			},
			toUpload() {
				const _this = this
				uni.showLoading({
					title: '请稍后!',
					mask: true
				})
				uni.chooseVideo({
					// 默认从相册选择视频
					// 此处参数为数组
					sourceType: ["album"],
					// 不压缩
					compressed: false,
					success: (e) => {
						const {
							duration,
							tempFilePath,
							size
						} = e;
						var self = this;
						this.loadingUpload = true
						if (duration > 300) {
							this.toast('视频长度不能超过5分钟')
						} else {
							// 压缩
							if(size > 1024*1024*10) {
								this.compress(tempFilePath, function(event) {
									// self.loadingUpload = true;
									self.upload(e,event)
								});
							}else {
								self.upload(e)
							}
						}
					},
					fail: (e) => {
						console.log('选择视频失败', e)
					}
				});
			},
			compress(url, errCallBack) {
				uni.showLoading({
					title: '压缩中，请稍等!',
					mask: true
				})
				uni.compressVideo({
					src: url,
					// quality:'medium',
					bitrate: 800,
					fps: 24,
					resolution: 1,
					success: (e) => {
						console.log('压缩成功', e)
						const {
							duration
						} = e
						if (duration > 300) {
							this.toast('视频长度不能超过300秒')
						} else {
							this.loadingUpload = true;
							errCallBack && errCallBack(e)
						}
					},
					fail: (err) => {
						console.log('压缩失败', err)
						//this.toast(err.errMsg)
						errCallBack && errCallBack();
					},
					complete: ({
						errMsg
					}) => {
						console.log('压缩结束')
						if (errMsg.indexOf('ok') > -1) {
							uni.hideLoading()
						}
					}
				})
			}
		},
	};
</script>

<style lang="scss">
	.upload-page {
		min-height: 100vh;
		background: #f1f1f1;

		.auth_location {
			// position: fixed;
			// top: 80px;
			// right: 10px;

			button {
				font-size: 12px;
				background: none;
				border: none;
			}
		}

		.city {
			margin-top: 20px;
			height: 24px;

			.rdr {
				font-size: 14px;
			}

			font-size: 12px;
		}

		.upload-form {
			padding: 0 28.98rpx;

			.tit {
				padding-top: 41.66rpx;
				margin-bottom: 36.23rpx;
			}

			.title {
				line-height: 45.28rpx;
				font-size: 18px;
				font-weight: bold;
			}

			.form-con {
				width: 693.84rpx;
				height: auto;
				box-sizing: border-box;
				padding: 36.23rpx 50.72rpx 36.23rpx;
				border-radius: 9.05rpx;
				background-color: #ffffff;

				.video-box {
					margin-top: 36.23rpx;
				}

				.card {
					padding: 15px 0;
					border-bottom: 1px solid #ececec;
				}

				.label {
					width: 197.46rpx;
					font-size: 13px;

					line-height: 18px;
					font-weight: bold;
					color: #4a4a4a;
				}

				.info {
					width: 391.3rpx;

					textarea {
						width: 100%;
						line-height: 18px;
						font-size: 13px;
					}

					.phone {
						width: 100rpx;
						line-height: 54.34rpx;
						font-size: 12px;
						padding: 0 9.05rpx;
					}

					input {
						font-size: 13px;
						width: inherit;
					}

					.check-box {
						height: 32rpx;
					}

					.value {
						font-size: 13px;
						height: 18px;
						line-height: 18px;
						color: #cfcfcf;

						&.checked {
							color: #000;
						}
					}

					.upload-btn {
						width: 181.15rpx;
						height: 30px;
						border-radius: 9.05rpx;
						overflow: hidden;

						button {
							line-height: 30px;
							font-size: 13px;
							font-weight: 600;

						}
					}
				}
			}

			
			.submit-box {
				width: 326.08rpx;
				margin: 83.33rpx auto 0;
				border-radius: 36.23rpx;
				overflow: hidden;

				button {
					line-height: 72.46rpx;
					font-size: 16px;

				}
			}
		}
	}
</style>
