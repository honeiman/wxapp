<template>
  <view class="sign-up-info">
   <!-- <uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="活动推广"
    	@clickLeft="back2(doBack)" color="#ffffff" :border="false" :status-bar="true"/> -->
    <view class="wv">
      <web-view :webview-styles="webviewStyles"
               :src="links" :fullscreen="true"></web-view>
    </view>
  </view>
</template>

<script>
	export default {
		data() {
			return {
				links: ""
			}
		},
    onLoad: function(option) {

      this.links = option.links
		},
	}
</script>
<style scoped lang="scss">
  .sign-up-info {
  	min-height: 100vh;
    padding-bottom: 90.57rpx;
  	background-image: linear-gradient(to bottom, #f9f9f9, #f1f1f1);
    }
</style>
