/*
 * @Description: 	发布职位
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="join-company">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" :leftText="role == 'talents'?'职位推荐':'发布职位'"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="join">
			<view class="title"> {{role == "talents" ? '发布推荐职位或查看已推荐职位' : '发布新职位或查看已发布职位'}} </view>
			<view class="form-con">
				<view class="flex card">
					<view class="label"> {{role == "talents" ? '发布推荐职位' : '发布新职位'}} </view>
					<view class="info flex center-v" @tap="postJob">
						<input v-model="desc" disabled></input>
						<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
					</view>
				</view>

				<view class="flex card">
					<view class="label"> {{role == "talents" ? '查看已推荐职位' : '查看已发布职位'}} </view>
					<view class="info flex center-v" @tap="catJobs" v-if="role == 'talents'">
						<input v-model="desc" disabled :placeholder="`已推荐${userCenterInfo.myOptions.userRecommendJdAllCount || 0}个职位`"></input>
						<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
					</view>
					<view class="info flex center-v" @tap="catJobs" v-if="role != 'talents'">
						<input v-model="desc" disabled :placeholder="`已发布${userCenterInfo.myOptions.hrEnterpriseJdAllCount || 0}个职位`"></input>
						<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
					</view>
				</view>

				<view class="flex card" v-if="role != 'talents'">
					<view class="label"> {{"企业HR邮箱"}} </view>
					<view class="info flex center-v" @tap="HREmail">
						<input v-model="desc" disabled :placeholder="email"></input>
						<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
					</view>
				</view>
			</view>



		</view>
	</view>
</template>

<script>
	import {
		getEnterpriseHrEmail
	} from '@/api/common'
	import {
		mapState
	} from 'vuex';
	export default {
		data() {
			return {
				enterpriseId:null, // 企业id
				email: ""  // 邮箱
			}
		},
		onShow(){ // 获取企业Hr邮箱
			this.$store.dispatch('user/get_userCenterInfo');
			return getEnterpriseHrEmail().then(res => {
				this.email = res.hrEmail;
				//console.log(this.email)
				this.enterpriseId = res.enterpriseId;
			})
		},
		onLoad({enterpriseId}) {
			//this.enterpriseId = enterpriseId  // 获取传入的企业id
		},
		computed: {
			...mapState({
				role: (state) => state.user.role,  // 用户角度
				userCenterInfo:state => state.user.userCenterInfo  // 个人中心数据
			})
		},
		methods: {
			// 前往发布职位并传入企业id
			postJob(){
				const {enterpriseId, email} = this
				uni.navigateTo({
					url: '/company-pages/post-job?enterpriseId='+enterpriseId+'&email='+email
				})
			},
			// 前往编辑职位并传入企业id
			catJobs(){
				const {enterpriseId} = this
				uni.navigateTo({
					url: '/company-pages/edit-position?enterpriseId='+enterpriseId
				})
			},
			// 前往填写企业hr邮箱并传入企业id
			HREmail(){
				const {enterpriseId} = this
				uni.navigateTo({
					url: '/company-pages/HR-email?enterpriseId='+enterpriseId
				})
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
          justify-content: space-between;
				}

				.label {
					width: 210.46rpx;
					font-size: 13px;

					line-height: 19px;
					font-weight: bold;
					color: #4a4a4a;
				}
				.info {
					width: 410.3rpx;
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
