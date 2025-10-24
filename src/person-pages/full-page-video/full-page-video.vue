/*
 * @Description: 全屏播放
 * @Version: 1.0.0
 * QWJ
 */
<template>
<view class="full-page-view">
  <video :id="videoId" :src="url | qiniuUrlDecrypt" autoplay :controls="false" 
    :class="proportion>=1.8?'full-page-video-horizontal':'full-page-video-horizontal'"
    @timeupdate="onTimeUpdate" @touchstart="touchStart"
    @touchend="(e)=>proportion>=1.8?videoTouchend(e):videoTouchend(e)" :enable-progress-gesture="false">
		<view :class="[proportion>=1.8?'like-card-horizontal':'like-card-horizontal']" @touchstart="clickLikeCard">
			<video-like-card :toUser="toUser"  :item="detail" :isFullPage="true"/>
		</view>
     <slider @change="sliderChange"  :value="progress"
        :class="proportion>=1.8?'slider-horizontal':'slider-horizontal'" :block-size="12" left-icon="cancel"
        right-icon="success_no_circle" backgroundColor='#acacac' activeColor="#ff6429"
        @touchstart.stop="(e)=>proportion>=1.8?touchStart(e):touchStart(e)" @touchend.stop="(e)=>proportion>=1.8?SliderTouchend(e):SliderTouchend(e)"
        @tap="(e)=>proportion>=1.8?tapSlider(e):tapSlider(e)" />
			<view :class="[proportion>1.8?'video-duration-horizontal':'video-duration-horizontal']">{{progressTime.currentTime!==0?newVideoDuration(progressTime.currentTime):''}}
 			</view>
			 <view class="icon-pingmuxuanzhuan iconfont exitFullPage-horizontal" @tap="exitFullPage">
  </view>
  <view :class="['pause flex center']" v-if="showPlayImage" @tap="clickPauseBtn">
         <image src="https://qiniu.chinardr.net/static/components/video/play.png" mode="aspectFit" />
    </view>
  </video>
   <!-- proportion>=1.8?'':'pause-longitudinal'      下方class -->
  <!-- <view class="icon-quanping iconfont exitFullPage-logitudinal" @tap="exitFullPage"></view> -->
</view>
</template>

