<!-- 企业主页关注临时路径空页面，后期删除 -->
<template>
	<view style="height: 90vh;">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="关注"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<no-data style="height: 100%;"></no-data>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			};
		}
	}
</script>

<style lang="scss">

</style>
