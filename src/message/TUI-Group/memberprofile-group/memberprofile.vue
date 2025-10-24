<template>
	<view>
		<view class="container">
	    <uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :status-bar="true" title="个人资料">
	      <view slot="left">
	        <uni-icons type="arrowleft" @tap="goBack" color="#ffffff" size="24"></uni-icons>
	      </view>
	    </uni-nav-bar>
      <view class="item-avatar">
        <view class="avatar" >
          <text class="aside-left">头像</text>
          <image class="image_radius"  :src='personalProfile.avatar||"https://sdk-web-1252463788.cos.ap-hongkong.myqcloud.com/component/TUIKit/assets/avatar_21.png"'/>
        </view>
      </view>
      <view class="item">
        <view class="nickname">
          <text class="aside-left">昵称</text>
          <text class="aside-right" >{{personalProfile.nick||"暂无昵称"}}{{personalProfile.role=="Owner"?"群主":""}}</text>
        </view>
      </view>
      <view class="item">
        <view class="nickname" >
          <text class="aside-left">ID</text>
          <text class="aside-right" >{{personalProfile.userID}}</text>
        </view>
      </view>

		</view>
    <view class="tui-tchu-btn" @tap="bindConfirmOut" v-if="personalProfile.role!='Owner'&&userInfo.userid==groupProfile.ownerID">踢出群</view>
    <view class="tui-confirm-btn" @tap="bindConfirmQuiet" v-if="personalProfile.role!='Owner'&&userInfo.userid==groupProfile.ownerID&&grouptype!='Private'&&grouptype!='Work'">{{muteTitle}}</view>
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
        personalProfile: {},
        groupProfile:{},
        grouptype:''
			}
		},
    computed: {
      ...mapState({
        userInfo: (state) => state.user.userInfo, // 用户信息
      }),
      muteTitle(){
        if(this.personalProfile.muteUntil==0)
        return "禁言";
        else
        return "取消禁言";
      }
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
      var that =this
    	const { personalProfile,groupProfile } = options;
    	this.setData({
    		personalProfile:JSON.parse(personalProfile),
        groupProfile:JSON.parse(groupProfile)
    	});
      console.log(this.personalProfile)
      console.log(this.groupProfile)
      let promise = uni.$TUIKit.getGroupProfile({ groupID: this.groupProfile.groupID, groupCustomFieldFilter: [] });
      promise.then(function(imResponse) {
       //console.log(imResponse.data.group.type);
        that.setData({
          grouptype:imResponse.data.group.type
        });
      }).catch(function(imError) {
        console.warn('getGroupProfile error:', imError); // 获取群详细资料失败的相关信息
      });

    },

    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady() {},

    /**
     * 生命周期函数--监听页面显示
     */
    onShow() {},
    methods: {
      bindConfirmOut() {
        let self =  this;

        uni.showModal({
          title: '提示',
          content: '确定要对踢出用户吗?',
          success: function (res) {
            if (res.confirm) {
                let promise = uni.$TUIKit.deleteGroupMember({
                  groupID: self.groupProfile.groupID,
                  userIDList: [self.personalProfile.userID],
                  reason: '你违规了，我要踢你！'
                });
                promise.then(function(imResponse) {
                 //console.log(imResponse.data.group); // 修改后的群资料
                 //console.log(imResponse.data.userIDList); // 修改后的群成员资料

                  var pages = getCurrentPages();
                  var beforePage = pages[pages.length - 2];
                  beforePage.$vm.loadMember()
                  uni.navigateBack({
                    delta: 1
                  });
                }).catch(function(imError) {
                  console.warn('setGroupMemberMuteTime error:', imError); // 禁言失败的相关信息
                });
            }
          }
        })

      },
      bindConfirmQuiet() {

        if (this.grouptype=='Private'||this.grouptype=='Work')
        {
          uni.showToast({
          	title: '好友或工作群群不能禁言',
          	icon: 'none'
          });
          return
        }

        let self =  this;
        if(this.personalProfile.muteUntil==0)
        {
          uni.showModal({
            title: '提示',
            content: '确定要对用户禁言吗?',
            success: function (res) {
              if (res.confirm) {
                  let promise = uni.$TUIKit.setGroupMemberMuteTime({
                    groupID: self.groupProfile.groupID,
                    userID: self.personalProfile.userID,
                    muteTime: 2500000 // 禁言10分钟；设为0，则表示取消禁言
                  });
                  promise.then(function(imResponse) {
                   //console.log(imResponse.data.group); // 修改后的群资料
                   //console.log(imResponse.data.member); // 修改后的群成员资料
                    uni.navigateBack({
                      delta: 1
                    });
                  }).catch(function(imError) {
                    console.warn('setGroupMemberMuteTime error:', imError); // 禁言失败的相关信息
                  });
              }
            }
          });
        }
        else{
          uni.showModal({
            title: '提示',
            content: '确定要取消对用户得禁言吗?',
            success: function (res) {
              if (res.confirm) {
                  let promise = uni.$TUIKit.setGroupMemberMuteTime({
                    groupID: self.groupProfile.groupID,
                    userID: self.personalProfile.userID,
                    muteTime: 0 // 禁言10分钟；设为0，则表示取消禁言
                  });
                  promise.then(function(imResponse) {
                   //console.log(imResponse.data.group); // 修改后的群资料
                   //console.log(imResponse.data.member); // 修改后的群成员资料
                    uni.navigateBack({
                      delta: 1
                    });
                  }).catch(function(imError) {
                    console.warn('setGroupMemberMuteTime error:', imError); // 禁言失败的相关信息
                  });
              }
            }
          });
        }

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
@import './memberprofile.css';
</style>
