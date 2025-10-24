<template>
  <view class="mask" :class= "isMask == true ? 'mask-show' : ''" @tap="Mclose" v-if="isShow" @touchmove.stop.prevent="preventTouchMove">
	  <view class="loader">
		<view class="block-1"></view>
		<view class="block-2"></view>
		<view class="block-3"></view>
		<view class="block-4"></view>
		<view class="block-5"></view>
		<view class="block-6"></view>
		<view class="block-7"></view>
		<view class="block-8"></view>
		<view class="block-9"></view>
		<view class="block-10"></view>
		<view class="block-11"></view>
		<view class="block-12"></view>
		<view class="block-13"></view>
		<view class="block-14"></view>
		<view class="block-15"></view>
		<view class="block-16"></view>
	  </view>
	  <view class="title" v-if="loadingText">{{loadingText}}</view>
  </view>
</template>

<script>
export default {
  name: "w-loading",
	props:{
		loadingText: { 
			type:String, 
			default:"",
		},
		isMask: { 
			type:Boolean, 
			default: false,
		},
		enableClick: { 
			type:Boolean, 
			default: false,
		},
		isShow: {
			type:Boolean, 
			default: true,
		}
	},
	// data() {
	// 	return {
			
	// 	};
	// },
	methods:{
		preventTouchMove(){
			return;
		},
		Mclose(){
			if(this.enableClick == true){
				this.isShow = false;
			}
		},
		open(){
			this.isShow = true;
		},
		close(){
		  this.isShow = false;
		}
	}
};
</script>

<style>
.mask {
	/* pointer-events: none; */
	position: fixed;
	z-index: 99999;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	height: 100vh;
	width: 100vw;
	display: flex;
	flex-direction:column;
	justify-content: center;
	align-items: center;
	flex-wrap: wrap;
}
.mask.mask-show{
	background: rgba(7, 17, 27, .3);
}
.title{
	color: #fff;
	font-size: 28rpx;
}



/* loading加载动画的css */
.loader {
  height: 60rpx;
  width: 60rpx;
  transform: translateX(-50%) translateY(-50%);
  position: relative;
  left: 30rpx;
}
.loader view {
  animation: load 4s ease-in-out infinite;
  background: #fff;
  display: block;
  height: 12rpx;
  opacity: 0;
  position: absolute;
  width: 12rpx;
}
.loader view.block-1 {
  animation-delay: 0.92s;
  left: 0rpx;
  top: 0rpx;
}
.loader view.block-2 {
  animation-delay: 0.84s;
  left: 16rpx;
  top: 0rpx;
}
.loader view.block-3 {
  animation-delay: 0.76s;
  left: 32rpx;
  top: 0rpx;
}
.loader view.block-4 {
  animation-delay: 0.68s;
  left: 48rpx;
  top: 0rpx;
}
.loader view.block-5 {
  animation-delay: 0.6s;
  left: 0rpx;
  top: 16rpx;
}
.loader view.block-6 {
  animation-delay: 0.52s;
  left: 16rpx;
  top: 16rpx;
}
.loader view.block-7 {
  animation-delay: 0.44s;
  left: 32rpx;
  top: 16rpx;
}
.loader view.block-8 {
  animation-delay: 0.36s;
  left: 48rpx;
  top: 16rpx;
}
.loader view.block-9 {
  animation-delay: 0.28s;
  left: 0rpx;
  top: 32rpx;
}
.loader view.block-10 {
  animation-delay: 0.2s;
  left: 16rpx;
  top: 32rpx;
}
.loader view.block-11 {
  animation-delay: 0.12s;
  left: 32rpx;
  top: 32rpx;
}
.loader view.block-12 {
  animation-delay: 0.04s;
  left: 48rpx;
  top: 32rpx;
}
.loader view.block-13 {
  animation-delay: -0.04s;
  left: 0rpx;
  top: 48rpx;
}
.loader view.block-14 {
  animation-delay: -0.12s;
  left: 16rpx;
  top: 48rpx;
}
.loader view.block-15 {
  animation-delay: -0.2s;
  left: 32rpx;
  top: 48rpx;
}
.loader view.block-16 {
  animation-delay: -0.28s;
  left: 48rpx;
  top: 48rpx;
}

@keyframes load {
  0% {
    opacity: 0;
    transform: translateY(-100rpx);
  }
  15% {
    opacity: 0;
    transform: translateY(-100rpx);
  }
  30% {
    opacity: 1;
    transform: translateY(0);
  }
  70% {
    opacity: 1;
    transform: translateY(0);
  }
  85% {
    opacity: 0;
    transform: translateY(100rpx);
  }
  100% {
    opacity: 0;
    transform: translateY(100rpx);
  }
}
</style>
