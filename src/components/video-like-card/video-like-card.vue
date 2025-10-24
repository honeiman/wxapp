/**
 * @desc 视频点赞组件
 * @date 2021/7/6
 */
<template>
	<view class="video-like-card-component">
		<view class="video-like-card-component-con">
			<view class="user-icon card flex center">
				<auth-button @success="navTo(item)">
					<view class="iconImg flex center">
						<image :src="detail.avatar" mode="aspectFill"></image>
					</view>
				</auth-button>
				<!-- 如果推荐 判断是否关注 没有 则展示 + 号    -->
				<auth-button class="add" @success="follow" v-if="detail.userid !== userid">
					<view :class="[followUserList.includes(detail.userid)?'run':'','img-box flex center']">
						<image v-if="!followUserList.includes(detail.userid)" class="iconAdd add1" src="https://qiniu.chinardr.net/static/components/video-like-card/jia.png"
						 mode="aspectFit"></image>
						<image v-if="followUserList.includes(detail.userid)" class="iconAdd add2" src="https://qiniu.chinardr.net/static/components/video-like-card/dui.png"
						 mode="aspectFit"></image>
					</view>
				</auth-button>
			</view>
			<view class="like card">
				<view v-show="isVideoUrlExist">
					<auth-button class="icon" @success="toLike">
						<i :class="[detail.isFonded ? 'active':'', detail.isFonded ? 'iconfont icon-xindong-dianjihou-copy':'iconfont icon-xindong-dianjihou-copy',  'flex center rdr']"></i>
					</auth-button>
					<view class="value">{{detail.fondedCount | formatDiggNumber}}</view>
				</view>

			</view>
      <view class="like card">
      	<view v-show="isVideoUrlExist">
      		<auth-button class="icon collect" @success="toCollect(detail)">
      			<i :class="[detail.isFavorited ? 'active':'', detail.isFavorited ? 'iconfont icon-a-shoucangdianji':'iconfont icon-a-shoucangdianji',  'flex center rdr']"></i>
      		</auth-button>
      		<view class="value">{{detail.favoriteCount | formatDiggNumber}}</view>
      	</view>
      </view>
			<view class="share card">
				<view v-show="isVideoUrlExist">
          <auth-button class="add" @success="handleRepost(detail)">
            <button class="icon" type="default" >
              <i class="iconfont icon-zhuanfa-dianjihou flex center" style='font-size: 94.2rpx;'></i>
            </button>
          </auth-button>
					<view class="value">{{detail.transpondCount | formatDiggNumber}}</view>
				</view>
			</view>
			<view class="talk card">
				<auth-button @success="hanldeOpenTalk(item)">
					<view v-show="isVideoUrlExist">
						<view class="icon">
							<i class="iconfont icon-pinglun-dianjihou flex center" style="font-size: 72.46rpx;"></i>
						</view>
						<view class="value">{{detail.commentCount | formatDiggNumber}}</view>
					</view>
				</auth-button>
			</view>
			<view class="chat card">
				<auth-button @success="handleOpenChat(item)">
					<view v-show="isVideoUrlExist">
						<view class="icon">
							<i class="iconfont icon-a-xiaoxiziyuan2 flex center" style="font-size: 48.91rpx;"></i>
						</view>
					</view>
				</auth-button>
			</view>
		</view>
		<wyb-loading ref="loading" type="rectangle" animation="zoom-lessen" />
		</view>
</template>

