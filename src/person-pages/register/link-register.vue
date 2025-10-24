<template>
  <view class="container">
    <uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft"
    	@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
    <image src='https://qiniu.chinardr.net/60d2a591cc989628f8bbe8b9_20210830182349.png' class="register-image1"/>
    <view class="link-register">
      <view class="link-register-click" @tap="navToRegister">
        <tki-qrcode	:val="newval" class="code" onval="true"
								size="280 " loadMake=ture background="#ffffff"></tki-qrcode>
      </view>
    </view>
    <image src='https://qiniu.chinardr.net/60d2a591cc989628f8bbe8b9_20210830182400.png' class="register-image3"/>
  </view>
</template>

<script>
  export default{
    data(){
      return {
        //二维码跳转地址
        newval:''
      }
    },
    // 分享给好友
		onShareAppMessage(res) {
			if (res.from === 'button') { // 来自页面内分享按钮
				// console.log(res.target)
			}
			let upid = uni.getStorageSync('userid');
			// 跳转到jump页面避免未授权用户无法查看数据
			let path = this.makeSharePath({jumpUrl:`/person-pages/register/link-register?upid=${upid}`, upchannel:"weixin_share" });
			return {
				title: '公益招聘平台-招聘实习生',
				path: path,
				type: 1,
			}
		},
    onLoad(){
		 //小程序直接跳转到内页需要先checktoken
		 this.$store.dispatch('user/checkToken').then(result => {

			 const upid = uni.getStorageSync('userid')
			 const upchannel = "weixin_qrcode"
			 this.newval = 'https://wxapp.chinardr.net/qr2?upid='+ upid + '&upchannel='+ upchannel +'&jumpUrl=/person-pages/register/register'
			 // console.log(this.newval);
		 });
		
		
    },
    methods:{
      navToRegister(){
        uni.navigateTo({
					url: '/person-pages/register/register'
				})
      }
    }
  }
</script>
<style scoped lang="scss">
  .container{
    background-color: rgb(252, 246, 234);
  }
  .register-image1{
    position: relative;
    width: 750rpx;
    height:2705rpx;
    background-color: rgb(252, 246, 234);
    margin-bottom: 30rpx;
  }
  .register-image3{
    position: relative;
    bottom: 20rpx;
    width: 750rpx;
    height:4746rpx;
  }
  .link-register{
    position: relative;
    bottom: 10rpx;
    width: 750rpx;
    height:350rpx;
  }
  .link-register-click{
    position: absolute;
    left: 230rpx;
    top: 30rpx;
  }
</style>