<script>
import {
 mapState,
} from 'vuex';
export default {
  onLoad() {
   this.progressTime.currentTime = this.progressTime.currentTime
    this.currentVideoContext = uni.createVideoContext(this.videoId, this)
  },
  data() {
    return {
      progress: 0,	//进度条
      currentVideoContext: {},	//当前视频上下文对象
      t: '',	//拖拽节流定时器
     	showPlayImage:false,	//是否显示暂停按钮
      progressTime: {		//当前video进度信息
        currentTime: 0,	//当前时间
        duration: 0,	//视频时长
      },
      sliderWidth: 0,	//进度条宽度
      nowY: 0,	//滑动开始时的纵坐标
     ifClickVideoCard:false,	//是否点击点赞事件
    }
  },
 computed:{
   ...mapState({
     detail:state=>state.video.playingVideoData
   })
 },
  props: {
    // 视频地址
    url: {
      type: String,
      default: ''
    },
   //视频宽高比
    proportion: {
      type: Number,
      default: 2
    },
   //视频时长
    videoDuration: {
      type: String,
      default: ''
    },
   //视频id
    videoId: {
      type: String,
      default: ''
    },
  },
  methods: {
   //点击暂停按钮重新播放
   clickPauseBtn(){
           this.showPlayImage=false
           this.currentVideoContext.play()
   },
   newVideoDuration(currentTime){
     let result='00:00'
     let minute=Math.floor(currentTime/60)
     let second=Math.floor(currentTime%60)
     if(minute>=10){
       if(second>=10){
         result=`${minute}:${second}`
       }else{
         result=`${minute}:0${second}`
       }
     }else{
       if(second>=10){
         result=`0${minute}:${second}`
       }else{
         result=`0${minute}:0${second}`
       }
     return result
     }
   },
	 //点击卡片
	 clickLikeCard(){
		 this.ifClickVideoCard=true
		 setTimeout(()=>{
			 this.ifClickVideoCard=false
		 },100)
	 },
   //退出全屏界面
    exitFullPage() {
      uni.navigateBack()
    },
   //开始滑动
    touchStart(e) {
			//console.log(this.ifClickVideoCard);
		 if(this.ifClickVideoCard){
			 return
		 }
     this.nowY = e.changedTouches[0].pageY
     this.currentVideoContext.pause()
    },
   //视频滑动结束
   videoTouchend(e){
		 if(this.ifClickVideoCard){
			 return
		 }
       let y = e.changedTouches[0].pageY
        let dy = y - this.nowY
       if(Math.abs(dy)<=10){
         if(this.showPlayImage===true){
           this.showPlayImage=false
           this.currentVideoContext.play()
         }else{
           this.showPlayImage=true
         }
       }else{
         const {
          windowWidth,
          windowHeight
          } = uni.getSystemInfoSync();
         let sliderWidth = windowHeight * 0.85
         let dy = y - this.nowY
         let value = dy / sliderWidth
          const {
            duration,
            currentTime
          } = this.progressTime;
          const time = duration * (value + (currentTime / duration));
          this.currentVideoContext.seek(time)
					this.showPlayImage = false
         this.currentVideoContext.play()
     }
   },
   //滑动条滑动结束
    SliderTouchend(e) {
     const {
        windowWidth,
        windowHeight
        } = uni.getSystemInfoSync();
     const {
          duration,
          currentTime
        } = this.progressTime;
     let y = e.changedTouches[0].pageY
     let dy = y - this.nowY
     if(Math.abs(dy)<=10){
       //模拟点击
        let begin = windowHeight * 0.07
        let tapDy = y - begin
        let rate = tapDy / (windowHeight * 0.85)
        
        let time = duration * rate
        this.currentVideoContext.seek(time)
     }else{
       //模拟拖动
       let sliderWidth = windowHeight * 0.85
       let value = dy / sliderWidth
        const {
          duration,
          currentTime
        } = this.progressTime;
        const time = duration * (value + (currentTime / duration));
        this.currentVideoContext.seek(time)
       }
     this.showPlayImage=false
     this.currentVideoContext.play()
    },
    //进度条拖拽节流
    sliderChanging() {
      if (this.t) return
      this.t = setTimeout(() => {
        this.t = null
      }, 3000)
      this.currentVideoContext.pause()
    },
    //拖拽进度条seek播放
    sliderChange({
      detail: {
        value
      }
    }) {
      this.progress = value
      const {
        duration
      } = this.progressTime;
      const a = duration / 100;
      const b = a * value;
      this.currentVideoContext.seek(b)
      this.currentVideoContext.play()
    },
    //播放计时更新事件
    onTimeUpdate({
      detail
    }) {
      this.progressTime = detail;
      const {
        duration,
        currentTime
      } = detail;
      this.progress = (currentTime / duration) * 100;
    },
  }
}
</script>

<style lang="scss" scoped>
.full-page-video-horizontal {
  width: 100vh;
  height: 100vw;
  transform: rotate(90deg);
 position: relative;
  right: calc(50vh - 50vw);
  top: calc(50vh - 50vw)
}

.pause{
 position: fixed;	
 margin: auto;
 top: 0;
 bottom: 0;
 left: 0;
 right: 0;
 width: 150rpx;
 height: 150rpx;
}

.video-duration-longitudinal {
  color: #ff6429;
  font-weight:400;
  position: fixed;
  right: 38rpx;
  font-size: 30rpx;
  bottom: 15rpx;
}

.video-duration-horizontal {
  color: #ff6429;
  font-weight: 400;
  position: fixed;
	right: 34rpx;
  font-size: 27rpx;
  bottom: 23px;
}

.exitFullPage-logitudinal {
  color: #fff;
  position: fixed;
  right: 52rpx;
  font-size: 40rpx;
  bottom: 132rpx;
}

.exitFullPage-horizontal {
  color: #fff;
  position: fixed;
  right: 120rpx;
  font-size: 50rpx;
  bottom: 138rpx;
}

.full-page-video-longitudinal {
  width: 100vw;
  height: 100vh;
}

.full-page {
  position: fixed;
  right: 9rpx;
  font-size: 30rpx;
  bottom: 20.12rpx;
}

.slider-horizontal {
  position: fixed;
 	right: 88rpx;
 	bottom: 8rpx;
 	width: 85vh;
}

.slider-longitudinal {
  position: fixed;
  width: 600rpx;
  left: 12.06rpx;
  margin: 0;
  bottom: 16.43rpx;
}

.like-card-horizontal {
	position: fixed;
	top: 0rpx;
	right: 100rpx;
}

.like-card-logitudinal{
  position: fixed;
  right: 20rpx;
  bottom: 190rpx;
  width: 90.57rpx;
}

.pause-longitudinal{
  position: fixed;
  top: 600rpx;
  left: 290rpx;
}

</style>
