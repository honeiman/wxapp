/*
  * @Description: 留言板贴子详情ui备用
  * @Version: 1.0.0
  * LYW
  */
<template>
	<view class="item">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="留言板"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="item-detail">
			<view class="topic flex center-v">
				<text :class="[0 == 1 ? 'type1' : 'type2','typeFlag flex center']">话题</text>
				<text class="title">毕业季，如何选择一个最有前景的行业!</text>
			</view>
			<view class="person-card flex between center-v">
				<view class="left flex center-v">
					<image src="https://qiniu.chinardr.net/257d2f1b654869cffbd95e4576cb677c.jpg" mode="aspectFill"></image>
					<view class="name">
						<text>李香兰</text>
						<view class="likeCount">获赞:1244</view>
					</view>
				</view>
				<view class="right" @tap="toFollow">
					<button type="default" :class="[follow ? 'sign' : 'notSign']">{{follow ? '已关注' : '关注'}}</button>
				</view>
			</view>
			<view class="desc">
				<view class="descText">
					主题描述，与更多人分享你的经验吧!主题描述，与更多人分享你的经验吧!主题描述，与更多人分享你的经验吧!
					主题描述，与更多人分享你的经验吧!
				</view>
				<view class="img">
					<image src="https://qiniu.chinardr.net/257d2f1b654869cffbd95e4576cb677c.jpg" mode="aspectFill"></image>
				</view>
				<!-- <text class="text-right">2021年2月20日12:20</text> -->
				<view class="data flex right">2021年2月20日12:20</view>
			</view>
			<view class="cz-box flex between">
				<view class="caidan flex between">
					<view class="flex between center-v" @tap="like">
						<view class="iconfont icon-xindong-dianjiqian"
							style="font-size: 18px;"></view>
						<text class="talk">2</text>
					</view>
					<view class="flex between center-v like" @tap="like">
						<view :class="[fonded ? 'isliked':'',fonded ? 'iconfont icon-xindong-dianjihou' : 'iconfont icon-pinglun-dianjiqian']"
							style="font-size: 20px;"></view>
						<text class="talk">5</text>
					</view>
					<view class="flex between center-v" @tap="like">
						<view class="iconfont icon-wodeshoucang"
							style="font-size: 14px;"></view>
						<text class="talk">2</text>
					</view>
					<view class="flex between center-v share" @tap="like">
						<button type="default" class="iconfont icon-zhuanfa" openType="share"></button>
						<text class="talk">5</text>
					</view>
				</view>
				
				<view class="more flex">
					<view class="moreMenu flex between" v-if="showMore">
						<text>置顶</text>
						<text @tap="del">删除</text>
					</view>
					<view class="moreBtn" @tap="MoreView">
						<uni-icons type="more-filled" size="24"></uni-icons>
					</view>
				</view>
			</view>
		</view>
		<view class="megboard">
			<view class="title">
				全部评论
			</view>
			<view class="meglist">
				<view class="meg-item flex" v-for="(item,index) in megList" :key='index'>
					<view class="Avatar">
						<image :src="item.face" mode="aspectFill"></image>
					</view>
					<view class="content">
						<view class="name flex between">
							{{item.name}} 
							<view class="more flex center-v">
								<view class="del flex center" v-if="showDelId === index">
									<i class='iconfont icon-shanchushipin'></i>
									<text>删除</text>
								</view>
								<text @tap='showdel(index)'>···</text>
							</view>
						</view>
						<view class="desc">{{item.desc}}</view>
						<view class="cl-box flex between">
							<view class="date">{{item.date}}</view>
							<view class="tool flex">
								<view class="like flex">
									<i class='iconfont icon-xindong-dianjiqian' style="font-size: 18px;"></i>
									<text>{{item.likeCount}}</text>
								</view>
								<view class="talk flex">
									<i class='iconfont icon-pinglun-dianjiqian-big-copy' style="font-size: 18px;"></i>
									<text>{{item.talkCount}}</text>
								</view>
								<view class="collection flex">
									<i class='iconfont icon-wodeshoucang' style="font-size: 14px;"></i>
									<text>{{item.Collection}}</text>
								</view>
							</view>
						</view>
						<view class="comment">
							
						</view>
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
				showMore:false,
				follow:false,
				megList: [{
						name: '小李',
						face: 'https://qiniu.chinardr.net/257d2f1b654869cffbd95e4576cb677c.jpg',
						desc: '主题描述，与更多人分享你的经验吧!',
						date: '06-01 18:30',
						likeCount: 0,
						isLiked: false,
						talkCount: 5,
						Collection: 20
					},
					{
						name: '小王',
						face: 'https://qiniu.chinardr.net/257d2f1b654869cffbd95e4576cb677c.jpg',
						desc: '主题描述，与更多人分享你的经验吧!',
						date: '06-01 18:30',
						likeCount: 0,
						isLiked: false,
						talkCount: 5,
						Collection: 20
					},
					{
						name: '小郑',
						face: 'https://qiniu.chinardr.net/257d2f1b654869cffbd95e4576cb677c.jpg',
						desc: '主题描述，与更多人分享你的经验吧!',
						date: '06-01 18:30',
						likeCount: 0,
						isLiked: false,
						talkCount: 5,
						Collection: 20
					},
					{
						name: '小郑',
						face: 'https://qiniu.chinardr.net/257d2f1b654869cffbd95e4576cb677c.jpg',
						desc: '主题描述，与更多人分享你的经验吧!',
						date: '06-01 18:30',
						likeCount: 0,
						isLiked: false,
						talkCount: 5,
						Collection: 20
					}
				],
				showDelId:null
			};
		},
		methods: {
			MoreView() {
				this.showMore = !this.showMore
			},
			showdel(idx) {
				if (this.showDelId === idx) {
					return this.showDelId = null
				}
				this.showDelId = idx
			},
			toFollow() {
				this.follow = !this.follow
			},
			del() {
				uni.showModal({
					title:'确认删除本条留言?',
					success: () => {
						setTimeout(()=> {
							uni.navigateBack()
						},500)
					},
					fail: (res) => {
						console.log(res)
					}
				})
			}
		}
	}
