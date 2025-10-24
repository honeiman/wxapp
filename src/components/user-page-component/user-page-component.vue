/*
* @Description: 个人主页视频简历组件
* @Version: 1.0.0
* QWJ
*/
<template>
	<view class="user-page-component">
		<view class="user-video">
      <view v-for="(item,index) in resumeList" :key="item.videoId">
        <view class="user-video-item" v-if="item.videoUrl">
          <view class="person-info flex">
            <view class="avatar">
              <image
                :src="personInfo.avatar"
                mode="scaleToFill"
              />
            </view>
            <view class="name">
              <view class="realName text-ellipsis">{{personInfo.realName || personInfo.nickName}}</view>
              <view class="postion flex">
                <view class="text-ellipsis">{{ personInfo.jobTitle }}</view>
                <view v-if="personInfo.jobTitle && personInfo.jobYear" style="margin: 0 10rpx">|</view>
                <view> {{ personInfo.jobYear }} </view>
                <view v-if="personInfo.jobYear && personInfo.degree" style="margin: 0 10rpx">|</view>
                <view class="text-ellipsis">{{ personInfo.degree }}</view>
              </view>
            </view>
           <!-- <view class="gengduo">
              <text class="iconfont icon2 icon-gengduo more" @tap="videoSet(index)" v-show="isLoginUser"></text>
            </view> -->
          </view>
          <view class="user-video-img" :style="{height: getImagePortraitHeight(item)}">
            <image v-if="showVideo !== index"
              :src="item.videoCover | qiniuUrlDecrypt"
              class="user-video-image"
              mode="aspectFit"
              @tap.stop="play(index)"></image>
            <image v-if="showVideo !== index" src="https://qiniu.chinardr.net/static/components/video/play.png" class="play" mode="aspectFit" @tap.stop="play(index)"></image>
            <video v-if="showVideo === index"  autoplay auto-pause-if-navigate auto-pause-if-open-native :src="item.videoUrl | qiniuUrlDecrypt" class="user-video-image" :id="item.videoId"></video>
          </view>
          <view class="user-video-bottom">
            <view class="user-video-bottom-title">{{item.videoDesc}}</view>
            <view class="user-video-bottom-info flex between">
              <view class="location flex center-v">
                <i class="rdr rdrweizhi"></i> {{item.location}}
              </view>
              <view class="flex between video-czbox">
                <view class="cz-box flex">
                  <auth-button @tap="handleLike">
                    <view class="like flex center-v">
                      <i @tap="isResumeSet?'':toLike(item,index)" :class="[item.isFonded ? 'active':'', item.isFonded ? 'iconfont icon-xindong-dianjihou':'iconfont icon-xindong-dianjiqian',  'rdr']"></i>
                      {{item.fondedCount}}
                    </view>
                  </auth-button>
                  <view class="share flex center-v" @tap="isResumeSet?'':handleRepost(item,index)">
                    <button class="share-icon"  type="default" >
                      <i class="iconfont icon-zhuanfa-dianjiqian"></i>
                    </button>
                    {{item.transpondCount}}
                  </view>
                  <auth-button>
                    <view class="talk flex center-v">
                      <i class="iconfont icon-pinglun-dianjiqian"  @tap="isResumeSet?'':hanldeOpenTalk(item,index)"></i>
                       {{item.commentCount}}
                    </view>
                  </auth-button>
                </view>
              </view>
            </view>
            <view class="user-video-bottom-time">{{item.cTime | getDateDiff}} 发布</view>
          </view>
        </view>
      </view>
		</view>
		<loading v-model="loading" v-if="loading === 'loading'"></loading>
			<view v-if="!resumeList.length" class="no-video">暂无视频简历</view>
			</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
	import {
    applet_resume_videoResumeList,
    applet_video_setPerm
  } from '@/api/user'
	import {applet_video_delete ,get_fond_click} from "@/api/video/index.js";
	export default {
		data() {
			return {
				showVideo: null,
				deletedMyVideoIdx: 0,//删除的视频的下标
				idx:'', // 分享item的下标用来更新分享数
				loading: 'more', // 页面loading
				currentVideoIndex:-1,	//当前视频播放索引
				resumeList:{},	//视频简历列表
				currentVideoContext:null,	//当前操作视频上下文对象
				showShare:false,	//是否显示转发弹框
				videoResumeId:'',	//隐私设置视频简历id
				currentResumePrivacy:0, //当前简历视频权限id
        currentBlackList:[]
			}
		},
		computed: {
			...mapState({
				personInfo: state => state.user.personInfo, // 用户信息
				deletedMyVideoId: state => state.video.deletedMyVideoId,
				refVideoId:(state) => state.components.shareBottomPannal.videoId,
				add:(state) => state.components.shareBottomPannal.add,
        totalTalkList: (state) => state.video.talkList.length,  // 评论列表长度
        currentClickVideo: state => state.video.currentClickVideo ,//当前点击视频信息
			}),
			isLoginUser(){
				const personid = this.personid;
				const userid = uni.getStorageSync('userid');
				return personid == userid;
			},
			videoListLen(){
				const personid = this.personid;
				const id = personid;
				const arr = this.$store.getters['video/get_videoList_by_id'](id)
				return arr.length
			},
			videoList(){
				const personid = this.personid;
				const id = personid;
				const arr = this.$store.getters['video/get_videoList_by_id'](id)
				return arr
			}
		},
		mounted(){
      // 监听视频列表点赞，同步数据
      uni.$on('refreshResume',res => {
        this.resumeList.map(item => {
          if(item.videoId == res.videoId) {
            item.isFonded = res.isFonded
            item.fondedCount = res.fondedCount
          }
        })
      })
      uni.$on('setVideoPrivacy',res => {
        this.resumeList.map(item => {
          if(item.videoId == res.videoId) {
            item.permSet = res.permSet
            item.blackList = res.blackList
          }
        })
      })
			if(!this.isLoginUser) { //不是自己挂载的时候请求
				this.getData()
			}
		},
		watch:{
			deletedMyVideoId: { //删除视频的id
				handler(n) {
					const idx = this.resumeList.findIndex( item => item.videoId == n)
					if(idx >= 0 ) {
						this.resumeList.splice(idx,1)
					}
				}
			},
			videoListLen(n, o){ //监视上传的视频数量动态请求数据,并且是上传才请求,删除不请求
				if(n && n > o) {
					if(this.isLoginUser){ //如果查看的是他人则不请求数据
						this.getData() //是自己在这里请求
					}
				}
			},
			add:{ // 监听add动态更改分享数据的更新
				handler(n, o) {
          if(!this.resumeList.length) return
					this.resumeList.map( item => {
						if(item.videoId == this.refVideoId) {
							item.transpondCount++
						}
					})
				},
			},
      totalTalkList(n,o){ //监听评论数据变化，别人评论的时候，动态改变数据
        this.resumeList.map(item => {
          if(item.videoId == this.currentClickVideo.videoId) {
            item.commentCount = n
          }
        })
      },
		},
    beforeDestroy() {
      // 销毁页面监听
      uni.$off()
    },
		methods: {
			// 设置video盒子的高度
			getImagePortraitHeight(detail){
				let height = 569;
				if(detail.videoHeight > 10  && detail.videoWidth > 10){
					height =  635 * detail.videoHeight / detail.videoWidth;
				}
				return Math.ceil(height) + "rpx";
			},
			play(idx) {
				this.showVideo = idx
				console.log(this.showVideo)
			},
			//更新数据
			getData(){
				let personid = this.personid
				if(!personid) return;
				let params={
			  	personid,
			  	currentPage: 1,
			  	pageSize: 9
				}
				applet_resume_videoResumeList(params).then(res=>{
					this.resumeList = res.list
					if(this.isLoginUser){
						this.$store.commit('user/setMyResumeList',{list:this.resumeList,type:2})
					}
				})
			},
			//打开评论
			hanldeOpenTalk(item,index){
				const videoId = item.videoId ||item.$orig.videoId
				let selectedItem = null
				this.videoList.map( item => {
					if(videoId == item.videoId) {
						selectedItem = item
					}
				})
				const obj = {videoId: selectedItem.videoId, id: this.personid,commentCount:selectedItem.commentCount  }
				this.$store.commit('video/setCurrentClickVideo',obj) //每次点击评论的时候存入视频信息
				this.openTalk(selectedItem)
        if(this.currentClickVideo) {
          this.resumeList[index].commentCount = this.currentClickVideo.commentCount
        }
			},
			//转发
			handleRepost(item,idx){
				const selectedItem = item.$orig || item
				this.idx = idx
				let personid = this.personid
				selectedItem.videoId = selectedItem.videoId
				uni.setStorageSync('modeltype','list')
				uni.setStorageSync('listSharItem',{
					...selectedItem,
					userid: personid,
          index:idx,
					avatar: uni.getStorageSync('userAvatar')
				})
				this.$store.commit('video/setListShareItem',{
					...selectedItem,
					userid: personid,
					avatar: uni.getStorageSync('userAvatar')
				})
        //视频简历支持
				this.openShare();
        uni.$emit('sharePannelItemMenuControl',  {hideSetTop: true,hideText:true});
			},
			//点赞
			toLike(item,idx){
        //debugger;
				console.log(item)
				const selectedItem = item.$orig || item
				const videoId = selectedItem.videoId;
        this.like(item).then(res => {
          const id = this.getUserid()
          const currentResume = this.resumeList[idx]
          currentResume.isFonded = !currentResume.isFonded;
          if (currentResume.isFonded) {
          	currentResume.fondedCount++
          } else {
          	currentResume.fondedCount--
          }
          const params = {id: id, videoId, isFonded: currentResume.isFonded , fondedCount: currentResume.fondedCount}
          this.$store.commit('video/update_list_like_byId', params);
        })
			},
		},
		props: {
			personid: {   //被查看人
				type: String,
			},
			//是否为简历设置页面
			isResumeSet:{
				type:Boolean,
				default:false
			}
		}
	}
