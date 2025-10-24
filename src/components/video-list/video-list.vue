/*
* @Description: 首页沉浸式滑动视频组件
* @Version: 1.0.0
* mikahuang
*/
<template>
  <view class="model-list-component">
    <view class="swiper-video-list">
      <swiper class="video-swiper" :circular="circular" :easing-function="easingFunction" vertical :current="current"
        :duration="duration" v-if="videoList.length" @animationfinish="changeSwiperFinish" @change="changeSwiper"
        @transition="transitionSwiper">
        <swiper-item class="swiper-item" v-for="(item, index) in videoList" :key="item.videoId" :data-id="item.videoId">
          <template v-if="Math.abs(currentVideoIndex - index) <= 1 ? true : false">
            <view class="deleted flex center" v-if="item.noPerm">该视频已设置权限</view>
            <view class="deleted flex center" v-else-if="!item.videoUrl.length">该视频已被删除</view>
            <slot-box :ref="'ref' + index">
              <image v-if="item.videoCover" :src="item.videoCover | qiniuUrlDecrypt"
                :mode="item.videoHeight <= item.videoWidth ?  'aspectFit' : 'aspectFill'" class="cover-image"></image>
            </slot-box>
            <view class="cover-box" v-if="item.videoUrl.length">
              <job-info class="job-info-position" :item="item" :channel="channel" />
              <video-like-card :toUser="toUser" class="like-card-position" :item="item" :isFullPage="isFullPage"
                v-show="!isFullPage" />
            </view>
            <view class="video-box">
              <view :style="{position:'fixed',left:`${x-50}px`,top:`${y-90}px`,zIndex:'10000'}" v-if="ifDBClick"
                @tap="togglePlay(item,$event)">
                <i :class="['iconfont icon-xindong-dianjihou-copy dbClickIcon']"></i>
              </view>
              <video :id="'video_'+ channel + '_' + item.videoId" class="video_item" :data-item="item" :autoplay="false"
                :loop="loop" :controls="isFullPage" enable-play-gesture enable-progress-gesture auto-pause-if-navigate
                auto-pause-if-open-native :custom-cache="false" :show-center-play-btn="false"
                :src="item.videoUrl | qiniuUrlDecrypt" :data-id="item.videoId"
                :object-fit="item.videoHeight <= item.videoWidth ?  'contain' : 'cover'" :data-index="index"
                @play="onPlay" @pause="onPause" @ended="onEnded" @error="onError" @timeupdate="onTimeUpdate"
                @waiting="onWaiting" @progress="onProgress" @fullscreenchange="fsChange"
                @loadedmetadata="onLoadedMetaData">
                <view class="play flex center" @tap="togglePlay(item,$event)" :data-item="item" :data-index="index"
                  v-if="!isFullPage">
                  <image src="https://qiniu.chinardr.net/static/components/video/play.png" mode="aspectFit"
                    v-if="showPlayImage" />
                </view>
                <view class="cover-box" v-if="item.videoUrl.length">
                  <video-like-card :toUser="toUser" class="like-card-position"
                    :class="[isFullPage? 'full-page-like':'']" :item="item" :isFullPage="isFullPage"
                    v-show="isFullPage" />
                </view>
                <text :class="['video-duration']" v-show="!loading && !isFullPage">{{progressShowTime}}</text>
                <view class="icon-quanping iconfont full-page flex center"
                  @tap="navToFullPage(item.videoUrl,item.videoHeight,item.videoWidth,item.videoId)"
                  v-show="!loading && !isFullPage"></view>
              </video>
            </view>
            <slider :class="['slider1']" v-show="!loading && !isFullPage && !item.noPerm" @changing="sliderChanging"
              @change="sliderChange" :value="progress" :block-size="12" left-icon="cancel"
              right-icon="success_no_circle" :max="Math.floor(progressTime.duration)" />
            <view v-if="loading" :class="[loading ? 'active':'','video-loading']">
              <view class="box"></view>
            </view>
          </template>
        </swiper-item>
      </swiper>
    </view>
  </view>
</template>

