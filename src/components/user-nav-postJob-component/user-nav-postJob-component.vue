 /*
  * @Description: 职业列表页面组件
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view :class="[list.length?'':'flex','user-nav-postJob-component','flex-start']">
		<scroll-view scroll-y class="scroll" @scrolltolower="scrolltolower" @scroll="scroll">
			<view class="edit" v-if="list.length">
				<view :class="[item.openStatus === 1 ?'mask':'','form-con']" v-for="(item,idx) in list" :key="idx" @tap="toJd(idx)">
					<view class="card flex between">
						<view class="left">
							<view class="zw">{{item.jdPosition}}</view>
							<view class="company flex center-v">
								<!-- <view class="iconfont icon-qiye" style="font-size:22px;color:#EE9900;"></view> -->
								<view>{{item.enterpriseName}}</view>
							</view>
							<view class="history flex">
								<view class="mid">{{item.jobPlace}}</view>
								<view class="mid">{{item.jobYear}}</view>
								<view class="mid">{{item.positionDegree}}</view>
                <view class="mid">{{item.jdWorkType}}</view>
							</view>
						</view>
						<view class="right">
							<text>{{item.positionSalary}}</text>
						</view>
					</view>
					
	<!-- 				
					<view class="zw-detail">
						<view class="title">职位详情</view>
						<view class="pay">
							<view class="pay-title">工作职责</view>
							<text>{{item.jobDuty}}</text>
						</view>
						<view class="pay">
							<view class="pay-title">岗位要求</view>
							<text>{{item.jdRequirements}}</text>
						</view>
					</view> -->

				</view>
				<loading v-model="loadingMore"></loading>
			</view>
			<view class="no-data flex center" v-if="!list.length">
				<no-data></no-data>
			</view>
		</scroll-view>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
	import {
		applet_enterpriseHrJd_list,
	} from '@/api/enterprise'
	export default {
		data() {
			return {
				positionNumberStatus: true, //后台是否还存在发布的职位
				list: [],           //职位列表数据
				params: {           //下拉刷新所传参数
					pageSize: 10,
					currentPage: 1,
					userid:''
				},
				
				loadingMore: 'noMore'
			};
		},
		computed: {
			...mapState({
				publishesJobNumber: state => state.user.publishesJobNumber

			})
		},
		watch: {
			publishesJobNumber: {
				handler(n) {
					this.positionNumberStatus = true //如果发布或打开关闭一则改变这个状态
					this.params.currentPage = 1, //重置请求数组的状态
					this.list = [] //清空发布职位数组
					this.getData() //重新请求
				}
			},
			immediate:true
		},
		mounted(){
			this.getData()
		},
		methods: {	
			scroll({detail:{scrollTop}}){
				this.$emit('monitorScrollHeight', scrollTop)
			},
			scrolltolower(){
				this.getData()
			},
			getToUserFlag(){
				this.$store.commit('components/update_toUserFlag',true)    //打开向下跳转次数
			},

			//跳转到职位详情页面
			toJd(idx){
				const enterpriseJdId = this.list[idx].enterpriseJdId
					this.$store.commit('update_toUserFlag',true)
					uni.navigateTo({
						url: '/pages/enterprise/jd?enterpriseJdId=' + enterpriseJdId
					})
				
			},
			//获取职位列表
			getData(){
				if(this.positionNumberStatus) {
					this.getList().then(({
						list
					}) => {
						const filterList = list.filter((item)=>{return item.openStatus == 0})
						if(list.length == 0) {
							this.positionNumberStatus = false
						}
						this.list = this.list.concat(filterList)
					}).finally(()=>{
						this.params.currentPage++
					})
				}
			},
			getList() {
				const userid = uni.getStorageSync('personid')
				this.params.userid = userid
				return applet_enterpriseHrJd_list(this.params).then((res) => {
					res.list.forEach(item => {
						item.loading = false
					})
					return res
				})
			},
		},
		onShow(){
			this.getToUserFlag()
		}
	}
</script>

<style lang="scss">
	.scroll {
		top: 0;
		position: absolute;
		bottom: var(--window-bottom);
	}
	.flex-start {
		align-items : flex-start;
	}
	.active {
		color: #d24630;
	}
	.user-nav-postJob-component {
		position: relative;
		background: #f1f1f1;
		min-height: 100%;
			// overflow-y: scroll;
		.no-data {
			height: 100%;
			margin: auto;
		}
		.edit {
			padding: 42.46rpx 28.98rpx 0 ;
			.form-con {
				width: 693.84rpx;
				height: auto;
				box-sizing: border-box;
				padding: 25rpx;
				border-radius: 4%;
				background-color: #ffffff;
				margin-bottom: 38.04rpx;
				position: relative;
		
				&.mask:after {
					position: absolute;
					left: 0;
					right: 0;
					bottom: 0;
					top: 0;
					background: rgba($color: #000000, $alpha: .5);
					content: '';
					display: block;
					border-radius: 4%;
				}
		
				&.mask {
					.submit {
						z-index: 1000;
						position: absolute;
						left: 0;
						right: 0;
						bottom: 18.11rpx;
					}
				}
		
				.card {		
					margin-bottom: 32.6rpx;
					
					.left {
						.zw {
							font-size: 15px;
							font-weight: bold;
							color: #000000;
							padding: 12rpx 0;
						}
					
						.company {
							font-size: 13px;
							color: #5A5A5A;
							padding: 12rpx 0;
						}
					
						.history {
							font-size: 12px;
							color: #5A5A5A;
							font-weight: 400;
							padding: 12rpx 0;
					
							.mid {
								margin-right: 20rpx;
								padding: 10rpx 20rpx;
								border-radius: 10%;
								background-color: #e9e9e9;
							}
					
						}
					}
					
					.right {
						text {
							font-size: 15px;
							font-weight: bold;
							color: #D81A00;
						}
					}
				}
				
				
		
				.zw-detail {					
		             
					.title {
						font-weight: 600;
						color: #5A5A5A;
						font-size: 15px;
					}
					
					.pay {
						margin: 27.17rpx auto;
					
						.pay-title {
							font-size: 13px;
							font-weight: 600;
							color: #000000;
						}
					
						text {
							font-size: 13px;
							color: #5A5A5A;
							padding: 30rpx 10rpx;
							display: block;
						}
					}
				}
		
				.submit {
					margin: 97.82rpx 41.66rpx auto;
		
					.submit-box {
						width: 271.73rpx;
						margin: 9.05rpx auto 0;
						border-radius: 36.23rpx;
						overflow: hidden;
		
						.open-job {
							background-color: #F9DEBD;
						}
		
						button {
							line-height: 72.46rpx;
							font-size: 16px;
							font-weight: 600;
						}
					}
		
					.submit-box2 {
						margin-top: 25.36rpx;
					}
		
					.del {
						margin-top: 27.17rpx;
						font-size: 16px;
						font-weight: 600;
						color: #BBBABB;
					}
				}
			}
		}
	}
</style>
