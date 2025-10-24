<template>
	<view class="audio-message my-audio">
		<image class="audio-icon" src="https://qiniu.chinardr.net/static/im/assets/audio.svg"></image>
		<view class="audio " @click="handlePlay" :style="'width: ' + 120 + 'rpx'">{{ '" ' + message.time }}</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			audio: {},
      isplaying:0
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
		// message: {
		// 	handler: function(newVal) {
  //      //console.log('--------')
  //      // console.log(parseInt(newVal.payload.second))
  //       newVal.payload.second = parseInt(newVal.payload.second)
		// 		this.setData({
		// 			message: newVal
		// 		});
		// 	},
		// 	immediate: true,
		// 	deep: true
		// }
	},
	beforeMount() {
    // console.log('message',this.message);
		this.audio = uni.createInnerAudioContext();
		this.audio.onPlay(() => {
        uni.showLoading({
					title:'播放中...',
					mask: true
				});
			//console.log('开始播放1');
		});
		this.audio.onEnded(() => {
      uni.hideLoading()
			//console.log('停止播放2');
		});
		this.audio.onError(e => {
			console.error(e, 'onError');
			// ios 音频播放无声，可能是因为系统开启了静音模式
			uni.showToast({
				icon: 'none',
				title: '该音频下载中请重试'
			});
		});
	},
  beforeDestroy() {
    // this.$emit('stopAudioPlay')
  },
  destroyed() {
    console.log("音频组件被销毁");
  },
	methods: {
		handlePlay() {

			// this.audio.src = this.message.text;
			// this.audio.play();
      this.$emit('AudioPlay',this.message.text)
		}
	}
};
</script>
<style>
@import './index.css';
</style>
