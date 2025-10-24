/*
* @Description: 企业/合伙人 快速注册
* @Version: 1.0.0
* LYW
*/
<template>
  <view class="enterprise-register">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="快速注册" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <!-- 基本信息 -->
    <view class="attest-detail" id="form">
    	<view class="title"> 个人基本信息（必填） </view>
    	<view class="real-attest">
    		<view class="form-con">
    			<view class="flex card center-v" :class="{'noValue':!realName&&checkValue}">
    				<view class="label"> 真实姓名 </view>
    				<view class="info flex center-v">
    					<textarea v-model.trim="realName" placeholder="请填写您的真实姓名" auto-height></textarea>
    				</view>
    			</view>
    			<view class="flex card center-v" :class="{'noValue':!idCard&&checkValue}">
    				<view class="label"> 身份证号码 </view>
    				<view class="info flex center-v">
    					<textarea v-model.trim="idCard" type="idcard" placeholder="请填写您的证件号码" auto-height></textarea>
    				</view>
    			</view>
          <view class="card flex between center-v" :class="{'noValue':!sex&&checkValue}">
            <view class="flex center-v">
              <text class="label">性别</text>
            </view>
            <view class="info flex center-v">
              <radio-group @change="radioChange" class="value checked" style="font-size: 13px;">
                <label class="radio">
                  <radio style="zoom: 0.8;" :color="roleColor" value="1" :checked="sex == '1'" />男
                </label>
                <label class="radio" style="margin-left: 15%;">
                  <radio style="zoom: 0.8;" :color="roleColor" value="2" :checked="sex == '2'" />女
                </label>
              </radio-group>
              <uni-icons type="arrowright" color="transparent" size="18" class="visibility"></uni-icons>
            </view>
          </view>
          <view class="flex card center-v" :class="{'noValue':!email&&checkValue}">
          	<view class="label"> 邮箱 </view>
          	<view class="info flex center-v">
          		<textarea v-model.trim="email" type="idcard" placeholder="请填写您的邮箱地址" auto-height></textarea>
          	</view>
          </view>
          <view class="card flex between center-v" :class="{'noValue':!phoneNumber&&checkValue}" style="width: 100%;">
            <view class="flex center-v">
              <text class="label">手机号码</text>
            </view>
            <view class="info flex between center-v" style="width: 70%;">
              <input v-model="phoneNumber" placeholder="授权手机号" placeholder-class="placeholder"
                disabled="disabled"/>
              <button class="phone" open-type="getPhoneNumber" :loading="loadingPhone"
                @getphonenumber="getPhoneNumber">授权</button>
            </view>
          </view>
    		</view>
    	</view>

      <view class="title"> 企业基本资料（必填） </view>
    	<view class="real-attest">
    		<view class="detail-title">
          提示：一个账号只能创建一个企业，企业认证通过后账号会变为企业账号，且无法切换为人才账号
        </view>
    		<view class="form-con">
          <view class="flex card center-v" :class="{'noValue':!enterpriseInfo.enterpriseName&&checkValue}">
          	<view class="label"> 企业简称 </view>
          	<view class="info flex center-v">
          		<input v-model.trim="enterpriseInfo.enterpriseName"  placeholder="请填写企业简称" auto-height />
          	</view>
          </view>

          <view class="flex card" :class="{'noValue':!enterpriseInfo.industry&&checkValue}">
          	<view class="label"> 所属行业 </view>
          	<view class="info flex center-v" @tap="toBusiness">
          		<text :class="[enterpriseInfo.industry ? 'checked' : '', 'value text-ellipsis']">
          			{{enterpriseInfo.industry ? enterpriseInfo.industry : '请选择'}}
          		</text>
          		<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          	</view>
          </view>

          <view class="flex card" :class="{'noValue':!enterpriseInfo.scale&&checkValue}">
          	<view class="label"> 员工规模 </view>
          	<picker @change="GMchange" :value="GMIdx" :range="GMList" range-key="name">
          		<view class="info flex center-v between">
          			<text :class="[enterpriseInfo.scale ? 'checked' : '', 'value']">
                  {{enterpriseInfo.scale ? enterpriseInfo.scale : "请选择" }}
                </text>
          			<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          		</view>
          	</picker>
          </view>

          <view class="flex card" :class="{'noValue':!enterpriseInfo.addressArea&&checkValue}">
          	<view class="label"> 所在地区 </view>
          	<view class="info flex center-v" @tap="toWorkPlace">
          		<text :class="[enterpriseInfo.addressArea ? 'checked' : '', 'value text-ellipsis']">
                {{enterpriseInfo.addressArea ? enterpriseInfo.addressArea : "请选择"}}
              </text>
          		<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          	</view>
          </view>

    			<view class="flex card" :class="{'noValue':!enterpriseInfo.avatar&&checkValue}">
    				<view class="label"> 企业头像 </view>
    				<view class="info flex center-v">
    					<view class="upload-btn">
    						<bg-view>
    							<button @tap="uploadAvatar" :loading="loadingUpload2">
    								{{progress2 ? `${progress2}%` : '上传'}}
    							</button>
    						</bg-view>
    					</view>
    				</view>
    			</view>
    			<view class="img-box" v-if="enterpriseInfo.avatar">
    				<image :src="enterpriseInfo.avatar" mode="aspectFit"></image>
    			</view>
    			<view class="flex card center-v" :class="{'noValue':!enterpriseInfo.businessLicEnterpriseName&&checkValue}">
    				<view class="label"> 企业全称 </view>
    				<view class="info flex center-v">
    					<input v-model.trim="enterpriseInfo.businessLicEnterpriseName" placeholder="请填写与执照上一致的名称"></input>
    				</view>
    			</view>
    		</view>
    	</view>
      <view class="title"> 认证企业选填资料</view>
      <view class="real-attest">
      	<view class="detail-title">
          提示：申请成为认证企业必填
        </view>
        <view class="form-con">
        	<view class="flex card">
        		<view class="label"> 营业执照 </view>
        		<view class="info flex center-v">
        			<view class="upload-btn">
        				<bg-view>
        					<button @tap="uploadLic" :loading="loadingUpload1">
        						{{progress1 ? `${progress1}%` : '上传'}}
        					</button>
        				</bg-view>
        			</view>
        		</view>
        	</view>
        	<view class="img-box" v-if="certInfo.businessLicPath">
        		<image :src="certInfo.businessLicPath" mode="aspectFit"></image>
        	</view>
          <view class="flex card">
          	<view class="label"> 创建人职务 </view>
          	<view class="info flex center-v" @tap="toPosts">
          		<text :class="[certInfo.position ? 'checked' : '', 'value text-ellipsis']">
          			{{certInfo.position ? certInfo.position : '请选择'}}
          		</text>
          		<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          	</view>
          </view>
        	<view class="flex card center-v">
        		<view class="label"> 统一信用代码 </view>
        		<view class="info flex center-v">
        			<textarea v-model.trim="certInfo.businessLicCreditCode" placeholder="请填写与执照上一致的代码" auto-height></textarea>
        		</view>
        	</view>
        </view>
      </view>
      <view class="partner flex center-v between">
        <view>
          申请成为合伙人
        </view>
        <switch :checked="partnerStatus" color="#034462" style="zoom: 0.9;" @change="partnerStatus = !partnerStatus"/>
      </view>
      <!-- 合伙人选填 -->
      <view class="real-attest showPartner" v-if="partnerStatus">
      	<view class="detail-title">提供在职证明 (合伙人必填)</view>
      	<view class="form-con">
      		<view class="flex card">
      			<view class="label"> 在职证明 </view>
      			<view class="info flex center-v">
      				<view class="upload-btn">
      					<bg-view>
      						<button @tap="uploadpartner" :loading="loadingUpload3">
      							{{progress3 ? `${progress3}%` : '上传'}}
      						</button>
      					</bg-view>
      				</view>
      			</view>
      		</view>
      		<view class="img-box" v-if="partnerOnJobProofPath">
      			<image :src="partnerOnJobProofPath" mode="aspectFit"></image>
      		</view>
      	</view>
      </view>

    	<view class="flex center">
    		<view class="submit-box">
    			<bg-view>
    				<button @tap="submit" :disabled="isRegisted" :loading="loading"> {{ isRegisted !== true ? "创建企业" : "创建成功！"}} </button>
    			</bg-view>
    		</view>
    	</view>
    </view>
  </view>
