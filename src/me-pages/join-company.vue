/*
* @Description: 	用户点亮技能组件
* @Version: 1.0.0
* 李松阳
*/
<template>
	<view class="join-company">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="创建/加入企业"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="join">
			<view class="title" v-if="!getMyCardInfo().activeEnterpriseName">您还未加入任何企业，您可以</view>
			<view class="title" v-if="!!getMyCardInfo().activeEnterpriseName">您已经加入企业，您可以</view>
			<view class="form-con">
				<view class="flex card" v-if="!getMyCardInfo().activeEnterpriseName">
					<view class="label"> 创建企业 </view>
					<view class="info flex center-v" @tap="tocreate">
						<input v-model="desc" disabled placeholder="需要企业认证才能完成创建"></input>
						<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
					</view>
				</view>

				<view class="flex card">
					<view class="label"> 搜索加入其他企业 </view>
					<view class="info flex center-v"  @tap="tosearch">
						<input v-model="desc" disabled placeholder="申请成为企业招聘者"></input>
						<uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
					</view>
				</view>

				<view class="flex card" v-if="!!getMyCardInfo().activeEnterpriseName">
					<view class="label"> 当前加入企业 </view>
					<view class="info flex center-v">
						<text class="input-text">{{getMyCardInfo().activeEnterpriseName}}</text>
					</view>
				</view>


			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {

			}
		},
    onShow(){
      this.$store.dispatch("user/get_userCardInfo");
    },
		methods: {
		  //创建企业的点击事件，跳转到相应的页面
			tocreate() {
				uni.navigateTo({
					url: '/me-pages/create-company'
				})
			},
      //搜索企业的点击事件，跳转到相应的页面
			tosearch(){
				uni.navigateTo({
					url: '/me-pages/search-join'
				})
			}
		}
	}
</script>

<style lang="scss">
	.join-company {
		min-height: 100vh;
		background: #f1f1f1;
		.input-text{
			color: #4a4a4a;
			font-size: 13px;
			text-align: right;
			width: 100%;
			padding-right: 18px;
		}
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
					width: 210rpx;
					font-size: 13px;
					line-height: 19px;
					font-weight: bold;
					color: #4a4a4a;
				}
				.info {
					width: 410rpx;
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
