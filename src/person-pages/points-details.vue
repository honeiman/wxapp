/**
 * @desc 积分明细(2.0备用)
 * @data 2021/12/27
 */
<template>
	<view class="points">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="全部明细"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="points-detail">
			<view class="title flex between">
				<view :class="[currentindex == index ? 'act'+index : '']" v-for="(item,index) in titleList" :key="index" @tap="click(index)">
					{{item.name}}
				</view>
			</view>
			<view class="detail-list">
				<view class="list-item">
					<view class="item flex between">
						<view class="date">
							2021年05月19日10:00
						</view>
						<view class="num flex center">
							{{add ? '+' :'-'}} <text :class="[add ? 'add' : 'reduce']">20000</text> 点
						</view>
					</view>
					<view class="item flex between">
						<view class="date">
							2021年05月19日10:00
						</view>
						<view class="num flex center">
							{{add ? '+' :'-'}} <text :class="[add ? 'add' : 'reduce']">20000</text> 点
						</view>
					</view>
				</view>
				<view class="list-item ">
					<view class="item flex between">
						<view class="date">
							2021年05月19日10:00
						</view>
						<view class="num flex center">
							{{add ? '-' :'+'}} <text :class="[add ? 'reduce' : 'add']">20000</text> 点
						</view>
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
				titleList:[{
						name: '全部明细',
						type: 1,
						check: 1,
						list: [],
						currentPage: 1,
						loading: 'more'
					},
					{
						name: '已获得积分',
						type: 2,
						check: 2,
						list: [],
						currentPage: 1,
						loading: 'more'
					},
					{
						name: '已消耗积分',
						type: 3,
						check: 3,
						list: [],
						currentPage: 1,
						loading: 'more'
					},
				],
				currentindex: 0,
				add:true,
				showVideo:null
			};
		},
		methods:{
			click(index) {
				this.currentindex = index
			}
		}
	}
</script>

<style lang="scss">
.points {
		min-height: 100vh;
		background: #F9F9F9;
		.no-data-box {
			height: calc(100vh - 55px - 120rpx - 40rpx);
		}

		.points-detail {
			padding: 0 28.98rpx;
			.title {
				position: sticky;
				top: 160.15rpx;
				background: #F9F9F9;
				line-height: 45.28rpx;
				font-size: 15px;
				color: #9B9B9B;
				padding: 41.66rpx 50.71rpx 0;
				// padding-top: 41.66rpx;
				.act0, .act1,.act2{
					font-size: 20px;
					font-weight: 600;
					padding-bottom: 16.3rpx;
				}
				.act0 {
					color: #D99B32;
					border-bottom: 5.43rpx solid #D99B32;
				}
				.act1 {
					color: #CB4949;
					border-bottom: 5.43rpx solid #CB4949;
				}
				.act2 {
					color: #4A90E2;
					border-bottom: 5.43rpx solid #4A90E2;
				}
			}
			.detail-list {
				padding: 0 3.62rpx;
				.list-item {
					width: 688.4rpx;
					padding: 48.91rpx 81.52rpx 23.55rpx 43.47rpx;
					box-sizing: border-box;
					background-color: #FFFFFF;
					border-radius: 27.17rpx;
					margin-bottom: 18.11rpx;
					.item {
						margin-bottom: 70.65rpx;
						.date {
							font-size: 17px;
							color: #000000;
						}
						.num {
							font-size: 14px;
							text {
								margin: 0 18.11rpx ;
							}
							.add {
								color: #CB4949;
							}
							.reduce {
								color: #4A90E2;
							}
						}
					}
					.item:last-child {
						margin-bottom: 9.05rpx;
					}
				}
			}
		}

	}
</style>
