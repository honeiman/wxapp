/*
* @Description: 客服中心
* @Version: 1.0.0
* LYW
*/
<template>
  <view class="join-company">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="客服中心" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <view class="join">
      <view class="map-box">
        <view class="flex center-v">
          <image src="/static/tabbar/kanban.svg" style="display: inline-block;height: 148.69rpx;width: 148.69rpx;margin-right: 18.11rpx;" mode=""></image>
          <view class="company-info" style="line-height: 100%;">
            <view class="company-name text-ellipsis" style="font-weight: bold;margin-bottom: 15.05rpx;">
              上海人大人科技创新服务有限公司
            </view>
            <view class="company-desc text-ellipsis-3" style="font-size: 12px;">
              上海人大人科技创新服务有限公司是从事科技成果转化，创业孵化，知识产权，科技咨询等...
            </view>
          </view>
        </view>
        <map class="map" latitude="31.236016" longitude="121.475169" scale="17"
        :markers="markers" @callouttap="openMap" show-location></map>
      </view>
      <view class="title">
        反馈与建议
      </view>
      <view class="form-con">
        <view class="flex card">
          <view class="label"> 用户反馈 </view>
          <view class="info flex center-v" @tap="toFeedback">
            <input disabled placeholder="前往提交反馈建议"></input>
            <uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
          </view>
        </view>
      </view>
      <view class="title">
        联系我们
      </view>
      <view class="form-con">
        <view class="flex card">
          <view class="label"> 留言电话 </view>
          <view class="info flex center-v" @tap="toContact(0)">
            <input disabled placeholder="021-6351 6663"></input>
            <uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
          </view>
        </view>
        <view class="flex card">
          <view class="label"> 邮箱 </view>
          <view class="info flex center-v" @tap="toContact(1)">
            <input disabled placeholder="lingtkefu@chinaver.cn"></input>
            <uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons>
          </view>
        </view>
        <view class="flex card center" @tap="toContact(2)">
          <!-- <view class="label"> 人工客服 </view> -->
          <!-- <view class="info flex center-v" > -->
            <!-- <input disabled placeholder="前往在线客服"></input> -->
            <bg-view style="width: 100%;">
              <button type="default" style="margin: 0;padding: 0; height: 72.46rpx;line-height: 72.46rpx;font-size: 14px;">在线客服</button>
            </bg-view>
            <!-- <uni-icons type="arrowright" color="#9b9b9b" size="18" class="flex center"></uni-icons> -->
          <!-- </view> -->
        </view>
      </view>
    </view>
    <!-- <view class="user-agreement">
      <view class="flex center-h">
        <text @tap="toAgreement(1)"> 用户协议 </text>|
        <text @tap="toAgreement(0)"> 隐私政策 </text>
      </view>
    </view> -->
  </view>
</template>

<script>
  export default {
    data() {
      return {
        // 地图标志点信息
        markers:[
          {
            latitude: 31.23601067629428,
            longitude: 121.47516441210166,
            callout:{
              content:'上海人大人科技创新服务有限公司',
              color:'#000',
              display:'ALWAYS',
              fontSize:16,
              borderRadius:20,
              padding:10
            }
          }
        ]
      }
    },
    onShow() {
      this.$store.dispatch("user/get_userCardInfo");
    },
    methods: {
      // 打开地图
      openMap() {
        // 暂时不打开 避坑ing
        return
        wx.openLocation({
          latitude: 31.23601067629428,
          longitude: 121.47516441210166,
          success: (res) => {
           //console.log(res);
          },
          fail: (err) => {
           //console.log(err);
          }
        })
      },
      // 选择联系客服的方式
      toContact(type) {
        if(type == 0) {
          // 拨打电话
          uni.makePhoneCall({
            phoneNumber: '021-6351 6663',
            fail: () => {
              uni.setClipboardData({
                data: '021-6351 6663',
                success() {
                  uni.showModal({
                    content: '拨号失败，已为您复制客服号码',
                    showCancel: false
                  });
                }
              })
            }
          })
        }else if(type == 1) {
          uni.setClipboardData({
            data: 'lingtkefu@chinaver.cn',
            success() {
              uni.showModal({
                content: '已为您复制反馈邮箱，请前往邮箱应用粘贴使用',
                showCancel: false
              });
            }
          })
        }else {
          let id = '62e39ed9ea789590e8cd2610'
          const url = `/message/TUI-Chat/chat?conversationID=C2C${id}&realName=零碳客服`;
          uni.navigateTo({
            url
          })
        }
      },
      // 跳转用户反馈页面
      toFeedback() {
        uni.navigateTo({
          url: "/me-pages/user-suggestion",
        });
      },
      // 跳转用户协议
      toAgreement(type) {
        let url = ''
        if (type) {
          url = 'https://qiniu.chinardr.net/userPrivacyAgreement.html#user'
        } else {
          url = 'https://qiniu.chinardr.net/userPrivacyAgreement.html#pri'
        }
        uni.navigateTo({
          url: 'about?url=' + url
        })
      },
    }
  }
</script>

<style lang="scss">
  .join-company {
    min-height: 100vh;
    background: #f1f1f1;

    .input-text {
      color: #4a4a4a;
      font-size: 13px;
      text-align: right;
      width: 100%;
      padding-right: 18px;
    }

    .join {
      padding: 0 28.98rpx;
      .map-box {
        width: 100%;
        background-color: #FFF;
        border-radius: 9.05rpx;
        margin-top: 36.23rpx;
        padding: 25.11rpx 18.11rpx;
        box-sizing: border-box;
        .map {
          position: relative;
          height: 393.78rpx;
          width: 633.71rpx;
          margin: auto;
          // .coverView {
          //   position: absolute;
          //   width: 100%;
          //   background-color: rgba(0,0,0,0.3);
          //   bottom: 0;
          // }
        }
      }

      .title {
        line-height: 45.28rpx;
        font-size: 18px;

        font-weight: bold;
        margin: 0 0 30.79rpx;
        padding-top: 41.66rpx;
      }

      .form-con {
        width: 693.84rpx;
        height: auto;
        box-sizing: border-box;
        padding: 36.23rpx 36.23rpx;
        border-radius: 9.05rpx;
        background-color: #ffffff;
        margin-top: 38.04rpx;

        .card {
          padding: 15px 0;
          border-bottom: 1px solid #ececec;
          justify-content: space-between;
        }

        .label {
          width: 210rpx;
          font-size: 13px;
          line-height: 19px;
          font-weight: bold;
          color: #4a4a4a;
        }

        .info {
          width: 410rpx;
          height: 20px;

          input {
            width: 100%;
            font-size: 13px;
            text-align: right;
            display: block;
          }
          uni-icons {
            height: 20px;
          }
        }
      }
    }

    .user-agreement {
      // position: fixed;
      // bottom: 54.34rpx;
      width: 100%;
      color: #007AFF;
    }
  }
</style>