<script>
  export default {
    data() {
      return {
        //点击时x,y坐标
        x: '',
        y: '',
        //是否双击
        ifDBClick: false,
        //双击计时器
        DBClickTimer: null,
        //视频时长
        videoTime: 0,
        //是否显示播放按钮
        showPlayImage: false,
        //加载
        loading: true,
        //进度条
        progress: 0,
        //当前索引
        current: 0,
        //当前video进度信息
        progressTime: {
          currentTime: 0,
          duration: 0
        },
        progressShowTime: "00:00",
        //当前视频索引
        currentVideoIndex: 0,
        //当前视频数据
        currentVideoData: null,
        //当前视频dom
        currentVideoContext: null,
        //判断是否全屏
        isFullPage: false,
        // 当前滑块位置
        cindex: 0
      };
    },
    props: {
      //视频列表频道
      channel: {
        type: String,
        default: "0"
      },
      //swiper切换效果
      duration: {
        type: Number,
        default: 200
      },
      //swiper切换效果
      easingFunction: {
        type: String,
        default: 'linear'
      },
      //swiper切换效果
      loop: {
        type: Boolean,
        default: true
      },
      //swiper循环播放
      circular: {
        type: Boolean,
        default: false
      },
      //当前播放视频列表
      videoList: {
        type: Array,
        default: []
      }
    },
    mounted() {
      // //播放第一个视频
      let app = getApp()
      this.updateVideo(0);
      app.globalData.isFonded = this.currentVideoData.isFonded
      uni.$on('changePause', () => {
        this.pause()
      })
      uni.$on('changeFlag', () => {
        // this.isFullPage = false
        this.currentVideoContext.exitFullScreen()
        // this.navToFullPage()
      })
    },
    //销毁事件,销毁视频引用
    // destroyed() {
    // 	this.currentVideoContext = null;
    // },
    methods: {
      //暂停视频
      PauseVideo() {
        this.showPlayImage = true
        this.currentVideoContext && this.currentVideoContext.pause()
      },
      // 处理视频时长数据
      newVideoDuration(currentTime) {
        //this.progressTime.duration  当前播放视频总时长
        let fullTime = Math.floor(this.progressTime.duration)
        let time = fullTime - currentTime
        let min = Math.floor(time / 60)
        let second = parseInt(time % 60)
        return (min >= 10 ? min : '0' + min) + ':' + (second >= 10 ? second : '0' + second)
      },
      // 跳转到全屏页面
      navToFullPage(url, vWidth, vHeight, videoId) {
        this.isFullPage = true
        if (this.isFullPage) {
          this.currentVideoContext.requestFullScreen()
        } else {
          this.currentVideoContext.exitFullScreen()
        }
        // let proportion=Math.ceil(vHeight/vWidth)
        // let videoTime=this.newVideoDuration(this.videoTime)
        // uni.navigateTo({
        // 	 url: `/person-pages/full-page-video/full-page-video?url=${url}&proportion=${proportion}&videoDuration=${videoTime}&videoId=${videoId}`
        // });
      },
      // 视频全屏状态切换问题
      fsChange(e) {
        this.isFullPage = e.detail.fullScreen
      },
      //进度条拖拽防抖
      sliderChanging({
        detail: {
          value
        }
      }) {
        // if(this.t) return
        //   this.t=setTimeout(()=>{
        //   this.t=null
        //   },200)
        this.currentVideoContext.pause && this.currentVideoContext.pause()
        this.progressShowTime = this.newVideoDuration(value) //修改倒计时
      },
      //拖拽进度条seek播放
      sliderChange({
        detail: {
          value
        }
      }) {
        this.progress = value
        // const {currentTime,duration} = this.progressTime;
        // const a = duration/100;
        // const b = a*value;
        this.currentVideoContext.seek(value)
        this.showPlayImage = false
        this.currentVideoContext.play()
        this.progressShowTime = this.newVideoDuration(value) //修改倒计时
      },
      //播放/暂停
      togglePlay(item, e) {
        // 单击暂停，双击点赞
        if (this.DBClickTimer) {
          let app = getApp()
          if (!app.globalData.isFonded) {
            this.x = e.changedTouches[0].clientX
            this.y = e.changedTouches[0].clientY
            this.ifDBClick = true
          } else {
            this.ifDBClick = false
          }
          this.like(item, true).then(() => {})
          clearTimeout(this.DBClickTimer)
          this.DBClickTimer = null
          return
        }
        this.DBClickTimer = setTimeout(() => {
          if (this.showPlayImage) {
            this.play(e)
          } else {
            this.pause(e);
          }
          clearTimeout(this.DBClickTimer)
          this.DBClickTimer = null
        }, 500)
      },
      //播放前端视频
      play(e) {
        this.pauseAll();
        this.showPlayImage = false;
        if (!this.currentVideoData || !this.currentVideoData.videoUrl) {
          this.loading = false;
          return;
        }
        this.currentVideoContext && this.currentVideoContext.play();
      },
      //暂停视频
      pause(e) {
        this.currentVideoContext.pause && this.currentVideoContext.pause();
        this.showPlayImage = true;
      },
      //暂停所有所有视频
      pauseAll(channel) {
        let app = getApp();
        //app.globalData.videoContextChannel存在的情况
        if (app.globalData.videoContextChannel) {
          for (let key in app.globalData.videoContextChannel) {
            //有channel判断
            if (channel) {
              if (channel != key) {
                app.globalData.videoContextChannel[key] && app.globalData.videoContextChannel[key].pause();
              }
            } else {
              app.globalData.videoContextChannel[key] && app.globalData.videoContextChannel[key].pause();
            }
          }
        }
      },
      //暂停视频
      stop(e) {
        this.currentVideoContext.stop();
        this.showPlayImage = true;
      },
      transitionSwiper(e) {},
      //changeSwiper
      changeSwiper(e) {
        this.cindex = e.detail.current
        this.progressShowTime = this.newVideoDuration(0)
      },
      //swipter切换下一个视频
      changeSwiperFinish(e) {
        this.currentVideoContext.pause && this.currentVideoContext.pause() //播放下一个视频上一个视频暂停，这样写应该没错，错了就删掉
        let app = getApp()
        this.updateVideo(e.detail.current);
        this.ifDBClick = false
        app.globalData.isFonded = this.currentVideoData.isFonded
      },
      //播放当前视频处理
      updateVideo(index) {
        //显示封面
        this.showCover();
        //暂停其他
        this.pauseAll();
        this.loading = true;
        this.currentVideoIndex = index;
        this.currentVideoData = this.videoList[this.currentVideoIndex];
        this.currentVideoContext = null;
        let _event = {
          detail: {
            data: this.currentVideoData,
            current: this.currentVideoIndex,
            len: this.videoList.length
          }
        };
        this.$emit('change', _event);

        //清除上一个playHander
        if (this.playHander) {
          clearTimeout(this.playHander);
        }
        this.playHander = setTimeout(() => {
          this.$store.commit('video/update_playingVideoData', this.currentVideoData);
          let app = getApp();
          //存在上一个视频的数据
          if (app.globalData.currentVideoData) {
            //埋点数据,结束播放时间
            app.globalData.preVideoData = app.globalData.currentVideoData;
            app.globalData.preVideoData.endPlayTime = new Date().getTime();
          }
          //视频对象挂载到app,全局控制
          app.globalData.currentVideoData = JSON.parse(JSON.stringify(this.currentVideoData));
          this.currentVideoContext = uni.createVideoContext('video_' + this.channel + "_" + this.currentVideoData
            .videoId, this);
          app.globalData.currentVideoContext = this.currentVideoContext;
          app.globalData.currentVideoChannel = this.channel;
          //videoContextChannel判断赋值
          if (!app.globalData.videoContextChannel) {
            app.globalData.videoContextChannel = {};
          }
          app.globalData.videoContextChannel[this.channel] = this.currentVideoContext;
          this.play();
        }, 200);




        // this.$nextTick(() => {
        // 	let app = getApp();
        // 	if(app.globalData.currentVideoData){
        // 		 app.globalData.preVideoData = app.globalData.currentVideoData;
        // 		 app.globalData.preVideoData.endPlayTime = new Date().getTime();
        // 	}
        // 	app.globalData.currentVideoData =  JSON.parse(JSON.stringify(this.currentVideoData));
        // 	this.currentVideoContext = uni.createVideoContext('video_' + this.channel + "_" + this.currentVideoData.videoId, this);
        // 	app.globalData.currentVideoContext = this.currentVideoContext;
        // 	app.globalData.currentVideoChannel = this.channel;
        // 	if(!app.globalData.videoContextChannel) {app.globalData.videoContextChannel = {};}
        // 	app.globalData.videoContextChannel[this.channel] = this.currentVideoContext;

        // 	if(this.playHander){
        // 		clearTimeout(this.playHander);
        // 	}

        // 	this.playHander = setTimeout(() => {
        // 		this.play();
        // 	},200);
        // });



      },
      //切换视频频道
      channelChange(channel) {
        this.pauseAll();
        this.play();
      },
      //隐藏封面
      hideCover() {
        let coverRef = this.$refs['ref' + this.currentVideoIndex];
        coverRef && coverRef[0] && coverRef[0].hide();
      },
      //显示封面
      showCover() {
        let coverRef = this.$refs['ref' + this.currentVideoIndex];
        coverRef && coverRef[0] && coverRef[0].show();

      },
      //播放事件
      onPlay(e) {
        try {
          let app = getApp();
          app.globalData.currentVideoData.startPlayTime = new Date().getTime();
          // 播放时验证是否是当前item，不是则暂停
          if (this.cindex != e.currentTarget.dataset.index) {
            let tempContext = uni.createVideoContext(e.currentTarget.id, this)
            tempContext.pause()
            tempContext = null
            //console.log('暂停')
          }
          // 主页视频未加载完成时切换导致的视频未关闭
          this.$emit('mainPageCheck')
          //存在上一个视频
          if (app.globalData.preVideoData) {
            let {
              videoId,
              userid,
              videoDesc,
              videoHeight,
              videoWidth,
              startPlayTime,
              endPlayTime,
              videoTime
            } = app.globalData.preVideoData;
            let playingTime = (endPlayTime - startPlayTime) / 1000;
            let playOverRate = Math.ceil(((playingTime * 1000) / (videoTime * 1000)) * 100);
            //视频播放完毕事件埋点
            getApp().logTrack.track('VideoPlayonOver', {
              videoId,
              videoUserid: userid,
              videoDesc: videoDesc,
              videoHeight,
              videoWidth,
              playingTime,
              videoTime,
              playOverRate
            });
            this.showPlayImage = false
          }
        } catch (ex) {}

        this.hideCover();
        this.$emit('onPlay', e);
        //let item = getApp().globalData.currentVideoData;
        //console.log(item.videoId,item.nickName,item.realName,item.videoDesc,item.recLevel,item.videoUrl);
      },
      //暂停事件
      onPause(e) {
        // this.showPlayImage = true
      },
      //结束事件
      onEnded(e) {
        this.currentVideoContext.seek(0)
        this.progress = 0;
        this.progressShowTime = this.newVideoDuration(0)
        this.$nextTick(function() {
          this.play()
        })
      },
      onError(e) {
        console.log(e)
      },
      //播放计时更新事件
      onTimeUpdate({
        detail
      }) {
        //loading显示的情况
        if (this.loading) {
          setTimeout(() => {
            this.loading = false;
          }, 200);
        }
        this.progressTime = detail;
        const duration = Number((Math.floor(detail.duration)).toFixed(0))
        const currentTime = Number((Math.floor(detail.currentTime)).toFixed(0))
        this.progressTime.currentTime = currentTime
        if (this.progress == currentTime)
          return
        this.progress = currentTime
        //add time

        this.progressShowTime = this.newVideoDuration(currentTime) //修改倒计时

        // end time show
        let app = getApp();
        //修复视频数据没有videoTime的情况
        if (!app.globalData.currentVideoData.videoTime) {
          app.globalData.currentVideoData.videoTime = duration;
        }
      },
      //视频加载事件
      onWaiting(e) {
        //视频等待状态显示loading
        if (!this.loading) {
          this.loading = true;
        }
        //console.log(this.currentVideoData)

      },
      //进度条更新事件
      onProgress(e) {

      },
      //视频元数据已加载事件
      onLoadedMetaData(e) {
        this.videoTime = e.detail.duration
      }
    }
  };
