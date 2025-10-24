/*
* @Description: 实名认证
* @Version: 1.0.0
* 刘蕴超
*/
<template>
  <view class="identification">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="实名认证" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <loading class="loading-box flex center" v-model="loading" v-if="loading == 'loading'"></loading>
    <view class="identification-box">
      <view>请选择验证方式:</view>
      <view class="flex">
        <view>
          <view class="fontSize17">1.身份证验证</view>
          <!-- <view class="fontSize12">(需等待人工审核)</view> -->
        </view>
        <button class="fontSize14" @tap="toDistinguishID" :disabled="idCardAuth">
          提交身份证
        </button>
      </view>
      <view class="flex">
        <view>
          <view class="fontSize17">2.微信支付认证</view>
        </view>
        <button class="fontSize14" @tap="toPayAuth" :disabled="payAuth">
          前往支付
        </button>
      </view>
    </view>

  </view>
</template>

<script>
  import pay from '../utils/pay.js'
  import {
    mapState
  } from "vuex";
  export default {
    data() {
      return {
        // 身份证验证状态
        idCardAuth: false,
        // 支付认证状态
        payAuth: false
      }
    },
    computed: {
      authResult() {
        if(this.idCardAuth&&this.payAuth) {
          return true
        }
        return false
      }
    },
    onLoad() {
      let myCardInfo = this.getMyCardInfo()
      if(myCardInfo && myCardInfo.realAuth) {
        this.idCardAuth = myCardInfo.realAuth.idCard
        this.payAuth = myCardInfo.realAuth.pay
      }
    },
    methods: {
      //去往验证身份证页面
      toDistinguishID() {
        uni.navigateTo({
          url: "./distinguishID",
          events: {
            authData: (res)=> {
             //console.log(res);
              this.idCardAuth = res.idAuth
              if(this.idCardAuth) {
                this.$store.commit('user/update_isRealNameAuth',this.idCardAuth);
              }
            }
          }
        })
      },
      // 唤起微信支付认证
      toPayAuth() {
        pay.createOrder([{
          goodsId: '624e8b17dad8ae55f91d27c2',
          quantity: 1
        }]).then(res => {
          pay.wepay(res.orderId).then(res2 => {
           //console.log(res2)
            uni.showLoading({
              mask:true,
              title:'请稍候'
            })
              pay.checkOrder(res.orderId).then(res3 => {
               //console.log('res3', res3);
                uni.hideLoading()
                this.payAuth = true;
                if(this.payAuth) {
                  this.$store.commit('user/update_isRealNameAuth',this.payAuth);
                }
                uni.showModal({
                  showCancel:false,
                  content:'认证成功'
                })
              },error => {
                uni.hideLoading()
                this.payAuth = true;
                uni.showModal({
                  showCancel:false,
                  content:'您的申请已提交,请等待审核结果'
                })
              })
            })
            .catch(err => {
              uni.hideLoading()
              uni.showModal({
                showCancel:false,
                content:'支付失败,请重新支付'
              })
             //console.log(err);
            })
        })
      }
    }
  }
</script>

<style lang="scss">
  .identification {
    min-height: 100vh;
    background-color: #f1f1f1;

    .identification-box {
      box-sizing: border-box;
      margin: 43.47rpx 30.79rpx 0;
      padding: 0rpx 40rpx 36.23rpx 50.72rpx;
      background-color: #FFFFFF;
      border-radius: 9.05rpx;
      height: auto;
      font-size: 17px;
      color: #040000;

      >view {
        border-bottom: 2rpx solid #F3F3F2;
        padding: 34.42rpx 0;
      }

      .flex {
        align-items: center;

        >view {
          width: 223.95rpx;
          margin-right: 43rpx;
        }
      }
    }
  }

  .fontSize17 {
    font-size: 16px;
    color: #040000;
    font-family: PingFang SC;
    font-weight: bold;
  }

  .fontSize14 {
    font-size: 14px;
    background-color: #00425F;
    color: #FFFFFF;
    width: 219.2rpx;
    line-height: 56.15rpx;
    border-radius: 10rpx;
    text-align: center;
  }

  .fontSize12 {
    font-size: 12px;
    color: #999999;
  }
</style>
