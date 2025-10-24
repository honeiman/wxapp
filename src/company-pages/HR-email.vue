/**
 * @author 钟洋
 * @desc 企业HR邮箱
 * @since 1.0迭代
 * @date 2021/7/2
 */
<template>
	<view class="HR-email">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="编辑邮箱"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="content">
			<view class="title">
				<text>企业HR邮箱</text>
			</view>
			<view class="email">
				<input v-model="email" placeholder="请输入企业HR邮箱 (示例: 123@qq.com)" placeholder-class="placeholder" />
			</view>
			<view class="submit-box">
				<button :loading="loadingBtn" :disabled="btnDisabled" @tap="submit">保存</button>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		getEnterpriseHrEmail
	} from '@/api/common'
	import {
		applet_enterprise_saveEnterpriseHrEmail
	} from "@/api/enterprise";
	export default {
		data() {
			return {
				// 用于上传显示
				email:"",
			}
		},
		onShow(){
			// 显示已上传邮箱
			return getEnterpriseHrEmail().then(res => {
				this.email = res.hrEmail;
				// console.log(this.email)
			})
		},
		methods: {
			submit() {
				let params ={
					hrEmail: this.email
				};
				// 验证邮箱
				//var re = new RegExp(/^(\w-*\.*)+@(\w-?)+(\.\w{2,})+$/);
				  if(this.validateEmail(this.email)){
						//成功则上传
						applet_enterprise_saveEnterpriseHrEmail(params).then(res => {
							this.toast('上传成功');
							uni.navigateBack();
						}).finally(() => {
						this.loadingBtn = false;
						this.btnDisabled = false;
					});
				  }else{
				    this.toast("邮箱地址填写有误！")
				  }
			}
		}
	}
</script>

<style lang="scss">
	.HR-email {
		min-height: 100vh;
		background: #f1f1f1;
		padding-bottom: 126.81rpx;
		
		.content {
			padding: 0 28.98rpx;
			
			.title {
				line-height: 45.28rpx;
				font-size:18px;
				font-weight: bold;
				margin: 0 0 30.79rpx;
				padding-top: 41.66rpx;
			}
			.email {
				width: 693.84rpx;
				height: auto;
				box-sizing: border-box;
				padding: 36.23rpx 50.72rpx 36.23rpx;
				border-radius: 9.05rpx;
				background-color: #ffffff;
				margin-top: 38.04rpx;
			}
			.submit-box {
				width: 471.01rpx;
				margin: 67.02rpx auto 0;
				border-radius: 36.23rpx;
				overflow: hidden;
				
				button {
					line-height: 72.46rpx;
					font-size: 16px;
					font-weight: 500;
					background-color: #034462;
					color: #fff;
				}
			}
		}
	}
</style>
