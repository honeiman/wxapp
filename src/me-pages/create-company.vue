/*
* @Description: 	公司创建step1页面
* @Version: 1.0.0
* 李松阳
*/
<template>
	<view class="create-company">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" :leftText="approveStatus == 1 ? '创建企业' : '修改企业'"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="create">
			<view class="title">  {{ approveStatus == 1 ? "Step 1:填写企业基本资料" : "Step 1:修改企业基本资料" }}   </view>
      <view class="title-tip">提示:<view class="_br"></view>1,一个账号只能创建一个创建企业,企业认证通过后账号会变为企业账号,无法切换为人才账号<view class="_br"></view>2,未认证状态时企业资料可以修改</view>
			<view class="form-con">
				<view class="flex card center-v">
					<view class="label"> 企业简称 </view>
					<view class="info flex center-v">
						<input v-model="enterpriseName" :disabled="approveStatus != 1" placeholder="请填写企业简称" placeholder-style="color:#cfcfcf;"  auto-height />
					</view>
				</view>

				<view class="flex card">
					<view class="label"> 所属行业 </view>
					<view class="info flex center-v" @tap="toBusiness">
						<text :class="[checkBusiness ? 'checked' : '', 'value text-ellipsis']">
							{{checkBusiness ? checkBusiness.value : '请选择'}}
						</text>
						<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
					</view>
				</view>

				<view class="flex card">
					<view class="label"> 员工规模 </view>
					<picker @change="companyGMchange" :value="GMIdx" :range="GMList" range-key="name">
						<view class="info flex center-v between">
							<text :class="[GM ? 'checked' : '', 'value']">{{GM ? GM.name : "请选择" }}</text>
							<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
						</view>
					</picker>
				</view>

				<view class="flex card">
					<view class="label"> 所在地区 </view>
					<view class="info flex center-v" @tap="toWorkPlace">
						<text :class="[workPlace ? 'checked' : '', 'value text-ellipsis']">{{workPlace ? workPlace.name : "请选择"}}</text>
						<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
					</view>
				</view>

				<view class="flex card">
					<view class="label"> 创建人职务 </view>
					<view class="info flex center-v" @tap="toDQPosts">
						<text :class="[checkDQPosts ? 'checked' : '', 'value text-ellipsis']">
							{{checkDQPosts ? checkDQPosts.name : '请选择'}}
						</text>
						<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
					</view>
				</view>

				<view class="submit-box">
					<bg-view>
						<button @tap="submit" :class="[{'disabled-button': disabled}]" :loading="loading">{{ approveStatus == 1 ? "提交并前往企业认证" : "修改并前往企业认证"}}</button>
					</bg-view>
				</view>
			</view>
      <uni-popup ref="popup" type="dialog">
        <uni-popup-dialog type="input" title="提示" :content="popupTitle" :duration="2000" :before-close="true"
          @close="closeConfirm" @confirm="popConfirm"></uni-popup-dialog>
      </uni-popup>
		</view>
	</view>
</template>

