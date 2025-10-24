/*
 * @Description: 	授权弹窗
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="auth-popup">
		<view class="popup" v-if="tapPopup ">
			<view class="popup-info">
				<view class="text-left">为了提供更好的服务，小程序需要获取您的以下信息</view>
					<view class="popup-btn flex center-h">
						<!-- <view><button type="default" @tap="cancel">取消授权</button></view> -->
						<view>
							<button type="default" class="affirm flex center" @tap="check">确认授权</button>
							<!-- <button type="default" class="affirm flex center" open-type="getUserInfo" @getuserinfo="check">确认授权</button> -->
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
				tapPopup:false // 控制授权弹窗显示
			};
		},
		props:{
			show:{   // 传入的控制弹窗显示数据
				type:Boolean,
				default:false
			}
		},
		methods: {
			// 点击弹窗确认
			check() {
        let that = this
				this.getAuthorization().finally(() => {

          
          that.$emit("changeImlist")
        　
          uni.navigateBack()
        })
        //console.log(a)
				this.tapPopup = false
				this.$emit("changePopup",this.tapPopup)
			},
			// 点击弹窗取消
			cancel() {
				this.tapPopup = false;
				this.$emit("changePopup",this.tapPopup)
				//console.log(this.tapPopup)
			},

		},
		watch:{
			show:{  // 监听传入的控制数据更改弹窗显示状态
				handler(n,o){
					this.tapPopup = n
				},
				immediate: true
			}
		}
	}
</script>

<style lang="scss">
.auth-popup {
	.popup {
		position: fixed;
		left: 0;
		right: 0;
		top: 0;
		height: 100vh;
		background-color: rgba(0,0,0,0.6);
		z-index: 9998;

		.popup-info{
			position: fixed;
			width: 550upx;
			top: 50%;
			left: 50%;
			transform: translate(-50%,-50%);
			font-size: 30upx;
			padding: 80rpx 40rpx;
			border-radius: 20upx;
			background-color: #fff;
			z-index: 9999;

			.affirm {
				color: #FFFFFF;
				background-color: #d24630;
				margin-top: 55rpx;
				width: 362.31rpx;
				height: 72.46rpx;
			}
		}
	}
}
</style>
