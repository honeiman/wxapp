/*
 * @Description: 	视频卡片
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view :class="[isCard ? 'card' : '', 'video-work-card-component']" :style="{width: isJd? '100%' : '' , padding: isJd? 0 : ''}">
		<view class="person-info flex" v-if="!isJd">
			<view class="avatar">
				<image
					:src="detail.avatar"
					mode="scaleToFill"
				/>
			</view>
			<view class="name">
				<view class="realName text-ellipsis">{{detail.realName || detail.nickName}}</view>
				<view class="postion flex" v-if="detail.jobTitle || detail.jobYear || detail.degree">
          <text class="text-ellipsis" v-if="detail.jobTitle">{{ detail.jobTitle}}</text>
          <text class="text-ellipsis" v-if="detail.jobTitle && detail.jobYear" style="margin: 0 10rpx">|</text>
          <text class="text-ellipsis" v-if="detail.jobYear" >{{ detail.jobYear }}</text>
          <text class="text-ellipsis" v-if="(detail.jobTitle || detail.jobYear) && detail.degree" style="margin: 0 10rpx">|</text>
          <text class="text-ellipsis" v-if="detail.degree">{{ detail.degree }}</text>
          <text class="text-ellipsis" v-if="!detail.jobYear && detail.university" style="margin: 0 10rpx">|</text>
          <text class="text-ellipsis" v-if="!detail.jobYear && detail.university">{{ detail.university }}</text>
				</view>
			</view>
			<auth-button @success='follow(detail)' class="followBtn" v-if="detail.userid !== userid">
				<view class="sc">
					<button :loading="loading" :class="[detail.isFollowed ? 'button-bg-grey' :'button-bg-red', 'button-follow flex right']">{{detail.isFollowed ? '已关注' : '关注'}}</button>
				</view>
			</auth-button>
		</view>
    <view v-if="!detail.noPerm && detail.videoUrl.length">
      <view class="jd-card-box" v-if="!isJd && detail.jdInfo && detail.jdInfo.jdPosition">
        <view class="title flex between center-v">
          <view class="line"></view>
          <view class="text">
            发布的职位
          </view>
          <view class="line"></view>
        </view>
      </view>
      <view class="fabu-job" v-if="!isJd && detail.jdInfo && detail.jdInfo.jdPosition"  @tap.stop="toJdDetail(detail)">
        <view class="job-tit  flex between">
          <view class="tit">
            {{detail.jdInfo.jdPosition}}
          </view>
          <view v-if="detail.jdInfo.jdSalary.length && detail.jdInfo.jdSalary[0].name === '面议'" class="xinzi">
            {{detail.jdInfo.jdSalary[0].name === '面议' ? '面议':''}}
          </view>
          <view v-if="detail.jdInfo.jdSalary.length && detail.jdInfo.jdSalary[0].name !== '面议'" class="xinzi">
            {{detail.jdInfo.jdSalary[0].name}}~{{detail.jdInfo.jdSalary[1].name}}
          </view>
        </view>
      <!-- 	<view class="company-info">
          {{detail.jdInfo.enterpriseName}}
        </view> -->
        <view class="flex job-list">
          <text v-if="detail.jdInfo.jdPlace">{{detail.jdInfo.jdPlace}}</text>
          <text v-if="detail.jdInfo.jdYear">{{detail.jdInfo.jdYear}}</text>
          <text v-if="detail.jdInfo.jdDegree">{{detail.jdInfo.jdDegree}}</text>
        </view>
      </view>
      <view class="video-info" :style="{height: getImagePortraitHeight(this.detail)}">
        <image v-if="info.videoUrl && !showVideo" :src="info.videoCover | qiniuUrlDecrypt" class="cover" mode="aspectFill" @tap.stop="play(info)"></image>
        <image v-if="info.videoUrl && !showVideo" src="https://qiniu.chinardr.net/static/components/video/play.png" class="play" mode="aspectFit" @tap.stop="play(info)"></image>
        <video v-if="info.videoUrl && showVideo" autoplay  :src="info.videoUrl | qiniuUrlDecrypt" controls></video>
      </view>
      <view class="desc-info"  v-if="info.videoUrl">
        {{info.videoDesc}}
      </view>
      <view class="flex between video-czbox" v-if="!isJd">
        <view class="position flex center-v">
          <i class="rdr rdrweizhi"></i> {{info.location}}
        </view>
        <view class="cz-box flex">
          <auth-button @tap="handleLike">
            <view class="like flex center-v">
              <i @tap="handleLike" :class="[info.isFonded ? 'active':'', info.isFonded ? 'iconfont icon-xindong-dianjihou':'iconfont icon-xindong-dianjiqian',  'rdr']"></i>
              {{info.fondedCount}}
            </view>
          </auth-button>
          <auth-button @success="handleCollect">
            <view class="collect flex center-v" style="height: 100%;margin-left: 9.05rpx;">
              <i :class="[info.isFavorited ? 'active':'', info.isFavorited ? 'iconfont icon-a-shoucangdianji':'iconfont icon-a-lujing218',  'flex center rdr']" style="font-size: 16px;margin-right: 9.05rpx;"></i>
              {{info.favoriteCount||0}}
            </view>
          </auth-button>
          <view class="share flex center-v" @tap.stop="handleRepost(info)">
            <button class="share-icon"  type="default" >
              <i class="iconfont icon-zhuanfa-dianjiqian"></i>
            </button>
            {{info.transpondCount}}
          </view>
          <auth-button @success="openTalk(detail)">
            <view class="talk flex center-v">
              <i class="iconfont icon-pinglun-dianjiqian"></i>
              {{info.commentCount}}
            </view>
          </auth-button>
        </view>
      </view>
     <!-- <view class="text-ellipsis-time" v-if="!isJd && isEnterpriseAdmin">{{detail.cTime | getDateDiff}} 发布</view> -->
      <view class="text-ellipsis-time" v-if="!isJd">{{detail.cTime | getDateDiff}}</view>
    </view>
    <view class="video-box flex center" style="height: 358rpx" v-if="detail.noPerm || !detail.videoUrl.length">
      <view class="deleted flex center" style="height: 100%;width: 100%; background-color: rgba(0,0,0,0.3);" v-if="detail.noPerm">该视频已设置权限</view>
      <view class="deleted flex center" style="height: 100%;width: 100%; background-color: rgba(0,0,0,0.3);" v-else-if="!detail.videoUrl.length">该视频已被删除</view>
    </view>
    <wyb-loading ref="loading" type="rectangle" animation="zoom-lessen" />
	</view>
</template>

<script>
	// 点赞

	import {
		get_fond_click,
		applet_share_add
	} from "@/api/video";
	import {mapState} from 'vuex'
	import {
		EventBus
	} from '@/utils/event-bus.js';
	export default{
		name:"video-work-card",
		data(){
			return {
				videoId: '', // 视频id
				info:{}, // 视频卡片数据
				// 控制video标签的渲染
				showVideo:false,
				userid: uni.getStorageSync('userid')
			}
		},
		props:{
			isJd: {
				type: Boolean,
				default: false
			},
			detail:{  // 视频数据
				type:Object,
				default:() => ({})
			},
			isCard:{  // 判断当前类型设置对应样式
				type:Boolean,
				default:true
			},
      isEnterpriseAdmin:{  // 判断当前类型设置对应样式
        type:Boolean,
        default:false
      },
			idx: { // 播放的视频id
				type: Number,
				default:0
			}
		},
		watch:{
			add:{  // 增加分享数
				handler(n, o) {
					if(this.refVideoId == this.info.videoId){
						++this.info.transpondCount
					}
				},
			},
			detail:{  // 视频详情
				handler(n,o){
					this.info = n
				},
				deep: true,
				immediate:true,
			}
		},

		computed:{
			...mapState({
				moreVideoList:state => state.user.moreVideoList,
				moreVideoListDb:state => state.user.moreVideoListDb,
				add:(state) => state.components.shareBottomPannal.add,  // 处理分享数
				refVideoId:(state) => state.components.shareBottomPannal.videoId,	// 视频id
			})
		},
		methods:{
			// 设置video盒子的高度
			getImagePortraitHeight(detail){
				let height = 569;
				if(detail.videoHeight > 10  && detail.videoWidth > 10){
					height =  635 * detail.videoHeight / detail.videoWidth;
				}
				return Math.ceil(height) + "rpx";
			},
			//关注取消关注
			follow(item) {
				this.loading = true
				this.toggleFollow(item).then(() => {
					const isFollowed = !item.isFollowed
					const userid = this.detail.userid
					uni.$emit('workCardFollow',{isFollowed, userid})
				}).finally(() => this.loading = false)
			},
			// 播放视频
			play() {
				this.showVideo = true
				EventBus.$emit('toPlay1',this.idx)
			},
			// 点赞
			handleLike(){
				const {
					videoId
				} = this.info;
				return get_fond_click({
					videoId
				}).then(res => {
					const {
						isFonded
					} = this.info;
					this.info.isFonded = !isFonded;
					if (isFonded) {
						// --
						--this.info.fondedCount
					} else {
						// ++
						++this.info.fondedCount
					}
				})
			},
      // 视频收藏/取消收藏
      handleCollect() {
        this.collectForVideo(this.info).then(res => {
          uni.hideLoading()
        })
      },
			// 分享
			handleRepost(info) {
				uni.setStorageSync('modeltype','list')
				uni.setStorageSync('listSharItem',info)
				this.$store.commit('video/setListShareItem',info)
				this.openShare()
			},
    //跳转到职位详情
      toJdDetail(item){
        let jdId = "";
        let hrUserId = "";
        let videoId = "";
        //发布的职位
        if(item.jdInfo && item.jdInfo.hrUserId){
            jdId = item.jdInfo.id || "";
            hrUserId =item.jdInfo.hrUserId;
            videoId = item.videoId || "";
        }

        if(jdId) {
            uni.navigateTo({url: ('/pages/enterprise/jd?enterpriseJdId=' + jdId + "&videoId=" + videoId)})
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
	.video-work-card-component{
    margin: 0 auto;
    box-sizing: border-box;
    border-radius: 18.11rpx;
    position: relative;
    background-color: #fffeff;
    padding: 26rpx 30rpx;
    margin-bottom: 26rpx;
    width: 700rpx;
		.person-info {
			position: relative;
			.followBtn {
				position: absolute;
				right:0;
				top:0;
				.sc {
					color: #9b9b9b;

					i {
						font-size: 30px;
					}

					.button-follow {
						// background-color: #d24630;
						border-radius: 30px;
						/* width: 100rpx; */
						// height: 50rpx;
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
			.avatar {
				width: 68.84rpx;
				height: 68.84rpx;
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
			.name {
				width: 400rpx;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
				.realName {
					font-size: 13px;
					color: #5a5a5a;
					line-height: 32.6rpx;
					height: 32.6rpx;
					margin-bottom: 9.05rpx;
				}
			}
			.postion {
				font-size: 12px;
        color: #5a5a5a;
				font-weight: bold;
				height: 32.6rpx;
				line-height: 32.6rpx;
			}
			.gengduo {
				position: absolute;
				right: 0;

			}
		}
		&.card {
			margin: auto auto 27.17rpx;
			padding: 27.17rpx;
			border-radius: 18.11rpx;
			box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
		}
		background-color: #ffffff;
		overflow: hidden;
		.sj {
			width: 0;
			// background-color: #979797;
			border-top: 36.23rpx solid #979797;
			border-right: 36.23rpx solid transparent;
			border-bottom: 36.23rpx solid transparent;
			border-left: 36.23rpx solid #979797;
			margin-top: -27.17rpx;
			margin-left: -27.17rpx;
		}
		.xtb {
			font-size: 22px;
		}
		.date-info{
			padding-bottom: 10.86rpx;
			// margin-top: -36.23rpx;
			.day{
				font-size: 50.72rpx;
				font-weight: 600;
				color: #034462;
			}
			.month{
				font-size: 21.73rpx;
				font-weight: 600;
				color: #8a8a8a;
				padding:0 9.05rpx;
			}
			.date{
				font-size: 25.36rpx;
				font-weight: 600;
				color: #8a8a8a;
			}
		}
		.video-info{
			margin-top: 27.17rpx;
			border-top-left-radius: 5px;
			border-top-right-radius: 5px;
			position: relative;
			overflow: hidden;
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

		.desc-info{
			margin-top: 20rpx;
			font-size: 13px;
			line-height: 1.5;
			color: #5a5a5a;
			width: 100%;
		}
		.video-czbox {
			.position {
				color: #8a8a8a;
				font-size: 13px;
				i {
					font-size: 18px !important;
				}
			}
			.cz-box {
				&>view {
					color: #8a8a8a;
					font-size: 13px;
					
				}
				.like {
					font-size: 13px;
					height: 100%;
					color: #8a8a8a;
          padding: 0 10rpx;
					i {
						font-size: 22px;

						&.active {
							color: #d24630;
						}
					}
				}
        .collect {
        	font-size: 13px;
        	height: 100%;
        	color: #8a8a8a;
          padding: 0 10rpx;
        	i {
        		font-size: 22px;
        
        		&.active {
        			color: #d24630;
        		}
        	}
        }
				.share {
					button {
						color: #fff;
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
					color: #8a8a8a;
          padding: 0 10rpx;
				}
			}
			i {
				font-size: 26px;
				color: #8a8a8a;
			}
		}

    .text-ellipsis-time{
      font-size: 13px;
      line-height: 34.42rpx;
      color: #8a8a8a;
      width: 100%;
      text-align: right;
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

</style>
