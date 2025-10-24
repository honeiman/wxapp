<template>
  <view class="regPop flex center" v-if="showRegPop">
    <view class="regPop-info">
      <view class="pannel-title text-center">您还未注册，请选择身份进行注册</view>
      <view class="regPop-btn flex center-h between">
        <button type="default" class="cancel flex center" @tap="register(0)">人才/HR身份</button>
        <button type="default" class="affirm flex center" @tap="register(1)">雇主/合伙人身份</button>
      </view>
      <view class="close-icon flex column center" @tap="closeRegPop">
        <!-- <uni-icons type="clear" color="#ff9f03" size="36"></uni-icons> -->
		<image style="width: 50rpx;height: 50rpx;" src="https://qiniu.chinardr.net/register_clear.png" mode="aspectFit"></image>
		<text style="color: #ff9f03;font-size: 13px;">关闭</text>
      </view>
    </view>
  </view>
</template>

<script>
  import {
    mapState
  } from 'vuex'
  export default {
    name: "register-pop",
    data() {
      return {

      };
    },
    computed: {
      ...mapState({
        authInfo: state => state.user.authInfo,
        // 是否展示注册弹窗
        showRegPop: state => state.user.showRegPop,
      })
    },
    methods: {
      // 快速注册
      register(index) {
        let url = index == 1 ? '/pages/quickly-register/enterprise-register'
        :'/pages/quickly-register/personal-register'
        uni.navigateTo({
          url:url,
          success: (res) => {
            this.closeRegPop()
          }
        })
      },
      // 关闭快速注册弹窗
      closeRegPop() {
        this.$store.state.user.showRegPop = false
      }
    }
  }
</script>

<style lang="scss">
  .regPop {
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.6);
    z-index: 9988;

    .regPop-info {
      position: relative;
      width: 550upx;
      font-size: 30upx;
      font-weight: bold;
      padding: 55rpx 40rpx;
      border-radius: 20upx;
      background-color: #fff;
      font-size: 30.98rpx;
      z-index: 999;

      .close-icon {
        position: absolute;
        // right: -8.92rpx;
        top: -10rpx;
		right: 0;
		// top: 0;
      }

      .affirm,
      .cancel {
        color: #FFFFFF;
        background-color: #034462;
        margin-top: 55rpx;
        width: 250.31rpx;
        height: 64.46rpx;
        padding: 0;
        margin: 55rpx 0 0;
        font-size: 25.98rpx;
      }
    }
  }
</style>
