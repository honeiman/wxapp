/*
 * 积分明细页面
 * 2.0备用
 */
<template>
	<view class="accumulate-points">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="积分明细"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="accumulate-content">
			<view class="allAccumulate">
				<view class="title">全部明细</view>
				<view class="detail flex between center-v">
					<text>50000<text style="font-size: 12px;margin-left: 16.3rpx;">点</text></text>
					<button type="default" @tap="todetail(0)">详情</button>
				</view>
				<view class="flag">
					<uni-icons type="flag" color="#000000" size="24"></uni-icons>
				</view>
			</view>
			<view class="geted">
				<view class="title">已获得积分</view>
				<view class="detail flex between center-v">
					<text>50000<text style="font-size: 12px;margin-left: 16.3rpx;">点</text></text>
					<button type="default" @tap="todetail(1)">详情</button>
				</view>
				<view class="flag">
					<uni-icons type="flag" color="#000000" size="24"></uni-icons>
				</view>
			</view>
			<view class="used">
				<view class="title">已消耗积分</view>
				<view class="detail flex between center-v">
					<text>50000<text style="font-size: 12px;margin-left: 16.3rpx;">点</text></text>
					<button type="default" @tap="todetail(2)">详情</button>
				</view>
				<view class="flag">
					<uni-icons type="flag" color="#000000" size="24"></uni-icons>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {

			};
		},
		methods:{
			todetail(code) {
				if (code == 0) {
					//console.log('前往全部积分')
				}else if(code == 1) {
					//console.log('前往已获得积分')
				}else {
					//console.log('前往已消耗积分')
				}
			}
		}
	}
</script>

<style lang="scss">
.accumulate-points {
	min-height: 100vh;
	background-color: #F3F3F3;
	.accumulate-content {
		padding: 0 30.79rpx;
		margin-top: 72.46rpx;
		.allAccumulate,.geted,.used {
			width: 688.4rpx;
			height: 226.14rpx;
			border-radius: 27.17rpx;
			margin-bottom: 16.3rpx;
			box-sizing: border-box;
			padding: 56.15rpx 43.47rpx 43.47rpx;
			position: relative;
			.title {
				color: #5A5A5A;
				font-size: 20px;
			}
			.detail {
				margin-top: 28.91rpx;
				color: #5A5A5A;
				button {
					width: 143.11rpx;
					height: 61.59rpx;
					line-height: 61.59rpx;
					display: inline;
					margin: 0 37.02rpx 9.05rpx;
					color: #FFFFFF;
					font-size: 14px;
					border-radius: 36.23rpx;
				}
			}
			.flag {
				position: absolute;
				top: 18.11rpx;
				right: 23.55rpx;
			}
		}
		.allAccumulate {
			background: linear-gradient(to right, #ECD3A9 , #E7C48A );
			button {
				background-color: #D99B32;
			}
		}
		.geted {
			background: linear-gradient(to right, #E8B0A7 , #E29488 );
			button {
				background-color: #D24630;
			}
		}
		.used {
			background: linear-gradient(to right, #B1CDED , #96BDEA );
			button {
				background-color: #4A90E2;
			}
		}
	}
}
</style>
