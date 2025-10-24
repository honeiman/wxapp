 /*
  * @Description: 活动列表
  * @Version: 1.0.0
  * LYW
  */
<template>
	<view class="my-activity">
		<view>
			<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="我的活动"
			 @clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		</view>
		
		<view class="flex center between tabs">
			<text :class="[checked =='0'? 'bold':'light']" @tap="collection">收藏活动</text>
			<text :class="[checked =='1'? 'bold':'light']" @tap="enroll">报名活动</text>
		</view>
		
		<view  class="activity-list" v-if="checked == '0'">
			<view class="activity-registration flex" v-for="n in 3">
				<view class="activity-registration-left">
					<image src="https://qiniu.chinardr.net/a5d5bcd2f83380a0af64ee89f5c7915a.jpg" mode="scaleToFill" class="activity-image"></image>
				</view>
				<view class="activity-registration-right">
					<view>
						<view class="flex center-v">
							<view class="title text-ellipsis">今天又是新的一天</view>
							<view class="zhuanye flex center">专业</view>
						</view>
						
						<view class="time">活动日期 2021-01-01 </view>
					</view>
					<view class="flex between center-v activity-registration-right-bottom">
						<view class="flex center toactivity" @tap="toActivity">
							活动报名
						</view>					
						<view class="iconfont icon-shoucang shoucang"></view>
					</view>
				</view>
			</view>
		</view>
		
		<view  class="activity-list" v-if="checked == '1'">
			<view class="activity-registration flex" v-for="n in 2">
				<view class="activity-registration-left">
					<image src="https://qiniu.chinardr.net/a5d5bcd2f83380a0af64ee89f5c7915a.jpg" mode="scaleToFill" class="activity-image"></image>
				</view>
				<view class="activity-registration-right">
					<view>
						<view class="flex center-v">
							<view class="title text-ellipsis">古典文学</view>
							<view class="zhuanye flex center">专业</view>
						</view>
						
						<view class="time">活动日期 2021-01-01 </view>
					</view>
					<view class="flex between center-v activity-registration-right-bottom">
						<view class="flex center toactivity">
							活动报名
						</view>					
						<view class="iconfont icon-shoucang shoucang"></view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				checked:'0',
			}
		},
		methods: {
			collection(){
				this.checked = 0
			},
			enroll(){
				this.checked = 1
			},
			toActivity() {
				uni.navigateTo({
					url:'./collection-activities'
				})
			}
		}
	}
</script>

<style lang="scss">
	.my-activity{
		background-color: #f1f1f1;
		height: 100vh;
		.tabs{
			margin: 28.98rpx 173.91rpx;
			font-size: 16px;
			.bold{
				font-weight: bold;
				position: relative;			
			}
			.bold:after {
				width: 43.47rpx;
				height: 5.43rpx;
				background: #000;
				content: '';
				display: block;
				position: absolute;
				left: 50%;
				margin-left: -21.73rpx;
				bottom: -10px;
			}
			.light{
				color: #868686;
			}	
		}
		.activity-list{
			margin-top: 36.23rpx;
		}
		.activity-registration{
			width: 668.02rpx;
			min-height: 183.02rpx;
			margin: 27.3rpx 28.98rpx;
			padding: 12.68rpx 16.3rpx;
			background-color: #FFFFFF;
			border-radius: 16.3rpx;
			.activity-registration-left{
				height: 166.66rpx;
				width: 273.55rpx;
				margin: 0 28.98rpx 0 0;					
				.activity-image{
					height: 166.66rpx;
					width: 273.55rpx;
				}
			}
			.activity-registration-right{
				// margin: 16.3rpx 30.79rpx 12.68rpx 0;
				width: 50%;
				height: 166.66rpx;
				.title{
					font-size: 17px;
					font-weight: bold;
				}
				.zhuanye{
					width: 59.78rpx;
					height: 27.17rpx;
					font-size: 10px;
					color: #5a5a5a;
					border: 1px solid #5a5a5a;
					margin-left: 18.11rpx;
					border-radius: 12.68rpx;
				}
				.time{
					margin-top: 5.43rpx;
					color: #919191;
					font-size: 14px;
				}
				.activity-registration-right-bottom{
					margin-top: 21.73rpx;
					width: 337.02rpx ;
					.toactivity{
						height: 50.72rpx;
						width: 166.66rpx;
						color: #FFFFFF;
						font-size: 13px;
						border-radius: 9.05rpx;
						// background:transpent;
						background-color: #034462;
					}
					.shoucang{
						font-size: 40.42rpx;
						color: #D24630;
					}
				}
				
			}
		}
	}

</style>
