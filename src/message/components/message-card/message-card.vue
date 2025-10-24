<template>
	<view>
		<view v-if="messageType == 1" class="flex content-item">
			<view class="item-left flex center">
				<view class="item-avatar" @tap.stop="navToAuto(message.user)">
					<image
						:src="message.user.avatar"
						mode="scaleToFill"
					/>
				</view>
			</view>
			<view class="item-center flex">
				<view>
					<view class="item-name">
						<text>{{message.user.nick}}</text>
						<text v-if="message.additional.targetType == 'video'">赞了我的视频</text>
						<text v-if="message.additional.targetType == 'comment' || message.additional.targetType == 'reply'">赞了我的评论</text>
						<text v-if="message.additional.targetType == 'circle'">赞了我的校友圈</text>
					</view>
					<view class="item-info flex between center-v">
						<view class="info-time">{{message.ctime  | getDateDiff}}</view>
					</view>
				</view>
			</view>
			<view class="item-right flex">
				<template v-if="message.msg.parent.type == 'image'">
					<div class="item-box">
						<image
							:src="message.msg.parent.content"
						/>
					</div>
				</template>
				<template v-if="message.msg.parent.type == 'text'">
					<div class="item-box text-ellipsis-3">
						{{ message.msg.parent.content }}
					</div>
				</template>
			</view>
		</view>
		<view v-if="messageType == 2" class="flex content-item2">
			<view class="item-left flex" style="padding-top:50rpx">
				<view class="item-avatar" @tap.stop="navToAuto(message.user)">
					<image
						:src="message.user.avatar"
						mode="scaleToFill"
					/>
				</view>
			</view>
			<view class="item-center flex">
				<view>
					<view class="item-name">
						<text>{{message.user.nick}}</text>
						<text v-if="message.additional.targetType == 'video'">评论了我的视频</text>
						<text v-if="message.additional.targetType == 'comment' || message.additional.targetType == 'reply'">回复了我的评论</text>
					</view>
					<view class="item-received">
						{{message.msg.content}}
					</view>
					<view class="item-info flex between center-v">
						<view class="info-time">{{ message.ctime  | getDateDiff }}</view>
						<view class="info-like flex center-v" @tap="handleLike"> 
							<i :class="[message.additional.lauded ? 'active':'', message.additional.lauded ? 'iconfont icon-xindong-dianjihou':'iconfont icon-xindong-dianjiqian',  'flex center rdr']"></i>
						</view>
						<view class="info-comment flex center-v" @tap="handleComment(item)">
							<i class="iconfont icon-pinglun-dianjiqian"></i>
						</view>
					</view>
				</view>
			</view>
			<view class="item-right flex">
				<template v-if="message.msg.parent.type == 'image'">
					<div class="item-box">
						<image
							:src="message.msg.parent.content"
						/>
					</div>
				</template>
				<template v-if="message.msg.parent.type == 'text'">
					<div class="item-box text-ellipsis-3">
						{{ message.msg.parent.content }}
					</div>
				</template>
			</view>
		</view>
		<view v-if="messageType == 3" class="flex content-item">
			<view class="item-left flex center">
				<view class="item-avatar">
					<image
						src="https://qiniu.chinardr.net/1feb17d8b17f84ba95064aaad29cecd4.jpg"
						mode="scaleToFill"
					/>
				</view>
			</view>
			<view class="item-center flex">
				<view>
					<view class="item-name">
						<text>李香兰</text>
						<text>给您留言</text>
					</view>
					<view class="item-received text-ellipsis">
						你更NB，哈哈
					</view>
					<view class="item-info flex between center-v">
						<view class="info-time">昨天</view>
						<view class="info-like flex center-v">
							<i :class="[false ? 'active':'', false ? 'iconfont icon-xindong-dianjihou':'iconfont icon-xindong-dianjiqian',  'flex center rdr']"></i>
							<text>2</text>
						</view>
						<view class="info-comment flex center-v">
							<i class="iconfont icon-pinglun-dianjiqian"></i>
							<text>4</text>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view v-if="messageType == 4" class="flex content-item">
			<view class="item-left flex center">
				<view class="item-avatar">
					<image
						:src="message.user.avatar"
						mode="scaleToFill"
					/>
				</view>
			</view>
			<view class="item-center flex">
				<view>
					<view class="item-name flex" >
						<text class="text-ellipsis " style="max-width: 260rpx">{{message.user.nick}}</text>
						<text>
							<text v-if="true" style="color: #585A5A">发布了一条视频</text>
							<text v-if="false" style="color: #585A5A">开播啦</text>
							<text v-if="false" style="color: #585A5A">给您留言</text>
						</text>
					</view>
					<view class="item-received flex" style="width: 560rpx">
						<view class="text-ellipsis" style="color:#040000;padding-right: 12rpx; max-width: 374rpx">{{message.msg.content}}</view>
						<view style="color:#6098C9" @tap="toShowVideo">点击前往观看</view>
					</view>
					<view class="item-info flex between center-v">
						<view class="info-time" v-if="messageType">{{message.ctime  | getDateDiff}}</view>
					</view>
				</view>
			</view>
		</view>
		<view v-if="messageType == 5" class="flex content-item" style="border-bottom:2rpx solid #efefef; ">
			<view class="item-left flex center">
				<view class="item-avatar">
					<image
						src="/static/tabbar/kanban.svg"
						mode="scaleToFill"
					/>
				</view>
			</view>
			<view class="item-center flex" style="padding-top: 52rpx">
				<view>
					<view class="item-name">
						<text>{{message.realName}}</text>
					</view>
					<view class="item-info flex between center-v" style="margin-top: 10rpx">
						<view class="text-ellipsis">
							{{message.content}}
						</view>
					</view>
				</view>
			</view>
			<view class="item-right flex" style="padding-top: 52rpx">
				<view style="width: 120rpx">
					<view class="flex between center-v" style="height: 32rpx; padding-left: 70rpx">
						<view class="icon" v-if="Number(message.count)">{{message.count}}</view>
					</view>
					<view v-if="message.ctime" style="font-size: 12px; margin-top: 12rpx">{{message.ctime  | getDateDiff}}</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import {
  applet_videoComment_toggleDigg
 } from "@/api/video";
	export default {
		name:"message-card",
		props: {
			messageType: {
				type: Number
			},
			message: Object
		},
		data() {
			return {
			}
		},
		methods: {
			//跳转首页观看视频
			toShowVideo(){
				if(this.messageType == 4 ){
					this.$store.commit('video/setNavToVideoId',this.message.additional.videoId)
				}
				uni.switchTab({
					url:'/tabBar/home/index'
				})
			},
			handleComment(){
				this.$emit('handleComment',this.message)
			},
			// 评论点赞
			handleLike(){
				let commentId = this.message.additional.selfId  //目标评论id
				let isDigged = this.message.additional.lauded  //是否对评论点赞
				applet_videoComment_toggleDigg({commentId}).then(() => { //请求接口点赞评论
					if(!isDigged){
						this.toast('点赞成功')
						isDigged = true
					}else{
						this.toast('取消点赞')
						isDigged = false
					}
					//更新store数据
					this.$store.commit(
						'video/updateTalkCardFond',
						{
							id:commentId ,isDigged
						}
					)
					this.$emit('likeChange',{_id: this.message._id,isDigged})
				})
			}
		}
	}
