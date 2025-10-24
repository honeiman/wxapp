/*
  * @Description: 活动报名
  * @Version: 1.0.0
  * LYW
  */
<template>
	<view class="collection">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="收藏活动"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="top">
			<image :src="'http://qiniu.chinardr.net/center-top_2.jpg'" mode="aspectFill" style="width: 100%;"></image>
		</view>
		<view class="mianInfo">
			<view class="act-detail">
				<view class="act-title">
					今天又是新的一天
				</view>
				<view class="act-date">
					<view class="title">
					 【活动时间】
					</view>
					<view class="text">
						2021年1月29日 下午（线上直播）
						2021年1月31日 晚上（线下沙龙&酒会）
						线上直播：2021年1月29日 下午14:00-17:00
					</view>
				</view>
				<view class="act-mode">
					<view class="title">
						【活动形式】
					</view>
					<view class="text">
						2021年1月29日 下午（线上直播）
						2021年1月31日 晚上（线下沙龙&酒会）
						线上直播：2021年1月29日 下午14:00-17:00
					</view>
				</view>
				<view class="act-desc">
					<view class="title">
						【活动详情】
					</view>
					<view class="text">
						2021年1月29日 下午（线上直播）
						2021年1月31日 晚上（线下沙龙&酒会）
						线上直播：2021年1月29日 下午14:00-17:00
					</view>
				</view>
				<view class="circle-info flex between">
					<view class="right-box flex between center-v">
						<view class="flex center-v">
							<i :class="[item.isMyLike ? 'active':'', item.isMyLike ? 'iconfont icon-xindong-dianjihou':'iconfont icon-xindong-dianjiqian',  'rdr']" style="font-size: 45.28rpx;"></i>
							<text class="like">980</text>
						</view>
						<view class="flex center-v">
							<button class="share-icon"  type="default" >
								<i class="iconfont icon-zhuanfa-dianjiqian" style="font-size: 45.28rpx;"></i>
							</button>
							<text class="repost">123</text>
						</view>
						<view class="flex center">
							<i class="iconfont icon-pinglun-dianjiqian" style="font-size: 45.28rpx;"></i>
							<text class="comment">收藏</text>
						</view>
					</view>
				</view>
			</view>
			<view class="button flex center" v-if="invalid">
				<button type="default" class="flex center">{{invalid ? '已失效':'已结束'}}</button>
			</view>
			<view class="signUp" v-if="!invalid">
				<view class="sign-tit flex center">·我要报名·</view>
				<view class="form">
					<view class="project flex center">
						<text>活动项目：</text>
						<input type="text" value="" />
					</view>
					<view class="name flex center">
						<text>姓名：</text>
						<input type="text" value="" />
					</view>
					<view class="phone flex center">
						<text>电话：</text>
						<input type="text" value="" />
					</view>
					<view class="yanzheng flex center">
						<text>验证码：</text>
						<view class="mms flex between">
							<input type="text" value="" />
							<view class="post flex center">
								发送短信验证码
							</view>
						</view>
					</view>
				</view>
				<view class="submit">
					<button type="default">立即提交</button>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				enroll:false,
				list:['中国','美国','日本','韩国'],
				invalid:true
			};
		}
	}
</script>

<style lang="scss">
.collection {
	min-height: 100vh;
	background: linear-gradient(180deg, #F9F9F9 0%, #F1F1F1 100%);
	padding-bottom: 72.46rpx;
	.mianInfo {
		padding: 43.47rpx 28.98rpx;
		.act-detail ,.signUp {
			min-height: 554.34rpx;
			background: #FFFFFF;
			box-shadow: 0 3.62rpx 14.49rpx 0 rgba(223, 223, 223, 0.5);
			border-radius: 12.68rpx;
			padding: 28.98rpx 19.92rpx;
			margin-bottom: 25.36rpx;
			.act-title {
				font-size: 18px;
				color: #000000;
				font-weight: bold;
				margin:0 auto 21.73rpx 18.11rpx;
			}
			.act-date,.act-mode,.act-desc {
				margin-bottom: 25.36rpx;
				.title {
					font-size: 16px;
					font-weight: bold;
					color: #5A5A5A;
					margin-bottom: 14.49rpx;
				}
				.text {
					// width: 485.5rpx;
					margin-left: 18.11rpx;
					font-size: 13px;
					color: #000000;
					line-height: 32.6rpx;
				}
			}
			.circle-info {
				height: 54.34rpx;
				.right-box {
					width: 70%;
				}
				.rdr {
					font-size: 28.98rpx;
					width: 28.98rpx;
					// display: inline-block;
					padding: 0 9.05rpx 0 18.11rpx;
					color: #8a8a8a;
					&.active {
						color: #d24630;
					}
				}
				.like,
				.repost,
				.comment {
					font-size: 15px;
					padding: 0 14.49rpx;
					color: #8a8a8a;
				}
				button {
					text-align: start;
					background-color: transparent;
					border: none;
					margin: 0;
					padding: 0;
					&:after {
						display: none;
					}
				}
			}
		}
		.button {
			margin-top: 50.72rpx;
			button {
				width: 313.4rpx;
				height: 77.89rpx;
				background: #DBDBDB;
				border-radius: 12.68rpx;
				font-size: 18px;
				color: #FFFFFF;
			}
		}
		.signUp {
			.sign-tit {
				margin-bottom: 34.42rpx;
				font-size: 18px;
				color: #034462;
				letter-spacing: 12.68rpx;
			}
			.form {
				.project , .name , .phone {
					margin-bottom: 27.17rpx;
				}
				.yanzheng {
					margin-top: 45.28rpx;
					.mms {
						width: 411.23rpx;
					}
					input {
						width: 168.47rpx;
					}
					.post {
						width: 222.82rpx;
						margin-left: 19.92rpx;
						height: 52.53rpx;
						font-size: 13px;
						color: #FFFFFF;
						line-height: 32.6rpx;
						background: #034462;
						border-radius: 12.68rpx;
					}
				}
				text {
					width: 138.18rpx;
					height: 43.47rpx;
					text-align: right;
					font-size: 13px;
					color: #000000;
					margin-right: 20.86rpx;
				}
				input {
					width: 411.23rpx;
					height: 52.53rpx;
					background: #FFFFFF;
					border-radius: 12.68rpx;
					border: 1.81rpx solid #5A5A5A;
				}
			}
			.submit {
				margin-top: 63.4rpx;
				button {
					width: 313.4rpx;
					height: 77.89rpx;
					background: #034462;
					box-shadow: 0 5.43rpx 10.86rpx 0 rgba(75, 28, 70, 0.5);
					border-radius: 12.68rpx;
					color: #FFFFFF;
					line-height: 74.28rpx;
				}
			}
		}
	}
}
</style>