</script>

<style lang="scss" scoped>
	.likeActive {
		color: #d24630;
		animation: iconEnlarge 0.4s;
		animation-fill-mode: forwards;
	}
	.no-video{
		text-align: center;
	}
	.pause{
		z-index: 1000;
		width: 120rpx;
		height: 120rpx;
		position: absolute;
    top: 0;
    bottom: 0;
		left: 0;
		right: 0;
		margin:  auto;
	}
	.iconfont {
		padding-left: 18rpx;
	}
	.user-page-component {
		margin-top: 26rpx;
		.user-video {
			background-color: #f1f1f1;
			width: 750rpx;
			display: flex;
			flex-direction: column;
			.user-video-item {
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
						width: 410rpx;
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
						color: #000000;
						font-weight: bold;
						height: 32.6rpx;
						line-height: 32.6rpx;
					}
					.gengduo {
						position: absolute;
						right: 0;

					}
				}
				.user-video-img {
					margin-top:30rpx;
					height: 500rpx;
					position: relative;
					video {
						width: 100%;
						height: 100%;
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
					.user-video-image {
						display: block;
						height: 100%;
						width: 100%;
					}
					.user-video-img-bottom {
						border-radius: 15rpx 15rpx;
						font-size: 24rpx;
						color: white;
						font-weight: 300;
						position: absolute;
						bottom: -60rpx;
						width: 620rpx;
						height: 60rpx;
						background-color: rgba($color: rgb(3, 68, 98), $alpha: 0.8);
						.user-video-img-bottom-left,
						.user-video-img-bottom-right {
							height: 60rpx;
							display: flex;
							align-items: center;
						}
						.user-video-img-bottom-right {
							position: absolute;
							right: 10rpx;
						}
						.icon1 /deep/ {
							color: white;
							font-size: 40rpx;
						}
					}
				}
				.user-video-bottom {
					color: #888888;
					.user-video-bottom-title {
						margin-top: 14rpx;
						font-size: 13px;
						line-height: 34.42rpx;
						color: #5a5a5a;
						width: 100%;
					}

          .user-video-bottom-time{
              font-size: 13px;
              line-height: 34.42rpx;
              color: #8a8a8a;
              text-align: right;
          }


					.user-video-bottom-info {
						margin-top: 25.36rpx;
						box-sizing: border-box;
						height: 132rpx;
						position: relative;
						.location {
							font-size: 13px;
							color: #8a8a8a;
						}
						.video-czbox {
							justify-content: flex-end;
							width: 300rpx;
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
									box-sizing: border-box;
									padding-top: 7rpx;
									font-size: 13px;
									color: #8a8a8a;
								}
							}
							i {
								font-size: 24px;
								color: #8a8a8a;
							}
						}
					}
					.icon2 {
						font-size: 40rpx;
						padding-right: 6rpx;
					}
					.more {
						position: absolute;
						right: -20rpx;
						top: 34rpx;
					}
				}
			}
		}
	}
</style>
