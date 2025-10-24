 /*
  * @Description: 关注列表内的关注信息卡片
  * @Version: 1.0.0
  * mikahuang
  */
<template>
	<view class="person-info-card-component" @tap.stop="navigateToPage(itemData)">
		<view class="info-wrap flex">
			<view class="flex">
			<view class="left">
				<view class="icon"><image :src="itemData.avatar"></image></view>
			</view>
			<view class="right">
				<view class="name flex text-ellipsis">
					<i class="rdr rdrVIP"></i>
					<text class="text-ellipsis" v-if="itemData.isEnterpriseFounder">{{itemData.realName}}</text>
          <text class="text-ellipsis" v-else-if="itemData.realName">{{itemData.realName + "(" + itemData.nickName+ ")"}}</text>
          <text class="text-ellipsis" v-else>{{itemData.nickName}}</text>
				</view>
				<view class="desc" v-if="!itemData.isEnterpriseFounder">
          <text class="desc-item" v-if="itemData.jobTitle">{{ itemData.jobTitle}}</text>
          <text class="desc-item" v-if="itemData.jobTitle && itemData.jobYear" style="margin: 0 10rpx">|</text>
          <text class="desc-item" v-if="itemData.jobYear" >{{ itemData.jobYear }}</text>
          <text class="desc-item" v-if="(itemData.jobTitle || itemData.jobYear) && itemData.degree" style="margin: 0 10rpx">|</text>
          <text class="desc-item" v-if="itemData.degree">{{ itemData.degree }}</text>
          <text class="desc-item" v-if="!itemData.jobYear && itemData.university" style="margin: 0 10rpx">|</text>
          <text class="desc-item" v-if="!itemData.jobYear && itemData.university">{{ itemData.university }}</text>
				</view>
				<view class="circle">
					<text v-if="itemData.userRole === 2" class="circle-item">{{itemData.jdCount}}个招聘</text>
					<text v-if="itemData.userRole === 1" class="circle-item">{{itemData.followCount}}个关注</text>
					<text class="circle-item space">|</text>
					<text class="circle-item">{{itemData.fansCount}}个粉丝</text>
           <text class="circle-item space">|</text>
          <text class="circle-item">{{itemData.videoCount}}个视频</text>
				</view>
			</view>
			</view>
			<template>
				<view class="sc" @tap.stop="toFollow()" v-if="isLoginUser">
					<button :loading="loading" :class="[itemData.isFollowed  ? 'button-bg-grey' :'button-bg-red', 'button-follow flex right']">
						<view class="button-follow-view">{{ffOpt}}</view>
					</button>
				</view>
			</template>
		</view>
		<view class="job-wrap" v-if="!itemData.isEnterpriseFounder && itemData.jobExperience.length">
			<i class="rdr rdrmingpian job-icon"></i>
			<view v-for="(item,index) in itemData.jobExperience" :key="index" class="job-item">
				<text>{{item.jobEnterprise}} · {{item.jobTitle}}</text>
			</view>
		</view>
	<!-- 	<slot name="footer" v-if="!itemData.isEnterpriseFounder && itemData.skillList.length">
			<skill-card :showBorderBottom="false" :skillList="itemData.skillList" @tap.stop :personid="itemData.userid"></skill-card>
		</slot> -->
	</view>
</template>