</script>

<style lang="scss">
.item {
	min-height: 100vh;
	background-color: #EDEDED;
	.item-detail {
		min-height: 688.4rpx;
		background-color: #fff;
		padding: 0 30.79rpx;
		.topic {
			border-bottom: 1.81rpx solid #EFEFEF;
			height: 84.34rpx;
			.typeFlag {
				font-size: 12px;
				border-radius: 36.23rpx;
				width: 67.02rpx;
				height: 32.6rpx;
				margin-right: 9.05rpx;
			
				&.type1 {
					border: 1.81rpx solid #C25A59;
					color: #C25A59;
				}
			
				&.type2 {
					border: 1.81rpx solid #80AEDB;
					color: #80AEDB;
				}
			}
			.title {
				margin-left: 9.05rpx;
				font-size: 17px;
				font-weight: bold;
			}
		}
		.person-card {
			height: 143.11rpx;
			width: 100%;
			border-bottom: 1.81rpx solid #EFEFEF;
			.left {
				image {
					height: 97.82rpx;
					width: 97.82rpx;
					border-radius: 50%;
					margin-right: 41.66rpx;
				}
				.name {
					text {
						font-size: 17px;
						color: #CF9435;
						line-height: 54.34rpx;
					}
					.likeCount {
						font-size: 14px;
						color: #979697;
					}
				}
			}
			.right {
				.sign,.notSign {
					font-size: 12px;
					width: 126rpx;
					height: 49rpx;
					line-height: 49rpx;
					border-radius: 9.17rpx;
				}
				.notSign {
					color: #fff;
					background-color: #00425F;
				}
				.sign {
					background-color: #fff;
					color: #999999;
					border: 1.81rpx solid #999999;
				}
				button :after {
					border: none;
				}
			}
		}
		.desc {
			width: 100%;
			padding: 32.6rpx 0;
			border-bottom: 1.81rpx solid #EFEFEF;
			.descText {
				font-size: 17px;
				color: #595A5A;
			}
			.img {
				width: 100%;
				margin-top: 32.6rpx;
				image {
					width: 100%;
				}
			}
			.data {
				font-size: 14px;
				color: #979797;
			}
		}
		.cz-box {
			line-height: 70.57rpx;
			.caidan {
				width: 60%;
				color: #888888;
				.share {
					button {
						margin: 0;
						padding: 0;
						background-color: #fff;
						
					}
					button:after {
						border: none;
					}
				}
			}
			.more {
				// overflow: hidden;
				color: #C5C6C7;
				.moreMenu {
					@keyframes toslider {
						from {
							font-size: 0;
							width: 0;
						} 
						to {
							font-size: 14px;
							width: 220.94rpx;
						}
					}
					width: 220.94rpx;
					height: 54.34rpx;
					border-radius: 9.05rpx;
					font-size: 14px;
					color: #FFFFFF; 
					background-color: #555353;
					animation: toslider 0.3s;
					text {
						width: 50%;
						line-height: 54.34rpx;
						text-align: center;
					}
					text:first-child {
						border-right: 1px solid #444444;
					}
				}
			}
		}
	}
	.megboard {
		// min-height: 100vh;
		background-color: #fff;
		padding: 0 35.79rpx 54.34rpx 30rpx;
		margin-top: 27.17rpx;
		.title {
			width: 100%;
			height: 108.69rpx;
			line-height: 108.69rpx;
			font-size: 17px;
			font-weight: bold;
			border-bottom: 1px solid #F8F8F8;
		}

		.meglist {
			padding: 18.11rpx 0;

			.meg-item {
				width: 100%;
				margin-top: 23.55rpx;
				.Avatar {
					margin-right: 23.55rpx;
					image {
						width: 97.82rpx;
						height: 97.82rpx;
						border-radius: 50%;
					}
				}

				.content {
					width: 100%;
					.name {
						height: 52.53rpx;
						font-size: 17px;
						font-weight: bold;
						margin: 15.42rpx 0 41rpx;
						.more {
							font-weight: bold;
							font-size: 17px;
							color: #CECFCF;
							.del {
								width: 121.37rpx;
								height: 52.53rpx;
								background-color: #5C5959;
								line-height: 52.53rpx;
								font-size: 14px;
								margin-right: 18.11rpx;
								color: #fff;
								border-radius: 9.43rpx;
								opacity: 0.65;
							}
						}
					}

					.desc {
						font-size: 17px;
						color: #595A5A;
						margin-bottom: 27rpx;
					}

					.cl-box {
						.date,
						.like,
						.talk,
						.collection {
							font-size: 14px;
							color: #CECFCF;
						}

						.like,
						.talk,
						.collection {
							i {
								margin-right: 9.05rpx;
							}
							width: 66.23rpx;
						}
						.talk {
							margin: 0 65.21rpx 0 54.34rpx;
						}
					}
					.comment {
						background-color: #F0F0F0;
						width: 94%;
						height: 90.57rpx;
						border-radius: 9.05rpx;
						margin-top: 25rpx;
						padding: 37rpx 24rpx 41rpx 14rpx;
					}
				}
			}
		}
	}
}
</style>
