<template>
	<view class="page-content">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="普通简历"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<user-tabs :current="role === 'talents' ? 1 : 2"></user-tabs>
		<view class="middle-box flex center">
			<view class="resume flex center" @tap="openDocument(tempFilePath)">
				<!-- 未上传简历时 -->
				<view class="resume-info" v-if="resumeUrl">
					<view class="info flex center">
						<image src="https://qiniu.chinardr.net/static/person-pages/DOC.svg" class="doc" mode="aspectFit"></image>
					</view>
					<view class="text-center cat">
						点击预览
					</view>
				</view>
				<view class="title" v-else> {{isme() ? '您还未上传简历,请上传' : '该用户还未上传简历'}} </view>
<!-- 				<image v-else :src="resumeTumb" mode="aspectFit"></image> -->
			</view>
			<view  class="upload-resume" v-if="isme()">
				<bg-view>
					<button type="default" @tap="upload" :loading="loadingUpload">+ {{btnTxt}}</button>
				</bg-view>
			</view>

			<loading v-model="loading" v-if="loading === 'loading'"></loading>
		</view>
		<user-bottom-bar :current="2" />
	</view>
</template>

<script>
	import {mapState} from 'vuex';
	// 普通简历
	import {
		baseURL
	} from '@/utils/const.js';
	import {applet_resume_getUserResume} from '@/api/user'
	
	export default {
		data() {
			return {
				loading:"more",
				loadingUpload:false,
				resumeUrl:'',
				// 临时文件用于打开文件
				tempFilePath:'',
				// 是否上传过简历
				isUpload:false
			}
		},
		computed:{
			...mapState({
				role: (state) => state.user.role,
				userid: state => state.user.userid
			}),
			btnTxt(){
				const {role,isUpload} = this
				if(isUpload && role === 'talents') return '更新简历'
				if(isUpload && role === 'recruiter') return '更新图文介绍'
				if(!isUpload && role === 'talents') return '上传简历'
				if(!isUpload && role === 'recruiter') return '上传图文介绍'
			}
		},
		onShow(){
			applet_resume_getUserResume().then(res =>{
				const {
					resumeUrl
				} = res;
				if(resumeUrl){
					this.isUpload = true
					this.resumeUrl = resumeUrl
					uni.downloadFile({
						url:resumeUrl,
						success: (e) => {
							this.tempFilePath = e.tempFilePath
						}
					})
				}
			})
		},
		methods: {
			isme(){
				const userid = uni.getStorageSync('userid')
				const personid = uni.getStorageSync('personid')
				return userid === personid
			},
			upload() {
				
				uni.navigateTo({
					url:'/me-pages/upload-resume'
				})
	
			},
		}
	}
</script>

<style lang="scss" scoped>
	.page-content{
		background-image: linear-gradient(to bottom, #f9f9f9, #f1f1f1);
		min-height: 100vh;
		position: relative;
		.middle-box{
			width: 688.4rpx;
			margin: 126.81rpx auto;
		}
		.resume {

			width: 561.59rpx;
			height: 797.1rpx;
			.resume-info {
				margin-top: 181.15rpx;
				margin-bottom: 54.34rpx;
				font-size: 14px;
				color: 666;
			
				image {
					height: 90.57rpx;
				}
			
				.cat {
					color: #2d8cf0;
					margin-top: 18.11rpx;
				}
			}
			
			.doc {
				width: 50px;
			}
			
			.title {
				line-height: 45.28rpx;
				font-size: 18px;
			
				font-weight: 600;
				margin: 0 0 30.79rpx;
				padding-top: 41.66rpx;
			}
		}
		.upload-resume {
			position: fixed;
			bottom: 85px;
			left: 50%;
			width: 317.02rpx;
			margin-left: -158.51rpx;
			height: 72.46rpx;
			button {
				line-height: 72.46rpx;
				border-radius: 36.23rpx;
				font-size: 16px;
			}
		}
	}
</style>
