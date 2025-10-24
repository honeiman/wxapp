/*
 * @Description: 	企业名片设置
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="join-company">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="企业管理"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="join">
			<view class="title"> 管理企业相关内容 </view>
			<view class="form-con" v-if="isEnterpriseAdmin">
        <view class="flex card"  v-if="isEnterpriseFounder && !isEnterpriseCerted">
        	<view class="label"> 企业认证资料修改  </view>
        	<view class="info flex center-v"  @tap="tobusinessdata">
        	 <text class="text-ellipsis">未认证状态企业可以修改</text>
        		<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
        	</view>
        </view>

				<view class="flex card">
					<view class="label"> 企业基本信息设置 </view>
					<view class="info flex center-v" @tap="tobusinessinfo">
						<input disabled placeholder="企业基本信息设置"></input>
						<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
					</view>
				</view>

				<view class="flex card" v-if="isEnterpriseFounder">
					<view class="label"> 企业管理员权限管理 </view>
					<view class="info flex center-v"  @tap="toAddManage">
						<!-- <input v-model="desc" disabled ></input> -->
            <text>{{ info.myOptions.activeEnterpriseAdminCount }}名管理员</text>
						<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
					</view>
				</view>

				<view class="flex card" v-if="isEnterpriseAdmin">
					<view class="label"> 企业招聘者审核 </view>
					<view class="info flex center-v"  @tap="toManageRecruiter">
						<text v-if="info.myOptions.activeEnterpriseApproveHrCount">
							<text class="round">
								{{ info.myOptions.activeEnterpriseApproveHrCount }}
							</text>
						</text>
            <input v-else disabled placeholder="企业招聘者审核管理"></input>
						<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
					</view>
				</view>

				<view class="flex card" v-if="isEnterpriseAdmin">
					<view class="label"> 企业视频审核 </view>
					<view class="info flex center-v"  @tap="toManageVideo">
						<text v-if="info.myOptions.activeEnterpriseApproveVideoCount">
							<text class="round">
								{{ info.myOptions.activeEnterpriseApproveVideoCount }}
							</text>
						</text>
            <input v-else disabled placeholder="企业视频审核管理"></input>
						<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
					</view>
				</view>

				<view class="flex card" v-if="isEnterpriseAdmin">
					<view class="label"> 企业点亮技能管理 </view>
					<view class="info flex center-v"  @tap="tobusinessskill">
						<input disabled placeholder="企业主页点亮技能管理"></input>
						<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
					</view>
				</view>

        <view class="flex card" v-if="isEnterpriseAdmin">
        	<view class="label"> 企业相册管理 </view>
        	<view class="info flex center-v"  @tap="toAlbums">
        		<input disabled placeholder="企业主页相册管理"></input>
        		<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
        	</view>
        </view>

        <view class="flex card" v-if="isEnterpriseAdmin">
        	<view class="label"> 企业视频隐私 </view>
        	<view class="info flex center-v"  @tap="toVideoSet">
        		<input disabled placeholder="企业视频隐私设置管理"></input>
        		<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
        	</view>
        </view>

        <view class="flex card" v-if="isEnterpriseFounder">
        	<view class="label"> 企业视频认领 </view>
        	<view class="info flex center-v"  @tap="toVideoTransfer">
        		<input disabled placeholder="创建者人才身份视频处理"></input>
        		<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
        	</view>
        </view>
        <view class="flex card" v-if="isEnterpriseAdmin">
        	<view class="label"> 企业附件管理 </view>
        	<view class="info flex center-v"  @tap="toAppendix">
        		<input disabled placeholder="企业主页附件管理"></input>
        		<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
        	</view>
        </view>
			</view>
		</view>
	</view>
</template>

<script>
  import store from "@/store";
  import { mapState } from "vuex";
  const {commit, state} = store;
	export default {
		data() {
			return {
				info: getApp().globalData.myUserInfo
			};
		},
    computed: {
      ...mapState({
        hasAuth: (state) => state.user.hasAuth, // 是否授权
        userInfo: (state) => state.user.userInfo, // 用户信息
        role: (state) => state.user.role, // 用户角色信息
        isEnterpriseFounder:  (state) => state.user.isEnterpriseFounder,
        isEnterpriseCerted:  (state) => state.user.isEnterpriseCerted,
        isEnterpriseAdmin:  (state) => state.user.isEnterpriseAdmin,
        isEnterpriseHr:  (state) => state.user.isEnterpriseHr,
      }),
    },
		methods: {
			// 前往企业基本信息填写
			tobusinessinfo() {
				uni.navigateTo({
					url:'business-basic-info'
				})
			},
			// 跳转管理招聘者
    toManageRecruiter() {
      let isEnterpriseEnabled = this.info.myOptions.isEnterpriseEnabled;
      if(!isEnterpriseEnabled){
        this.toast("企业功能已被禁用,请到客服中心联系客服处理");
        return;
      }
      const { activeEnterpriseId } = this.info.myCardInfo;
      uni.navigateTo({
        url:
          "/company-pages/manageHR?activeEnterpriseId=" + activeEnterpriseId || null,
      });
    },
		// 前往视频管理页面
    toManageVideo() {
      let isEnterpriseEnabled = this.info.myOptions.isEnterpriseEnabled;
      if(!isEnterpriseEnabled){
        this.toast("企业功能已被禁用,请到客服中心联系客服处理");
        return;
      }
      const { activeEnterpriseId } = this.info.myCardInfo;
      uni.navigateTo({
        url:
          "/company-pages/video-review?activeEnterpriseId=" +
          activeEnterpriseId || null,
      });
    },
		// 跳转到增加管理员传入企业id
    toAddManage() {
      let isEnterpriseEnabled = this.info.myOptions.isEnterpriseEnabled;
      if(!isEnterpriseEnabled){
        this.toast("企业功能已被禁用,请到客服中心联系客服处理");
        return;
      }
      const { activeEnterpriseId } = this.info.myCardInfo;
      uni.navigateTo({
        url:
          "/company-pages/admin-add?activeEnterpriseId=" + activeEnterpriseId ||
          null,
      });
    },
			// 前往企业点亮技能
			tobusinessskill() {
				uni.navigateTo({
					url:'business-skill'
				})
			},
      // 前往企业资料修改
      tobusinessdata() {
      	uni.navigateTo({
      		url:'/me-pages/create-company'
      	})
      },
      // 管理相册
      toAlbums() {
        let cardInfo = this.getMyCardInfo()
        uni.navigateTo({
          url:`/company-pages/bussiness-albums?enterpriseId=${cardInfo.enterpriseId}&userRoleForEnter=${JSON.stringify({isAdmin:true})}`,
        })
      },
      // 视频隐私设置
      toVideoSet() {
        let cardInfo = this.getMyCardInfo()
        uni.navigateTo({
          url:`/me-pages/shield-page/shield-video?enterpriseId=${cardInfo.enterpriseId}`
        })
      },
      toVideoTransfer() {
        uni.navigateTo({
          url:`/company-pages/videoAdoptForCreater`
        })
      },
      // 前往企业附件管理
      toAppendix() {
        let cardInfo = this.getMyCardInfo()
        uni.navigateTo({
          url:`/company-pages/business-appendix?enterpriseId=${cardInfo.enterpriseId}`
        })
      }
		}
	}
</script>

<style lang="scss">
.join-company {
		min-height: 100vh;
		background: #f1f1f1;
		.join {
			padding: 0 28.98rpx;

			.title {
			line-height: 45.28rpx;
			font-size:18px;

			font-weight: bold;
			margin: 0 0 30.79rpx;
			padding-top: 41.66rpx;
			}

			.form-con {
				width: 693.84rpx;
				height: auto;
				box-sizing: border-box;
			  padding: 36.23rpx 36.23rpx;
				border-radius: 9.05rpx;
				background-color: #ffffff;
				margin-top: 38.04rpx;
				.card {
					padding: 15px 0;
					border-bottom: 1px solid #ececec;
				}

				.label {
					width: 210rpx;
					font-size: 13px;

					line-height: 19px;
					font-weight: bold;
					color: #4a4a4a;
				}
				.info {
					width: 410rpx;
					height: 20px;
					input,text {
						width: 100%;
						font-size: 13px;
						text-align: right;
						display: block;
					}
					text.red {
						color: #d24630;
					}
					.round {
						display: inline-block;
						width: 36.23rpx;
						height: 36.23rpx;
						line-height: 36.23rpx;
						text-align: center;
						border-radius: 50%;
						background-color: #d24630;
						color: #fff;
					}
					uni-icons {
						height: 20px;
					}
				}

        .info text {
            width: 100%;
            line-height: 18px;
            color: #4a4a4a;
            font-size: 13px;
            text-align: right;
            -webkit-box-align: center;
            -webkit-align-items: center;
            align-items: center;
        }
        .text-ellipsis {
            -webkit-line-clamp: 1;
            -webkit-box-orient: vertical;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }
			}
		}

	}
</style>