<script>

	import {
		get_companyGM_list
	} from "@/api/common";
	import {
		applet_enterprise_createEnterpriseStep1,
    applet_enterprise_editEnterpriseStep1,
		applet_enterprise_getDataByStep1
	} from "@/api/enterprise";
	import {
		mapState
	} from "vuex";
	export default {
		data() {
			return {
        popupTitle: "", //提示语
				stop:true,
        //企业名称
				enterpriseName: "",
        //企业id
        enterpriseId: "",
        //创建步骤
        approveStatus: 1,
				//所属行业
				checkBusiness: null,
				//意向工作地
				workPlace: null,
				// 公司规模数据
				GM: null,
        //公司规模的选中下标
				GMIdx: '',
        //公司规模的选择列表
				GMList: [],
				// 当前职位
				checkDQPosts: null,
				//提交按钮loading
				loading:false
			}
		},
		onLoad() {
		  //获取公司规模的数据列表
			this.companyGMchange()
      //向后台请求已有的公司创建数据
			applet_enterprise_getDataByStep1().then(res => {
				if(res && res.enterpriseName){
					const {
						addressArea,
						addressAreaId,
            enterpriseId,
						enterpriseName,
						industry,
						industryId,
						position,
						positionId,
						scale,
						scaleId,
            approveStatus
					} = res
          //拿到相应的数据，进行前端显示控制
					this.checkBusiness = {
						id:industryId,
						value:industry
					}
					this.enterpriseName = enterpriseName;
          this.enterpriseId = enterpriseId;
          this.approveStatus = approveStatus;
					this.workPlace = {
						id: addressAreaId,
						name: addressArea
					}
					this.GM = {
						id:scaleId,
						name:scale
					}
					this.checkDQPosts = {
						id:positionId,
						name:position
					}
				}
			})
		},
		onShow(){
      if(!this.isRealNameAuth){
        this.popupTitle = '创建企业前,需要先完成实名认证,是否前去认证';
        this.$refs.popup.open();
        return false;
      }
		},
		computed: {
			...mapState({
        //用户的角色
				role: (state) => state.user.role,
        isRealNameAuth: (state) => state.user.isRealNameAuth,
			}),
      //创建请求的参数控制，参数不符合要求时无法创建
			disabled() {
				const {
					enterpriseName,
					GM,
					checkBusiness,
					workPlace,
					checkDQPosts
				} = this
        //如果公司名称GM职位和选中投递有一个为空或false则返回true限制控制
				if(!enterpriseName || !GM || !checkBusiness || !workPlace || !checkDQPosts){
					return true
				}
				return false
			}

		},
		methods: {
		  //行业数据选择事件，跳转到相应的行业选择组件
			toBusiness() {
				// const {
				// 	checkBusinessList
				// } = this
				// 传值给下一个页面
				//uni.setStorageSync('checkBusinessList', JSON.stringify(checkBusinessList))
				const url = "/util_pages/business?single=true";
				uni.navigateTo({
					url,
					events: {
					  //传给选择组件的选择回调函数
						postBusinessData: (res) => {
							this.checkBusiness = res.data;
						},
					},
					fail(err) {
						console.log(err)
					}
				});
			},
      //工作地点选择事件，调转到相应的组件
			toWorkPlace() {
				const {
					workPlace
				} = this;
				// uni.setStorageSync('place', JSON.stringify(workPlace));
				const url = "/util_pages/place_list";
				uni.navigateTo({
					url,
					//为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
					events: {
						postPlaceData: (res) => {
							this.workPlace = res.data;
						},
					},
				});
			},
      //获取公司规模的选择列表
			companyGMchange(v) {
        if(this.GMList && this.GMList.length){
          if(v && v.detail){
            let {
              value
            } = v.detail
            this.GM = this.GMList[Number(value)]
          }
        }
        else{
          get_companyGM_list().then((res) => {
            //改变公司规模列表的值
          	this.GMList = res
            if(v && v.detail){
              let {
                value
              } = v.detail
              this.GM = this.GMList[Number(value)]
            }
          })
        }


			},
			toDQPosts() {
				// const {
				// 	checkDQPostsList
				// } = this
				// uni.setStorageSync('checkPostsList', JSON.stringify(checkDQPostsList))
				const url = "/util_pages/posts?single=true";
				//跳转到post页面
				uni.navigateTo({
					url,
					events: {
						postPostsData: (res) => {
							this.checkDQPosts = res.data;
						},
					},
					fail(err) {
						console.log(err)
					}
				});
			},
      //提交创建的点击事件
			async submit() {

				/**
				 * enterpriseName
				 * industry
				 * industryId
				 * scale
				 * scaleId
				 * addressArea
				 * addressAreaId
				 * position
				 * positionId
				 */


        if(!this.isRealNameAuth){
          uni.showToast({
            icon: "none",
            title: "创建企业前,需要先完成实名认证",
          });
          return false;
        }

				let {
					enterpriseName,
          enterpriseId,
					GM,
					checkBusiness,
					workPlace,
					checkDQPosts
				} = this

        enterpriseName = this.trimString(enterpriseName);
        if(!enterpriseName){
          uni.showToast({
            icon: "none",
            title: "企业名称需要填写",
          });
          return false;
        }

        if(!checkBusiness || !checkBusiness.value){
          uni.showToast({
            icon: "none",
            title: "所属行业需要选择",
          });
          return false;
        }

        if(!GM || !GM.name){
          uni.showToast({
            icon: "none",
            title: "员工规模需要选择",
          });
          return false;
        }

        if(!workPlace || !workPlace.name){
          uni.showToast({
            icon: "none",
            title: "所在地区需要选择",
          });
          return false;
        }

        if(!checkDQPosts || !checkDQPosts.name){
          uni.showToast({
            icon: "none",
            title: "创建人职务需要选择",
          });
          return false;
        }



        this.loading = true
				const params = {
					enterpriseName: enterpriseName,
          enterpriseId: enterpriseId,
					industry: checkBusiness.value,
					industryId: checkBusiness.id,
					scale: GM.name,
					scaleId: GM.id,
					addressArea: workPlace.name,
					addressAreaId: workPlace.id,
					position: checkDQPosts.name,
					positionId: checkDQPosts.id
				}
				const msg = enterpriseName
        //检测敏感词
				await this.sensitiveDetection(msg).then(res =>{
					this.stop = res
				} )
        //如果有敏感词则返回
				 if(!this.stop){
					this.loading = false;
				    return false;
				 }

         //创建状态
         if(this.approveStatus == 1){
           //向后台发送创建企业的请求并跳转下一页
           applet_enterprise_createEnterpriseStep1(params).then(res => {
           	uni.navigateTo({
           		url: '/me-pages/create-attest'
           	})
           }).finally(() => this.loading = false)
         }
         else{
           //已创建非认证状态,可以编辑
           //向后台发送创建企业的请求并跳转下一页
           applet_enterprise_editEnterpriseStep1(params).then(res => {
           	uni.navigateTo({
           		url: '/me-pages/create-attest'
           	})
           }).finally(() => this.loading = false)
         }
			},
      //完善职位信息弹窗
      popConfirm() {
        const url = '/me-pages/identification';
        uni.navigateTo({
          url,
          success: () => {
            this.closeConfirm();
          },
        });
      },
      closeConfirm() {
        // 弹窗关闭
        this.$refs.popup.close();
      }
		}
	}
