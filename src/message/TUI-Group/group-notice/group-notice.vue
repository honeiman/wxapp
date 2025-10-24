<template>
	<view>
		<view class="container">
		    <uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :status-bar="true" title="群公告">
		      <view slot="left">
		        <uni-icons type="arrowleft" @tap="goBack" color="#ffffff" size="24"></uni-icons>
		      </view>
		    </uni-nav-bar>

		    <view class="item">
		      <view class="nickname">
		        <text class="aside-left">公告</text>

		      </view>
		    </view>
		    <view class="item">
		      <view class="nickname2" >
		        <view class="aside-left">
             <textarea class="description-content" auto-height v-model="description" :disabled="userInfo.userid!=groupProfile.ownerID" type="text" placeholder="请输入公告信息" maxlength="300" placeholder-class="placeholder"/>
            </view>

		      </view>
		    </view>

			</view>
		  <view class="tui-tchu-btn" @tap="bindConfirm" v-if="userInfo.userid==groupProfile.ownerID">保存公告</view>

		</view>
	</view>
</template>

<script>
  import store from "@/store";
  import { mapState } from "vuex";
  	const {
  		state
  	} = store
	export default {
		data() {
			return {
         groupProfile:{},
         description:''
			}
		},
    computed: {
      ...mapState({
        userInfo: (state) => state.user.userInfo, // 用户信息
      }),
    },
    onLoad(options) {

    	const { groupProfile } = options;
    	this.setData({
        groupProfile:JSON.parse(groupProfile),
        description:JSON.parse(groupProfile).introduction
    	});

     //console.log(this.groupProfile)

    },
		methods: {
      bindConfirm() {
        let self =  this;
       //console.log(this.description)
        if(this.description.length<6){
          uni.showToast({
            title: '请输入六个字及以上的描述',
            icon: 'none'
          })
          return false;
        }
        let promise = uni.$TUIKit.updateGroupProfile({
          groupID: self.groupProfile.groupID,
          introduction: self.description,
          // v2.6.0 起，群成员能收到群自定义字段变更的群提示消息，且能获取到相关的内容，详见 Message.payload.newGroupProfile.groupCustomField
          //groupCustomField: [{ key: 'notice', value: self.description}] // 修改群组维度自定义字段
        });
        promise.then(function(imResponse) {
         //console.log(imResponse.data.group) // 修改成功后的群组详细资料
          uni.showToast({
            title: '公告保存成功',
            icon: 'none'
          })
          uni.navigateBack({
            delta: 1
          });
        }).catch(function(imError) {
          console.warn('updateGroupProfile error:', imError); // 修改群组资料失败的相关信息
        });
      },
      goBack() {
        uni.navigateBack({
          delta: 1
        });
      }
		}
	}
</script>

<style>
/* miniprogram/pages/TUI-Group/memberprofile-group/memberprofile.wxss */
.description-content{
  padding-left: 2rpx;
  width: 97%;
  height: 200vh;
  line-height: 32.6rpx;
  font-size: 13px;
  text-align: left;
}
.container {
  background: #EEF0F3;
  background-repeat:no-repeat;
  background-size: cover;
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  box-sizing: border-box;
}
.item-avatar{
  background-color: #006EFF;

  display: flex;
  width: 100%;
  justify-content: left;
  align-items: center;
}
.item{
  display: flex;
  width: 100%;
  justify-content: left;
  align-items: center;
}
.avatar{
  background: #FFFFFF;
  position: relative;
  width: 100%;
  height: 56px;
  padding-left: 20px;
  border-bottom: 1px solid  #EEF0F3;
  border-top: 8px solid #FFFFFF;
}
.nickname{
  position: relative;
  background: #FFFFFF;
  width: 100%;
  height: 46px;
  padding-left: 20px;
  border-bottom: 1px solid  #EEF0F3;
  border-top: 10px solid #FFFFFF;
}
.nickname2{
  position: relative;
  background: #FFFFFF;
  width: 100%;
  height: 136px;
  padding-left: 20px;
  border-bottom: 1px solid  #EEF0F3;
  border-top: 10px solid #FFFFFF;
}
.aside-left {
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: PingFangSC-Regular;
  font-size: 16px;
  color: #333333;
  letter-spacing: 0;
  line-height: 56px;

}
.image_radius{
  float: right;
  width: 40px;
  height: 40px;
  padding-right: 48px;
  padding-top: 8px;
}
.aside-right{
  float: right;
  font-family: PingFangSC-Regular;
  font-size: 16px;
  color: #999999;
  letter-spacing: 0;
  text-align: right;
  line-height: 56px;
  padding-right: 48px;
  z-index: 999;
}
.listimage{
  width: 16px;
  height: 16px;
  position: absolute;
  top: 20px;
  right: 10px;
}
.icon-left-box{
  width: 120rpx;
  height: 120rpx;
}
.icon-left{
    height: 60rpx;
    width: 60rpx;
    padding-left: 20px;
}
.item-title{
    position: absolute;
    display: flex;
    flex-direction: row;
    top: 51px;
    height: 48rpx;
    width: 100%;
}
.title{
    height: 48rpx;
    font-size: 36rpx;
    padding-left: 106px;
}
.tui-confirm-btn {
	position: absolute;
	display: flex;
	justify-content: center;
	align-items: center;
	bottom: 100rpx;
	width: 670rpx;
	height: 96rpx;
	background: #006EFF;
	color: #FFFFFF;
	border-radius: 48rpx;
	border-radius: 48rpx;
	margin-left: 40rpx;
	line-height: 44rpx;
	font-size: 32rpx;
}
.tui-tchu-btn {
	position: absolute;
	display: flex;
	justify-content: center;
	align-items: center;
	bottom: 220rpx;
	width: 670rpx;
	height: 96rpx;
	background: #006EFF;
	color: #FFFFFF;
	border-radius: 48rpx;
	border-radius: 48rpx;
	margin-left: 40rpx;
	line-height: 44rpx;
	font-size: 32rpx;
}
</style>
