<!-- 直播提醒组件 -->
<template>
    <view v-if="liveNoticeTitleValue">
      <view class='liveNotice flex column center' v-if="liveTypeValue==='subscribe'">
        <view class="liveNotice-title flex center">
          <view class="liveNotice-box text-ellipsis-2 " style="text-align: center;">
            {{liveNoticeTitleValue}}
          </view>
        </view>
        <view class="liveNotice-time">
          开播时间：{{liveNoticeTimeValue}}
        </view>
        <view class="liveNotice-btn">
          <view v-if='userleibieValue==="Owner"' @click='openLive'>
            提前开播
          </view>
          <view v-else @click='reservationLive'>
            {{haveReservationValue?'已订阅':'订阅提醒'}}
          </view>
        </view>
      </view>
      <view class="liveNotice flex column center" v-else>
        <view class="liveNotice-title flex center" style='padding-bottom: 50rpx;'>
          <view class="liveNotice-box text-ellipsis" style="text-align: center;">
            {{liveNoticeTitleValue}}
          </view>
        </view>
        <view class="liveNotice-btn">
          <view @click='openLive'>
            开始直播
          </view>
        </view>
      </view>
    </view>
</template>

<script>
  export default {
    data() {
      return {
        userleibieValue: '',
        liveTypeValue: '',
        liveNoticeTitleValue: '',
        liveNoticeTimeValue: '',
        haveReservationValue: '',
        endLiveValue: ''
      }
    },
    props: {
      endLive: {
        type: String
      },
      haveReservation: {
        type: Boolean
      },
      liveDate: {
        type: Object,
        default: () => {}
      },
      userleibie: {
        type: String
      },
      liveType: {
        type: String
      },
      liveNoticeTitle: {
        type: String
      },
      liveNoticeTime: {
        type: String
      }
    },
    watch: {
      liveNoticeTime: {
        handler: function(newVal) {
          if (newVal != '') {
            this.liveNoticeTimeValue = newVal
          }
        }
      },
      liveType: {
        handler: function(newVal) {
          if (newVal != '') {
            this.liveTypeValue = newVal
          }
        }
      },
      liveNoticeTitle: {
        handler: function(newVal) {
          if (newVal != '') {
            this.liveNoticeTitleValue = newVal
          }
        }
      },
      userleibie: {
        handler: function(newVal) {
          if (newVal != '') {
            this.userleibieValue = newVal
          }
        }
      },
      haveReservation: {
        handler: function(newVal) {
          if (newVal != '') {
            this.haveReservationValue = newVal
          }
        }
      },
    },
    methods: {
      openLive() {
        let that = this
        let message = '是否提前直播'
        if (this.liveTypeValue != 'subscribe') {
          message = '是否开始直播'
        }
        uni.showModal({
          content: message,
          success: function(res) {
            if (res.confirm) {
              that.$parent.start()
            }
          }
        });
      },
      parentStart() {},
      reservationLive() {
        if (this.haveReservationValue) {
          uni.showToast({
            title: '已订阅该直播',
            icon: 'success',
            duration: 2000
          })
        } else {
          uni.showModal({
            content: '订阅成功',
            showCancel: false,
            complete: () => {
              this.haveReservationValue = true
              this.$parent.reservationLive()
            }
          })
        }
      }
    }
  }
</script>

<style lang='scss'>
  .liveNotice {
    color: #fff;
    width: 100vw;

    .liveNotice-title {
      flex-wrap: wrap;
      word-break: break-all;
      width: 40vw;
      height: 100rpx;
      font-size: 32rpx;
    }

    .liveNotice-time {
      padding: 60rpx 0;
      font-size: 32rpx;
    }

    .liveNotice-btn {
      view {
        padding: 22rpx 50rpx;
        border-radius: 10rpx;
        background-color: #0d9ee1;
      }
    }
  }
</style>
