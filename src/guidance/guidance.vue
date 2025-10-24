<template>
	<view class="guidance">
		<swiper class="swiper" :indicator-dots="indicatorDots" >
			<swiper-item>
				<image
					src="https://qiniu.chinardr.net/60fe21b45f8a2bed69324a78_20220208131127.png"
					mode="scaleToFill"
				/>
			</swiper-item>
			<swiper-item>
				<image
					src="https://qiniu.chinardr.net/60fe21b45f8a2bed69324a78_20220208131526.png"
					mode="scaleToFill"
				/>
			</swiper-item>
			<swiper-item>
				<image
					src="https://qiniu.chinardr.net/60fe21b45f8a2bed69324a78_20220208131530.png"
					mode="scaleToFill"
				/>
			</swiper-item>
			<swiper-item>
				<image
					src="https://qiniu.chinardr.net/60fe21b45f8a2bed69324a78_20220208131533.png"
					mode="scaleToFill"
				/>
				<view class="home-buttom" @tap="navToHome">
					进入首页
				</view>
			</swiper-item>
		</swiper>
	</view>
</template>

<script>
	export default {
		data() {
			return {
			};
		},
		methods:{
			navToHome(){
				const guidanceInfo = uni.getStorageSync("guidanceInfo")
				guidanceInfo.isShowSwiperGuidance = false
				uni.setStorageSync('guidanceInfo', guidanceInfo)
				uni.switchTab({
					url: '/tabBar/home/index'
				});
			}
		}
	}
</script>

<style lang="scss">
	.guidance {
		position: relative;
		width: 100vw;
		height: 100vh;
		.swiper {
			width: 100%;
			height: 100%;
			image {
				width: 100%;
				height: 100%;
			}
			.home-buttom {
				line-height: 53rpx;
				position: absolute;
				right: 28rpx;
				bottom: 28rpx;
				font-size: 13px;
				background-color: rgba(38, 133, 251, .94);
				padding: 4rpx 15rpx;
				border-radius: 10rpx;
				color: #fff;
			}
		}
	}
</style>
