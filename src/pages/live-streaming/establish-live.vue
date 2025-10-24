<!-- 创建直播页面  张凯 -->
<template>
  <view>
    <auth-popup @changeImlist="changeConversationList"></auth-popup>
    <uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :status-bar="true" titleAlign="left"
      title="返回">
      <view slot="left">
        <uni-icons type="arrowleft" @tap="back" color="#ffffff" size="24"></uni-icons>
      </view>
    </uni-nav-bar>
    <view class="establish-live" :style="{'height':`calc(100vh - 44px - ${statusBarHeight}px)`}">
      <!-- 直播间封面部分 -->
      <view class="smallImgBox">
        <view class="logoinfo">
          <!-- 展示区域 -->
          <image v-if="!ablePicNum" class="add-iamge" mode="aspectFill" :src="url" @longpress="delImg()"
            name="headimage">
          </image>
          <!-- 添加区域 -->
          <view class="btn-iamge" @click='choosePic' v-if="ablePicNum">
            <uni-icons type="plusempty" color="#bfbfbf" size="20"></uni-icons>
            <text>设置直播封面(长按可删除)</text>
          </view>
        </view>
        <view class="live-title " style="padding-top: 10rpx;">
          <!-- 填写直播间标题 -->
          <view class="liveT flex between">
            <input class="title-input text-ellipsis" maxlength='30' v-model="realName" placeholder="直播间标题"
              placeholder-class="placeholder" />
            <view class="word-limit">
              {{realName.length}}/30
            </view>
          </view>
          <view class="liveT flex between">
            <!-- 填写直播间副标题 -->
            <textarea class="title-textarea title-input" maxlength='50' v-model="subheadName" placeholder="直播间副标题"
              placeholder-class="placeholder"></textarea>
            <view class="word-limit">
              {{subheadName.length>50?'50':subheadName.length}}/50
            </view>
          </view>
        </view>
      </view>
      <!-- 预约直播按钮 -->
      <view class="subscribeLiveBtn" @click="subscribe">
        <image src="https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202302091436380.png" mode="">
        </image>
        预约直播
      </view>
      <view class="switchBox">
        <!-- 评论开关 -->
        <view class="switch flex center-v borderBR">
          <view class="">评论</view>
          <switch @change="commentSwitch" :checked='comment' color="#41f05c" style="transform:scale(0.85)" />
        </view>
        <!-- 点赞开关 -->
        <view class="switch flex center-v" style="border-bottom: 2rpx solid #7a7a7a;">
          <view class="">点赞</view>
          <switch @change="likeSwitch" :checked='likeBooler' color="#41f05c" style="transform:scale(0.85)" />
        </view>
        <!-- 分享开关 -->
        <view class="switch flex center-v" style="border-right: 2rpx solid #7a7a7a;">
          <view class="">分享</view>
          <switch @change="shareSwitch" :checked='share' color="#41f05c" style="transform:scale(0.85)" />
        </view>
        <!-- 回放开关 -->
        <view class="switch flex center-v">
          <view class="">回放</view>
          <switch @change="playbackSwitch" :checked='playback' color="#41f05c" style="transform:scale(0.85)" />
        </view>
      </view>
      <!-- 开始直播按钮 -->
      <view class="openLive">
        <view class="openLiveBtn" @click="openLive" v-if="liveState===0">
          开始直播
        </view>
        <view class="openLiveBtn entranceLive" @click="entranceLive" v-if="liveState===1">
          进入直播间
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  import qiniuUploader from "@/utils/qiniuUploader"; //轻牛云上传
  import baseURL from "@/utils/const.js"
  import {
    applet_live_setLive,
    applet_live_getLive,
    applet_live_detailed,
    applet_live_modifyLive
  } from "@/api/live/index.js"
  export default {
    data() {
      return {
        url: '', //接收轻牛云上传的图片
        ablePicNum: true, //控制上传按钮和图片展示字段
        comment: true, //评论开关的默认值
        likeBooler: true, //点赞开关的默认值
        share: true, //分享开关的默认值
        playback: false, //回放开关的默认值
        realName: '', //直播间标题双向数据绑定字段
        subheadName: '', //直播间副标题
        statusBarHeight: 0, //状态栏高度，单位：px
        userleibie: '',
        subscribeDate: {},
        liveState: 0,
        liveId: '',
        conversation: {}
      }
    },
    onLoad(options) {
      //1.得到 状态栏高度，单位：px
      this.conversation = JSON.parse(options.conversation)
      this.liveConversationID = options.conversationID
      this.statusBarHeight = uni.getSystemInfoSync().statusBarHeight;
      this.userleibie = options.userleibie
      console.log(options);
    },
    onShow() {
      applet_live_getLive({
        userId: uni.getStorageSync('userid'),
        IMId: `GROUP${this.liveConversationID}`,
        liveRoomStatus: 0
      }).then(res => {
        if (res.length != 0) {
          this.liveState = 1
          this.liveId = res[0]._id
          res.map(item => {
            applet_live_detailed({
              liveId: item._id
            }).then(res => {
              this.ablePicNum = false
              this.subscribeDate = res
              this.comment = res.comment
              this.likeBooler = res.like
              this.share = res.shared
              this.playback = res.playback
              this.realName = res.title
              this.subheadName = res.viceTitle
              this.url = res.coverUrl
            })
          })
        } else {
          this.subscribeDate = {
            url: this.url,
            share: this.share,
            likeBooler: this.likeBooler,
            comment: this.comment,
            playback: this.playback,
            realName: this.realName,
            subheadName: this.subheadName,
            IMId: this.conversation.conversationID,
            IMName: this.conversation.groupProfile.name
          }
        }
      })
    },

    methods: {
      entranceLive() {
        let liveType = 'subscribe'
        let showBtn = ''
        let liveRoomId = this.liveId
        applet_live_modifyLive({
          liveId: liveRoomId,
          coverUrl: this.url,
          like: this.likeBooler,
          comment: this.comment,
          playback: this.playback,
          title: this.realName,
          viceTitle: this.subheadName,
          shared: this.share,
        }).then(res => {
        })
        uni.navigateTo({
          url: `/pages/live-streaming/push-live-room?liveType=${liveType}&conversation=${JSON.stringify(this.conversation)}&userleibie=${this.userleibie}&liveId=${liveRoomId}&showBtn=${showBtn}`
        })
      },
      //评论开关change事件
      commentSwitch(e) {
        this.comment = e.detail.value
      },
      //点赞开关change事件
      likeSwitch(e) {
        this.likeBooler = e.detail.value
      },
      //分享开关change事件
      shareSwitch(e) {
        this.share = e.detail.value
      },
      //回放开关change事件
      playbackSwitch(e) {
        this.playback = e.detail.value
      },
      // 跳转预约直播页面事件
      subscribe() {
        this.subscribeDate = {
          url: this.url,
          share: this.share,
          likeBooler: this.likeBooler,
          comment: this.comment,
          playback: this.playback,
          realName: this.realName,
          subheadName: this.subheadName,
          liveId: this.liveId
        }
        let params = {
          IMId: this.conversation.conversationID,
          IMName: this.conversation.groupProfile.name,
          userId: this.conversation.groupProfile.ownerID,
          title: this.realName,
          viceTitle: this.subheadName,
          coverUrl: this.url,
          comment: this.comment,
          like: this.likeBooler,
          shared: this.share,
          playback: this.playback
        }
        uni.navigateTo({
          url: `/pages/live-streaming/subscribe-live?subscribeDate=${JSON.stringify(this.subscribeDate)}&userleibie=${this.userleibie}&params=${JSON.stringify(params)}&conversation=${JSON.stringify(this.conversation)}`
        })
      },
      //跳转直播间
      async openLive() {
        let params = {
          IMId: this.conversation.conversationID,
          IMName: this.conversation.groupProfile.name,
          userId: this.conversation.groupProfile.ownerID,
          title: this.realName,
          viceTitle: this.subheadName,
          coverUrl: this.url,
          comment: this.comment,
          like: this.likeBooler,
          shared: this.share,
          playback: this.playback
        }
        let liveRoomId = this.liveId
        let showBtn = ''
        let liveType = 'open'
        if (!this.url) { // 判断直播间封面字段
          uni.showToast({
            icon: 'none',
            title: '未设置直播间封面',
            duration: 2000
          });
        } else if (!this.realName) { // 判断直播间标题字段
          uni.showToast({
            icon: 'none',
            title: '未设置直播间标题',
            duration: 2000
          });
        } else if (!this.subheadName) { // 判断直播间标题字段
          uni.showToast({
            icon: 'none',
            title: '未设置直播间副标题',
            duration: 2000
          });
        } else if (liveRoomId === '') {
          await applet_live_setLive(params).then(res => {
            if (res.errCode == 1) {
              uni.showToast({
                title: '您已拥有未开播直播间请勿重复创建',
                icon: 'exception',
                duration: 2000
              })
            } else {
              liveRoomId = res.liveId
              this.conversation.conversationID = liveRoomId
              uni.reLaunch({
                url: `/pages/live-streaming/push-live-room?liveType=${liveType}&conversation=${JSON.stringify(this.conversation)}&userleibie=${this.userleibie}&liveId=${liveRoomId}&showBtn=${showBtn}&createGroup=yes&jumpType=2`
              })
            }
          })
        } else {
          uni.navigateTo({
            url: `/pages/live-streaming/push-live-room?liveType=${liveType}&conversation=${JSON.stringify(this.conversation)}&userleibie=${this.userleibie}&liveId=${liveRoomId}&showBtn=${showBtn}&jumpType=2`
          })
        }
      },
      // 添加图片
      choosePic() {
        let that = this
        uni.chooseImage({
          // count: this.ablePicNum,
          // mediaType: this.openType,
          success: (e) => {
            that.upload(e.tempFilePaths).then(res => {
              this.url = res[0].imageURL
            })
            this.ablePicNum = false
            uni.hideLoading()
          },
          fail: (err) => {}
        })
      },
      //发送直播群通告
      sendLiveInfo(id) {
        applet_live_detailed({
          liveId: id
        }).then(res => {
          let b = new Date(res.startTime)
          let liveTime = (b.getMonth() + 1 < 10 ? "0" + (b.getMonth() + 1) : b.getMonth() +
              1) +
            '-' + (b.getDate() < 10 ? "0" + b.getDate() : b.getDate()) + ' ' + (b.getHours() < 10 ? "0" + b
              .getHours() : b.getHours()) + ':' + (b.getMinutes() < 10 ? "0" + b.getMinutes() : b.getMinutes())
          let info = {
            liveImg: res.coverUrl,
            liveTitle: res.title,
            liveViceTitle: res.viceTitle,
            liveRoomStatus: res.liveRoomStatus,
            userName: res.userData.realName,
            liveTime: liveTime,
            userIcon: res.userData.avatar,
            userId: res.userId,
            liveId: res.liveId
          }
          let liveInfo = JSON.stringify(info)
          let messageJob = uni.$TUIKit.createTextMessage({
            to: res.IMId.replace("GROUP", ""), // 目标用户的 ID
            conversationType: 'GROUP', // 字符串常量
            payload: {
              text: `//直播信息:${liveInfo}`
            },
            needReadReceipt: false
          });
          uni.$TUIKit.sendMessage(messageJob)
        })

      },
      // 删除图片
      delImg() {
        uni.showModal({
          content: '删除图片',
          success: res => {
            if (res.confirm) {
              this.url = ''
              this.ablePicNum = true
              uni.showToast({
                title: '删除成功',
                icon: "success",
                duration: 1000
              });
            } else if (res.cancel) {
              uni.showToast({
                title: '取消删除',
                icon: "error",
                duration: 1000
              });
            }

          }
        })
      },
      initQiniu() {
        qiniuUploader.getQiniuToken(function(uptoken) {
          var options = {
            //bucket所在区域，这里是华北区。ECN, SCN, NCN, NA, ASG，分别对应七牛云的：华东，华南，华北，北美，新加坡 5 个区域
            region: 'ECN',
            domain: 'https://qiniu.chinardr.net',
            uptoken: uptoken,
            shouldUseQiniuFileName: false
          };
          //将七牛云相关配置初始化进本sdk
          qiniuUploader.init(options);
        }, baseURL + 'applet/upload/getQiniuUploadToken')
      },
      async upload(event) {
        let list = await qiniuUploader.upfile(event)
        return list
      },
    }
  }