</script>
<style lang="scss" scoped>
  .model-list-component {
    height: 100%;
    background-color: #000;

    .showTime {
      position: fixed;
      bottom: 100rpx;
    }

    .slider {
      position: fixed;
      width: 730rpx;
      left: 10rpx;
      right: 10rpx;
      margin: 0;
      bottom: 10rpx;
    }

    .slider1 {
      position: fixed;
      width: 580rpx;
      left: 24rpx;
      right: 10rpx;
      margin: 0;
      bottom: 14rpx;
      z-index: 9999;
    }

    .full-page {
      height: 40rpx;
      width: 40rpx;
      color: white;
      position: fixed;
      right: 6rpx;
      font-size: 18px;
      bottom: 14rpx;
      z-index: 99;
    }

    .video-duration {
      color: white;
      font-weight: 400;
      position: fixed;
      right: 60rpx;
      font-size: 15px;
      bottom: 32rpx;
    }

    .video-duration1 {
      color: white;
      font-weight: 400;
      position: fixed;
      right: 100rpx;
      font-size: 15px;
      bottom: 32rpx;
    }

    .long-list {
      position: absolute;
      top: 120px;
      left: 0;
      right: 0;
      z-index: 1000;
    }

    .info-list {
      padding: 15px;
    }

    .tuijian {
      position: fixed;
      right: 6px;
      bottom: 17px;
      width: 130.43rpx;
      font-size: 13px;
      line-height: 25px;
      border-radius: 14.49rpx;
      background-image: linear-gradient(to left, rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.7) 0%);
      color: #f8e71c;
    }

    .loading-box {
      height: 100%;
    }

    .swiper-video-list {
      width: 100%;
      height: 100%;
      position: relative;
    }

    .swiper-video-list .video-swiper {
      width: 100%;
      height: 100%;
    }



    .image-box {
      height: 100%;
      width: 100%;
    }

    .image-box.active {

      display: none;
      z-index: -1;
      opacity: 100;
      transition: opacity 2s;
    }




    .cover-image {
      width: 100%;
      height: 100%;
      z-index: 9;
    }

    .play-image {
      width: 110rpx;
      height: 110rpx;
      position: absolute;
      left: 50%;
      top: 50%;
      margin-left: -55rpx;
      margin-top: -55rpx;
    }


    .video-box {
      height: 100%;
      width: 100%;

      i {
        &.dbClickIcon {
          font-size: 100px;
          color: #d24630;

          @keyframes slowDisapper {
            from {
              opacity: 1;
              font-size: 100px;
              position: relative;
              bottom: 0;
              right: 0;
              z-index: 10000;
            }

            to {
              opacity: 0;
              font-size: 160px;
              position: relative;
              bottom: 100px;
              right: 30px;
            }
          }

          animation:slowDisapper 0.5s ease 0.4s;
          animation-fill-mode:forwards
        }
      }
    }

    .video_item {
      height: 100%;
      width: 100%;
    }



    .cover-box {
      position: absolute;
      z-index: 10;
      // :style="{fontSize:'100px',color:'#d24630'}"


    }

    .swiper-video-list .mask {
      width: 574.27rpx;
      max-height: 50px;
      font-weight: bold;
      box-sizing: border-box;
      padding: 9.05rpx 28.98rpx;
      color: #fff;
      line-height: 20px;
      border-radius: 9.05rpx;
      background-image: linear-gradient(to right, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0));
      position: fixed;
      bottom: 30.79rpx;
      left: 16.3rpx;
      font-size: 12px;
    }

    .video-loading {
      position: absolute;
      height: 1px;
      left: 0;
      right: 0;
      bottom: 1px;
      background-color: transparent;
    }

    .video-loading>.box {
      position: relative;
      height: 1px;
    }

    .video-loading>.box::after {
      content: '';
      width: 0;
      display: block;
      background-color: #ffffff;
      height: 1px;
      left: 50%;
      position: relative;
      z-index: 10;
    }


    .video-loading.active .box::after {
      animation: loading 1s linear infinite;
    }

    @keyframes loading {
      0% {
        width: 0%;
        height: 1px;
        opacity: 1;
      }

      20% {
        width: 20%;
        height: 1px;
        opacity: 0.8;
        left: 40%;
      }

      40% {
        width: 40%;
        height: 1px;
        opacity: 0.6;
        left: 30%;
      }

      60% {
        width: 60%;
        height: 1px;
        opacity: 0.5;
        left: 20%;
      }

      80% {
        width: 80%;
        height: 1px;
        opacity: 0.5;
        left: 10%;
      }

      100% {
        width: 100%;
        height: 0;
        opacity: 0.4;
        left: 0;
      }
    }

    .swiper-video-list .play {
      width: 100%;
      height: 100%;
      z-index: 10;
    }

    .swiper-video-list .deleted {
      width: 100%;
      height: 100%;
      left: 0;
      top: 0;
      z-index: 10;
      color: #fff;
      position: fixed;
    }

    .swiper-video-list .play image {
      width: 90.57rpx;
      height: 90.57rpx;
      z-index: -1;
    }

    .swiper-video-list .play .iconfont:hover {
      color: #cccccc;
    }

    .swiper-video-list .play .iconfont {
      font-size: 40px;
      color: #fff;
    }

    .swiper-video-list .like-card-position {
      position: fixed;
      right: 20rpx;
      bottom: 10%;
      width: 90.57rpx;

      &.full-page-like {
        bottom: 8%;
      }
    }

    .swiper-video-list .job-info-position {
      position: fixed;
      left: 0;
      bottom: 50rpx;
    }
  }
</style>