<template>
	<view>
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="校友圈"
		@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="con">
			<alumnus-card v-if='item' :item="item" :showAll="true"
			@scaleImg='scaleImg'  @delAlumnus="delAlumnus">
			</alumnus-card>
		</view>
	</view>
</template>

<script>
	import {
		getMessageById
	} from '../api/friend/index.js'
	export default {
		data() {
			return {
				item:null,
				msgId:null
			}
		},
		methods: {
			scaleImg(src,index) {
				this.imgList = src
				uni.previewImage({
					current:index,
					urls:src
				})
			},
			getMessageDetail(id) {
				// let id = this.msgId
				return getMessageById({messageId:id, loginUserId:uni.getStorageSync('userid')}).then(res => {
					//console.log(res)
					this.item = res
				})
			},
			delAlumnus() {
				uni.navigateBack()
			}
		},
		onLoad(e) {
			this.msgId = e.msgId
			this.getMessageDetail(this.msgId)
			// this.item = uni.getStorageSync('detail')
		},
	}
</script>

<style>
.con {
	min-height: 100vh;
	padding-bottom: 90.57rpx;
}
</style>
