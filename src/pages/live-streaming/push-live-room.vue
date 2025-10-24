<template>
  <view class="open-live">
    <live-pusher v-show="hhhhhhh" :remote-mirror="isRemoteMirror" id='livePusher' ref="livePusher" class="livePusher"
      :url="pushUrl" mode="FHD" :muted="ismute" :enable-camera="isenableCamera" :auto-focus="true" :beauty="1"
      whiteness="2" style="width: 100%; height: 100vh;" audio-quality
      waiting-image='https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202302091453060.png' zoom='true'
      enable-agc='true' enable-ans='true'>
    </live-pusher>
    <view class="mban"></view>
    <anchorData class='anchor' :userleibie='userleibie' :anchorData='anchorData' :liveMemberList='liveMemberList'
      :hhh='hhh'>
    </anchorData>
    <liveNotice v-if="isShowBtn=='true'" class='notice' :liveNoticeTime='liveNoticeTime'
      :liveNoticeTitle='liveNoticeTitle' :userleibie='userleibie' :liveType='liveType'>
    </liveNotice>
    <view class="message-list" v-if="liveDate.comment">
      <!-- liveDate.isMessage -->
      <TUI-message-list id="message-list" ref="messageList" @liveSendMessage="sendMessage" @CloseNotice="CloseNotice"
        @ShowNotice="ShowNotice" :liveDate='liveDate' />
    </view>
    <live-open :userleibie='userleibie' class='liveOpen' @liveSendMessage="sendMessage" :conversation="conversation"
      :liveDate='liveDate'>
    </live-open>
    <view v-if="countDownShow" class="count-down">
      <text>{{countDownNum}}</text>
    </view>
  </view>
</template>

