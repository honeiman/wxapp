<template>
	<view>

      <video  class="msg-video"  :id="message.ID" :src="message.payload.remoteVideoUrl"
     controls/>

		<!--image class="video-icon" show-center-play-btn="true" src="https://qiniu.chinardr.net/static/im/images/video-play.png"></image-->
	</view>
</template>

<script>
export default {
	data() {
		return {
       videoPlay: false,
       videoList:[]
		};
	},

	components: {},
	props: {
		message: {
			type: Object,
			default: () => {}
		},
		isMine: {
			type: Boolean,
			default: true
		}
	},
	watch: {
		message: {
			handler: function(newVal) {
        //const extension = JSON.parse(newVal.payload.extension)
				this.setData({
					message: newVal
				});
         // console.log(this.message)
			},
			immediate: true,
			deep: true
		}
	},
	methods: {
//视频播放
      play(){
       //console.log(1)

      }

	}
};
</script>
<style>
  .msg-video{
    width: 360rpx;
    height: 640rpx;
  }
@import './index.css';
</style>
