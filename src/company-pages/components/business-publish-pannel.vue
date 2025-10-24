 /*
  * @Description: 企业发布视频/职位pannel
  * @Version: 1.0.0
  * mikahuang
  */
<template>
	<view class="popup" v-if="showPannel" @tap.self="closeShow">
		<view class="box">
			<view class="body">
        <!--  v-if="cEnterpriseRole.isAdmin || cEnterpriseRole.isFounder" -->
        <view class="row row1">
          <view class="bt bt1" @tap="goPublish">
          	<view class="iconfont icon-a-zu3976"></view>
          	<view class="text">发帖子</view>
          </view>
          <view class="bt bt2" @tap="goto2" v-if="cEnterpriseRole.isAdmin">
          	<view class="iconfont icon-zhiweiguanli"></view>
          	<view class="text">发职位</view>
          </view>
          <view class="bt bt1" @tap="gotoUpPic" v-if="cEnterpriseRole.isAdmin">
          	<view class="iconfont icon-tupian"></view>
          	<view class="text">传照片</view>
          </view>
          <view class="bt bt1" @tap="goto1" v-if="cEnterpriseRole.isAdmin">
          	<view class="iconfont icon-a-shipin2"></view>
          	<view class="text">传视频</view>
          </view>
          <view class="bt bt1" @tap="gotoAppendix" v-if="cEnterpriseRole.isAdmin">
          	<view class="iconfont icon-a-fujian"></view>
          	<view class="text">传附件</view>
          </view>
          <view class="bt bt1" @tap="follow" v-if="!cEnterpriseRole.isAdmin">
          	<view class="iconfont icon-IDentity-1-copy"></view>
          	<view class="text">{{followUserList.includes(enterpriseFounderUserId) ? '取消关注':'关注TA'}}</view>
          </view>
          <view class="bt bt2" @tap="handleOpenChat" v-if="!cEnterpriseRole.isAdmin">
          	<view class="iconfont icon-a-10xiaoxi"></view>
          	<view class="text">和TA聊聊</view>
          </view>
        </view>
      </view>
      <view class="foot" @tap="closeShow">
      	<view class="cancel">取消</view>
      </view>
		</view>
	</view>
</template>
<script>
import {mapState } from 'vuex'
export default {
  name: "goto-enterprise-publish-pannel",
  data() {
    return {

    };
  },
  props: {
    showPannel: {
      type:Boolean,
      default: false
    },
    enterpriseId: {
      default:''
    },
    enterpriseFounderUserId: {
      default:''
    },
    // 当前用户的企业角色信息
    cEnterpriseRole: {
      default:{}
    }
  },
	computed: {
		...mapState({
			gotoEnterprisePublishPannelShow : state => state.components.gotoEnterprisePublishPannel.show,
      isEnterpriseHr: state => state.user.isEnterpriseHr,
      followUserList: state => state.user.followUserList,
      isLoginUser(){
      	const userid = uni.getStorageSync('userid')
      	return this.enterpriseFounderUserId === userid
      },
		})
	},
  methods: {
    goPublish() {
      uni.navigateTo({
        url:`/pages/user-bbs/publish-post?type=enterprise&enterpriseId=${this.enterpriseId}`
      })
      this.$emit('optedCallback',{optName:'goPublish'})
      this.closeShow();
    },
    // 前往上传企业相册
    gotoUpPic() {
      uni.navigateTo({
        url:`/company-pages/bussiness-uploadPic?enterpriseId=${this.enterpriseId}`
      })
      this.$emit('optedCallback',{optName:'gotoUpPic'})
      this.closeShow();
    },
		goto1(){
       uni.navigateTo({
       	url: '/me-pages/uploadVideo'
       });
       this.$emit('optedCallback',{optName:'uploadVideo'})
       this.closeShow();
		},
    goto2(){
    	uni.navigateTo({
    		url: '/me-pages/push-job'
    	});
      this.$emit('optedCallback',{optName:'pushJob'})
      this.closeShow();
    },
    // 上传附件
    gotoAppendix() {
      uni.navigateTo({
        url:`/company-pages/business-appendix?enterpriseId=${this.enterpriseId}`
      })
    },
    // 关注/取消关注
    follow(){
      let enterpriseFounderUserId = this.enterpriseFounderUserId
      this.toggleFollow({userid:enterpriseFounderUserId})
      setTimeout(() => {
        this.$emit('optedCallback',{optName:'follow'})
      },800)
      this.closeShow();
    },
    //和TA聊聊
    handleOpenChat(){
      let url = `/message/TUI-Chat/chat?conversationID=C2C${this.enterpriseFounderUserId}`;
      uni.navigateTo({
      	url
      });
     this.$emit('optedCallback',{optName:'openChat'})
     this.closeShow();
    },
    //关闭弹窗
    closeShow(){
    	this.$emit('changePannel',{value:false})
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
  height: 420rpx;
  width: 100%;
  background-color: #ffffff;
  position: relative;
  border-radius: 24rpx 24rpx 0 0;
  font-size: 15px;
  animation: show  0.3s;
  @keyframes show {
    from { height: 0;}
    to {height: 420rpx;}
  }
  .body{
    display: flex;
    justify-content: center;
    align-content: flex-start;
    .row{
      width:90%;
      display: flex;
    }
    .row1{
          display: flex;
          justify-content: space-around;
          flex-wrap: wrap;
          .bt {
            flex: 1;
            margin: 0;
            padding: 40rpx 0;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .iconfont{
                display: flex;
                justify-content: center;
                align-items: center;
                background-color: #00425f;
                font-size: 30px;
                color: #fff;
                width: 128rpx;
                height: 128rpx;
                border-radius: 50%;
          }
          .text {
              font-size: 16px;
              padding:20rpx 0;
          }
    }
    .row2{
          margin: 40rpx 0;
          font-size: 15px;
    }
  }

  .foot {
    border-top: 2rpx solid #ececec;
    font-size: 36rpx;
    text-align: center;
    .cancel {
      margin-top: 30rpx;
    }
  }
}
</style>
