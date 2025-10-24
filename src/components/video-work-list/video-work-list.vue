/*
 * @Description: 	视频列表
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="video-work-list-component">
		<view v-if="videoWorkList.length">
			<view v-for="(item,idx) in videoWorkList" :key="item.videoId">
				<video-work-card :ref="`list-item-${idx}`" :idx="idx" :detail="item" :isEnterpriseAdmin="isEnterpriseAdmin"></video-work-card>
			</view>
		</view>
		<view v-if="videoWorkList.length == 0 && loading == 'noMore'" class="no-data-page">
			<no-data title="没有数据"></no-data>
		</view>
<!-- 		<slider-bottom-pannal>
			<talk-list ref="talkList" />
		</slider-bottom-pannal> -->
	</view>
</template>




<script>
	import {
		EventBus
	} from '@/utils/event-bus.js';
	export default {
		name:"video-work-list",
		props:{  // loading控制
			loading:{
			  type: String,
			  default: "more"
			},
			videoWorkList:{ // 视频列表
				type:Array,
				default:() => ([])
			},
			usercurrent: {  // 当前下标
				type:Number
			},
      isEnterpriseAdmin:{  // 判断当前类型设置对应样式
      	type:Boolean,
      	default:false
      },
		},
		watch:{
			usercurrent: {
				handler(n,o) { // 监听当前下标改变是视频标签的渲染
					if(n!==2) {
						let c = this.playIndex;
						if(this.$refs[`list-item-${c}`] && this.$refs[`list-item-${c}`][0]){
							this.$refs[`list-item-${c}`][0].showVideo = false;
						}
					}
				}
			}
		},
		created() { // 遍历视频卡片，关闭其他未关闭的视频标签
			EventBus.$on('toPlay1', e => {
				Object.keys(this.$refs).forEach(key => {
					this.$refs[key] && this.$refs[key][0] && this.$refs[key][0].showVideo ?  this.$refs[key][0].showVideo = false :''
				})
				this.playIndex = e
        if(this.$refs[`list-item-${e}`] && this.$refs[`list-item-${e}`][0]){
          this.$refs[`list-item-${e}`][0].showVideo = true
        }
			})
		},
		data() {
			return {
				playIndex:0
			};
		},
		methods: {
		},
		components: {
		}
	}
</script>

<style lang="scss" scoped>
	.video-work-list-component{
		padding-top: 27.17rpx;
		.no-data-page {
			height: 70vh;
		}
	}
</style>