</template>

<script>
  import wxauth from '@/utils/wxauth.js'
  import qiniuUploader from "@/utils/qiniuUploader";
  import dayjs from 'dayjs';
  import {
    baseURL
  } from '@/utils/const.js';
  import {
    get_wxAuth_getPhoneNumber
  } from "@/api/user";
  import {
  	get_companyGM_list,
    create_enterprise_fast
  } from "@/api/common";
  import {
    unifiedCreditRule,
    isCardRule
  } from '@/utils/checkRules.js'
  export default {
    data() {
      return {
        // 真实姓名
        realName:'',
        // 性别
        sex: null,
        // 身份证号
        idCard:'',
        // 邮箱
        email:null,
        // 手机号
        phoneNumber:'',
        // 企业规模列表
        GMList:[],
        GMIdx:'',
        // 企业创建信息
        enterpriseInfo: {
          // 企业简称
          enterpriseName:'',
          // 行业信息
          industry:'',
          industryId:'',
          // 企业规模
          scale:'',
          scaleId:'',
          // 企业所在地
          addressArea:'',
          addressAreaId:'',
          // 头像
          avatar:'',
          // 企业全称
          businessLicEnterpriseName:'',

        },
        certInfo: {
          // 信用代码
          businessLicCreditCode:'',
          // 营业执照
          businessLicPath:'',
          // 创建人职务
          position:'',
          positionId:'',
        },
        // 上传按钮loading
        loadingUpload1: false,
        loadingUpload2: false,
        loadingUpload3: false,
        // 上传进度
        progress1: null,
        progress2: null,
        progress3: null,
        // 是否申请合伙人
        partnerStatus:false,
        // 合伙人在职证明
        partnerOnJobProofPath:'',
        // 数值检查
        checkValue: false,
        isRegisted: false
      };
    },
    computed: {
      enterRegCach() {
        const {
          realName,
          sex,
          idCard,
          email,
          phoneNumber,
          GMList,
          GMIdx,
          enterpriseInfo,
          certInfo
        } = this
        const cachData = {
          realName,
          sex,
          idCard,
          email,
          phoneNumber,
          GMList,
          GMIdx,
          enterpriseInfo,
          certInfo
        }
        return cachData
      }
    },
    onLoad() {
      this.initQiniu()
      this.getGMList()
      Promise.all([
      	this.$store.dispatch('common/get_business_list'),
      	this.$store.dispatch('common/get_post_list'),
      	this.$store.dispatch('common/get_place_list'),
      ])
      // 如果存在缓存数据 恢复到本地
      if(uni.getStorageSync('enterRegCach')) {
        let cachData = uni.getStorageSync('enterRegCach')
        for(let key in cachData) {
          this[key] = cachData[key]
        }
      }
    },
    beforeDestroy() {
      if(!this.isRegisted) {
        uni.setStorageSync('enterRegCach',this.enterRegCach)
      }
    },
    onHide() {
      if(!this.isRegisted) {
        uni.setStorageSync('enterRegCach',this.enterRegCach)
      }
    },
    methods: {
      //初始化七牛云上传接口
      initQiniu() {
        qiniuUploader.getQiniuToken(function(uptoken) {
          let options = {
            //bucket所在区域，这里是华北区。ECN, SCN, NCN, NA, ASG，分别对应七牛云的：华东，华南，华北，北美，新加坡 5 个区域
            region: 'ECN',
            domain: 'https://qiniu.chinardr.net',
            uptoken: uptoken,
            shouldUseQiniuFileName: false
          };
          //将七牛云相关配置初始化进本sdk
          qiniuUploader.init(options);
        }, baseURL + 'applet/upload/getQiniuUploadToken')
      },
      // 获取规模列表
      getGMList() {
        get_companyGM_list()
        .then(res => {
          this.GMList = res
        })
        .catch(err => {
         //console.log(err);
        })
      },
      // 获取选中规模数据
      GMchange(e) {
        // console.log(e.detail.value);
        this.GMIdx = e.detail.value
        this.enterpriseInfo.scale = this.GMList[this.GMIdx].name
        this.enterpriseInfo.scaleId = this.GMList[this.GMIdx].id
      },
      // 更改性别
      radioChange(evt) {
        this.sex = evt.detail.value;
      },
      // 获取手机号码
      getPhoneNumber(e) {
      	const {
					code,
					errMsg
				} = e.detail
      	//console.log('获取手机号', e)
      	if (errMsg === 'getPhoneNumber:ok') {
      		wxauth.checkToken().then(() => {
      			this.loadingPhone = true
      			get_wxAuth_getPhoneNumber({
							code
      			})
            .then(res => {
      				const {
      					phoneNumber
      				} = res
      				uni.setStorageSync('phoneNumber', phoneNumber)
      				this.phoneNumber = phoneNumber
      			})
            .catch(err => {
              uni.setStorageSync('token',null)
              wxauth.checkToken().then(() => {
                get_wxAuth_getPhoneNumber({
									code
                })
                .then(res => {
                	const {
                		phoneNumber
                	} = res
                	uni.setStorageSync('phoneNumber', phoneNumber)
                	this.phoneNumber = phoneNumber
                })
              })
            })
            .finally(() => {
      				this.loadingPhone = false
      			})
      		})
      	}
      },

      // 所属行业选择
      toBusiness() {
        const url = "/util_pages/business?single=true";
        uni.navigateTo({
        	url,
        	//  为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
        	events: {
        		postBusinessData: (res) => {
        			this.enterpriseInfo.industry = res.data.name
              this.enterpriseInfo.industryId = res.data.id
        		},
        	},
        	fail(err) {
        		console.log(err)
        	}
        });
      },
      // 所在地选择
      toWorkPlace() {
      	const url = "/util_pages/place_list";
      	uni.navigateTo({
      		url,
      		//为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
      		events: {
      			postPlaceData: (res) => {
      				this.enterpriseInfo.addressArea = res.data.name;
              this.enterpriseInfo.addressAreaId = res.data.id
      			},
      		},
      	});
      },
      // 创建人职位
      toPosts() {
      	const url = "/util_pages/posts?single=true";
      	uni.navigateTo({
      		url,
      		events: {
      			postPostsData: (res) => {
              this.certInfo.position = res.data.name
              this.certInfo.positionId = res.data.id
      			},
      		},
      		fail(err) {
      			console.log(err)
      		}
      	});
      },
      // 上传营业执照
      uploadLic() {
        this.loadingUpload1 = true
        this.choosePic(1)
        .then(res => {
         //console.log(res);
          this.certInfo.businessLicPath = res.fileURL
        })
        .catch(err => {
         //console.log(err);
        })
        .finally(()=> {
          this.loadingUpload1 = false
          this.progress1 = null
        })
      },
      // 公司头像上传
      uploadAvatar() {
        this.loadingUpload2 = true
        this.choosePic(2)
        .then(res => {
          this.enterpriseInfo.avatar = res.fileURL
        })
        .catch(err => {
         //console.log(err);
        })
        .finally(()=> {
          this.loadingUpload2 = false
          this.progress2 = null
        })
      },
      // 合伙人在职证明
      uploadpartner() {
        this.loadingUpload3 = true
        this.choosePic(3)
        .then(res => {
          this.partnerOnJobProofPath = res.fileURL
        })
        .catch(err => {
         //console.log(err);
        })
        .finally(()=> {
          this.loadingUpload3 = false
          this.progress3 = null
        })
      },
      // 选择目标文件
      choosePic(index) {
        return new Promise((resolve,reject) => {
          uni.chooseImage({
            count: 1,
            success: (e) => {
              uni.showLoading({
                mask:true,
                title:'上传中...'
              })
              // console.log(e.tempFilePaths)
              let userid = uni.getStorageSync('userid');
              let _uploadFileNameKey = "enter_" + userid + "_" + dayjs().format('YYYYMMDDHHmmss');
              let suffix = e.tempFilePaths[0].split('.')[1]
              qiniuUploader.upload(
                e.tempFilePaths[0],
                (res) => {
                  resolve(res)
                  uni.hideLoading()
                },
                (err) => {
                 //console.log(err);
                  reject(err)
                  uni.hideLoading()
                }, {
                  key: _uploadFileNameKey + '.' + (suffix || 'jpg')
                },
                (progress) => {
                  this['progress'+index] = progress.progress
                }
              )
            },
            fail: (err) => {
              reject(err)
            }
          })
        })

      },
      // 提交创建信息
      async submit() {
        const query = await new Promise((resolve,reject) => {
          wx.createSelectorQuery()
            .select('#form') // 在 WXML 中填入的 id
            .fields({
              node: true,
              size: true,
            })
            .exec(res => {
              resolve(res)
            })
        })
        let {
          enterpriseInfo,
          certInfo,
          realName,
          sex,
          idCard,
          email,
          phoneNumber,
          partnerStatus,
          partnerOnJobProofPath
        } = this
        let infoCheck = []
        // 校验个人基本信息
        infoCheck.push(realName,sex,idCard,phoneNumber,email)
        if(infoCheck.indexOf('')!=-1) {
          this.checkValue = true
          uni.pageScrollTo({
            scrollTop:'0',
            duration:500
          })
          return this.toast('请完善个人信息！')
        }
        // 校验企业信息
        infoCheck.push(...Object.values(enterpriseInfo))
        if(infoCheck.indexOf('')!=-1) {
          this.checkValue = true
          uni.pageScrollTo({
            scrollTop:query[0].height * 0.30,
            duration:500
          })
          return this.toast('请完善企业信息！')
        }

        if(!isCardRule.test(idCard)) {
          return this.toast('身份证号填写有误！')
        }
        //let emailReg = new RegExp('^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$')
        if(!this.validateEmail(email)) {
          return this.toast('邮箱地址填写有误！')
        }
        if(enterpriseInfo.businessLicCreditCode && !unifiedCreditRule.test(enterpriseInfo.businessLicCreditCode)) {
          return this.toast('企业信用代码填写有误！')
        }
        if(partnerStatus && !partnerOnJobProofPath) {
          return this.toast('合伙人需要上传在职证明！')
        }
        let list = [realName,email,enterpriseInfo.enterpriseName,enterpriseInfo.businessLicEnterpriseName]
        let resList = await Promise.all(
          list.map(item => {
            return this.sensitiveDetection(item)
          })
        )
        if(resList.indexOf(false) != -1) {
          return
        }
        let params ={
          ...enterpriseInfo,
          ...certInfo,
          realName,
          sex,
          idCard,
          email
        }
        if(partnerStatus && partnerOnJobProofPath) {
          params.partnerOnJobProofPath = partnerOnJobProofPath
        }
        return uni.showModal({
          content:partnerStatus ? `确认创建${enterpriseInfo.enterpriseName}并申请成为合伙人?` :
            `确认创建${enterpriseInfo.enterpriseName}?`,
           success: (e) => {
             if(e.confirm) {
               create_enterprise_fast(params)
               .then(res => {
                 try{
                   this.$store.state.user.authInfo.careerAuth = true
                 }catch(e){}
                 this.isRegisted = true
                 uni.removeStorageSync('enterRegCach')
                 this.subToast(res)
               })
               .catch(err => {
                //console.log(err);
               })
             }
           }
        })
      },
      subToast(e) {
        uni.showModal({
          title:'创建企业成功',
          content: '恭喜您创建企业成功！，是否前往发布职位？',
          cancelText:'暂不前往',
          confirmText:'前往发布',
          success: (res) => {
            if(res.confirm) {
              this.$store.dispatch('user/get_userCardInfo').then(() => {
                if(e.enterpriseId) {
                  uni.redirectTo({
                    url:`/me-pages/push-job`
                  })
                }
              })
            }else {
              this.sub_wx_mpMsg()
              .catch(() => {
                const pages = getCurrentPages()
                let page = pages[pages.length - 2]
                // 匹配到人才注册中转时注册结束返回注册前流程
                if(page.route.indexOf('personal-register') != -1) {
                  uni.navigateBack({
                    delta:2
                  })
                }else {
                  // 继续注册流程
                  uni.navigateBack({
                    delta:1
                  })
                }
                // uni.switchTab({
                // 	url:'/tabBar/me/index'
                // })
              })
            }
          }
        })
      }
    }
  }
