/*
 * @Description: 	企业基本信息填写
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="join-company">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="基本信息"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="join">
			<view class="form-con">
				<view class="flex card">
					<view class="label"> 品牌LOGO </view>
					<view class="info flex center-v">
						<bg-view>
							<button @tap="chooseAvatar(1)" :loading="loadingUpload1">
								{{loadingUpload1 ? progress1 + '%' : '更换头像'}}
							</button>
						</bg-view>
					</view>
				</view>
				<view class="img-box flex center" v-if="imgfile">
					<image :src="imgfile" mode="aspectFill"></image>
				</view>
			</view>
		</view>

		<view class="join">
			<view class="form-con">
				<view class="flex card">
					<view class="label"> 背景封面 </view>
					<view class="info flex center-v">
						<bg-view>
							<button @tap="chooseAvatar(2)" :loading="loadingUpload2">
								{{loadingUpload2 ? progress2 + '%' : '更换背景'}}
							</button>
						</bg-view>
					</view>
				</view>
				<view class="img1-box flex center" v-if="bgcimgfile">
					<image :src="bgcimgfile" mode=""></image>
				</view>
			</view>
		</view>

		<view class="join">
			<view class="title"> 基本信息设置 </view>
			<view class="form-con">
				<view class="flex card">
					<view class="label">
						<text class="label">公司全称</text>
						<text class="required">*</text>
					</view>
					<view class="info flex center-v">
						<text class="input-text">{{getMyCardInfo().businessLicEnterpriseName}}</text>
					</view>
				</view>
				<view class="flex card">
					<view class="label">
						<text class="label">公司简称</text>
						<text class="required">*</text>
					</view>
					<view class="info flex center-v">
						<input v-model="enterpriseShortName" placeholder="请填写"></input>
						<!-- <uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons> -->
					</view>
				</view>
				<view class="flex card">
					<view class="label">
						<text class="label">工作时间</text>
						<text class="required">*</text>
						</view>
					<view class="worktime">
						<view class="time flex between">
							<view class="flex between" style="width: 80%;font-size: 13px;">
								<picker mode="time" @change="changeStart">
									<view class=" flex center-v ">
										<text :class="[starttime ? 'checked' : '', 'value text-ellipsis']">
											{{starttime || '请选择'}}
										</text>
									</view>
								</picker>
								-
								<picker mode="time" @change="changeEnd">
									<view class="flex center-v ">
										<text :class="[endtime ? 'checked' : '', 'value text-ellipsis']">
											{{endtime || '请选择'}}
										</text>
									</view>
								</picker>
							</view>
							<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
						</view>
						<picker @change="changeWeekday" :range="weekdayList" range-key="name"
							style="margin-top: 18.11rpx;">
							<view class="info flex center-v between">
								<text :class="[weekday.name ? 'checked' : '', 'value text-ellipsis']">
									{{weekday.name || '请选择'}}
								</text>
								<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
							</view>
						</picker>
					</view>
				</view>
				<view class="flex card">
					<view class="label">
						<text class="label">公司福利</text>
						<text class="required">*</text>
					</view>
					<view class="info flex center-v" @tap="towelfare">
						<input placeholder="请选择" disabled  :value="welfare.map(item => item.value).join(',')"></input>
						<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
					</view>
				</view>
				<view class="flex card">
					<view class="label">
						<text class="label">公司地址</text>
						<text class="required">*</text>
					</view>
					<view class="info flex center-v">
						<input v-model="location" placeholder="请填写"></input>
					</view>
				</view>
				<view class="flex card" style="min-height: 217.39rpx;position: relative">
					<view :class="[sysInfo() != -1 ? 'iosLable' : '' , 'label']">
						<text class="label">公司简介</text>
						<text class="required">*</text>
					</view>
					<view class="info">
						<textarea v-model="desc" @input="fondedCount" value="" maxlength="500" placeholder="请填写"
							auto-height/>
					</view>
					<text
						style="position: absolute;bottom: 2px;right: 2px; font-size: 10px;color: #5A5A5A;">{{count}}/500</text>
				</view>
			</view>
		</view>
		<view class="flex center">
			<view class="submit-box">
				<bg-view>
					<button :disabled="disabled" @tap="submit">保存</button>
				</bg-view>
			</view>
		</view>

	</view>
</template>

<script>
	import {
		baseURL
	} from '@/utils/const.js';
	import {
		applet_pplParameter_list,
	} from '@/api/common/index.js'
	import {
		applet_enterprise_saveEnterpriseExtInfo,
		applet_enterprise_getEnterpriseExtInfo
	} from '@/api/enterprise/index.js'
  import qiniuUploader from '@/utils/qiniuUploader.js'
  import dayjs from 'dayjs';
	export default {
		data() {
			return {
				// 敏感词检测控制
				stop:true,
				// loading控制
				loadingUpload1: false,
        progress1:0,
        loadingUpload2: false,
        progress2:0,
				// 头像路径
				imgfile: '',
				// 公司主页背景
				bgcimgfile: '',
				// 上班时间
				starttime: '',
				endtime: '',
				// 单双休
				weekdayList: [],
				weekday: '',
				// 企业名称
				enterpriseShortName: '',
				// 简介
				desc: '',
				// 简介总字数
				count: '0',
				// 公司地址
				location: '',
				// 福利列表
				welfare:[]
			};
		},
		computed: {
			disabled() {
				const params = {
					enterpriseId: this.getMyCardInfo().activeEnterpriseId ? this.getMyCardInfo().activeEnterpriseId : uni.getStorageSync('enterpriseId'),
					enterpriseShortName: this.enterpriseShortName,
					avatar: this.imgfile,
					backImage: this.bgcimgfile,
					workTime: [this.starttime,this.endtime],
					// 休息日
					restType: this.weekday,
					// 福利
					welfare: this.welfare,
					address: this.location,
					profile:this.desc
				}
				// debugger;
				for(var key in params) {
					if(!params[key]) {
						return true;
					}
				}
				return false
			},
		},
		onLoad() {
      // 初始化七牛上传服务
      qiniuUploader.initQiniu(baseURL);
			// 获取数据供页面加载回显
			this.getweekdayList()
			this.getpageData()
		},
		methods: {
			sysInfo() {
				let sys
				uni.getSystemInfo({
					success:(res)=> {
						sys = res.system
					}
				})
				return sys.indexOf('iOS')
			},
			// 获取已填写数据回显
			getpageData() {
				// let roleInfo = uni.getStorageSync('roleInfo')
				const params = {
					enterpriseId: this.getMyCardInfo().activeEnterpriseId ? this.getMyCardInfo().activeEnterpriseId : uni.getStorageSync('enterpriseId')
				}
				return applet_enterprise_getEnterpriseExtInfo(params).then(res => {
				  if(res){
            this.enterpriseShortName = res.enterpriseShortName
            this.imgfile=res.avatar
            this.bgcimgfile= res.backImage
            this.starttime = res.workTime[0]
            this.endtime = res.workTime[1]
            // 休息日
            this.weekday=res.restType
            // 福利
            this.welfare = res.welfare
            this.location= res.address
            this.desc = res.profile
            this.count = res.profile.length
          }
				})
			},
			// 选择上传头像，背景图片
			chooseAvatar(type) {
        this.choosePic(type)
        .then(res => {
          if(type == 1) {
            this.imgfile = res.fileURL
          }else {
            this.bgcimgfile = res.fileURL
          }
          this.toast('上传成功')
        })
        .catch(err => {
         //console.log(err);
          this.toast('上传失败')
        })
        .finally(()=> {
          this['progress'+type] = 0
          this['loadingUpload' + type] = false
        })
			},
      // 选择目标文件并上传
      choosePic(type) {
        this['loadingUpload'+type] = true
        return new Promise((resolve,reject) => {
          uni.chooseImage({
            count: 1,
            success: (e) => {
              uni.showLoading({
                mask:true,
                title:'上传中...'
              })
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
                 console.log(err);
                  reject(err)
                  uni.hideLoading()
                }, {
                  key: _uploadFileNameKey + '.' + (suffix || 'jpg')
                },
                (progress) => {
                  this['progress'+type] = progress.progress
                }
              )
            },
            fail: (err) => {
              reject(err)
            }
          })
        })
      },



			// 获取单双休数据填充picker
			getweekdayList() {
				const params = {
					type: 'rest_type'
				}
				return applet_pplParameter_list(params).then(res => {
					this.weekdayList = res
					console.log(res)
				})
			},
			// 工作日选择
			changeWeekday(e) {
				// this.index = e.target.value
				const index = e.target.value
				this.weekday = this.weekdayList[index]
			},
			// 上班时间选择
			changeStart(e) {
				console.log(e)
				this.starttime = e.target.value
			},
			changeEnd(e) {
				this.endtime = e.target.value
			},
			// 选择福利
			towelfare() {
				// const {welfare} = this
				uni.setStorageSync('checkwelfareList',JSON.stringify(this.welfare))
				const url = "/util_pages/share-page";
				uni.navigateTo({
					url,
					events: {
						// 获取上个页面选的福利数据回显
						postBusinessData: (res) => {
							this.welfare = res.data;
						},
					},
					fail(err) {
						console.log(err)
					}
				});
			},
			// 输入框字数显示
			fondedCount(e) {
				this.count = e.detail.cursor
			},
			/*
			提交更改
			 @params {
				 enterpriseId: 企业id
				 enterpriseShortName: 公司简称
				 avatar: 头像
				 backImage: 公司主页背景图片
				 workTime: 功能工作时间
				 restType: 休息日
				 welfare: 福利列表
				 address: 公司地址
				 profile:	企业简介
			 }
			 */
			async submit() {
				uni.showLoading({
					title:'请稍候'
				})
				let roleInfo = uni.getStorageSync('roleInfo')
				const params = {
					enterpriseId: this.getMyCardInfo().activeEnterpriseId ? this.getMyCardInfo().activeEnterpriseId : uni.getStorageSync('enterpriseId'),
					enterpriseShortName: this.enterpriseShortName,
					avatar: this.imgfile,
					backImage: this.bgcimgfile,
					workTime: [this.starttime,this.endtime],
					// 休息日
					restType: this.weekday,
					// 福利
					welfare: this.welfare,
					address: this.location,
					profile:this.desc
				}
				// debugger;
				for(var key in params) {
					if(!params[key]) {
						this.toast('请检查企业所有信息是否完整填写');
						return;
					}
				}
				// if(!this.enterpriseShortName || !this.desc || !this.location){
				// 	// this.toast('必填项需要填写');
				// 	return;
				// }
				const msg = [this.enterpriseShortName,this.desc,this.location]
				const msgs= msg.join("")
				await this.sensitiveDetection(msgs).then(res =>{
					this.stop = res
				} )
				 if(!this.stop){
				    return false;
				 }
				return applet_enterprise_saveEnterpriseExtInfo(params).then(res => {
					//console.log(res)
					uni.hideLoading()
					uni.showToast({
						title: '保存成功',
						icon: 'none'
					})
					setTimeout(()=> {
						this.back()
					},500)
				}).catch(errMsg => {
					uni.hideLoading()
					uni.showToast({
						title: `保存失败,${errMsg.msg}`,
						icon: 'none'
					})
				})
			}
		}
	}
