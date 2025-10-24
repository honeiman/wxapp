 /*
  * @Description: 企业创建人跳转企业pannel
  * @Version: 1.0.0
  * mikahuang
  */
<template>
	<view v-if="gotoEnterprisePannelShow === true" class="popup" @tap.self="closeShow">
		<view class="box">
			<view class="body">
        <view class="row row0">
          <view class="icon"><image :src="userCardInfo.myCardInfo.avatar"></image></view>
        </view>
        <view class="row row1">{{userCardInfo.myCardInfo.enterpriseName}}</view>
        <view class="row row2">亲,您目前是企业官方账号,可前往企业主页上传视频和发布职位,让更多人才关注您的企业哦~</view>
        <view class="row row3">
          <view class="bt bt1" @tap="goto1">暂不需要</view>
          <view class="bt bt2" @tap="goto2">立即前往</view>
        </view>
      </view>
		</view>
	</view>
</template>
<script>
import {mapState } from 'vuex'
export default {
  name: "goto-enterprise-pannel",
  data() {
    return {

    };
  },
	computed: {
    userCardInfo() {
      return this.$store.state.user.userCardInfo;
    },
    gotoEnterprisePannelShow() {
      return this.$store.state.components.gotoEnterprisePannel.show;
    }
	},
  methods: {
		goto1(){
			 this.closeShow()
		},
		goto2(){
		  this.closeShow();
      this.$emit('changeNavBack')
			this.navToEnterprise(this.userCardInfo.myCardInfo);
		},
		//关闭弹窗
		closeShow(){
			this.$store.commit('components/setGotoEnterprisePannel',{show: false});
		}
  },
}
</script>

<style lang="scss" scoped>
.popup {
  display: flex;
  flex-flow: column-reverse nowrap;
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.6);
  z-index: 10001;
}

.box {
  height: 500rpx;
  width: 100%;
  background-color: #ffffff;
  position: relative;
  border-radius: 12px 12px 0 0;
  font-size: 15px;
  .body{
    display: flex;
    justify-content: center;
    align-content: flex-start;
    flex-flow: row wrap;
    .row{
      width:90%;
      display: flex;
    }
    .row0{
          top: -60rpx;
          justify-content: center;
          position: absolute;
         .icon {
         	width: 130rpx;
         	height: 130rpx;
         	border-radius: 50%;
         	background: #cccccc;
          border: 10rpx solid #fff;
         	image{
         		width: 100%;
         		height: 100%;
         		border-radius: 50%;
         	}
         }
    }
    .row1{
          display: flex;
          justify-content: center;
          font-size: 18px;
          font-weight: 600;
          padding-top: 100rpx;
    }
    .row2{
          margin: 40rpx 0;
          font-size: 15px;
    }
    .row3{
       margin: 40rpx 0;
       display: flex;
       justify-content: space-between;
       .bt{
          width:43%;
          padding: 20rpx 0;
          margin: 0;
          border-radius: 40rpx;
          border: 1px solid #265e71;
          color: #265e71;
          text-align: center;
       }
       .bt1{
       }
       .bt2{
          color: #fff;
          background-color:#265e71;
       }
    }
  }
}



</style>
