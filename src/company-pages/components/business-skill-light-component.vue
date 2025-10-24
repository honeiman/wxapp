 /*
  * @Description: 公司主页点亮技能页面
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view class="user-skill-light-component">
		<view class="middle-box">
			<loading class="loading-box" v-model="loading" v-if="loading === 'loading'"></loading>
			<no-data v-if="!dataList.length" style="height: 100%;"></no-data>
			<business-skill-light-card  v-if="dataList.length" :skillLightList="dataList" @toggleLight="toggleLight" @todelete="todelete" :loading="loading"></business-skill-light-card>
		</view>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
	import {
		person_add_skill,
		person_get_skillList,
		person_toggleLight,
		person_delete_skill
	} from "@/api/person";
	export default {
		data() {
			return {
				loading: "more", 
				dataList: [],           //技能列表    
				skillName: ""           //技能名称
			}
		},
		//父级传值获取公司ID
		props: {
			enterpriseId: {
				type: String,        		
			},
		},
		mounted() {
			this.getData()
		},
		methods: {
			//获取技能列表
			getDataList() {
				this.loading = "loading";
				const enterpriseId = this.enterpriseId
				// const params = {enterpriseId} 
				return person_get_skillList({
					enterpriseId,
				}).then(res => {
					this.dataList = res.list;
					this.loading = "noMore";
				});
			},

             //点亮技能
			toggleLight(item) {
				uni.showLoading({
					title:'请稍后'
				})
				//调用点亮技能接口 实现点亮、取消点亮功能
				return person_toggleLight({
					skillid: item.skillid,
					skillName: item.skillName
				}).then(res => {
					if (res && res.lightedItem) {
						this.dataList.forEach(skillItem => {
							if(res.lightedItem.skillid == skillItem.skillid) {
								// skillItem = res.lightedItem
								skillItem.amount = res.lightedItem.amount;
								skillItem.lighted = res.lightedItem.lighted;
								skillItem.userList = res.lightedItem.userList;
							}
						})
						// console.log(this.dataList)
					}
				}).finally(() => uni.hideLoading());
				// console.log(item)
			},
			//判断是否有数据  没有则加载
			getData(){
				this.getDataList();
			}
		},
		//下拉刷新列表
		onPullDownRefresh: function() {
			this.dataList = [];
			this.getDataList()
			uni.stopPullDownRefresh();
		}
	}
</script>

<style lang="scss">
	.user-skill-light-component {
		background-color: #f1f1f1;
		height: 100%;
		.middle-box {
			width: 688.4rpx;
			margin: 0 auto 0;
			height: 100%;
			padding: 18.11rpx 0 36.23rpx;
			box-sizing: border-box;
			.loading-box {
				height: 80vh;
				display: block;
			}

			.post-form {
				.title {
					line-height: 45.28rpx;
					font-size: 23.55rpx;
					font-weight: 600;
					padding: 18.11rpx 0;
					color: #5a5a5a;
				}

				.form-con {
					width: 688.4rpx;
					height: auto;
					box-sizing: border-box;
					padding: 36.23rpx 50.72rpx 36.23rpx;
					border-radius: 9.05rpx;
					background-color: #ffffff;
	

					.card {
						padding: 27.17rpx 0;
						border-bottom: 1px solid #ececec;
					}

					.label {
						width: 197.46rpx;
						font-size: 23.55rpx;
						line-height: 32.6rpx;
						font-weight: 600;
						color: #000;
					}

					.info {
						width: 391.3rpx;

						textarea {
							width: 100%;
							line-height: 32.6rpx;
							font-size: 23.55rpx;
						}
					}
				}

				.submit-box {
					width: 326.08rpx;
					margin: 83.33rpx auto 0;
					border-radius: 36.23rpx;
					overflow: hidden;

					button {
						line-height: 72.46rpx;
						font-size: 28.98rpx;

					}
				}
			}

		}
	}
</style>
