/**
 * @author 钟洋
 * @desc 合伙人认证
 * @date 2021/7/2
 */
<template>
	<view class="partner-attest">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="合伙人认证"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="attest-detail">
			<view class="title"> 您还未进行合伙人认证，请提交相关证明 </view>
			<view class="title2">只有企业合伙人以上职级才可发布合伙人招聘需求</view>
			<view class="real-attest" v-show="showIdCert">
				<view class="detail-title">申请人实名认证</view>
				<view class="form-con">
					<view class="flex card between">
						<view class="label"> 证件类型 </view>
						<view class="flex center-v">
							<view class="info flex center-v">
								<picker @change="cardChange" :value="cardIdx" :range="cardList" range-key="name" class="pickerType flex center-v">
										<view auto-height class="type" v-show="certType">{{certType}}</view>
										<view auto-height class="type notype flex between" v-if="!certType">请选择
											<uni-icons type="arrowright" color="#9b9b9b" size="18">
											</uni-icons>
										</view>
								</picker>
							</view>
						</view>
					</view>
					<view class="flex card between">
						<view class="label"> 真实姓名 </view>
						<view class="info flex center-v">
							<input v-model="partnerUserRealName " placeholder="请填写您的真实姓名" auto-height class="type">
						</view>
					</view>
					<view class="flex card between">
						<view class="label"> 证件号码 </view>
						<view class="info flex center-v">
							<input v-model="certNo" placeholder="请填写您的证件号码" auto-height class="type">
						</view>
					</view>
				</view>
			</view>

			<view class="real-attest">
				<view class="detail-title"> 提供在职证明(需说明职位) </view>
				<view class="form-con">
					<view class="flex card">
						<view class="label"> 在职证明 </view>
						<view class="info flex center-v">
							<view class="upload-btn">
								<bg-view>
									<button type="default" @tap="upload" :loading="loadingUpload">{{loadingUpload ? progress+'%' : '上传'}}</button>
								</bg-view>
							</view>
						</view>

					</view>
					<view class="img" v-if="onJobProofPath">
						<image :src="onJobProofPath" mode="aspectFill"></image>
					</view>
				</view>
			</view>

			<view class="flex center">
				<view class="submit-box">
					<bg-view>
						<button @tap="submit" :loading="loading" :disabled="disabled"> 提交 </button>
					</bg-view>
				</view>
			</view>
		</view>

	</view>
</template>

