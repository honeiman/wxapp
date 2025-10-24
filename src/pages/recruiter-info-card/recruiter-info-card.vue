 /*
 * @Description: 职位详情列表内发布人信息组件
 * @Version: 1.0.0
 * songrufeng
 */
 <template>
 	<view class="recruiter-info-card-component">
 		<view class="info-wrap">
 			<view class="left" @tap.stop="jumpToUserPage(hrInfo)">
 				<view class="icon">
 					<image :src="hrInfo.avatar" mode="aspectFill"></image>
 				</view>
 			</view>
 			<view class="right">
 				<view class="name flex" @tap.stop="jumpToUserPage(hrInfo)">
 					<!-- <view class="iconfont icon-qiye" style="font-size:22px;color:#d64526;"></view> -->
 					<view class="publisher-name">{{hrInfo.realName || hrInfo.nickName}}</view>
 				</view>
 				<view class="desc" v-if="hrInfo.jobTitle || hrInfo.jobYear || hrInfo.degree">
 					<text class="desc-item">{{hrInfo.jobTitle}}</text>
 					<text class="desc-item" v-if="hrInfo.jobTitle">|</text>
 					<text class="desc-item">{{hrInfo.jobYear}}</text>
 					<text class="desc-item" v-if="hrInfo.jobYear">|</text>
 					<text class="desc-item">{{hrInfo.degree}}</text>
 				</view>
 				<view class="circle" v-if="hrInfo.enterpriseId">
 					<text class="circle-item">{{hrInfo.jdCount}}条招聘</text>
 					<text class="circle-item">|</text>
 					<text class="circle-item">{{hrInfo.videoCount}}个视频</text>
 					<text class="circle-item">|</text>
 					<text class="circle-item">{{hrInfo.followCount}}个关注</text>
 				</view>
 				<view class="circle" v-if="!hrInfo.enterpriseId">
 					<text class="circle-item">{{hrInfo.videoCount}}个视频</text>
 					<text class="circle-item">|</text>
 					<text class="circle-item">{{hrInfo.fansCount}}个粉丝</text>
 					<text class="circle-item">|</text>
 					<text class="circle-item">{{hrInfo.followCount}}个关注</text>
 				</view>
 			</view>
 			<!-- <auth-button @success='follow(hrInfo)' class="followBtn" v-if="hrInfo.userid!==userid"> -->
 			<view class="sc followBtn" @tap='follow(hrInfo)' v-if="hrInfo.userid!==userid">
 				<button :loading="loading"
 					:class="[hrInfo.isFollowed ? 'button-bg-grey' :'button-bg-red', 'button-follow flex center-h']">{{hrInfo.isFollowed ? '已关注' : '关注'}}</button>
 			</view>
 			<!-- </auth-button> -->
 			<slot name="footer"></slot>
 		</view>
 	</view>
 </template>

 <script>
 	import {
 		mapState
 	} from 'vuex'
 	Component({

 	});
 	export default {
 		name: "recruiter-info-card",
 		data() {
 			return {
 				userid: uni.getStorageSync('userid')
 			}
 		},
 		props: {
 			hrInfo: { //展示信息的数据
 				type: Object,
 				default: () => ({})
 			},
 		},
 		computed: {
 			...mapState({
 				followUserList: state => state.user.followUserList, //关注列表 用来判断自己是否关注此用户
 			})
 		},
 		methods: {
 			jumpToUserPage(hrInfo) {
 				this.navToAuto(hrInfo);
 				console.log(hrInfo)
 			},
 			//点击关注事件
 			follow(hrInfo) {
 				this.loading = true
 				let {
 					isFollowed
 				} = hrInfo
 				this.toggleFollow(hrInfo).then(() => {
 					this.$emit('follow', !isFollowed)
 				}).finally(() => this.loading = false)

 			},
 		}

 	}
 </script>

 <style lang="scss" scoped>
 	.followBtn {
 		position: absolute;
 		right: 0;
 		top: 0;
 	}

 	.sc {
 		color: #9b9b9b;

 		i {
 			font-size: 30px;
 		}

 		.button-follow {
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

 	.recruiter-info-card-component {
 		padding: 20rpx;
 		border-radius: 15.11rpx;
 		box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
 		background-color: #ffffff;

 		.publisher-name {
 			margin-top: 7rpx;
 			color: #000;
 		}

 		.info-wrap {
 			display: flex;
 			position: relative;
 			flex-flow: row wrap;
 			justify-content: flex-start;
 			align-items: start;

 			.left {
 				padding-right: 27.17rpx;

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

 			.right {
 				.name {
 					font-size: 12px;
 					line-height: 1;
 					width: 410rpx;
 					color: #000000;
 				}

 				.desc {
 					color: #000000;
 					line-height: 1;

 					.desc-item {
 						margin-right: 9.05rpx;
 						font-size: 12px;
 					}
 				}

 				.circle {
 					margin-top: 9.05rpx;
 					color: #9b9b9b;
 					line-height: 1;

 					.circle-item {
 						margin-right: 9.05rpx;
 						font-size: 12px;

 					}
 				}
 			}

 		}

 	}
 </style>