<script>
import {applet_follow_toggleFollow} from '@/api/user'
import store from '@/store';
const {
	dispatch,
} = store
	export default {
		name:"person-info-card",
		data() {
			return {
				itemData:this.dataSource,              //展示信息数据
				params: {                             //关注所传值  用户ID
					followid:this.dataSource.userid
				},
				loading:false
			}
		},
		props: {
			personid: {   //被查看人
				type: String,
				default: uni.getStorageSync('personid')
			},
			dataSource:{              //父级获取的展示信息数据
				type:Object,
				default:() => ({})
			},
			usedPlace:{              //父级获取的展示信息数据
				type:String,
				default:""
			},
		},
		computed:{
			isLoginUser(){
				const personid = this.personid;
				const userid = uni.getStorageSync('userid');
				return personid == userid;
			},
			ffOpt(){
				if(this.usedPlace == "fanslist"){
					if(this.itemData.isFans && this.itemData.isFollowed){
						return '互相关注';
					}

					// if(this.itemData.isFans && !this.itemData.isFollowed){
					// 	return '回关'
					// }

					return '回关';
				}
				else if(this.usedPlace == "followlist"){
					if(this.itemData.isFollowed && this.itemData.isFans){
						return '互相关注';
					}

					if(this.itemData.isFollowed && !this.itemData.isFans){
						return '已关注';
					}

					return '重新关注';
				}
				else{
					if(this.itemData.isFollowed){
						return '取消关注';
					}
					return '关注';
				}
			}
		},
		methods: {
			navigateToPage(item){
				this.navToAuto(item);
			},
			//点击关注、取关
			toFollow () {
				this.loading = true
				const {params} = this
				return applet_follow_toggleFollow(params).then(res => {       //调用关注取关接口
					// console.log(res)
					this.itemData.isFollowed = !this.itemData.isFollowed;
					dispatch('user/get_followUserList')
				}).finally(() => {this.loading = false})
			}
		}
	}

</script>

<style lang="scss" scoped>
	.person-info-card-component {
		 margin:27.17rpx 0;
		 padding: 27.17rpx 27.17rpx;
         border-radius: 18.11rpx;
         box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
         background-color: #ffffff;
		 .company-list {
			 margin-top: 21.73rpx;
			 .list {
				 .card {
					 font-size: 13px;
					 line-height: 18px;
					 color: #5A5A5A;
					 margin-bottom: 3px;
				 }
			 }
		 }
		.info-wrap{
			position: relative;
			display: flex;
			flex-flow: row wrap;
			// justify-content:flex-start;
			align-items: start;
			.sc {
				position: absolute;
				top: 0;
				right: 0;
				color: #9b9b9b;
				i {
					font-size: 30px;
				}

				.button-follow {
					// background-color: #d24630;
					border-radius: 30px;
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
			.left{
				padding-right:27.17rpx;
				.icon {
					width: 68.84rpx;
					height: 68.84rpx;
					border-radius: 50%;
					background: #cccccc;
					image{
						width: 100%;
						height: 100%;
						border-radius: 50%;
					}
				}
			}
			.right{
        display: flex;
        justify-content: flex-start;
        align-content: center;
        align-items: center;
        flex-flow: row wrap;
        width: 388rpx;
				.name{
          width: 100%;
					font-size: 23.55rpx;
					padding-left: 0;
					line-height: 1;
					// width: 181.15rpx;
					color: #5a5a5a;
					.rdrVIP{
						font-size: 28.98rpx;
						width: 32rpx;
						display: inline-block;
						padding: 0 0 0 0;
						color:#d24630;
					}
				}
				.desc{
          width: 100%;
					margin-top: 9.05rpx;
					color: #000000;
					line-height: 1;
					.desc-item {
						margin: 9.05rpx 0;
						font-size: 23.55rpx;
						font-weight: 500;
						&.space{
							padding:0 14.49rpx;
						}
					}
				}
				.circle  {
          width: 100%;
					margin-top: 9.05rpx;
					color: #9b9b9b;
					line-height: 1;
					.circle-item {
						margin: 9.05rpx 0;
						font-size: 21.73rpx;
						&.space{
							padding:0 14.49rpx;
						}
					}
				}
			}

		}
		.job-wrap  {
			margin-top: 18.11rpx;
			color: #5a5a5a;
			line-height: 1;
			position: relative;
      margin-left: 95rpx;
			.job-item {
				font-size: 23.55rpx;
				margin: 18.11rpx 0;
				padding-left:32rpx;
			}

			.job-icon{
				font-size: 28.98rpx;
				position: absolute;
				left: 0;
				top: -2rpx;
				color:#8a8a8a;
			}
		}

	}
</style>