<script>
	import {
		applet_pplParameter_list
	} from '@/api/common/index.js'
	import {
		baseURL
	} from '@/utils/const.js';
	import {
		isCardRule
	} from '@/utils/checkRules.js';
	import {
		applet_partner_submitProve
	} from '@/api/enterprise'
	import {applet_partner_createPartner} from '@/api/user'
  import {applet_partner_getDataByStep1} from '@/api/user'
	export default {
		data() {
			return {
        showIdCert: true,
				cardList: [],  // 证件类型列表
				cardIdx: 0, // 证件类型下标
				certType:"身份证",   // 证件类型
				certTypeId: "5ffd18752f363b242424354b", // 证件类型id
				idloadingUpload: false, // 上传进度显示控制
				progress: null, // 上传进度
				partnerUserRealName:'', // 合伙人真实姓名
				certNo: '', // 证件号码
				onJobProofPath: '' // 在职证明
			}
		},
    onLoad(){
      //向后台请求创建数据
      applet_partner_getDataByStep1().then(res => {
        //debugger;
        if(res && res.realName){
            this.partnerUserRealName = res.realName;
        }
        if(res && res.idCardRealName){
            this.partnerUserRealName = res.idCardRealName;
            this.certNo = "xxx";
            this.showIdCert = false;
        }
      });
    },
		onShow() {
			// 获取证件类型列表
			this.getCardList()
		},
		computed: {
			// 表格输入验证
			disabled() {
				const {
					onJobProofPath,
					partnerUserRealName,
					certNumber,
					certType,
					certNo
				} = this
				if (!onJobProofPath || !partnerUserRealName || !certType || !certNo) {
					return true
				}
				return false
			}
		},
		methods: {
			// 获取证件类型列表
			getCardList() {
				return applet_pplParameter_list({
					type: 'cert_type'
				}).then(res => this.cardList = res)
			},
			// 选择证件
			cardChange(e) {
				const {
					value
				} = e.detail
				this.cardIdx = Number(value)
				const cardInfo = this.cardList[this.cardIdx]
				this.certTypeId = cardInfo.id
				this.certType = cardInfo.name
			},
			// 提交已填写认证信息
			submit() {
				this.loading = true
				const {
					onJobProofPath,  // 在职证明
					partnerUserRealName, // 真实姓名
					certNo, // 证件号码
					certType, // 证件类型
					certTypeId // 证件id
				} = this;
        
        
        if(!certTypeId){
          uni.showToast({
            icon: "none",
            title: "证件类型需要选择",
          });
          return false;
        }


        if(!partnerUserRealName){
          uni.showToast({
            icon: "none",
            title: "真实姓名需要填写",
          });
          return false;
        }

        if(!certNo){
          uni.showToast({
            icon: "none",
            title: "证件号码需要填写",
          });
          return false;
        }

        if(certNo != "xxx"){
          if(!isCardRule.test(certNo)){
            this.toast('身份证格式有误')
            return false
          }
        }


        if(!onJobProofPath){
          uni.showToast({
            icon: "none",
            title: "在职证明需要上传",
          });
          return false;
        }

				const enterpriseId = this.$store.state.user.userCardInfo.myCardInfo.activeEnterpriseId

				return applet_partner_createPartner({
					onJobProofPath,
					partnerUserRealName,
					certNo,
					certType,
					certTypeId,
					enterpriseId
				}).then(res => {
					this.toast('已提交认证')
					const time =setTimeout(()=> {
						uni.switchTab({
							url: '/tabBar/me/index'
						})
						clearTimeout(time)
					},2000)
				}).finally(() => this.loading = false)
			},
			// 选择图片上传
			choose(type = '',call) {
				uni.chooseImage({
					count: 1,
					// sizeType: ['original', 'compressed'],
					sourceType: ['album', 'camera'],
					success:(res) => {
						const token = uni.getStorageSync('token')
						const url = `${baseURL}applet/upload/upload`
						const uploadTask = uni.uploadFile({
							url,
							filePath: res.tempFiles[0].path,
							name: "file",
							formData:{
								type
							},
							header: {
								token
							},
							success: (e) => {
								const data = JSON.parse(e.data)
								const {
									success,
									errMsg,
									result
								} = data
								if (success) {
									call ? call(result) :''
									this.toast('上传成功')
								} else {
									errMsg ? this.toast(errMsg) : ''
								}
							},
							fail: (e) => {
								this.toast('上传失败')
							},
							complete: () => {
								if(type === 'partnerJobProve') this.progress = 0
							},
						});
						// 监听上传进度
						uploadTask.onProgressUpdate(({
							progress
						}) => {
							if(type === 'partnerJobProve') this.progress = progress
						});
					}
				})
			},
			// 上传在职证明
			upload() {
				this.choose('partnerJobProve',result => {
					if(result  && result.fileUrl){
						this.onJobProofPath = result.fileUrl;
					}
					else{
						this.toast('fileUrl为空')
					}
				})
			}
		}
	}
</script>

<style lang="scss">
	.pickerType {
		display: flex;
		justify-content: space-between;
		width: 200rpx;
		padding: 0;
		margin: 0;
	}
	.partner-attest {
		min-height: 100vh;
		background: #f1f1f1;
		padding-bottom: 126.81rpx;

		.attest-detail {
			padding: 0 28.98rpx;

			.title {
				line-height: 45.28rpx;
				font-size: 18px;
				font-weight: 600;
				padding-top: 41.66rpx;
			}

			.title2 {
				margin: 0 0 45.28rpx 0;
				font-size: 12px;
				color: #666666;
			}

			.real-attest {
				margin-bottom: 36.23rpx;

				.detail-title {
					font-size: 13px;
					font-weight: 600;
					color: #5a5a5a;
				}

				.form-con {
					width: 693.84rpx;
					height: auto;
					box-sizing: border-box;
					padding: 36.23rpx;
					padding-left: 40rpx;
					border-radius: 9.05rpx;
					background-color: #ffffff;
					margin-top: 38.04rpx;

					.card {
						padding: 15px 0;
						border-bottom: 1px solid #ececec;
					}

					.label {
						width: 197.46rpx;
						min-width: 197.46rpx;
						font-size: 13px;
						line-height: 32px;
						font-weight: 600;
						color: #4a4a4a;
					}

					.info {
						width: 391.3rpx;
						.type {
							width: 400rpx;
							line-height: 18px;
							font-size: 12px;
						}
						.notype {
							color: #808080;
							width: 400rpx;

						}
						.upload-btn {
							padding-left: 20rpx;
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
			}

			.submit-box {
				width: 471.01rpx;
				margin: 9.05rpx auto 0;
				border-radius: 36.23rpx;
				overflow: hidden;

				button {
					line-height: 72.46rpx;
					font-size: 16px;
					font-weight: 500;
				}
			}
		}
	}
</style>