<script>
  import TUIMessageList from '../components/live-chat/message-list/index.vue';
  import liveOpen from "../components/open-live/open-live"
  import anchorData from "../components/anchorData/anchorData"
  import liveNotice from "../components/liveNotice/liveNotice"
  import {
    applet_live_detailed,
    applet_live_generateLive,
    applet_live_modifyLive
  } from "@/api/live/index.js"
  export default {
    data() {
      return {
        hhhhhhh: true,
        countDownShow: false, //控制倒计时显隐
        countDownNum: 3, //倒计时
        context: '',
        ismute: false, //控制是否静音字段
        isShow: false, //控制直播间设置显隐
        conversation: {}, //im群聊id等数据
        liveDate: {}, //直播间详细数据
        userleibie: '', //区分主播和观众字段
        isdeviceValue: 'front', //翻转摄像头字段 前front 后back
        backgroundMute: false, //进入后台是否静音字段 默认false 不静音
        isRemoteMirror: false, //设置镜像字段 默认false不镜像
        enableAgc: false, //是否开启音频自动增益 默认false 不开启
        enableAns: false, //是否开启音频噪声抑制默认false 不开启
        enableMic: true, //开启或关闭麦克风默认true 开启
        localMirror: 'auto', //控制本地预览画面是否镜像
        //auto:前置摄像头镜像，后置摄像头不镜像. enable:前后置摄像头均镜像. disable:前后置摄像头均不镜像
        isenableCamera: true, //摄像头开关
        anchorData: {
          userPhoto: '', //主播头像
          userName: '', //主播昵称
          roomId: '', //直播间id
          userId: '',
        },
        pushUrl: '',
        liveType: '',
        isShowBtn: 'true',
        showBtn: '',
        liveMemberList: [],
        hhh: 0,
        liveNoticeTime: null,
        liveNoticeTitle: '',
        jumpTypeVal: ''
      }
    },
    components: {
      liveOpen,
      TUIMessageList,
      anchorData,
      liveNotice
    },
    onLoad(options) {
      this.liveId = options.liveId
      this.liveType = options.liveType
      if (options.conversation == "{}") {
        this.conversation = {}
      } else {
        this.conversation = JSON.parse(options.conversation)
      }
      this.userleibie = options.userleibie
      this.showBtn = options.showBtn
      this.jumpTypeVal = options.jumpType * 1
      if (options.showBtn != '') {
        this.isShowBtn = 'false'
      }
      if (options.liveRoomStatus == 1) {
        this.isShowBtn = 'false'
      }
      if (options.createGroup == 'yes') {
        const promise = uni.$TUIKit.createGroup({
          type: 'AVChatRoom',
          name: 'hhhhh',
          // name: res.title,
          groupID: this.liveId
        });
        promise.then(imResponse => {
          const join = uni.$TUIKit.joinGroup({
            groupID: this.liveId,
          })
          join.then(imResponse => { // 获取成功
            this.getLive()
            this.getLiveNue()
          })
        })
      } else {
        const join = uni.$TUIKit.joinGroup({
          groupID: this.liveId,
        })
        join.then(imResponse => { // 获取成功
          this.getLive()
          this.getLiveNue()
        })
      }
    },
    async onShow() {
      this.context = uni.createLivePusherContext("livePusher", this);
      await applet_live_detailed({
        liveId: this.liveId
      }).then(res => {
        this.liveDate = res
        if (!this.conversation.conversationID) {
          uni.$TUIKit.getConversationProfile(res.IMId).then(item => {
            this.conversation = item.data.conversation
          })
        }
        if (res.userData.realName) {
          this.anchorData.userName = res.userData.realName
        } else {
          this.anchorData.userName = res.userData.nickName
        }
        this.anchorData.userPhoto = res.userData.avatar
        this.anchorData.roomId = res.IMId.replace('GROUP', '')
        this.anchorData.userId = res.userId
        if (this.liveDate.playback) {
          this.pushUrl =
            `rtmp://record.rdrstartup.com/live/${this.liveDate.userId}?txSecret=${res.url}&txTime=${res.urlTime}`
          // rtmp://push.rdrstartup.com/live/zhangkai0e169f16f0212983990edd3a08d3e446&txTime=63CA7741
        } else {
          this.pushUrl =
            `rtmp://push.rdrstartup.com/live/${this.liveDate.userId}?txSecret=${res.url}&txTime=${res.urlTime}`
          // rtmp://push.rdrstartup.com/live/zhangkai0e169f16f0212983990edd3a08d3e446&txTime=63CA7741
        }
        if (res.url != null) {
          this.context.start({
            success: (a) => {
            }
          });
        }
      })
      let b = new Date(this.liveDate.startTime)
      this.liveNoticeTitle = this.liveDate.title
      this.liveNoticeTime = b.getFullYear() + '-' + (b.getMonth() + 1 < 10 ? "0" + (b.getMonth() + 1) : b.getMonth() +
          1) +
        '-' + (b.getDate() < 10 ? "0" + b.getDate() : b.getDate()) + ' ' + (b.getHours() < 10 ? "0" + b
          .getHours() : b.getHours()) + ':' + (b.getMinutes() < 10 ? "0" + b.getMinutes() : b.getMinutes()) +
        ':' +
        (b.getSeconds() < 10 ? "0" + b.getSeconds() : b.getSeconds());
    },
    mounted() {},
    onShareAppMessage(res) {
      if (res.from === 'button') { // 来自页面内分享按钮
      }
      return {
        title: this.liveDate.title,
        imageUrl: this.liveDate.coverUrl,
        path: this.makeSharePath({
          jumpUrl: `/pages/live-streaming/play-live-room?conversationID=${"GROUP"+this.conversation.groupProfile.groupID}&liveID=${this.liveId}`,
          channel: "weixin_share"
        })
      }
    },
    methods: {
      getLive() {
        let anList = []
        let groupProfile = uni.$TUIKit.getGroupMemberList({
          groupID: this.liveId,
          offset: 0
        })
        groupProfile.then(res => {
          anList = res.data.memberList
          this.liveMemberList = anList
          anList.map((item, index) => {
            if (item.userID == this.anchorData.userId) {
              anList.splice(index, 1)
            }
          })
          this.hhh = this.liveMemberList.length
        })
      },
      //计时器获取直播在线人数
      getLiveNue() {
        let anList = []
        let setTime = setInterval(() => {
          try{
            let groupProfile = uni.$TUIKit.getGroupMemberList({
              groupID: this.liveId,
              offset: 0
            })
            groupProfile.then(res => {
              anList = res.data.memberList
              anList.map((item, index) => {
                if (item.userID == this.anchorData.userId) {
                  anList.splice(index, 1)
                }
              })
              this.liveMemberList = anList
              this.hhh = this.liveMemberList.length
            })
            this.getLiveNue()
            clearInterval(setTime)
          }catch(e){
            clearInterval(setTime)
            //TODO handle the exception
          }
        }, 15000)
      },
      //进入直播间发送群消息
      sendLiveInfo(num) {
        let date = {}
        if (num) {
          date = num
        } else {
          date = this.liveDate
        }
        let b = new Date(date.startTime)
        let liveTime = (b.getMonth() + 1 < 10 ? "0" + (b.getMonth() + 1) : b.getMonth() +
            1) +
          '-' + (b.getDate() < 10 ? "0" + b.getDate() : b.getDate()) + ' ' + (b.getHours() < 10 ? "0" + b
            .getHours() : b.getHours()) + ':' + (b.getMinutes() < 10 ? "0" + b.getMinutes() : b.getMinutes())
        let info = {
          liveImg: date.coverUrl,
          liveTitle: date.title,
          liveViceTitle: date.viceTitle,
          liveRoomStatus: date.liveRoomStatus,
          userName: date.userData.realName,
          liveTime: liveTime,
          userIcon: date.userData.avatar,
          userId: date.userId,
          liveId: date.liveId
        }
        let liveInfo = JSON.stringify(info)
        let messageJob = uni.$TUIKit.createTextMessage({
          to: date.IMId.replace("GROUP", ""), // 目标用户的 ID
          conversationType: 'GROUP', // 字符串常量
          payload: {
            text: `//直播信息:${liveInfo}`
          },
          needReadReceipt: false
        });
        uni.$TUIKit.sendMessage(messageJob)
      },
      // 摄像头开关
      enableCamera() {
        this.isenableCamera = !this.isenableCamera
        if (this.isenableCamera) {
          this.hhhhhhh = true
          this.context.stopPreview()
          this.context.resume()
          uni.showToast({
            title: '摄像头已开启',
            icon: 'success',
            duration: 2000
          })
        } else {
          this.context.startPreview()
          this.hhhhhhh = false
          uni.showToast({
            title: '摄像头已关闭',
            icon: 'success',
            duration: 2000
          })
        }
      },
      // 设置直播画面镜像
      RemoteMirror(e) {
        if (e) {
          uni.showToast({
            title: '镜像成功',
            icon: 'success',
            duration: 2000
          })
        } else {
          uni.showToast({
            title: '取消镜像成功',
            icon: 'success',
            duration: 2000
          })
        }
        // 前front 后back
        this.isRemoteMirror = !this.isRemoteMirror
        if (this.isdeviceValue === 'front' || this.isRemoteMirror) {
          this.localMirror = 'auto'
        } else if (this.isdeviceValue === 'back' || this.isRemoteMirror) {
          this.localMirror = 'enable'
        } else {
          this.localMirror = 'disable'
        }
      },
      // 静音函数
      mute(value) {
        this.ismute = value
        if (value) {
          uni.showToast({
            title: '静音',
            icon: 'success',
            duration: 2000
          })
        } else {
          uni.showToast({
            title: '开启麦克风',
            icon: 'success',
            duration: 2000
          })
        }
      },
      // 开始直播
      start() {
        this.isShowBtn = false
        this.countDownShow = true
        this.sendLiveInfo()
        this.countDown()
      },
      countDown() {
        let date = setTimeout(() => {
          if (this.countDownNum == 1) {
            clearTimeout(date)
            applet_live_generateLive({
              liveId: this.liveId
            }).then(res => {
              uni.reLaunch({
                url: `/pages/live-streaming/push-live-room?liveType=${this.liveType}&conversation=${JSON.stringify(this.conversation)}&userleibie=${this.userleibie}&liveId=${this.liveId}&createGroup=no&jumpType=${this.jumpTypeVal+1}`
              })
            })
          } else {
            this.countDown()
            this.countDownNum = this.countDownNum - 1
          }
        }, 1000)
      },
      // 结束直播
      stop() {
        let num = null
        const promise2 = uni.$TUIKit.dismissGroup(this.liveId)
        promise2.then(res => {})
        applet_live_modifyLive({
          liveId: this.liveId,
          liveRoomStatus: 2
        }).then(res => {
        })
        uni.navigateBack({
          delta: this.jumpTypeVal,
          animationType: 'pop-out',
          animationDuration: 200,
          fail: () => { //不存在上一个页面 即转发进入 则跳转到群聊详情页面
            uni.switchTab({
              // url: `../../message/TUI-Chat/chat?conversationID=${this.conversationID}`
              url: '/tabBar/message/index'
            })
          }
        })
        this.context.stop();
      },
      switchCamera() {
        this.context.switchCamera()
        if (this.isdeviceValue === 'front') {
          this.isdeviceValue = 'back'
        } else {
          this.isdeviceValue = 'front'
        }
      },
      sendMessage(event) {
        let msgids = event.ID.split('-')
        let msgid = ''
        if (msgids.length == 4)
          msgid = msgids[1] + '-' + msgids[2]
        if (event.type == "TIMTextElem") {
          var msg = {
            imid: "",
            content: event.payload.text,
            progress: 1,
            nickName: event.nick,
            fromId: event.from,
            type: 'text'
          };
          msg.imid = msgid;
        }
        uni.$TUIKit.sendMessage(event)
        // 将自己发送的消息写进消息列表里面
        this.$refs.messageList.updateMessageList(event);
      },
      getMsgFormSon(data) {
        //console.log(data)
        this.$refs.messageList.reflashBottom(data)
      }
    }
  }
