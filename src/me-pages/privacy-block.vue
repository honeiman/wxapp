/*
* @Description: 	屏蔽相应企业的页面
* @Version: 1.0.0
* 李松阳
*/
<template>
	<view class="search-join">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="已屏蔽企业"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="join">
			<view class="title"> 已屏蔽企业 </view>

			<template v-if="companylist.length">
				<view class="text-center"  v-for="(item,index) in companylist" :key="index">
					<view class="item" :class="[item.check ? 'act' :'']" @tap="btn(index)">
						<view class="name">{{item.enterpriseName}}</view>
					</view>
				</view>
			</template>

			<no-data v-else></no-data>

			<view class="flex center submit-box">
				<view class="change-box">
					<bg-view>
						<button :loading="loading" @tap="submit"> 取消屏蔽 </button>
					</bg-view>
				</view>
			</view>

		</view>
	</view>
</template>

<script>
	import {
		applet_enterprise_cancelBlock,
		applet_enterprise_blockList
	} from '@/api/enterprise/index.js'
	export default {
		data() {
			return {
        //公司列表
				companylist: [],
        //加载显示控制
				loading: false,
			}
		},
    //加载时获取公司列表
		onLoad() {
			this.getList().then(res => {
        this.companylist = res
      })
		},
		methods: {
		  //点击选中某个公司
			btn(idx) {
				let {
					companylist
				} = this
				companylist.forEach((item, idx) => {
					item.check = false
				})
				companylist[idx].check = !companylist[idx].check
				//
				this.companylist = companylist
			},
      //获取已屏蔽的公司数据
			getList() {
				return applet_enterprise_blockList().then(res => {
				  //相应的显示控制
					res.forEach((item, idx) => {
						if (idx === 0) {
							item.check = true
						} else {
							item.check = false
						}
					})
					return res
				})
			},
      //取消屏蔽
			submit() {
				const company = this.companylist.find(item => item.check)
				if(!company) {
					uni.showToast({
						title: '未选中任何企业',
						icon: 'error'
					})
					return
				}
				const {enterpriseId, enterpriseName} = company
				this.loading = true
				uni.showLoading({
					title: '加载中'
				})
        //向后台取消屏蔽
				applet_enterprise_cancelBlock({
					enterpriseId,
					enterpriseName
				}).then(res => {
					// 跳转到我的页面
					uni.showLoading({
						title: '取消成功'
					})
          //前端显示控制
					let idx = this.companylist.findIndex(item => item.enterpriseId === enterpriseId)
					this.companylist.splice(idx,1)
					if(this.companylist[0]) {
						this.companylist[0].check = true
					}
				}).finally(() => {
					this.loading = false
					uni.$emit('unblock-company', enterpriseId)
					uni.hideLoading()
				})
			}
		}
	}
</script>

<style lang="scss">
	.search-join {
		min-height: 100vh;
		padding-bottom: 108.69rpx;
		box-sizing: border-box;
		background: #f1f1f1;
		.line-txt {
			margin-top: 108.69rpx;
			.line {
				height: 1px;
				background: #E9E9E9;
				width: 260.41rpx;
			}
			.txt {
				color: #5A5A5A;
				font-size: 11px;
			}
		}
		.join {
			padding: 0 28.98rpx;

			.title {
				line-height: 45.28rpx;
				font-size: 18px;

				font-weight: 600;
				margin: 0 0 30.79rpx;
				padding-top: 41.66rpx;
			}

			.item {
				width: 100%;
				margin: 0 0 36.23rpx;
				padding: 64rpx 0;
				border-radius: 9.05rpx;
				box-shadow: 0 3.62rpx 7.24rpx 0 #cfcfcf;
				color: #FFFFFF;
				background-color: #bbbabb;

				text {
					color: #f8e78c;
				}

				&.act {
					background-color: #034462;
				}

				.name {
					font-size: 18px;
				}

				.number {
					font-size: 12px;
					margin-top: 9.05rpx;
				}
			}

			.submit-box {
				position: fixed;
				bottom: 50px;
				left: 0;
				right: 0;
			}

			.change-box {
				width: 452.89rpx;
				height: 72.46rpx;
				border-radius: 54.34rpx;
				overflow: hidden;

				button {
					font-size: 15px;
					line-height: 72.46rpx;
				}
			}

			.search-ipt {
				padding: 17px 0 17px 0rpx;
				box-sizing: border-box;
				margin-bottom: 21.73rpx;

				.search-out {
					width: 612.31rpx;
					box-sizing: border-box;
					height: 30px;
					border-radius: 14px;
					border: solid 1px #f1f1f1;
					background-color: #ffffff;
					padding: 0 12.68rpx;

					.icon {
						height: 30px;
						width: 54.34rpx;

						i {
							line-height: 30px;
							font-size: 18px;
						}
					}

					input {
						width: 100%;
						line-height: 54.34rpx;
						font-size: 12px;
						color: #9b9b9b;
						margin-left: 18.11rpx;
					}
				}

				.cancel {
					color: #5a5a5a;
					font-size: 13px;
					font-weight: 600;
					line-height: 54.34rpx;
					// padding: 0 28.98rpx;
				}
			}

		}
	}
</style>