</script>

<style lang="scss">
	.textplaceholder {
		color: #9B9B9B;
		position: absolute;
		left: 0;
		top: 2.05rpx;
		padding: 0;
		margin: 0;
		text-align: center;
		font-size: 13px;
	}
	.join-company {
		min-height: 100vh;
		background: #f1f1f1;
		.input-text{
			color: #4a4a4a;
			font-size: 13px;
			text-align: left;
		}

		.join {
			padding: 0 28.98rpx;

			.title {
				line-height: 45.28rpx;
				font-size: 18px;
				font-weight: bold;
				margin: 0 0 30.79rpx;
				padding-top: 41.66rpx;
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
					line-height: 19px;
					font-weight: bold;
					color: #4a4a4a;
				}
				.iosLable {
					width: 190rpx;
					margin-top: 10.24rpx;
				}
				.required {
					color: red;
					padding-top: 7.24rpx;
				}
				.worktime{
					.time,.info {
						.value {
							font-size: 13px;
							color: #9b9b9b;
							&.checked {
								color: #000000;
							}
						}
					}
				}
				.info {
					width: 391.3rpx;
					position: relative;
					input,
					textarea {
						width: 100%;
						font-size: 13px;
						// line-height: 32.6rpx;
						display: block;
					}

					.value {
						font-size: 13px;
						color: #9b9b9b;
					}

					uni-icons {
						height: 20px;
					}

					button {
						width: 119px;
						height: 30px;
						font-size: 13px;
					}
				}

				.img-box {
					margin-top: 36.23rpx;

					image {
						width: 181.15rpx;
						height: 181.15rpx;
						border-radius: 50%;
					}
				}

        .img1-box {
        	margin-top: 36.23rpx;

        	image {
        		width: 100%;
        	}
        }
			}
		}
		.submit-box {
			width: 471.01rpx;
			margin: 151.15rpx auto 72.46rpx;
			border-radius: 36.23rpx;
			overflow: hidden;

			button {
				line-height: 72.46rpx;
				font-size: 16px;
				font-weight: 500;
			}
		}
	}
</style>
