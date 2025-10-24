/*
 * @Description: 	列表模式组件
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="long-list scroll-view_H">
			<uni-list :border="false">
				<uni-list-item class="list-item" clickable  v-for="(item,idx) in list" :key="item.videoId" v-show="item.type != 11 || (item.type == 11 && item.jdInfo && item.jdInfo.enterpriseName)">
					<list-card :ref="`list-item-${idx}`" slot="body" class="list-item-body" :idx="idx"  :item="item"></list-card>
				</uni-list-item>
			</uni-list>
			<view class="loading-box"  v-if="loading === 'loading'">
				<loading v-model="loading"></loading>
			</view>

	</view>

</template>

<script>
	import {mapState} from 'vuex'
	import {
		EventBus
	} from '@/utils/event-bus.js';
	export default {
		props: {
			list:{  // 列表数据
				type:Array,
				default:[]
			},
			loading:{ // loading控制
				type:String,
				default:'loading'
			}
		},
		created() {  // 控制视频卡片的标签渲染
			EventBus.$on('toPlay', e => {
				Object.keys(this.$refs).forEach(key => {
					this.$refs[key][0].showVideo ?  this.$refs[key][0].showVideo = false :''
				})
				this.$refs[`list-item-${e}`][0].showVideo = true
			})
		},
		computed:{
			...mapState({
				statusBarHeight(state) { // 状态栏高度
					return state.common.systemInfo.statusBarHeight || 0;
				}
				})
		},
		methods:{
			loadmore(e){  // 发送loading事件
				this.$emit('loadmore',e)
			}
		}
	}
</script>

<style lang="scss">
	.long-list {
		min-height: 30vh;
		.loading-box {
			height: 40rpx;
		}
		.scroll-box {
			width: 100vw;
			margin: 90.57rpx auto 0;
			box-sizing: border-box;
			border-radius: 18.11rpx;
		}
		.scroll-view_H{
		  white-space: nowrap;
		}
		.list-item {
			box-shadow: 0 3px 8px 0 #e9e9e9;
			background-color: #ffffff;
			border-radius: 18.11rpx;
			overflow: hidden;
			margin: 0 27.17rpx 27.17rpx;
			.uni-list-item__container {
				padding: 0;
			}


		}
	}
</style>