</script>

<style lang="scss">
  .enterprise-register {
    min-height: 100vh;
    background: #f1f1f1;
    padding-bottom: 126.81rpx;
    .attest-detail {
    	padding: 0 28.98rpx;
    	.title {
    		line-height: 45.28rpx;
    		font-size: 18px;
    		font-weight: bold;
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
          box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
    			margin-top: 38.04rpx;

    			.card {
    				padding: 15px 0;
    				border-bottom: 1px solid #ececec;
            &.noValue {
              border-bottom: 1px solid #BD2C00;
            }
    			}

    			.label {
    				width: 197.46rpx;
    				font-size: 13px;
    				line-height: 18px;
    				font-weight: 600;
    				color: #4a4a4a;
    			}
          .label::after {
            content: '*';
            color: #BD2C00;
          }

    			.info {
    				width: 391.3rpx;

    				textarea {
    					width: 100%;
    					line-height: 18px;
    					font-size: 13px;
    					// text-align: right;
    				}

            input,text {
            	width: 100%;
            	line-height: 18px;
            	font-size: 13px;
            }
            .phone {
              height: 63rpx;
              width: 150rpx;
              line-height: 63rpx;
              padding: 0;
              margin-right: 9.05rpx;
              font-size: 12px;
              color: #fff;
              background-color: $rdr-color-talents;
            }
            button::after {
              border: none;
            }
            .value {
            	color: #7b7b7b;
            	display: inline-block;
            	width: 100%;
            	&.checked {
            		color: #333333;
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
    	}
      .showPartner {
        animation: showPartner 0.5s linear;
        @keyframes showPartner{
          0% {
            opacity:0;
            transform: translate(-260px);
          }
          100% {
            opacity: 1;
            transform: translate(0px);
          }
        }
      }
      .partner {
        width: 100%;
        font-size: 18px;
        font-weight: bold;
        margin: 20px 0;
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
      & :nth-child(6){
        .form-con .card .label:after{
          content: '';
        }
      }
    }
  }
</style>