<script>
	const refName = "popup" + Math.random();

	import {
		mapState,
		mapGetters
	} from 'vuex';
	// 点赞
	import {
		applet_share_add
	} from "@/api/video";
	import {
		list_im_group,
	} from '@/api/im';
	export default {
		name: "video-like-card-component",
		data() {
			return {
				info:{},
				// 控制video标签的渲染
				refName,
				// 数据列表
				detail: {},
				// 用来控制关注完动画
				followed: null
			};
		},
		computed: {
			...mapState({
				prevideo: (state) => state.components.prevideo,
				currentOutIndex: state => state.video.currentOutIndex,
				followUserList: state => state.user.followUserList,
				userid: state => state.user.userid,
				tabList: state => state.video.tabList,
				add:(state) => state.components.shareBottomPannal.add,
				refVideoId:(state) => state.components.shareBottomPannal.videoId,
			}),
			// 判断视频是否删除
			isVideoUrlExist(){
				return !!this.item.videoUrl ;
			}
		},
		watch: {
			add:{
				handler(n, o) {
					// 增加分享数
					if(this.refVideoId == this.item.videoId){
						++this.detail.transpondCount
					}
				},
			},
			item: {
				handler(n, o) {
					// 关注成功的动画
					if (n) {
						this.detail = n;
					}
				},
				immediate: true,
				deep: true
			}
		},
		props: {
			//是否全屏模式
			isFullPage:{
				type: Boolean,
				default: false
			},
			// 当前视频所有数据
			item: {
				type: Object,
				default: () => ({}),
			},
			// 视频id
			videoId: {
				type: String,
				default: ''
			},
			toUser: {
				type: Boolean,
				default: true
			}
		},


		methods: {
			navTo(item) {
				if(item.isEnterpriseFounder && item.enterpriseId){
					this.navToEnterprise(item);
				}
				else{
					const pages = getCurrentPages()
					const path = pages[pages.length-1].$page.fullPath.substring(0,18)
					if(path == '/person-pages/user') {
						return;
					}
					this.navToUser(item)

				}
			},
			//和TA聊聊
			handleOpenChat(item){

				let that = this
				let realName = item.realName
				let id = item.userid
				//console.log(id)
				if (!that.inisme) {
				const url = `/message/TUI-Chat/chat?conversationID=C2C${id}&realName=${realName}`;
				//console.log(url)
				uni.navigateTo({
					url
				});
				}

			},

			//评论
			hanldeOpenTalk(item){
				this.openTalk(item)
				if(this.isFullPage){
					uni.$emit('changeFlag')
					// return uni.navigateBack()
				}
			},
			// 分享
			handleRepost(e){
        this.$store.commit('video/update_playingVideoData',e);
				uni.setStorageSync('modeltype','swiper')
				this.openShare()
				if(this.isFullPage){
          uni.$emit('changeFlag')
					// return uni.navigateBack();
				}
			},
			// 关注
			follow(){
				this.toggleFollow(this.detail)
			},
			// 点赞
			toLike() {
				this.like(this.item, true).then(res => {
						// const {
						// 	isFonded
						// } = this.detail;
						// this.detail.isFonded = !isFonded;
						// // console.log(this.detail)
						// if (isFonded) {
						// 	// --
						// 	--this.detail.fondedCount
						// } else {
						// 	// ++
						// 	++this.detail.fondedCount
						// }
				})
			},
      // 收藏
      toCollect(item) {
        this.collectForVideo(item).then(res => {
          uni.hideLoading()
        })
        // console.log('视频收藏',item);
      }
		}
}
</script>

<style lang="scss">
	.video-like-card-component {
		.talk-box {
			.icon {
				i {
					font-size: 57.97rpx;
				}
			}


			.value {
				font-size: 25.36rpx;
			}
		}

		&-con {
			& .card {
				width:81.52rpx;
				height:98.55rpx;
				&>view {
					text-align: center;
					color: #fff;
				}

				&.user-icon {
					margin-bottom: 36.23rpx;
					// width: 79.71rpx;
					// height: 79.71rpx;
					position: relative;

					.add {
						position: absolute;
						bottom: -16.3rpx;
						width: 34.42rpx;
						height: 34.42rpx;
						margin-left: -18.31rpx;
						left: 50%;
						z-index: 100;

						.img-box {
							background-color: red;
							border-radius: 50%;
							width: 32.6rpx;
							height: 32.6rpx;

							.add1 {
								width: 16.3rpx;
								height: 16.3rpx;
								display: block;
							}

							.add2 {
								width: 25.36rpx;
								height: 25.36rpx;
								display: block;
							}


							&.run {
								animation: rotateRight ease-in .7s;
								animation-fill-mode: forwards;
							}
						}

						@keyframes rotateRight {
							0% {
								background-color: red;
								opacity: 1;
							}

							100% {
								background-color: #fff;
								display: none;
							}
						}
					}

					.iconImg {
						border: 2px solid #ffffff;
						background: transparent;
						width: 94.2rpx;
						height: 94.2rpx;
						overflow: hidden;
						border-radius: 50%;
						box-sizing: border-box;

						image {
							width: 94.2rpx;
							height: 94.2rpx;
							border-radius: 50%;
							overflow: hidden;
						}
					}

				}

				.icon i {
					font-size: 68.84rpx;
					height: 61.59rpx;
					color: rgba(250,250,250,0.9);
          text-shadow: 0rpx 0rpx 2rpx #a5a5a5;
				}
        .collect i {
          font-size: 54.34rpx;
        }

				margin-bottom: 2vh;

				.value {
					font-size: 23.55rpx;
					line-height: 32.6rpx;
					// margin-top: 10.86rpx;
					color: #fff;
					text-shadow: 0rpx 0rpx 2rpx #a5a5a5;
				}
			}

			.like {
				@keyframes iconEnlarge
					{
    				from {font-size: 0px;}
    				to {font-size: 76.08rpx;}
					}
				i {
						font-size: 39.85rpx;
						color: #fff;
						&.active {
							color: #d24630;
							animation: iconEnlarge 0.4s;
					}
				}
			}

			.share {
				button {
					color: #fff;
					background-color: transparent;
					border: none;

					&:after {
						display: none;
					}
				}
			}
		}

		.talk-list {
			height: 362.31rpx;
			background: #fff;
			position: fixed;
			left: 0;
			right: 0;
			transition: ease .3s;

			&.show {
				bottom: 0;
			}

			&.hide {
				bottom: -362.31rpx;
			}
		}
	}
</style>
