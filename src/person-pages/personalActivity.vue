/**
 * @desc 活动列表，签到(2.0备用)
 * @data 2021/12/27
 */
<template>
	<view class="activity">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="活动签到二维码"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="content">
			<view class="activity-box">
				<view class="activity-title flex between center-v">
					<view :class="[signed ? '' : 'notsign' ,'title flex center']">职业发展规划主题讲座</view>
					<view :class="[signed ? '' : 'notsigned' ,'sign flex center']">{{signed ? '已签到' : '未签到'}}</view>
				</view>
				<view class="activity-detail">
					<view class="detail flex between">
						<view class="left">
							<view class="hot">35000人浏览了此活动记录</view>
							<view class="date">2021.05.22-2021.05.23</view>
						</view>
						<view class="right">
							<view class="location">上海市黄浦区人民广场</view>
							<view class="num">报名人数：26</view>
						</view>
					</view>
					<view class="desc flex between">
						<view class="text">
							为了更好地帮助在校大学生、应届生建立正确的职业生涯规划概念，关注自身职业发展，建立职业发展目标。人大人职业发展中心举办系列的公益进校园职业发展相关主题的讲座。
						</view>
						<view class="qrcode">
							<view class="video-flag"  @tap="toEnlarge">
								<tki-qrcode	val="https://wxapp.chinardr.net" class="code" onval="true"
											size="140" loadMake=ture background="#ffffff"></tki-qrcode>
							</view>
						</view>
					</view>
				</view>
			</view>
			
			<view class="activity-box">
				<view class="activity-title flex between center-v">
					<view :class="[signed ? '' : 'notsign' ,'title flex center']">职业发展规划主题讲座</view>
					<view :class="[signed ? '' : 'notsigned' ,'sign flex center']">{{signed ? '已签到' : '未签到'}}</view>
				</view>
				<view class="activity-detail">
					<view class="detail flex between">
						<view class="left">
							<view class="hot">35000人浏览了此活动记录</view>
							<view class="date">2021.05.22-2021.05.23</view>
						</view>
						<view class="right">
							<view class="location">上海市黄浦区人民广场</view>
							<view class="num">报名人数：26</view>
						</view>
					</view>
					<view class="desc flex between">
						<view class="text">
							为了更好地帮助在校大学生、应届生建立正确的职业生涯规划概念，关注自身职业发展，建立职业发展目标。人大人职业发展中心举办系列的公益进校园职业发展相关主题的讲座。
						</view>
						<view class="qrcode">
							<view class="video-flag"  @tap="toEnlarge">
								<tki-qrcode	val="https://wxapp.chinardr.net" class="code" onval="true"
											size="140" loadMake=ture background="#ffffff"></tki-qrcode>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="qrcode-cover" @tap="close(1)" v-if="zoom || popCover" >
			<view class="popcode" v-if="zoom">
				<view class="video-flag">
					<tki-qrcode	val="https://wxapp.chinardr.net" class="code" onval="true"
								size="400" loadMake=ture background="#ffffff"></tki-qrcode>
				</view>
				<view class="close flex center" @tap="close(0)">
					<uni-icons type="closeempty" color="#9b9b9b" size="50"></uni-icons>
				</view>
			</view>
			<view class="success text-center" v-if="popCover">
				扫码成功，您已完成签到!
				<view class="dui">
					<uni-icons type="checkbox-filled" color="#D99B32" size="50"></uni-icons>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				signed: true,
				zoom: false,
				popCover:true
			};
		},
		onLoad() {
			setTimeout(() => {
				this.popCover = false
				this.signed = false
			},1000)
		},
		methods:{
			toEnlarge() {
				this.zoom = true
			},
			close(code) {
				if (code) {
					this.popCover = false
				}else {
					this.zoom = false
				}
			}
		}
	}
</script>

<style lang="scss">
.activity{
	min-height: 100vh;
	padding-bottom: 90.57rpx;
	background-image: linear-gradient(to bottom, #f9f9f9, #f1f1f1);
	// background: linear-gradient(180deg, #F9F9F9 0%, #F1F1F1 100%);
	.content {
		margin: 47.1rpx 30.79rpx;
		.activity-box {
			margin-top: 18.11rpx;
			background-color: #FFFFFF;
			border-radius: 14.49rpx;
			width: 688.4rpx;
			min-height: 356.88rpx;
			.activity-title {
				padding-top: 25.36rpx;
				.title {
					width: 380.5rpx;
					height: 52.53rpx;
					background-color: #D99B32;
					border-bottom-right-radius: 28.11rpx;
					border-top-right-radius: 28.11rpx;
					font-size: 17px;
					color: #FFFFFF;
					&.notsign {
						background-color: #9B9B9B;
					}
				}
				
				.sign {
					width: 110.5rpx;
					height: 43.47rpx;
					background-color: #D99B32;
					color: #FFFFFF;
					font-size: 12px;
					border-radius: 27.17rpx;
					margin-right: 14.49rpx;
					&.notsigned {
						background-color: #9B9B9B;
					}
				}
			}
			.activity-detail {
				padding: 3.62rpx 23.55rpx 32.6rpx 23.55rpx;
				.detail {
					border-bottom: 1px solid #ececec;
					padding-bottom: 18.11rpx;
					.hot,.date,.location,.num {
						color: #9B9B9B;
						font-size: 12px;
						margin-top: 16.3rpx;
					}
				}
				.desc {
					margin-top: 28.98rpx;
					.text {
						width: 445.65rpx;
						min-height: 108.69rpx;
						font-size: 12px;
						color: #5A5A5A;
					}
				}
			}
		}
	}
	.qrcode-cover,.success-cover {
		height: 100vh;
		background-color: rgba(0,0,0,0.6);
		z-index: 9998;
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		.popcode {
			z-index: 9999;
			position: fixed;
			top: 35%;
			left: 159.42rpx;
			.close {
				width: 39px;
				height: 40px;
				margin: 108.69rpx auto auto 163.04rpx;
				border-radius: 40.23rpx;
				background-color: #5A5A5A;
			}
		}
		.success {
			width: 563.97rpx;
			height: 280.14rpx;
			background-color: #FFFFFF;
			border-radius: 14.49rpx;
			padding-top: 88.76rpx;
			position: fixed;
			top: 35%;
			left: 97.82rpx;
			color: #D99B32;
			font-size: 20px;
			.dui {
				margin-top: 79.71rpx;
			}
		}
	}
}
</style>
