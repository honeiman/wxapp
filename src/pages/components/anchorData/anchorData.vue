<!-- 直播的主播详细资料组件 -->
<template>
  <view class="live-anchor-content">
    <view class="anchor-box flex center-v">
      <image :src="anchorData.userPhoto" mode=""></image>
      <view class="anchor-data flex column">
        <text style="font-size: 30rpx;">{{anchorData.userName}}</text>
        <text style="font-size: 24rpx;">ID:{{anchorData.roomId}}</text>
      </view>
    </view>
    <view class="live-data flex">
      <view class="live-online flex center-v" @click='onlinePopup'>
        <text style="margin-right: 10rpx;">在线观众 {{hhh}}</text>
        <uni-icons type="right" size="16" color="#fff"></uni-icons>
      </view>
      <!-- <view class="live-hot">
        热度:{{hotNum}}
      </view> -->
      <uni-popup ref="roomPopup" type="bottom" background-color="#fff" safe-area>
        <view class='room-online-popup'>
          <view class="online-popup-top">
            <view class="online-popup-left" @click="show">
              <uni-icons type="arrowleft" color="#000" size="32"></uni-icons>
            </view>
            <view class="top-title">
              在线观众 ({{hhh}})
            </view>
          </view>
          <scroll-view scroll-top="0" style='height:748rpx;' scroll-y="true" @scrolltoupper="upper"
            @scrolltolower="lower" @scroll="scroll">
            <view class="scroll-item" v-for="(item,index) in liveMemberList">
              <image :src="item.avatar" mode=""></image>
              <view class="spectatorNick">
                {{item.nick}}
              </view>
              <!-- <view class="voiveBtn" v-if='userleibie==="Owner"'>
                邀请连麦
              </view> -->
            </view>
          </scroll-view>
        </view>
      </uni-popup>
    </view>
    <view class="right_icon flex" :style="{'width':userleibie == 'Owner'?'120rpx':'120rpx'}">
      <button class="right_share" open-type="share" plain="true">
        <image src="https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202302241427360.png" mode=""></image>
      </button>
      <!-- <view class="right_floatFrame" v-if="userleibie != 'Owner'" @click="floatFrameBtn">
        <image src="https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202302241427371.png" mode=""></image>
      </view> -->
      <view class="right_secede" @click="outLive">
        <image style="scale: 1.5;"
          src="https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202302271458300.png" mode=""></image>
      </view>
    </view>
  </view>
</template>

<script>
  export default {
    data() {
      return {
        hotNum: 1000,
        onlienNum: 1000,
        hh: [],
        anchorList: [],
      }
    },
    props: {
      anchorData: {
        type: Object,
        default: () => {}
      },
      userleibie: {
        type: String
      },
      liveMemberList: {
        type: Array,
        default: () => []
      },
      hhh: {
        type: Number
      }
    },
    // watch:{
    //   liveMemberList(newVal){
    //     console.log(newVal,'newVal')
    //     console.log(this.anchorData,'newVal')
    //     newVal.map((item,index)=>{
    //       if(item.userID == this.anchorData.userId){
    //         this.anchorList.splice(index,1)
    //         this.hhh = this.anchorList.length
    //       }
    //     })
    //   }
    // },
    methods: {
      onlinePopup() {
        this.$refs.roomPopup.open()
      },
      show() {
        this.$refs.roomPopup.close()
      },
      outLive() {
        let that = this
        if (that.userleibie == 'Owner') {
          uni.showModal({
            title: '是否关闭直播',
            success: function(res) {
              if (res.confirm) {
                that.$parent.stop()
                console.log('用户点击确定');
              } else if (res.cancel) {
                console.log('用户点击取消');
              }
            }
          })
        } else {
          that.$parent.parentOutLive()
        }
      },
      floatFrameBtn() {
        this.$parent.floatFrame()
      },
    }
  }
</script>

<style lang="scss">
  .live-anchor-content {
    position: relative;

    .anchor-box {
      width: 340rpx;
      margin-bottom: 20rpx;
      padding: 10rpx;
      background-color: rgba(0, 0, 0, .5);
      color: #fff;
      border-radius: 50rpx;

      image {
        width: 80rpx;
        height: 80rpx;
        background-color: #000;
        border-radius: 50%;
      }

      .anchor-data {
        padding-left: 20rpx;
      }
    }

    .live-data {
      font-size: 24rpx;

      .room-online-popup {
        width: 100%;
        height: 850rpx;
        background-color: #fff;

        .online-popup-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 30rpx 30rpx 35rpx 10rpx;
          height: 60rpx;

          .top-title {
            width: 54%;
            font-size: 32rpx
          }
        }

        .scroll-item {
          height: 90rpx;
          padding: 0 20rpx 35rpx;
          display: flex;
          align-items: center;

          image {
            width: 80rpx;
            height: 80rpx;
            background-color: #000;
            border-radius: 50%;
          }

          .spectatorNick {
            width: 55%;
            padding-left: 40rpx;
          }

          .voiveBtn {
            padding: 19rpx 36rpx;
            background-color: #0d9ee1;
            color: #fff;
            border-radius: 15rpx;
          }
        }

      }

      .live-online {
        padding: 10rpx 15rpx;
        border-radius: 26rpx;
        background-color: rgba(0, 0, 0, .5);
        color: #fff;
        margin-right: 20rpx;
      }

      .live-hot {
        padding: 10rpx 15rpx;
        border-radius: 26rpx;
        background-color: rgba(0, 0, 0, .5);
        color: #fff;
      }
    }

    .right_icon {
      position: absolute;
      right: -350rpx;
      top: 100rpx;
      width: 220rpx;
      height: 40rpx;
      justify-content: space-between;

      view,
      .right_share {
        width: 40rpx;
        height: 100%;

        image {
          width: 100%;
          height: 100%;
        }
      }

      .right_share {
        padding: 0 !important;
        margin: 0 !important;
        background-color: transparent;
        border-radius: 0;
        line-height: 40rpx;
        border: none;
      }
    }
  }
</style>
