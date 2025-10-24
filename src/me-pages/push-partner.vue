/*
 * @Description: 	发布合伙人招募
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="join-company">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="发布招募合伙人"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="join">
			<view class="title"> 发布招募合伙人内容或查看已发布招募的合伙人 </view>
			<view class="form-con">
				<view class="flex card">
					<view class="label"> 发布新招募合伙人 </view>
					<view class="info flex center-v" @tap="toAdd">
						<input v-model="desc" disabled></input>
						<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
					</view>
				</view>
  
  
				<view class="flex card">
					<view class="label"> 查看已发布招募合伙人 </view>	
					<view class="info flex center-v" @tap="toSearchList">
						<input v-model="desc" disabled :placeholder="`查看已发布招募合伙人`"></input>
						<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
					</view>
				</view>
			</view>



		</view>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
	export default {
		data() {
			return {
				enterpriseId: null // 企业id
			}
		},
		onShow() {
			this.$store.dispatch('user/get_userCenterInfo') // 个人中心数据
		},
		onLoad({
			enterpriseId
		}) {
			this.enterpriseId = enterpriseId  // 获取传入的企业id
		},
		computed: {
			...mapState({
				role: (state) => state.user.role, // 用户角色
				userCenterInfo: state => state.user.userCenterInfo  // 获取个人中心数据
			})
		},
		methods: {
			// 前往编辑合伙人
			toSearchList() {
				const {
					enterpriseId
				} = this
				// 已审核状态跳转详情
				if (this.userCenterInfo.myOptions.partnerApproveStatus === 0) {
					uni.navigateTo({
						url: '/company-pages/edit-partner?enterpriseId=' + enterpriseId
					})
				}else{
					uni.showToast({
						icon:"none",
						title:"合伙人审核认证中"
					})
				}
				
			},
			// 发布合伙人招募
			toAdd() {
				const {
					enterpriseId
				} = this
				// 已审核状态跳转详情
				if (this.userCenterInfo.myOptions.partnerApproveStatus === 0) {
					uni.navigateTo({
						url: '/company-pages/post-partner?enterpriseId=' + enterpriseId
					})
				}else{
					uni.showToast({
						icon:"none",
						title:"合伙人审核认证中"
					})
				}
				
			}
		}
	}
</script>

<style lang="scss">
	.join-company {
		min-height: 100vh;
		background: #f1f1f1;
		padding-bottom: 126.81rpx;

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

				.info {
					width: 391.3rpx;
					height: 20px;

					input {
						width: 100%;
						font-size: 13px;
						text-align: right;
						display: block;
					}

					uni-icons {
						height: 20px;
					}
				}
			}
		}

	}
</style>