</script>

<style lang='scss'>
  .open-live {
    height: 100vh;
    width: 100vw;
    position: relative;

    .livePusher {
      z-index: 1;
    }

    .mban {
      width: 100%;
      height: 100%;
      z-index: 2;
      background-image: url('https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202302091453060.png');
      background-size: cover;
    }

    .notice {
      position: absolute;
      top: 30%;
      left: 0rpx;
      z-index: 3;
    }

    .anchor {
      z-index: 5;
      position: absolute;
      top: 80rpx;
      left: 20rpx;

      .live-data {
        /deep/ .uni-popup__wrapper-box {
          padding: 0;
        }
      }
    }

    .count-down {
      z-index: 3;
      width: 180rpx;
      height: 180rpx;
      border-radius: 50%;
      background-color: #000;
      position: absolute;
      opacity: .8;
      top: 47vh;
      left: 39vw;
      font-size: 60rpx;
      color: #fff;
      text-align: center;
      line-height: 180rpx;
    }

    .message-list {
      z-index: 3;
      width: 60vw;
      height: 23vh;
      position: absolute;
      top: 60%;
    }

    .liveOpen {
      z-index: 4;
      width: 100%;
      position: absolute;
      bottom: 0rpx;
      right: 0rpx;

      .live-popup {
        /deep/ .uni-transition {
          .uni-popup__wrapper-box {
            padding: 0;
          }
        }
      }

      .room-setting-popup {
        /deep/ .uni-popup__wrapper-box {
          padding: 0;
        }
      }

      .voice-link-popup {
        /deep/ .uni-popup__wrapper-box {
          padding: 0;
        }
      }
    }
  }
</style>
