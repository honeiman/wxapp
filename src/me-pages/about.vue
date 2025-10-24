/*
* @Description: 访问外部链接
* @Version: 1.0.0
* LYW
*/
<template>
	<view>
		<web-view :src="url"></web-view>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
	export default {
		data() {
			return {
				url: '', // 接收传入的链接
			};
		},
		computed: {
			...mapState({
				ActInformation: state => state.common.ActInformation
			})
		},
		onLoad(e) {
			console.log(e)
			if (e.actId) { // 根据传入的活动id判断是否是活动页跳转
				let userid = uni.getStorageSync('userid')
        // + "&upid=" + userid
				this.url = this.ActInformation.link||this.ActInformation.linkUrl
				// console.log(this.url)
			} else { // 普通链接
				this.url = e.url ? decodeURIComponent(e.url) :
					'https://mp.weixin.qq.com/mp/homepage?__biz=MzI5NzY0Nzc1NQ==&hid=3&sn=2b99f177100d3c501cba92755933a882&scene=18&uin=&key=&devicetype=Windows+10+x64&version=6302019a&lang=zh_CN&ascene=1&fontgear=2'
			}

		}
	}
</script>

<style lang="scss">

</style>
