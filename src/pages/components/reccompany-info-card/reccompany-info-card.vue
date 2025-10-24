/**
 * @desc 公司名片组件
 * @date 2021/7/6
 */
<template>
	<view class="reccompany-info-card-component">
		<view class="info-wrap" @tap="tobusiness">
			<view class="left">
				<view class="icon">
					<image :src="itemData.avatar" mode="aspectFill" class="companyavatar"></image>
				</view>
			</view>
			<view class="right">
				<view class="name flex">
					<!-- <view class="iconfont icon-qiye" style="font-size:22px;color:#EE9900;"></view> -->
					<text class="name-item text-ellipsis">{{itemData.enterpriseName}}</text>
				</view>
				<view class="desc">
					<text class="desc-item">{{itemData.industry}}</text>
					<!-- <text class="desc-item">·</text>
					<text class="desc-item">{{itemData.name}}</text> -->
					<text class="desc-item">|</text>
					<text class="desc-item">{{itemData.scale}}</text>
				</view>
				<view class="circle">
					<text class="circle-item">{{itemData.videoCount}}个视频</text>
					<text class="circle-item">|</text>
          <text class="circle-item">{{itemData.jdCount}}条招聘</text>
          <text class="circle-item">|</text>
					<text class="circle-item">{{itemData.hrCount}}个招聘者</text>
				</view>
			</view>
			<auth-button @success='toFollow' class="followBtn" v-if="itemData.enterpriseFounderUserId!== userid">
				<template>
					<view class="sc">
						<button :loading="loading" :class="[itemData.isFollowed  ? 'button-bg-grey' :'button-bg-red', 'button-follow flex right']">
							<view class="button-follow-view">{{itemData.isFollowed ? '已关注' : '关注'}}</view>
						</button>
					</view>
				</template>
			</auth-button>



			<slot name="footer" v-if="itemData.skillList.length">
				<skill-card :showBorderBottom="false" :skillList="itemData.skillList" @tap.stop></skill-card>
			</slot>
		</view>
	</view>
</template>

<script>
  import {
		mapState
	} from 'vuex'
  import skillCard from '@/pages/components/skill-card/skill-card.vue'
	import store from '@/store';
	const {
		dispatch
	} = store
	import {
		person_get_personInfo,
	} from '@/api/person'
	export default {
		name:"reccompany-info-card",
		props: {
			dataSource:{
				type:Object,
				default:() => ({})
			}
		},
    components: {
      skillCard
    },
		data() {
			return {
				itemData: this.dataSource,              //展示信息数据
				loading:false,
				userid: uni.getStorageSync('userid')      //自己的ID
			}
		},
		computed:{
			...mapState({
				followUserList: state => state.user.followUserList,    //获取用户关注列表 判断是否有关注该公司
			})
		},
		methods: {
			//关注公司
			toFollow() {
				this.loading = true
				this.toggleBusinessFollow(this.itemData).then(() => {
					this.itemData.isFollowed = !this.itemData.isFollowed;
					dispatch('user/get_followUserList')
				}).finally(() => this.loading = false)

			},
			// 带企业id跳转到企业主页
			tobusiness(){
				const enterpriseId = this.itemData.enterpriseId
				uni.navigateTo({
					url: '/company-pages/business-mainpage?enterpriseId=' + enterpriseId
				})
			}
		},
	}

</script>

<style lang="scss" scoped>
	.companyavatar{
		height: 20px;
		width: 20px;
	}
	.followBtn {
		position: absolute;
		right:0;
		top:0;
	}
	.sc {
		color: #9b9b9b;

		i {
			font-size: 30px;
		}
		.button-follow {
			padding: 0;
			// background-color: #d24630;
			border-radius: 60rpx;
			width: 141rpx;
			height: 50rpx;
			font-size: 13px;
			text-align: center;
			line-height: 50rpx;
			color: white;
			text-align: center;
		}

		.button-follow-view {
			width: 100%;
		}

		.button-follow:after {
			border: none;
		}

		.button-bg-red {
			background-color: #d24630;
		}

		.button-bg-grey {
			background-color: #E9E9E9;
		}

	}
	.reccompany-info-card-component {
		padding: 20rpx;
		border-radius: 15.11rpx;
		box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
		background-color: #ffffff;
		.info-wrap{
			display: flex;
			flex-flow: row wrap;
			position: relative;
			justify-content:flex-start;
			align-items: start;
			.left{
				padding-right:27.17rpx;
				.icon {
					width: 68.84rpx;
					height: 68.84rpx;
					border-radius: 50%;
					background: #cccccc;
					overflow: hidden;
					image {
						width: 100%;
						height: 100%;
					}
				}
			}
			.right{
				.name{
					width: 410rpx;
					color: #000000;
					.name-item{
						font-size: 12px;
						line-height: 1;
					}
				}
				.desc{
					margin-top: 9.05rpx;
					color: #000000;
					.desc-item {
						margin-right: 9.05rpx;
            font-size: 12px;
            line-height: 1;
					}
				}
				.circle  {
					margin-top: 9.05rpx;
					color: #9b9b9b;
					.circle-item {
						margin-right: 9.05rpx;
            font-size: 12px;
            line-height: 1;
					}
				}


			}
		}
	}
</style>
