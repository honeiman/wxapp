<template>
	<view class="user-video">

		<view class="video-card-list">
			<view class="video-card" v-for="(item,index) in videoList" :key="index">
				<view class="video-top" v-if="item.isToped == 1 && isLoginUser">
					<view class="top-icon iconfont icon-shipinzhidingbiaoji" style="font-size:31px;"></view>
				</view>
				<view class="person-info flex">

				  <auth-button @success="navTo(item)">
					<view class="avatar">
						<image :src="item.avatar" mode="scaleToFill" />
					</view>
				  </auth-button>
					<view class="name">
						<view class="realName text-ellipsis" :class="personInfo.isEnterpriseFounder ? 'noPosition':''">{{item.realName || item.nickName}}</view>
						<view class="postion flex" v-if="!personInfo.isEnterpriseFounder">
              <text class="text-ellipsis" v-if="item.jobTitle">{{ item.jobTitle}}</text>
              <text class="text-ellipsis" v-if="item.jobTitle && item.jobYear" style="margin: 0 10rpx">|</text>
              <text class="text-ellipsis" v-if="item.jobYear" >{{ item.jobYear }}</text>
              <text class="text-ellipsis" v-if="(item.jobTitle || item.jobYear) && item.degree" style="margin: 0 10rpx">|</text>
              <text class="text-ellipsis" v-if="item.degree">{{ item.degree }}</text>
              <text class="text-ellipsis" v-if="!item.jobYear && item.university" style="margin: 0 10rpx">|</text>
              <text class="text-ellipsis" v-if="!item.jobYear && item.university">{{ item.university }}</text>
						</view>
					</view>
					<view class="follow" v-if="!isLoginUser">
						<button @tap="follow(item)" :class="[followUserList.includes(item.userid) ? 'button-bg-grey' :'button-bg-red','button-follow']">{{followUserList.includes(item.userid) ? '已关注' : '关注'}}</button>
					</view>
				</view>
        <view class="jd-card-box" v-if="item.jdInfo && item.jdInfo.jdPosition">
        	<view class="title flex between center-v">
        		<view class="line"></view>
        		<view class="text">
        			发布的职位
        		</view>
        		<view class="line"></view>
        	</view>
        </view>
        <view class="fabu-job" v-if="item.jdInfo && item.jdInfo.jdPosition"  @tap.stop="toJdDetail(item)">
        	<view class="job-tit  flex between">
        		<view class="tit">
        			{{item.jdInfo.jdPosition}}
        		</view>
        		<view v-if="item.jdInfo.jdSalary.length && detail.jdInfo.jdSalary[0].name === '面议'" class="xinzi">
        			{{item.jdInfo.jdSalary[0].name === '面议' ? '面议':''}}
        		</view>
        		<view v-if="item.jdInfo.jdSalary.length && detail.jdInfo.jdSalary[0].name !== '面议'" class="xinzi">
        			{{item.jdInfo.jdSalary[0].name}}~{{item.jdInfo.jdSalary[1].name}}
        		</view>
        	</view>
        	<view class="company-info">
        		{{item.jdInfo.enterpriseName}}
        	</view>
        	<view class="flex job-list">
        		<text v-if="item.jdInfo.jdPlace">{{item.jdInfo.jdPlace}}</text>
        		<text v-if="item.jdInfo.jdYear">{{item.jdInfo.jdYear}}</text>
        		<text v-if="item.jdInfo.jdDegree">{{item.jdInfo.jdDegree}}</text>
        	</view>
        </view>
				<view v-if="!item.noPerm && item.videoUrl.length">
				  <view class="video-box" :style="{height: getImagePortraitHeight(item)}">
				  	<image v-if="showVideo !== index" :src="item.videoCover | qiniuUrlDecrypt" class="cover" mode="aspectFit" @tap.stop="play(index)"></image>
				  	<image v-if="showVideo !== index" src="https://qiniu.chinardr.net/static/components/video/play.png" class="play" mode="aspectFit" @tap.stop="play(index)"></image>
				  	<video v-if="showVideo === index" :src="item.videoUrl | qiniuUrlDecrypt" objectFit="contain" controls autoplay auto-pause-if-navigate auto-pause-if-open-native></video>
				  </view>
				  <view class="desc text-ellipsis">{{item.videoDesc}}</view>
				  <view class="video-bottom flex center-v between">
				  	<view class="position flex center-v">
				  		<i class="rdr rdrweizhi"></i> {{item.location}}
				  	</view>
				  	<view class="cz-box flex center-v">
				  		<auth-button @success="handleLike(item)">
				  			<view class="like flex center-v">
				  				<i :class="[item.isFonded ? 'active':'', item.isFonded ? 'iconfont icon-xindong-dianjihou':'iconfont icon-xindong-dianjiqian',  'flex center rdr']"></i>
				  				{{item.fondedCount}}
				  			</view>
				  		</auth-button>
              <auth-button @success="handleCollect(item)">
              	<view class="like collect flex center-v">
              		<i :class="[item.isFavorited ? 'active':'', item.isFavorited ? 'iconfont icon-a-shoucangdianji':'iconfont icon-a-lujing218',  'flex center rdr']"></i>
              		{{item.favoriteCount}}
              	</view>
              </auth-button>
				  		<view class="share flex center-v" @tap.stop="handleRepost(item,index)">
				  			<button class="share-icon" type="default" >
				  				<i class="iconfont icon-zhuanfa-dianjiqian"></i>
				  			</button>
				  			{{item.transpondCount}}
				  		</view>
				  		<auth-button @success="openTalkFunc(item)">
				  			<view class="talk flex center-v">
				  				<i class="iconfont icon-pinglun-dianjiqian"></i>
				  				{{getCommentCountById(item.videoId)}}
				  			</view>
				  		</auth-button>
				  	</view>
				  </view>
				  <view class="text-ellipsis-time">{{item.cTime | getDateDiff}}</view>
        </view>
        <view class="video-box flex center" style="height: 358rpx" v-if="item.noPerm || !item.videoUrl.length">
          <view class="deleted flex center" style="height: 100%;width: 100%; background-color: rgba(0,0,0,0.3);" v-if="item.noPerm">该视频已设置权限</view>
          <view class="deleted flex center" style="height: 100%;width: 100%; background-color: rgba(0,0,0,0.3);" v-else-if="!item.videoUrl.length">该视频已被删除</view>
        </view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		get_fond_click,
		applet_share_add
	} from "@/api/video/index.js";
  import {
    applet_video_setPerm
  } from '@/api/user'
	import {
	  mapState
	} from 'vuex';
	export default {
		name:"user-video-card",
		data() {
			return {
				currentVideoIndex:-1,	//当前视频播放索引
				loading: false,
				// 视频类型
				typeList: ['最新', '最赞', '最热'],
				// 控制视频标签渲染
				showVideo: null,
				// 控制视频菜单
				showMenu:true,
				currentVideoPrivacy:0, //当前简历视频权限id
				videoId: '',//隐私设置视频简历id
        currentBlackList:[]
			};
		},
		computed: {
		  ...mapState({
				followUserList: (state) => state.user.followUserList, // 关注用户列表，判断是否已经关注
				userid: (state) => state.user.userid, //个人id
		    personInfo: (state) => state.user.personInfo, // 用户信息
				add:(state) => state.components.shareBottomPannal.add, // 增加分享数
				refVideoId:(state) => state.components.shareBottomPannal.videoId, // 视频id
		  })
		},
		props: {
			// 接收获取视频列表
			videoList:{
				type:Array,
				default:[]
			},
			isLoginUser: {
				type: Boolean,
				default: false
			}
		},
		watch:{
		},
		methods:{
			//关注取消关注
			follow(item) {
				let {
					isFollowed
				} = item
				if(item.type == 5){
					this.toggleBusinessFollow(item).then(() => item.isFollowed = !isFollowed)
				}else{
					this.toggleFollow(item).then(() => item.isFollowed = !isFollowed)
				}
			},
			// 设置video盒子的高度
			getImagePortraitHeight(detail){
				let height = 569;
				if(detail.videoHeight > 10  && detail.videoWidth > 10){
					height =  635 * detail.videoHeight / detail.videoWidth;
				}
				return Math.ceil(height) + "rpx";
			},
			// 获取评论数
			getCommentCountById(videoId){
				let commentCount = 0
				this.videoList.forEach( item => {
					if(videoId == item.videoId) {
						commentCount = item.commentCount
					}
				})
				return commentCount
			},
			// 控制视频标签渲染
			play(idx) {
				this.showVideo = idx
				// console.log(this.showVideo)
			},
			// 视频评论
			openTalkFunc(item){
				this.openTalk(item)
			},
			// 视频点赞
			handleLike(item) {
				uni.showLoading({
					title: '加载中'
				})
				this.like(item, true).then(res => {
          uni.$emit('refreshResume',item)
					uni.hideLoading()
				})
			},
      // 视频收藏/取消收藏
      handleCollect(item) {
        this.collectForVideo(item).then(res=> {
         //console.log(res);
        })
      },
			// 视频分享
			handleRepost(item,index) {
				this.idx= index;
				// let personid = this.personid
				uni.setStorageSync('modeltype','list')
				uni.setStorageSync('listSharItem',{
					...item,
					userid:  item.userid ? item.userid : this.personInfo.userid,
					})
				this.$store.commit('video/setListShareItem',{
					...item,
					userid:  item.userid ? item.userid : this.personInfo.userid,
					})
				this.openShare()
			},
			// 打开操作菜单
			openMore() {
				// this.showMenu = !this.showMenu
			},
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
      //跳转到职位详情
      toJdDetail(item){
        let jdId = "";
        let hrUserId = "";
        let videoId = "";
        //发布的职位
        if(item.jdInfo && item.jdInfo.hrUserId){
            jdId = item.jdInfo.id || "";
            hrUserId =item.jdInfo.hrUserId || "";
            videoId = item.videoId || "";
        }

        if(jdId) {
            uni.navigateTo({url: '/pages/enterprise/jd?enterpriseJdId=' + jdId + "&videoId=" + videoId })
        }
        else{
          uni.showToast({
            title: '此视频关联的职位已删除',
            icon: 'none'
          })
        }
      },
		}
	}