</script>

<style lang="scss">
	.content-item {
		height: 182rpx;
	}
	.content-item, .content-item2{
		background-color: #fff;
		.item-left {
			width: 110rpx;
			padding-left: 24rpx;
			.item-avatar {
				width: 80rpx;
				height: 80rpx;
				border-radius: 50%;
				background-color: #CCCCCC;
				font-size: 22px;
				margin-right: 27.17rpx;
				overflow: hidden;
				image {
					width: 100%;
					height: 100%;
				}
			}
		}
		.item-center {
			padding-top: 50rpx;
			width: 460rpx;
			.item-name {
				color: #585A5A;
				font-size: 14px;
				text {
					&:first-child {
						color:#060001;
					}
				}
			}
			.item-received {
				width: 400rpx;
				word-wrap:break-word;
				font-size: 12px;
				margin-top: 6rpx;
				color: #040000;
			}
			.item-info {
				width: 254rpx;
				margin-top: 6rpx;
				font-size: 12px;
				color: #CCCECE;
				.info-like, .info-comment{
					i {
						font-size: 20px;
						color: #3B3B3B;
					}
					.active {
						color: red;
					}
				}
			}
		}
		.item-right {
			padding-top: 50rpx;
			margin-left: 10rpx;
			width: 140rpx;
			color: #CCCECE;
			font-size: 14px;
			.item-box {
				width: 120rpx;
				height: 120rpx;
				image {
					width: 100%;
					height: 100%;
				}
			}
			.icon {
				text-align: center;
				width: 32rpx;
				line-height: 32rpx;
				border-radius: 50%;
				background-color: #B1061D;
				font-size: 12px;
				color: #fff;
			}
			text {
				overflow: hidden;
				text-overflow: ellipsis;
				white-space:normal;
				word-break: break-all;
				text-overflow: ellipsis;
				display: -webkit-box;
				-webkit-line-clamp: 3;
				-webkit-box-orient: vertical;
				width: 100%;
			}
		}
	}
</style>
