/*
* @Description: 	屏蔽企业设置页面
* @Version: 1.0.0
* 李松阳
*/
<template>
	<view class="search-join">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="隐私设置"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="join">
			<button type="default" class="block-btn" @tap="toBlock">已屏蔽企业</button>
			<view class="title"> 搜索企业屏蔽 </view>

			<view class="search-ipt flex between">
				<view class="search-out flex center-v">
					<color-view class="icon flex center" @tap="confirm">
						<i class="rdr rdrlinedesign-12" size="16"></i>
					</color-view>
					<input class="flex" type="text" confirm-type="search" :adjust-position="false" v-model="keyword" @confirm="confirm"
					 placeholder="请输入企业名称" />
				</view>
				<text class="cancel" @tap="confirm">搜索</text>
			</view>

			<view class="text-center" v-for="(item,index) in companylist" :key="index">
				<view class="item" :class="[item.check ? 'act' :'']" @tap="btn(index)">
					<view class="name">{{item.enterpriseName}}</view>
					<view class="number" :class="{isShield: item.isBlock}">{{item.isBlock ? '已设置屏蔽' : '未设置'}}</view>
				</view>
			</view>
			<no-data v-if="!companylist.length"></no-data>
			<view class="flex center submit-box">
				<view class="change-box">
					<bg-view>
						<button :loading="loading" @tap="submit" :style="{background:submitText === '取消屏蔽' ? '#d24630' : '#034462'}"> {{submitText}} </button>
					</bg-view>
				</view>
			</view>

		</view>
	</view>
</template>

<script>
	import {
		applet_enterprise_block,
		applet_enterprise_likeSearch,
		applet_enterprise_cancelBlock,
		applet_enterprise_blockList
	} from '@/api/enterprise/index.js'
	export default {
		data() {
			return {
				submitText: '屏蔽',
				companylist: [],//公司列表
				keyword: '',//搜索关键词
				loading: false,//加载显示控制
				params: {//请求数据分页参数
					currentPage: 1,
					pageSize: 10
				}
			}
		},
		onLoad(opt){
      if(opt && opt.searchKey) {
        this.keyword = opt.searchKey
        this.confirm()
      }
			uni.$on('unblock-company', enterpriseId => {  //从屏蔽页面相应的监听，改变公司屏蔽状态
				const company = this.companylist.find( item => item.enterpriseId == enterpriseId )
				company.isBlock = false
				if(company.check) {  //从解除屏蔽页面返回如果当前解除的是选中企业，则改变submitText
					this.submitText = "屏蔽"
				}
			})
		},
		methods: {
		  //跳转到屏蔽页面
			toBlock(){
				uni.navigateTo({
					url:'/me-pages/privacy-block'
				})
			},
      //点击选中某一个公司
			btn(idx) {
				let {
					companylist
				} = this
				this.companylist.map((item, idx) => {
					item.check = false
				})
				this.companylist[idx].check = true
				if(this.companylist[idx].isBlock) {
					this.submitText = '取消屏蔽'
				}else {
					this.submitText = '屏蔽'
				}
				// this.companylist = companylist
			},
      //点击确认请求加载公司列表
			confirm() {
				this.params.currentPage = 1
				this.getList().then(list => this.companylist = list)
			},
      //搜索关键词，请求搜索后的列表
			getList() {
				const {
					keyword
				} = this
        //向后台请求搜索数据
				return applet_enterprise_likeSearch({
					keyword,
					...this.params
				}).then(({
					list
				}) => {
					list.map((item, idx) => {
						item.check = false
					})
					return list
				})
			},
      //提交职位屏蔽数据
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
        let channel = this.getOpenerEventChannel()
				if(this.submitText == '屏蔽') {
					//向后台发送公司屏蔽请求
					applet_enterprise_block({
						enterpriseId,
						enterpriseName
					}).then(res => {
						uni.showLoading({
							title: '屏蔽成功'
						})
						//从公司列表中找到该公司并改变状态
						let idx = this.companylist.findIndex(item => item.enterpriseId === enterpriseId)
						this.companylist[idx].isBlock = !this.companylist[idx].isBlock
					}).finally(() => {
						this.loading = false
						this.submitText = '取消屏蔽'
						uni.hideLoading()
            channel.emit('refreshCompany')
					})
				}else {
					//向后台发送接触屏蔽请求
					applet_enterprise_cancelBlock({
						enterpriseId
					}).then(res => {
						uni.showLoading({
							title: '取消屏蔽'
						})
						//从公司列表中找到该公司并改变状态
						let idx = this.companylist.findIndex(item => item.enterpriseId === enterpriseId)
						this.companylist[idx].isBlock = !this.companylist[idx].isBlock
					}).finally(() => {
						this.loading = false
						this.submitText = '屏蔽'
						uni.hideLoading()
            channel.emit('refreshCompany')
					})
				}
			}
		},
    //页面底部加载分页数据
		onReachBottom() {
			this.params.currentPage = ++this.params.currentPage
			this.getList().then(list => this.companylist = [...this.companylist, ...list])
		}
	}
</script>

<style lang="scss">
	.search-join {
		min-height: 100vh;
		box-sizing: border-box;
		background: #f1f1f1;
		padding-bottom: 181.15rpx;

		.block-btn {
			position: absolute;
			right: 36.23rpx;
			top: 32.11rpx;
			font-size: 12px;
		}
		.join {
			padding: 0 28.98rpx;
			position: relative;
			.title {
				line-height: 45.28rpx;
				font-size: 18px;

				font-weight: 600;
				margin: 0 0 30.79rpx;
				padding-top: 41.66rpx;
			}

			.item {
				width: 100%;
				height: 144.92rpx;
				margin: 0 0 36.23rpx;
				padding-top: 32.6rpx;
				border-radius: 9.05rpx;
				box-shadow: 0 3.62rpx 7.24rpx 0 #cfcfcf;
				color: #FFFFFF;
				background-color: #bbbabb;

				text {
					color: #f8e78c;
					margin:0 9.05rpx ;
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
          &.isShield {
            color: #d24630;
          }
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
