<template>
	<view class="newMonents">
		<view>
			<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" title="校友圈"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		</view>
		<alumnus-card v-for="(item,index) in newMonents" v-if='item'
		 :item="item" :key='index' @scaleImg='scaleImg' :ref="`list-item-${index}`">
		</alumnus-card>
	</view>
</template>

<script>
	import {
		getMyActivityList
	} from '../api/friend/index.js'
	import {
		EventBus
	} from '@/utils/event-bus.js';
	export default {
		data() {
			return {
				currentPage: 1,
				pageSize: 10,
				newMonents:[]
			};
		},
		onLoad() {
			this.getMyActList()
		},
		created() { // 控制校友圈视频标签的渲染
			EventBus.$on('playAlumnus', e => {
				Object.keys(this.$refs).forEach(key => {
					this.$refs[key][0].showVideo ? this.$refs[key][0].showVideo = false : ''
				})
				this.$refs[`list-item-${e}`][0].showVideo = true
			})
		},
		computed: {
			
		},
		methods: {
			// 获取校友圈列表
			getMyActList() {
				uni.showLoading({
					mask: true,
					title: '加载中'
				})
				let {
					currentPage,
					pageSize,
				} = this
				let params = {
					currentPage,
					pageSize,
				}
				return getMyActivityList(params).then(res => {
					this.currentPage += 1
					this.newMonents.push(...res)
					uni.hideLoading()
				}).finally(res => {
					uni.hideLoading()
				})
			},
			scaleImg(src,index) {
				this.imgList = src
				uni.previewImage({
					current:index,
					urls:src
				})
			},
		}
	}
</script>

<style lang="scss">
	.newMonents {
		min-height: 100vh;
	}
</style>
