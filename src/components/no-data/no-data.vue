/*
* @Description: 	无数据的显示组件
* @Version: 1.0.0
* 李松阳
*/

<template>
	<view class="no-data flex center" :style="{background}">
		<view class="con">
			<view class="flex center img">
				<image src="https://qiniu.chinardr.net/static/im/assets/no-data.svg" mode="aspectFit"></image>
			</view>
			<view class="text flex center no-data-text">
				{{title}}
			</view>
			<view class="re-submit flex center" v-if="showBtn">
				<bg-view>
					<button @tap="regain">
						点击重试
					</button>
				</bg-view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name:'no-data',
		methods:{
		  //触发重新加载
			regain(){
				this.$emit('regain')
			}
		},
		props:{
		  //是否显示无数据的图片
			showBtn:{
				type:Boolean,
				default: false
			},
      //无数据的说明
			title: {
				type: String,
				default:'暂无数据'

			},
      //组件的Css显示属性
			background:{
				type:String,
				default:'none'
			}
		}
	}
</script>

<style lang="scss">
	.no-data {
		height: 100%;
		.img {
			image {
				width: 108.69rpx;
				height: 108.69rpx;
			}
		}
		.no-data-text {
			font-size: 14px;
			color: #9b9b9b;
			margin-top: 36.23rpx;
		}
		.re-submit {
			  height: 54.34rpx;
			  margin-top: 18.11rpx;
			  min-width: 181.15rpx;
			  overflow: hidden;
			  button {
				  line-height: 54.34rpx;
				  font-size: 12px;

			  }
		}
	}

</style>