</script>

<style lang="scss">
.user-video {
	// min-height: 100vh;
	width: 100vw;
	margin-top: 36.23rpx;
	.typeBar {
		height: 108.69rpx;
		padding-left: 32.6rpx;
		color: #034462;
		.listType-detail {
			height: 43.47rpx;
			width: 110.5rpx;
			border: 3.43rpx solid #034462;
			font-size: 15px;
			font-weight: bold;
			border-radius: 28.11rpx;
			margin-right: 19.92rpx;
			&.act {
				background: #034462;
				color: #FFFFFF;
			}
		}
	}
	.video-card-list {
		width: 100%;
		box-sizing: border-box;
		padding: 0 26rpx;
		.video-card {
			padding: 0 30rpx;
			padding-top: 26rpx;
			margin-bottom: 26rpx;
			padding-bottom: 26rpx;
			background: #FFFFFF;
			box-shadow: 0px 3px 8px 0px #E9E9E9;
			border-radius: 18.11rpx;
			// overflow: hidden;
			position: relative;
			.video-top {
				position: absolute;
				top: -1.7rpx;
				left: 0;
				.top-icon {
					color: #034462;
				}
			}
			.gengduo {
				font-size: 22px;
				position: absolute;
				top: -2rpx;
				right: 34rpx;
				z-index: 100;
			}
			.person-info {
				position: relative;
				.avatar {
					width: 68.84rpx;
					height: 68.84rpx;
					border-radius: 50%;
					background-color: #CCCCCC;
					// font-size: 22px;
					margin-right: 27.17rpx;
					overflow: hidden;
					image {
						width: 100%;
						height: 100%;
					}
				}
				.name {
					width: 410rpx;
          height: 100%;
					.realName {
						font-size: 13px;
						color: #5a5a5a;
						line-height: 32.6rpx;
						height: 32.6rpx;
						margin-bottom: 9.05rpx;
            &.noPosition {
              line-height: 65.2rpx;
              height: 65.2rpx;
            }
					}
				}
				.postion {
					font-size: 12px;
					color: #5a5a5a;
					font-weight: bold;
					height: 32.6rpx;
					line-height: 32.6rpx;
				}
				.follow {
					position: absolute;
					right: 0;
					.button-follow {
						border-radius: 30px;
						font-size: 13px;
						text-align: center;
						line-height: 50rpx;
						color: white;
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
			}
			.video-box {
				margin-top: 27.17rpx;
				border-top-left-radius: 5px;
				border-top-right-radius: 5px;
				position: relative;
				overflow: hidden;
				height: 80%;
				background-color: #fff;
				video {
					width: 100%;
					height: 100%;
				}
				.cover {
					margin: auto;
					display: block;
					height: 100%;
					width: 100%;
				}
				.play {
					width:110rpx;
					height: 110rpx;
					position: absolute;
					left: 50%;
					top: 50%;
					margin-left: -55rpx;
					margin-top: -55rpx;
				}
			}
			.desc {
				margin-top: 14rpx;
				font-size: 13px;
				line-height: 34.42rpx;
				color: #5a5a5a;
				width: 100%;
			}
      .text-ellipsis-time{
        font-size: 13px;
        line-height: 34.42rpx;
        color: #8a8a8a;
        width: 100%;
        text-align: right;
      }
			.position {
				color: #8a8a8a;
				font-size: 13px;
				.rdrweizhi {
					font-size: 18px !important;
				}
			}
			.video-bottom {
    		margin-top: 25.36rpx;
				box-sizing: border-box;
				height: 132rpx;
				position: relative;
				.cz-box {
					color: #8a8a8a;
					.like,.share,.talk {
						 margin-left: 18rpx;
					}
					.like {
						font-size: 13px;
						height: 100%;
						color: #8a8a8a;
						i {
							font-size: 22px;
							&.active {
								color: #d24630;
							}
						}
					}
          .collect i {
            font-size: 16px;
            margin-right: 9.05rpx;
          }
					.share {
						font-size: 13px;
						i {
							font-size: 26px;
						}
						button {
							color: #8a8a8a;
							background-color: transparent;
							border: none;
							margin: 0;
							padding: 0;
							&:after {
								display: none;
							}
						}
					}
					.talk {
						font-size: 13px;
						i {
							font-size: 26px;
						}
						color: #8a8a8a;
					}
				}
			}
			.moreMenu {
				width: 275.36rpx;
				height: 210.14rpx;
				box-shadow: 0px 6px 8px 0px #7F7F7F;
				border-radius: 5px;
				position: absolute;
				bottom: -215.57rpx;
				right: 0;
				background-color: #FFFFFF;
				box-sizing: border-box;
				padding: 27.17rpx 0 27.17rpx 17.17rpx;
				z-index: 999;
				.menu-item {
					height: 33%;
					color: #034462;
				}
				.menu-item :first-child {
					margin-right: 36.23rpx;
				}
			}

      .jd-card-box {
      	.title {
      		margin: 20px 0 10px 0;

      		.line {
      			height: 0;
      			border-bottom: 1px solid #e9e9e9;
      			width: 235.5rpx;
      		}

      		.text {
      			font-size: 11px;
      			color: #9b9b9b;
      		}
      	}
      }

      .fabu-job {
      	.job-tit {
      		.tit {
      			font-size: 15px;
      			font-weight: bold;
      			line-height: 38.04rpx;
      		}
      	}

      	.xinzi {
      		color: #d24630;
      		font-size: 15px;
      		font-weight: bold;
      	}
        .company-info {
            color: #5a5a5a;
            font-size: 13px;
            line-height: 32.6rpx;
            margin-top: 18.86rpx;
        }
        .job-list {
        	margin-top: 18.86rpx;
          margin-bottom: 30.79rpx;
        	text {
        		line-height: 20px;
        		font-size: 12px;
        		color: #5a5a5a;
        		border-radius: 5.43rpx;
        		background-color: #e9e9e9;
        		margin-right: 27.17rpx;
        		display: inline-block;
        		padding: 0 10.86rpx;
        	}
        }
      }

		}
	}
}
</style>
