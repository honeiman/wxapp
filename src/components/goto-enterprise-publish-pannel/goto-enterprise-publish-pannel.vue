 /*
  * @Description: 企业创建人跳转企业pannel
  * @Version: 1.0.0
  * mikahuang
  */
<template>
	<view v-if="gotoEnterprisePublishPannelShow === true" class="popup" @tap.self="closeShow">
		<view class="box">
			<view class="body">
        <view class="row row1" v-if="currentPannel == 'myPage'">
          <view class="bt bt1" @tap="publishPost">
          	<view class="iconfont icon-a-zu3976"></view>
          	<view class="text">发帖子</view>
          </view>
          <view class="bt bt1" @tap="goto1">
          	<view class="iconfont icon-a-shipin2"></view>
          	<view class="text">传视频</view>
          </view>
          <view class="bt bt2" @tap="goto2" v-if="isEnterpriseHr">
          	<view class="iconfont icon-zhiweiguanli"></view>
          	<view class="text">发职位</view>
          </view>
        </view>
        <view class="row row1" v-if="currentPannel == 'personPage'">
          <view class="bt bt1" @tap="publishPost">
          	<view class="iconfont icon-a-zu3976"></view>
          	<view class="text">发帖子</view>
          </view>
          <view class="bt bt1" @tap="follow">
          	<view class="iconfont icon-IDentity-1-copy"></view>
          	<view class="text">{{followUserList.includes(personid) ? '取消关注':'关注TA'}}</view>
          </view>
          <view class="bt bt2" @tap="handleOpenChat">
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
    userid: {
      type:String,
      default:''
    },
    personid: {
      type:String,
      default:''
    }
  },
	computed: {
		...mapState({
			gotoEnterprisePublishPannelShow : state => state.components.gotoEnterprisePublishPannel.show,
      isEnterpriseHr: state => state.user.isEnterpriseHr,
      followUserList: state => state.user.followUserList,
		}),
    currentPannel() {
      let pages = getCurrentPages()
      let currentPage = pages[pages.length-1]
     //console.log(currentPage.route);
      if(currentPage.route.indexOf('tabBar') != -1) {
        // console.log('我的主页');
        return 'myPage'
      }else {
        // console.log('他的主页');
        let userid = uni.getStorageSync('userid')
        if(this.personid && this.personid == userid){
          return 'myPage'
        }
        return 'personPage'
      }
    }
	},
  methods: {
		goto1(){
			 this.closeShow();
       this.$emit('changeNavBack')
       uni.navigateTo({
       	url: '/me-pages/uploadVideo'
       });
		},
    goto2(){
      this.closeShow();
      this.$emit('changeNavBack')
    	uni.navigateTo({
    		url: '/me-pages/push-job'
    	});
    },
    // 前往发帖
    publishPost() {
      if(this.currentPannel == 'myPage'){
        let myid = uni.getStorageSync('userid')
        // 从他人关注进入自己主页兼容
        uni.navigateTo({
          url:`/pages/user-bbs/publish-post?userid=${this.userid || myid}`
        })
      }else {
        uni.navigateTo({
          url:`/pages/user-bbs/publish-post?personid=${this.personid}`
        })
      }
    },
    // 关注/取消关注
    follow(){
      let id = this.personid
      this.toggleFollow({userid:id})
    },
    //和TA聊聊
    handleOpenChat(){
      // uni.navigateTo({
      //   url: `/pages/to-message/index?toId=${this.personid}`
      // })
      const url = `/message/TUI-Chat/chat?conversationID=C2C${this.personid}`;
     //console.log(url)
      uni.navigateTo({
      	url
      });
    },
    //关闭弹窗
    closeShow(){
    	this.$store.commit('components/setGotoEnterprisePublishPannel',{show: false});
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
    flex-flow: row wrap;
    .row{
      width:90%;
      display: flex;
    }
    .row1{
          display: flex;
          justify-content: space-around;
          .bt {
               margin: 0;
               padding: 40rpx 0;
               text-align: center;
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
