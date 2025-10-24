<template>
	<view class="no-message flex center">
		<view class="no-message__show" :class="{likeWid: type==1}">
			<view class="logo flex center-h">
				<image
					src="/static/tabbar/kanban.svg"
					mode="scaleToFill"
				/>
			</view>
			<text>{{tips}}</text>
		</view>
	</view>
</template>

<script>
	export default {
		name:"no-message",
		props: {
			tips: {
				type: String,
				require: true
			},
			type: {
				type: Number
			}
		},
		data() {
			return {
				
			};
		}
	}
</script>

<style lang="scss">
	.no-message {
		height: 100%;
		.no-message__show {
			text-align: center;
			width: 450rpx;
			.logo {
				width: 100%;
				height: 130rpx;
				image {
					width: 125rpx;
					height: 125rpx;
				}
			}
			text {
				display: block;
				font-size: 16px;
				color: #585A5A;
				padding-top: 20rpx;
			}
			i {
				font-size: 50px;
				background-color: rgba($color: #fff, $alpha: .4);
				color: #666;
			}
		}
		.likeWid {
			width: 310rpx;
		}
	}
</style>
