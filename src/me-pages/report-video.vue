 /*
  * @Description: 视频举报内容选择页面
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view class="report-pages">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="举报视频"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="title">请选择视频违规的类型</view>
		<view class="violations">
			<view class="type-of-violations" v-for="(item,idx) in reportlist" :key="idx" @tap="report(idx)">
			<text class="violations-name" >{{reportlist[idx].name}}</text>
			<uni-icons class="icon" type="arrowright" color="#9b9b9b" size="18" @tap="report(idx)"></uni-icons>
			</view>
			
		</view>
		<customtabbar></customtabbar>
	</view>
</template>

<script>
	import {
		report_video_type
	} from "@/api/video"
	export default {
		data() {
			return {
				videoId:'',      //视频ID
				reportlist:'',   //举报内容列表
			};
		},
		//接收ID
		onLoad({
			videoId
		}) {
			this.videoId = videoId			
		},
		onShow(){
			this.getReportList()
		},
		methods: {
			// 获取举报类型列表
			getReportList(){
				return report_video_type().then(res=>{
					this.reportlist = res 
					console.log(this.reportlist)
				})
			},
			//跳转举报详情页面
			report(idx){
				const data =JSON.stringify(this.reportlist[idx]) 
				const videoId = this.videoId
				console.log(data)
				uni.navigateTo({
					url: '/me-pages/report-describe?data=' + data + '&videoId=' + videoId
				})	
			}
		},
	}
</script>

<style lang="scss">
	.report-pages {
		background-color: #f8f8f8;
		height: 100vh;
	}
    .title{
 	    font-size: 32.6rpx;
    	font-weight: bold;
	    margin: 30.79rpx 0 23.55rpx 30.79rpx;
    }
    .violations {
		height: 78vh;
		margin: 0 17rpx 10rpx 17rpx;
	    background-color: #ffffff;		
	    border-radius: 2%;
		.type-of-violations{
			height: 72.46rpx;
			padding-top: 41.66rpx;
			margin: 0 30.79rpx 0 21.73rpx;
			border-bottom: 3.62rpx solid #ECECEC;
			.violations-name {
				margin-left: 28.98rpx;
				font-size: 15px;
			}
			.icon {
				float: right;
				margin-right: 10.86rpx;
			}
		}
    }
</style>
