<template>
	<view class="message-tabs flex">
		<view class="tabs-item flex center" v-for="(item,index) of tabs" :key="index" @tap="navToRelativeMessage(item,index)">
			<view class="item">
				<text class="icon flex center" v-if="item.count">{{item.count >= 99 ? '99+' : item.count}}</text>
				<text>{{item.name}}</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name:"message-tabs",
		props: {
			tabs: {
				type: Array,
				required: true
			}
		},
		methods: {
			navToRelativeMessage(item,index){
				let path = `${item.path}?unreadCount=${item.count}&index=${index}`
				uni.navigateTo({
					url: path
				})
			}
		}
	}
</script>

<style lang="scss">
	.message-tabs {
		background-color: #FFFFFF;
    height: 100rpx;
		.tabs-item {
			width: 150rpx;
			height: 100rpx;
			font-size: 14px;
			font-weight: 600;
			color: #838184;
			.item {
				position: relative;
				.icon {
					position: absolute;
					text-align: center;
					right: -24rpx;
					top: -26rpx;
					width: 34rpx;
					height: 34rpx;
					border-radius: 50%;
					background-color: #f74c31;
					font-size: 12px;
					color: #fff;
				}
			}
		}
	}
</style>