</script>

<style lang="scss">
	.create-company {
		min-height: 100vh;
		background: #f1f1f1;
		padding-bottom: 126.81rpx;

		.create {
			padding: 0 28.98rpx;

			.title {
				line-height: 45.28rpx;
				font-size: 18px;

				font-weight: bold;
				margin: 0 0 30.79rpx;
				padding-top: 41.66rpx;
			}

      .title-tip{
        line-height: 45.28rpx;
        padding: 20rpx 10rpx;
        font-size: 12px;
        color: #737373;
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
					font-weight: bold;
					color: #4a4a4a;
				}

				.info {
					width: 391.3rpx;

					input {
						width: 100%;
						line-height: 18px;
						font-size: 13px;
						// text-align: right;
					}

					text {
						width: 100%;
						line-height: 18px;
						font-size: 13px;
						// text-align: right;
					}

					.value {
						color: #cfcfcf;
						display: inline-block;
						width: 55vw;
						&.checked {
							color: #333333;
						}
					}
				}

				.submit-box {
					width: 471.01rpx;
					margin: 217.39rpx auto 0;
					border-radius: 36.23rpx;
					overflow: hidden;

					button {
						line-height: 72.46rpx;
						font-size: 16px;
						font-weight: bold;
					}

          .disabled-button{
            opacity: 0.5;
          }
				}
			}
		}

	}
</style>
