/*
* @Description: 个人主页简历底部栏
* @Version: 2.0.0
* QWJ
*/
<template>
	<view class="user-bottom-bar flex between" :style="{
      background: backgroundColor ? backgroundColor : roleColor,
      bottom: isLoginUser && isTabBar ? '55px' : '0px',
      borderBottom: isLoginUser ? '1rpx solid rgba(255,255,255,0.33)' : 'none',
    }">
		<view class="resume-bottom-flex left-box">
			<view class="resume-video" @tap="resumeTab===1?goUploadTrResume():goUploadVdResume()"> {{resumeTab===1?"上传传统简历":"上传视频简历"}} </view>
			<!-- 暂时隐藏，待后续开发功能 -->
			<view class="resume-list" style="visibility:hidden">
				<view class="resume-list-item1">
					<view>列</view>
					<view>表</view>
				</view>
				<view class="icon-qiehuan iconfont resume-list-icon"></view>
				<view class="resume-list-item2">
					<view>预</view>
					<view>览</view>
				</view>
			</view>
			<view class="resume-set" @tap="navToResumeSet">
				<view class="iconfont icon-jianlishezhi resume-set-icon"></view>
				<view class="resume-set-text">简历设置</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {};
		},
		props: {
			isTabBar: {
				type: Boolean,
				default: true,
			},
			personid: {   //被查看人
				type: String,
				default: uni.getStorageSync('personid')
			},
			backgroundColor: { // 背景色
				type: String,
				default: ''
			},
			resumeTab:{ //当前简历模式
				type:Number,
				default:1
			}
		},
		computed: {
			isLoginUser(){
				const personid = this.personid;
				const userid = uni.getStorageSync('userid');
				return personid == userid;
			}
		},
		mounted() {
		},
		methods: {
			//跳转到简历设置页面
			navToResumeSet(){
				uni.navigateTo({	
	 				url: `/me-pages/resume-set?personid=${this.personid}`
				});
			},
			//跳转到上传传统简历页面
			goUploadTrResume() {
				uni.navigateTo({
					url: '/me-pages/upload-resume'
				});
			},
			//跳转到上传视频简历页面
			goUploadVdResume() {
				uni.navigateTo({
					url: '/me-pages/uploadVideo?userCurrentTab=1'
				});
			}
		},
	};
</script>

<style lang="scss" scoped>
	.user-bottom-bar {
		color: white;
		.resume-bottom-flex {
			display: flex;
			align-items: center;
		}
		.resume-video,
		.resume-list {
			display: flex;
			justify-content: center;
			border: 1px solid white;
			border-radius: 10rpx;
			padding-left: 1vw;
			height: 40px;
			margin-right: 15vw;
			font-size: 25rpx;
			width: 20vw;
			.resume-list-icon {
				position: relative;
				top: 1vh;
			}
			.resume-list-item1,
			.resume-list-item2 {
				position: relative;
				width: 2vw;
				display: flex;
				flex-wrap: wrap;
			}
			.resume-list-item1 {
				right: 2vw;
			}
			.resume-list-item2 {
				position: relative;
				left: 1vw;
				width: 2vw;
				display: flex;
				flex-wrap: wrap;
			}
		}
		.resume-video {
			text-align: center;
			height: 40px;
			line-height: 40px;
			font-size: 28rpx;
			margin: 0 3vw;
			width: 35vw;
		}
		.resume-set {
			width: 25vw;
			height: 50px;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			flex-wrap: wrap;
			.resume-set-text {
				font-size: 26rpx;
			}
			.resume-set-icon {
				font-size: 40rpx;
			}
		}
		position: fixed;
		padding-right: 20px;
		bottom: 0;
		left: 0;
		right: 0;
		height: 55px;
		.left-box {
			width: 100%;
		}
	}
</style>