</script>

<style lang="scss">
  .borderBR {
    border-bottom: 2rpx solid #7a7a7a;
    border-right: 2rpx solid #7a7a7a;
  }

  .establish-live {
    padding: 0 70rpx;
    // padding: 550rpx 70rpx 0;
    background-image: url('https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202302091453060.png');
    background-size: cover;

    .smallImgBox {
      display: flex;
      justify-content: space-between;
      padding-top: 35vh;

      .logoinfo {
        border-radius: 20rpx;
        position: relative;
        overflow: hidden;
        width: 360rpx;
        height: 13vh;

        .add-iamge {
          width: 100%;
          height: 13vh;
        }

        .btn-iamge {
          width: 100%;
          height: 13vh;
          background-color: #f6f5f5;
          display: flex;
          align-items: center;
          justify-content: center;

          text {
            color: #bfbfbf;
            font-size: 24rpx;
          }

          image {
            height: 188rpx;
            width: 188rpx;
          }

        }
      }

      .live-title {
        height: 13vh;
        width: 50%;
        display: flex;
        align-items: center;
        flex-direction: column;
        padding-left: 30rpx;

        .liveT {
          width: 100%;

          .title-input {
            width: 100%;
            margin: 1vh 0;
            color: #fff;
          }

          .title-textarea {
            height: 7vh;
          }

          .placeholder {
            color: #fff;
            font-size: 24rpx;
          }

          .word-limit {
            color: #fff;
            font-size: 24rpx;
            margin-top: 1vh;
          }
        }
      }
    }

    .subscribeLiveBtn {
      font-size: 32rpx;
      padding-top: 3vh;
      color: #fff;
      display: flex;
      align-items: center;

      image {
        width: 50rpx;
        height: 50rpx;
        margin-right: 20rpx;
      }
    }

    .switchBox {
      display: flex;
      flex-wrap: wrap;
      padding: 3vh 0;

      .switch {
        width: 49%;
        height: 9vh;
        color: #fff;
        justify-content: space-around;
      }
    }

    .openLive {
      .openLiveBtn {
        margin: 2vh auto 0;
        border-radius: 10rpx;
        width: 80vw;
        height: 6vh;
        line-height: 6vh;
        text-align: center;
        background-color: #044563;
        color: #fff;
        font-size: 30rpx;
      }
    }

  }
</style>
