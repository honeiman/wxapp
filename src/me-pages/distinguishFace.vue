<template>
	<view class="distinguishFace">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="人脸识别"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<loading class="loading-box flex center" v-model="loading" v-if="loading == 'loading'"></loading>
	</view>
</template>
<script>
	export default {
		data() {
			return {
				
			}
		},
		methods: {
			
		}
	}
</script>

<style lang="scss">
</style>
