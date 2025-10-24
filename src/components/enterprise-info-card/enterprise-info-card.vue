/**
 * @desc 公司名片组件
 * @date 2021/7/6
 */
<template>
	<view class="enterprise-info-card-component">
		<view class="info-wrap">
			<view class="left">
				<view class="icon" @tap="tobusiness">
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
					<text class="circle-item">{{itemData.jdCount}}条招聘</text>
					<text class="circle-item">|</text>
					<text class="circle-item">{{itemData.videoCount}}个视频</text>
					<text class="circle-item">|</text>
					<text class="circle-item">{{itemData.fansCount}}个粉丝</text>
				</view>
			</view>
			<!-- <auth-button @success='follow' class="followBtn">
				<template>
					<view class="sc" @tap.stop="toFollow(itemData)" v-if="isLoginUser">
						<button :loading="loading" :class="[itemData.isFollowed  ? 'button-bg-grey' :'button-bg-red', 'button-follow flex right']">
							<view class="button-follow-view">{{ffOpt}}</view>
						</button>
					</view>
				</template>
			</auth-button> -->
			<template>
				<view class="sc" @tap.stop="toFollow()" v-if="isLoginUser">
					<button :loading="loading" :class="[itemData.isFollowed  ? 'button-bg-grey' :'button-bg-red', 'button-follow flex right']">
						<view class="button-follow-view">{{ffOpt}}</view>
					</button>
				</view>
			</template>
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
	import store from '@/store';
	const {
		dispatch
	} = store
	import {
		person_get_personInfo,
	} from '@/api/person'
	Component({
		
		});	
	export default {
		name:"enterprise-info-card",
		props: {
			personid: {   //被查看人
				type: String,
				default: uni.getStorageSync('personid')
			},
			dataSource:{
				type:Object,
				default:() => ({})
			},
			usedPlace:{              //父级获取的展示信息数据
				type:String,
				default:""
			},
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
			}),
			isLoginUser(){
				const personid = this.personid;
				const userid = uni.getStorageSync('userid');
				return personid == userid;
			},
			ffOpt(){
				if(this.usedPlace == "followlist"){
					if(this.itemData.isFollowed && this.itemData.isFans){
						return '互相关注';
					}
					
					if(this.itemData.isFollowed && !this.itemData.isFans){
						return '已关注'
					}
					
					return '重新关注'
				}
				else{
					if(this.itemData.isFollowed){
						return '取消关注';
					}
					return '关注'
				}
			}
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
			position: absolute;
			right: 0;
			top: 0;
			// background-color: #d24630;
			border-radius: 30rpx;
			width: 160rpx;
			font-size: 13px;
			text-align: center;
			line-height: 60rpx;
			color: white;
			padding-left: 0;
			padding-right: 0;
			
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
	.enterprise-info-card-component {
		position: relative;
		margin:27.17rpx 0;
		padding: 27.17rpx;
		border-radius: 18.11rpx;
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
					width: 378rpx;			
					color: #000000;					
					.name-item{
						width: 323rpx;
						font-size: 27.17rpx;
						line-height: 42.47rpx;
						font-weight: 500;
					}
				}
				.desc{
					margin-top: 9.05rpx;
					color: #000000;
					line-height: 1;
					.desc-item {
						margin: 0 9.05rpx;
						font-size: 23.55rpx;
						font-weight: 500;
					}
				}
				.circle  {
					margin-top: 9.05rpx;
					color: #9b9b9b;
					line-height: 1;
					.circle-item {
						margin: 0 9.05rpx;
						font-size: 19.92rpx;
						
					}
				}
				
				
			}
		}
	}
</style>
