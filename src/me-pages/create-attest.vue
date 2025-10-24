 /*
  * @Description: 创建企业 企业认证页面
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view class="create-attest" >
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" :leftText="approveStatus == 1 ? '创建企业' : '修改企业'"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="attest-detail">
			<view class="title"> Step 2:企业认证 </view>
			<view class="real-attest" v-show="showIdCert">
				<view class="detail-title">申请人实名认证</view>
				<view class="form-con">
					<view class="flex card">
						<view class="label"> 证件类型 </view>
						<picker @change="cardChange" :value="cardIdx" :range="cardList" range-key="name">
							<view class="info flex center-v">
								<textarea v-model="card.name" placeholder="请选择1" disabled auto-height></textarea>
								<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
							</view>
						</picker>
					</view>
					<view class="flex card">
						<view class="label"> 真实姓名 </view>
						<view class="info flex center-v">
							<textarea v-model="applicantUserRealName" placeholder="请填写您的真实姓名" auto-height></textarea>
						</view>
					</view>
					<view class="flex card">
						<view class="label"> 证件号码 </view>
						<view class="info flex center-v">
							<textarea v-model="certNo" placeholder="请填写您的证件号码" auto-height></textarea>
						</view>
					</view>
				</view>
			</view>

			<!-- <view class="real-attest">
				<view class="detail-title">提供在职证明 (选填)</view>
				<view class="form-con">
					<view class="flex card">
						<view class="label"> 在职证明 </view>
						<view class="info flex center-v">
							<view class="upload-btn">
								<bg-view>
									<button @tap="uploadImg" :loading="loadingUpload">
										{{progress ? `${progress}%` : '上传'}}
									</button>
								</bg-view>
							</view>

						</view>

					</view>
					<view class="img-box" v-if="onJobProofPath">
						<image :src="onJobProofPath" mode="aspectFit"></image>
					</view>
				</view>
			</view> -->

			<view class="real-attest">
				<view class="detail-title">提供企业基本信息</view>
				<view class="form-con">
					<view class="flex card">
						<view class="label"> 企业头像 </view>
						<view class="info flex center-v">
							<view class="upload-btn">
								<bg-view>
									<button @tap="uploadImg2(1)" :loading="loadingUpload2">
										{{progress2 ? `${progress2}%` : '上传'}}
									</button>
								</bg-view>
							</view>
						</view>
					</view>
					<view class="img-box" v-if="enterpriseAvatar">
						<image :src="enterpriseAvatar" mode="aspectFit"></image>
					</view>
					<view class="flex card">
						<view class="label"> 企业全称 </view>
						<view class="info flex center-v">
							<textarea v-model="businessLicEnterpriseName" placeholder="请填写与执照上一致的名称" auto-height></textarea>
						</view>
					</view>
				</view>
			</view>

      <view class="real-attest">
      	<view class="detail-title">仅认证企业必填</view>
      	<view class="form-con">
      		<view class="flex card">
      			<view class="label"> 营业执照 </view>
      			<view class="info flex center-v">
      				<view class="upload-btn">
      					<bg-view>
      						<button @tap="uploadImg2" :loading="loadingUpload2">
      							{{progress1 ? `${progress1}%` : '上传'}}
      						</button>
      					</bg-view>
      				</view>

      			</view>
      		</view>
      		<view class="img-box" v-if="businessLicPath">
      			<image :src="businessLicPath" mode="aspectFit"></image>
      		</view>
      		<view class="flex card">
      			<view class="label"> 统一信用代码 </view>
      			<view class="info flex center-v">
      				<textarea v-model="businessLicCreditCode" placeholder="请填写与执照上一致的代码" auto-height></textarea>
      			</view>
      		</view>
      	</view>
      </view>

			<view class="flex center">
				<view class="submit-box">
					<bg-view>
						<button @tap="submit" :loading="loading" :class="[{'disabled-button': disabled}]"> {{ approveStatus == 1 ? "创建企业" : "修改企业"}} </button>
					</bg-view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		baseURL
	} from '@/utils/const.js';
  import {mapState} from 'vuex'
	import {
		applet_enterprise_getCertTypeList,
    applet_enterprise_getDataByStep2,
		applet_enterprise_createEnterpriseStep2,
    applet_enterprise_editEnterpriseStep2
	} from "@/api/enterprise";
  import qiniuUploader from '../utils/qiniuUploader.js';
  import dayjs from 'dayjs';
	import {isCardRule,unifiedCreditRule} from '@/utils/checkRules.js'
	export default {
		data() {
			return {
        showIdCert: true,
				stop: true,                    //敏感词检测
        cardIdx:0,
				cardList: [],                  //证件类型列表
				card: {id: "5ffd18752f363b242424354b",name: "身份证"},//没啥用 textarea输入内容 然而做成点击事件了
				applicantUserRealName: '',     //真实姓名
				certNo: null,                  //证件号码
				loadingUpload: false,          //在职证明上传loading
				loadingUpload2: false,         //营业执照上传loading
				// 在职证明
				onJobProofPath: '',
				// 企业名称
				businessLicEnterpriseName: '',
				// 统一社会信用代码
				businessLicCreditCode: '',
				businessLicPath: '',
				// 企业头像
				enterpriseAvatar:'',
        //企业名称
        enterpriseName: "",
        //企业id
        enterpriseId: "",
        //创建步骤
        approveStatus: 1,
				// 上传在职证明进度
				progress: 0,
				// 上传营业执照进度
				progress1:0,
				progress2:0,
				//提交按钮loading
				loading:false
			}
		},
    onShow(){
      if(!this.applicantUserRealName &&  this.userCardInfo && this.userCardInfo.myCardInfo){
        this.applicantUserRealName = this.userCardInfo.myCardInfo.realName || ""; //获取证件类型列表
      }
      qiniuUploader.initQiniu(baseURL);
    },
    onLoad() {
      //获取证件类型列表
      applet_enterprise_getCertTypeList().then(res => {
        this.cardList = res;
      });
      //向后台请求已有的公司创建数据
    	applet_enterprise_getDataByStep2().then(res => {
    		if(res && res.enterpriseName){
    			const {
            enterpriseId,
    				enterpriseName,
            businessLicEnterpriseName,
            businessLicCreditCode,
    				avatar,
    				businessLicPath,
    				onJobProofPath,
    				certNo,
    				applicantUserRealName,
    				certType,
            certTypeId,
            approveStatus
    			} = res;

    			this.enterpriseName = enterpriseName;
          this.enterpriseId = enterpriseId;
          this.approveStatus = approveStatus;

          this.businessLicEnterpriseName = businessLicEnterpriseName;
          this.businessLicCreditCode = businessLicCreditCode;
          this.enterpriseAvatar = avatar;
          this.businessLicPath = businessLicPath;
          this.onJobProofPath = onJobProofPath;
          this.certNo = certNo;
          this.applicantUserRealName = applicantUserRealName;
          if(certTypeId){
            this.card = {
            	id: certTypeId,
            	name: certType
            };
          }
          this.applicantUserRealName = res.realName || "";
          if(res.idCardRealName){
            this.applicantUserRealName = res.idCardRealName;
            this.certNo = "xxx";
            this.showIdCert = false;
          }

    		}
    	})
    },
		computed: {
			//判断提交按钮是否可用
			disabled(){
				const {
					onJobProofPath,
					businessLicEnterpriseName,
					businessLicCreditCode,
					businessLicPath,
					certNo,
					applicantUserRealName,
					card: {
						name,
						id
					}
				} = this
				const params = {
					applicantUserRealName,
					certType: name,
					certTypeId: id,
					certNo,
					onJobProofPath,
					businessLicEnterpriseName,
				}
				if(!id || !applicantUserRealName || !certNo || !businessLicEnterpriseName){
					return true
				}
				return false
			},
      ...mapState({
      	role:state => state.user.role, // 当前用户角色
        userCardInfo:state => state.user.userCardInfo  // 个人中心数据
      })
		},
		methods: {
			//点击进行证件类型选择
			cardChange({
				detail: {
					value
				}
			}) {
				this.card = this.cardList[Number(value)]
			},

			choose(type = '',call) {
				uni.chooseImage({
					count: 1,
					// sizeType: ['original', 'compressed'],
					sourceType: ['album', 'camera'],
					success:(res) => {
            let {
              path,
              size,
              name
            } = res.tempFiles[0]
            // 文档不能大于100MB
            if (size > 1024 * 1024 * 10) {
              this.toast('文件过大，请重试！')
              return
            }
            uni.showLoading({
              title: '上传中...',
              mask: true
            })
            let suffix = path.split('.')[1]
            let userid = uni.getStorageSync('userid')
            let _uploadFileNameKey = "enter_" + userid + "_" + dayjs().format('YYYYMMDDHHmmss')+'.'+suffix
            // console.log(path);
            qiniuUploader.upload(path, result => {
              call ? call(result) : ''
              this.toast('上传成功');
              uni.hideLoading()
              if(type === 'enterpriseJobProve') this.progress = 0
              if(type === 'enterpriseBusinessLicense') this.progress1 = 0
              if(type === 'enterpriseAvatar') this.progress2 = 0
            },
            err => {
              uni.hideLoading()
              this.toast('上传失败，请重试！')
              getApp().logTrack.track('error', {
                errorType: 'documentUpload',
                errorDesc: '对象存储fileURL异常',
                errorMsg: JSON.stringify(err)
              });
            },
            {
              key: _uploadFileNameKey
            },
            (progress) => {
            	if(type === 'enterpriseJobProve') this.progress = progress.progress
            	if(type === 'enterpriseBusinessLicense') this.progress1 = progress.progress
            	if(type === 'enterpriseAvatar') this.progress2 = progress.progress
            })
					}
				})
			},
			//上传在职证明
			uploadImg() {
				this.choose('enterpriseJobProve',result => {
					if(result  && result.fileURL){
						this.onJobProofPath = result.fileURL;
					}
					else{
						this.toast('fileUrl为空')
					}
				})
			},
			//上传营业执照，企业头像
			uploadImg2(type) {
				if (type == 1) {
					this.choose('enterpriseAvatar',result => {
						if(result  && result.fileURL){
							this.enterpriseAvatar = result.fileURL;
						}
						else{
							this.toast('fileUrl为空')
						}
					})
					return
				}
				this.choose('enterpriseBusinessLicense',result => {
					if(result  && result.fileURL){
						this.businessLicPath = result.fileURL;
					}
					else{
						this.toast('fileUrl为空')
					}
				})
			},
			// 表单校验
			checkForm(){
				// const {certNo,businessLicCreditCode} = this
				// if(!isCardRule.test(certNo)){
				// 	this.toast('身份证号码有误')
				// 	return false
				// }
				// if(!unifiedCreditRule.test(businessLicCreditCode)){
				// 	this.toast('统一社会信用代码有误')
				// 	return false
				// }

				// return true
			},
			//提交所填信息
			async submit() {
				//if(!this.checkForm())return false

				let {
          enterpriseId,
          enterpriseName,
					onJobProofPath,
					businessLicEnterpriseName,
					businessLicCreditCode,
					businessLicPath,
					enterpriseAvatar,
					certNo,
					applicantUserRealName,
					card: {
						name,
						id
					}
				} = this



        if(!name){
          uni.showToast({
            icon: "none",
            title: "证件类型需要选择",
          });
          return false;
        }

        applicantUserRealName = this.trimString(applicantUserRealName);
        if(!applicantUserRealName){
          uni.showToast({
            icon: "none",
            title: "真实姓名需要填写",
          });
          return false;
        }

        certNo = this.trimString(certNo);
        if(!certNo){
          uni.showToast({
            icon: "none",
            title: "证件号码需要填写",
          });
          return false;
        }

        if(certNo != "xxx"){
          if(!isCardRule.test(certNo)){
             this.toast('身份证号码有误')
             return false;
          }
        }


        // if(!onJobProofPath){
        //   uni.showToast({
        //     icon: "none",
        //     title: "在职证明需要上传",
        //   });
        //   return false;
        // }


        // if(!businessLicPath){
        //   uni.showToast({
        //     icon: "none",
        //     title: "营业执照需要上传",
        //   });
        //   return false;
        // }

        if(!enterpriseAvatar){
          uni.showToast({
            icon: "none",
            title: "企业头像需要上传",
          });
          return false;
        }



        businessLicEnterpriseName = this.trimString(businessLicEnterpriseName);
        if(!businessLicEnterpriseName){
          uni.showToast({
            icon: "none",
            title: "企业完整名称需要填写",
          });
          return false;
        }

        businessLicCreditCode = this.trimString(businessLicCreditCode);
        // if(!businessLicCreditCode){
        //   uni.showToast({
        //     icon: "none",
        //     title: "统一信用代码需要填写",
        //   });
        //   return false;
        // }


        if(businessLicCreditCode.length && !unifiedCreditRule.test(businessLicCreditCode)){
          uni.showToast({
            icon: "none",
            title: "统一信用代码有误",
          });
        	return false
        }



        this.loading = true
				const params = {
          enterpriseId,
          enterpriseName,
					applicantUserRealName,
					certType: name,
					certTypeId: id,
					certNo,
					onJobProofPath,
					businessLicPath,
					avatar:enterpriseAvatar,
					businessLicEnterpriseName,
					businessLicCreditCode
				}
				const msg = [applicantUserRealName, businessLicEnterpriseName]
				const msgs= msg.join("")
				await this.sensitiveDetection(msgs).then(res =>{
					this.stop = res
				} )
				 if(!this.stop){
					 this.loading = false
					 return false;
				 }

         //创建状态
         if(this.approveStatus == 1){
           //向后台发送创建企业的请求并跳转下一页
           applet_enterprise_createEnterpriseStep2(params).then((result) => {
            let enterpriseId = result.enterpriseId
            uni.showModal({
              content: '创建成功，是否前往企业认证解锁更多权益？',
              cancelText:'暂不前往',
              success: (res) => {
                if(res.confirm) {
                  uni.redirectTo({
                    url:`/me-pages/creat-company-step3?enterpriseId=${enterpriseId}`
                  })
                }else {
                  uni.switchTab({
                  	url:'/tabBar/me/index'
                  })
                }
              }
            })

           }).finally(() => this.loading = false)
         }
         else{
           //已创建非认证状态,可以编辑
           //向后台发送创建企业的请求并跳转下一页
           applet_enterprise_editEnterpriseStep2(params).then((result) => {
            let enterpriseId = result.enterpriseId
            uni.showModal({
              content: '修改成功，是否前往企业认证解锁更多权益？',
              cancelText:'暂不前往',
              success: (res) => {
                if(res.confirm) {
                  uni.redirectTo({
                    url:`/me-pages/creat-company-step3?enterpriseId=${enterpriseId}`
                  })
                }else {
                  uni.switchTab({
                  	url:'/tabBar/me/index'
                  })
                }
              }
            })
           }).finally(() => this.loading = false)
         }
			}
		}
	}
</script>

<style lang="scss">
	.create-attest {
		min-height: 100vh;
		background: #f1f1f1;
		padding-bottom: 126.81rpx;
		.img-box {

		}
		.attest-detail {
			padding: 0 28.98rpx;

			.title {
				line-height: 45.28rpx;
				font-size: 18px;

				font-weight: 600;
				margin: 0 0 30.79rpx;
				padding-top: 41.66rpx;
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
					padding: 36.23rpx 50.72rpx 36.23rpx;
					border-radius: 9.05rpx;
					background-color: #ffffff;
					margin-top: 38.04rpx;

					.card {
						padding: 15px 0;
						border-bottom: 1px solid #ececec;
					}

					.label {
						width: 197.46rpx;
						font-size: 13px;

						line-height: 18px;
						font-weight: 600;
						color: #4a4a4a;
					}

					.info {
						width: 391.3rpx;

						textarea {
							width: 100%;
							line-height: 18px;
							font-size: 13px;
							// text-align: right;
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

        .disabled-button{
          opacity: 0.5;
        }
			}
		}
	}
</style>
