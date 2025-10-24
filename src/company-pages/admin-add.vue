/*
 * @Description: 	增减管理员
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="admin-add">
		<uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="" color="#ffffff" :border="false" :status-bar="true" title="权限管理"
		 titleAlign="left">
			<view slot="left">
				<uni-icons type="arrowleft" @tap="back" color="#ffffff" size="24"></uni-icons>
			</view>
		</uni-nav-bar>

		<view class="admin-detail">
			<view class="title"> 增减管理员 </view>
			<view class="form-con">
				<view class="flex card" v-for="(item,index) in adminlist ">
					<view class="label"> 管理员{{index+1}} </view>
					<view class="info">
						<picker @change="bindPickerChange" v-model="submitData[index]" :data-hrUserId="item.hrUserId" :data-item="item"
						 :data-index="index" range-key="hrUserRealName" :range="hrList" v-if="!item.isFounder">
							<view class="flex between">
								<view> <text class="flex center-h">{{item.hrUserRealName}}</text> </view>
								<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
							</view>
						</picker>
						<view class="flex between" v-if="item.isFounder" @tap="modif">
							<view> <text class="flex center-h">{{item.hrUserRealName}}</text> </view>
							<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
						</view>
					</view>
				</view>

				<view class="suggest flex center">
					<uni-icons type="plus" color="#9b9b9b" size="18"></uni-icons>
					<view @tap="add"> 增加管理员输入项 </view>
				</view>

				<view class="flex center sub-box">
					<view class="submit-box">
						<bg-view>
							<button @tap="submit" :disabled="disabled">变更</button>
						</bg-view>
					</view>
				</view>
			</view>
		</view>

	</view>
</template>

<script>
	import {
		applet_enterprise_getEnterpriseAdminList,
		applet_enterprise_addEnterpriseAdmin,
		applet_enterprise_getHrListByEnterpriseId,
		applet_enterprise_alterEnterpriseAdminByBatch
	} from '@/api/enterprise/index.js'
	export default {
		data() {
			return {
				// 企业id
				enterpriseId:null,
				 // 管理员列表
				adminlist: [{
					hrUserRealName: '',
					hrUserId: null,
					enterpriseId: null
				}],
				// hr列表
				hrList: [{
					hrUserRealName: '删除此项',
					hrUserId: 1
				}],
				// 用来存放已选择的数据，防止新增时的列表内还存在当前选择的重复数据
				reList:[],
				submitData: {
					0: 0,
					1: 0,
					2: 0,
					3: 0,
					4: 0,
				}
			}
		},
		onLoad({
			activeEnterpriseId
		}) {
			this.enterpriseId = activeEnterpriseId

			// 获取所有的管理员以供回显
			applet_enterprise_getEnterpriseAdminList({
				enterpriseId: activeEnterpriseId
			}).then(list => {
				if (list.length) {
					this.adminlist = list
				}
				this.getHRlist(activeEnterpriseId)
			})
		},
		methods: {
			// 获取hr列表并过滤非创建者，管理员供选择
			getHRlist(activeEnterpriseId) {
				return applet_enterprise_getHrListByEnterpriseId({
					enterpriseId: activeEnterpriseId
				}).then(list => {
					let newList = list.filter(item => {
						return  item.isFounder === false && !item.isAdmin
					})
					this.hrList.push(...newList)
				})
			},
			/*
			提交更改
			 @params {
				 enterpriseId: 企业id
				 hrUserIdList: 管理员列表
			 }
			 */
			submit() {
				const {enterpriseId} = this
				const hrUserIdList = []
				this.adminlist.forEach(item => item.hrUserId ? hrUserIdList.push(item.hrUserId) : '')
				const params = {
					enterpriseId,
					hrUserIdList
				}
				applet_enterprise_alterEnterpriseAdminByBatch(params).then(()=> {
					this.toast('更新管理员成功')
					uni.switchTab({
						url:'/tabBar/me/index'
					})
				})
			},
			// 添加一个空选项，到列表进行点选管理员
			add() {
				const {
					adminlist
				} = this
				let len = adminlist.length
				if (len < 5) {
					this.adminlist.push({
						hrUserRealName: '',
						hrUserId: null,
						isFounder: false
					})
				} else {
					this.toast('最多添加5个')
				}

			},
			// 获取picker选项change后的值
			bindPickerChange(e) {
				//console.log('change', e)
				let value = Number(e.detail.value)
				const {
					index,
					item
				} = e.target.dataset
				const {adminlist,hrList} = this
        const {hrUserId} = item
				// 删除
				if (value === 0) {
					// 判断是否是管理员
					if (!hrUserId) {
						this.adminlist.splice(index, 1)
					} else {
						// 删除有选中数据的
						let i, child;
						i = this.adminlist.findIndex(item => hrUserId === item.hrUserId)
						child = this.adminlist[i]
						this.adminlist.splice(i, 1)
						// 删除后push到hrList
						this.hrList.push(child)
					}
				} else {
					const addData = hrList[value]
					this.adminlist[index] = addData
					// hrList 删除已选择的数据
					this.hrList.splice(value,1)
					this.reList.push(addData)
					this.$forceUpdate()
				}
			},
			// 企业创建者不可更改提示
			modif() {
				this.toast('该管理员是创建者，不可修改')
			}
		}
	}
</script>

<style lang="scss">
	.admin-add {
		min-height: 100vh;
		background: #f1f1f1;
		.admin-detail {
			padding: 0 28.98rpx;

			.title {
				line-height: 45.28rpx;
				font-size: 18px;

				font-weight: 600;
				margin: 0 0 30.79rpx;
				padding-top: 41.66rpx;
			}

			.form-con {
				width: 693.84rpx;
				height: auto;
				box-sizing: border-box;
				padding: 36.23rpx 50.72rpx 36.23rpx;
				border-radius: 9.05rpx;
				background-color: #ffffff;
				margin-top: 38.04rpx;

				.card {
					padding: 15px 0;
					border-bottom: 1px solid #ececec;
				}

				.label {
					width: 197.46rpx;
					font-size: 13px;

					line-height: 18px;
					font-weight: 600;
					color: #4a4a4a;
				}

				.info {
					width: 391.3rpx;

					text {
						line-height: 18px;
						font-size: 13px;
						color: #cfcfcf;
					}
				}

				.suggest {
					margin-top: 45.28rpx;
					font-size: 13px;
					font-weight: 600;
					color: #5a5a5a;
				}
				.sub-box {
					position: fixed;
					bottom: 90.57rpx;
					width: 100vw;
					left: 0;
				}
				.submit-box {
					width: 471.01rpx;
					border-radius: 36.23rpx;
					overflow: hidden;
					button {
						line-height: 72.46rpx;
						font-size: 16px;
						font-weight: 500;
					}
				}
			}
		}

	}
</style>
