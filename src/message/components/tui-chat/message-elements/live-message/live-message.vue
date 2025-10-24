<template>
  <view class="message-Box flex" :class="messageType=='in'?'flexStart':''">
    <view class="left-live-Icon" v-if="messageType=='in'">
      <image :src="liveInfo.userIcon" mode=""></image>
    </view>
    <view class="liveInform flex center-v" @click='enteranceLive()'>
      <image class="message-image" :src="liveInfo.liveImg" mode=""></image>
      <view class="infoBox">
        <view class="message-Title text-ellipsis">
          {{liveInfo.liveTitle}}
        </view>
        <view class="message-Vicetitle text-ellipsis">
          {{liveInfo.liveViceTitle}}
        </view>
        <view class="message-Time">
          开播时间：{{liveInfo.liveTime}}
        </view>
        <view class="liveNoticeInfo">
          主播：{{liveInfo.userName}}
        </view>
      </view>
    </view>
    <view class="live-Icon" v-if="messageType==='out'">
      <image :src="liveInfo.userIcon" mode=""></image>
    </view>
  </view>
</template>

<script>
  import {
    applet_live_detailed
  } from "@/api/live/index.js"
  export default {
    data() {
      return {
        status: false,
        liveInfo: {},
        messageType: ''
      }
    },
    props: {
      live: {
        type: Object
      },
      conversation: {
        type: Object
      }
    },
    watch: {
      live: {
        handler: function(newVal) {
          if (newVal.type === "TIMTextElem") {
            if (newVal.payload.text.indexOf("//直播信息:") != -1) {
              this.status = true;
              this.messageType = newVal.flow
              this.newLiveDate = newVal
              this.analysisJobJsonString(newVal.payload.text.slice(7));
            }
          }
        },
        immediate: true,
        deep: true
      },
    },
    methods: {
      analysisJobJsonString(string) {
        this.liveInfo = JSON.parse(string);
      },
      enteranceLive() {
        let liveType = 'subscribe'
        let type = 'Member'
        let showBtn = ''
        applet_live_detailed({
          liveId: this.liveInfo.liveId,
          userId: this.liveInfo.userId
        }).then(res => {
          console.log(res, '成功')
          if (res.liveRoomStatus == 2) {
            uni.showToast({
              title: '直播已结束',
              icon: 'error',
              duration: 2000
            })
          } else {
            if (uni.getStorageSync('userid') == res.userId) {
              type = 'Owner'
              uni.navigateTo({
                url: `/pages/live-streaming/push-live-room?liveType=${liveType}&conversation=${JSON.stringify(this.conversation)}&userleibie=${type}&liveId=${res._id}&showBtn=${showBtn}&liveRoomStatus=${res.liveRoomStatus}`
              })
            } else {
              uni.navigateTo({
                url: `/pages/live-streaming/play-live-room?liveRoomStatus=${res.liveRoomStatus}&conversationID=${res.IMId}&liveID=${res._id}`
              })
            }
          }
        })
      },
    }
  }
</script>

<style lang='scss'>
  .flexStart {
    justify-content: flex-start !important;
  }

  .message-Box {
    justify-content: flex-end;
    padding: 20rpx 0;

    .left-live-Icon {
      image {
        width: 88rpx;
        height: 88rpx;
        margin: 0rpx 11rpx 0rpx 6rpx;
        border-radius: 10rpx;
      }
    }

    .liveInform {
      padding: 18rpx;
      color: #fff;
      width: 70vw;
      background-color: #F7F7F7;


      .message-image {
        width: 220rpx;
        height: 160rpx;
      }

      .infoBox {
        margin-left: 20rpx;
        display: flex;
        flex-direction: column;
        height: 100%;
        justify-content: space-between;
        width: 60%;

        .message-Title {
          font-size: 28rpx;
          color: rgba(0, 0, 0, .87);
        }

        .message-Vicetitle {
          font-size: 24rpx;
          color: rgba(0, 0, 0, .8);
        }

        .message-Time {
          font-size: 22rpx;
          color: #777777;
        }

        .liveNoticeInfo {
          font-size: 20rpx;
          color: #AAAAAA;
        }
      }
    }

    .live-Icon {
      image {
        width: 88rpx;
        height: 88rpx;
        margin: 0rpx 6rpx 0rpx 11rpx;
        border-radius: 10rpx;
      }
    }
  }
</style>
