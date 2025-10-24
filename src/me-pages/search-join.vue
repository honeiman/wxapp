/*
* @Description: 	搜索企业加入页面
* @Version: 1.0.0
* 李松阳
*/
<template>
	<view class="search-join">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="加入企业"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="join">
			<view class="title"> 搜索企业加入 </view>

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

			<view class="text-center" v-if="companylist.length" v-for="(item,index) in companylist" :key="item.enterpriseId">
				<view class="item" :class="[item.check ? 'act' :'']" @tap="btn(index)">
					<view class="name text-ellipsis">{{item.enterpriseName}}</view>
					<view class="number">{{item.certStatus || ""}} 已有<text>{{item.hrCount}}</text>人加入,<text>{{item.jdCount}}</text>个职位</view>
					<view class="number"><text>{{item.approveStatus}}</text></view>
				</view>
			</view>
			<no-data v-if="!companylist.length"></no-data>

			<view class="flex center submit-box">
				<view class="change-box">
					<bg-view>
						<button :loading="loading" :disabled="disabled" @tap="submit"> 加入 </button>
					</bg-view>
				</view>
			</view>

		</view>
    <uni-popup ref="popup" type="dialog">
      <uni-popup-dialog type="input" title="提示" :content="popupTitle" :duration="2000" :before-close="true"
        @close="closeConfirm" @confirm="popConfirm"></uni-popup-dialog>
    </uni-popup>
	</view>
</template>

<script>
	import {
		applet_enterprise_searchEnterprise,
		applet_enterprise_applyToJoinEnterprise
	} from '@/api/enterprise/index.js'
  import {
  	mapState
  } from "vuex";
	export default {
		data() {
			return {
        popupTitle: "", //提示语
				companylist: [],//公司列表
				keyword: '',//搜索关键词
				loading:false//加载的显示控制
			}
		},
		computed:{
      ...mapState({
        //用户的角色
      	role: (state) => state.user.role,
        haveCareer: (state) => state.user.haveCareer,
      }),
		  //公司加入的合法性检查
			disabled(){
				const {companylist} = this
				const len = companylist.length
				let enterpriseId = '';
				let canJoin = false;
				if(len) {
					const check = this.companylist.find(item => item.check)
					if(check && check.enterpriseId){
						enterpriseId = check.enterpriseId;
						canJoin = check.canJoin;
					}
				}

				if(canJoin && enterpriseId){
					return false
				}

				return true
			}
		},
    onShow(){
      if(!this.haveCareer){
        this.popupTitle = '申请加入企业前,职业信息需要填写,是否前去填写';
        this.$refs.popup.open();
        return false;
      }
    },
		methods: {
		  //公司列表的选中函数
			btn(idx) {
				let {
					companylist
				} = this
        //清除列表的选中状态
				companylist.forEach((item, idx) => {
					item.check = false
				})
        //取反该项的check状态
				companylist[idx].check = !companylist[idx].check
				this.companylist = companylist
			},
      //点击搜索事件
			confirm() {
				const {
					keyword
				} = this
        //向后台请求搜索的事件
				applet_enterprise_searchEnterprise({
					keyword
				}).then(res => {
				  //遍历返回的列表。如果为0则check为true
					res.forEach((item, idx) => {
						if (idx === 0) {
							item.check = true
						} else {
							item.check = false
						}
					})
					this.companylist = res
				})
			},
      //请求加入企业的提交事件
			submit(){
        if(!this.haveCareer){
          uni.showToast({
            icon: "none",
            title: '申请加入企业前,需要先填写职业信息'
          });
          return false;
        }

				uni.showModal({
				  title: "提示",
				  content: "确定要申请加入该企业?",
				  success: (res) => {
				    if (res.confirm) {
					  this.loading = true
					  		const { enterpriseId } = this.companylist.find(item => item.check)
					  		uni.showLoading({
					  			title:'加载中'
					  		})
					  //向后台请求加入企业
					  		applet_enterprise_applyToJoinEnterprise({
					  			enterpriseId
					  		}).then(res => {
					  			// 跳转到我的页面
									uni.requestSubscribeMessage({
										tmplIds: ['iEzDC30vjjvFLMHiHsEsd7LSNfyu0BD3JNTFcMaavfo'],
										success (res) {
												//console.log("success:"+res);
										},
										fail (res) {
												//console.log("fail:"+res);
										},
										complete (res) {
											uni.switchTab({
												url:'/tabBar/me/index'
											})
										}
									})
					  		}).finally(() => {
					  			this.loading = false
					  			uni.hideLoading()
					  		})
				    }
				  },
				});

			},
      //完善职位信息弹窗
      popConfirm() {
        const url = '/me-pages/job-seek-info';
        uni.redirectTo({
          url,
          success: () => {
            this.closeConfirm();
          },
        });
      },
      closeConfirm() {
        // 弹窗关闭
        this.$refs.popup.close();
      }
		}
	}
</script>

<style lang="scss">
	.search-join {
		min-height: 100vh;
		background: #f1f1f1;
		padding-bottom: 181.15rpx;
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
				height: 160.92rpx;
				margin: 0 0 36.23rpx;
				padding-top: 32.6rpx;
				border-radius: 9.05rpx;
				box-shadow: 0 3.62rpx 7.24rpx 0 #cfcfcf;
				color: #FFFFFF;
				background-color: #bbbabb;

				text {
					color: #f8e78c;
					margin:0 9.05rpx
				}

				&.act {
					background-color: #cb4949;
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
