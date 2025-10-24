/*
 * @Description: 	loading组件
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="loading-component flex center">
		<uni-load-more v-if="value === 'loading'" :status="value" :contentText="contentText"></uni-load-more>
		<slot v-else></slot>
	</view>
</template>

<script>
	export default {
		data(){
			return {
				contentText:{ // 加载时显示的文本
					contentdown:'',
					contentrefresh:'正在加载...',
					contentnomore:'没有更多数据了'
				}
			}
		},
		props:{
			value:{  // 传入的值，用于控制loading
				type:String,
				default:'more'
			}
		}
	}
</script>

<style lang="scss">
	.loading-component {
		height: 100%;
	}
</style>
