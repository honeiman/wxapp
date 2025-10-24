<template>
  <view>
    <view class='play-live-room'>
      <live-player class="livePlayer" id='livePlayer' ref="livePlayer" v-show="backImg" mode='live' :src="playUrl"
        autoplay @statechange="statechange" style="width: 100%; height: 100%;" object-fit="fillCrop" />
      <view class="mban"></view>
      <anchorData class='anchor' :userleibie='userleibie' :anchorData='anchorData' :liveMemberList="liveMemberList"
        :hhh='hhh'>
      </anchorData>
      <liveNotice class='notice' v-if="startPlay" :liveNoticeTitle='liveNoticeTitle' :liveNoticeTime='liveNoticeTime'
        :userleibie='userleibie' :liveType='liveType' :haveReservation='haveReservation' :endLive='endLive'>
      </liveNotice>
      <view class="message-list" @tap="triggerClose" v-if="liveDate.comment">
        <TUI-message-list id="message-list" ref="messageList" @liveSendMessage="sendMessage" @CloseNotice="CloseNotice"
          @ShowNotice="ShowNotice" :liveDate='liveDate' />
      </view>
      <live-open :userleibie='userleibie' class='liveOpen' @liveSendMessage="sendMessage" :conversation="conversation"
        :liveDate='liveDate'>
      </live-open>
    </view>
  </view>
</template>

<script>
  import TUIMessageList from '../components/live-chat/message-list/index.vue';
  import liveOpen from "../components/open-live/open-live"
  import anchorData from "../components/anchorData/anchorData"
  import liveNotice from "../components/liveNotice/liveNotice"
  import {
    applet_live_detailedAudience,
    applet_live_reservation,
    applet_live_detailed,
  } from "@/api/live/index.js"
  import wxauth from '../../utils/wxauth.js'; // IM 用户操作API
  export default {
    data() {
      return {
        liveid: '',
        backImg: true,
        isplay: true,
        conversation: {},
        userleibie: '',
        liveDate: {},
        liveType: '',
        playUrl: '',
        startPlay: true,
        liveNoticeTime: null,
        liveNoticeTitle: '',
        anchorData: {
          userPhoto: '', //主播头像
          userName: '', //主播昵称
          roomId: '', //直播间id
          userId: ''
        },
        liveMemberList: {},
        hhh: 0,
        liveRoomStatus: null,
        conversationID: '',
        ispop: false,
        haveReservation: false,
        endLive: '',
        context: '',
        one: false,
      }
    },
    components: {
      liveOpen,
      TUIMessageList,
      anchorData,
      liveNotice
    },
    async onLoad(options) {
      uni.showLoading({
        title: '加载中',
        mask: true
      })
      if (options.groupId) {
        uni.hideLoading()
          this.adas(options.groupId)
      } else {
        this.liveid = options.liveID
        applet_live_detailedAudience({
          liveId: options.liveID
        }).then(res => {
          this.adas(options)
        })
        uni.hideLoading()
      }
    },
    onShow() {
      this.context = uni.createLivePlayerContext('livePlayer', this)
    },
    mounted() {},
    onShareAppMessage(res) {
      if (res.from === 'button') { // 来自页面内分享按钮
      }
      return {
        title: this.liveDate.title,
        imageUrl: this.liveDate.coverUrl,
        path: this.makeSharePath({
          jumpUrl: `/pages/live-streaming/play-live-room?conversationID=${"GROUP"+this.conversation.groupProfile.groupID}&liveID=${this.liveDate._id}`,
          channel: "weixin_share"
        }),
      }
    },
    methods: {
      adas(cans) {
        const arr = cans.split('GROUP')
        this.liveid = arr[0]
        this.conversationID = 'GROUP'+arr[1]
        applet_live_detailedAudience({
          liveId: this.liveid
        }).then(oneR => {
          this.liveRoomStatus = oneR.liveRoomStatus
          // console.log(oneR, 'adas-oneR')
          if (oneR.liveRoomStatus == 2) {

          } else if (oneR.liveRoomStatus == 1) {
            this.startPlay = false
          } else if (oneR.liveRoomStatus == 0) {
            this.userleibie = 'Member'
            this.liveType = 'subscribe'
          }
          const join = uni.$TUIKit.joinGroup({
            groupID: this.conversationID.replace('GROUP', ''),
          })
          join.then(imResponse => {
            // 获取成功
            uni.$TUIKit.getConversationProfile(oneR.IMId).then(twoR => {
              // console.log(twoR, 'adas-twoR')
              this.conversation = twoR.data.conversation
              this.haveReservation = oneR.haveReservation
              this.liveDate = oneR
              if (oneR.userData.realName) {
                this.anchorData.userName = oneR.userData.realName
              } else {
                this.anchorData.userName = oneR.userData.nickName
              }
              this.anchorData.userPhoto = oneR.userData.avatar
              this.anchorData.roomId = oneR.IMId.replace('GROUP', '')
              this.anchorData.userId = oneR.userId
              const joinLive = uni.$TUIKit.joinGroup({
                groupID: this.liveDate._id,
              })
              joinLive.then(imResponse => { // 获取成功
              })
              if (oneR.playback) {
                this.playUrl = `rtmp://recordplay.rdrstartup.com/live/${oneR.userId}`
              } else {
                this.playUrl = `rtmp://play.rdrstartup.com/live/${oneR.userId}`
              }
              let b = new Date(this.liveDate.startTime)
              this.liveNoticeTitle = this.liveDate.title
              this.liveNoticeTime = b.getFullYear() + '-' + (b.getMonth() + 1 < 10 ? "0" + (b.getMonth() +
                    1) : b
                  .getMonth() +
                  1) +
                '-' + (b.getDate() < 10 ? "0" + b.getDate() : b.getDate()) + ' ' + (b.getHours() < 10 ?
                  "0" + b
                  .getHours() : b.getHours()) + ':' + (b.getMinutes() < 10 ? "0" + b.getMinutes() : b
                  .getMinutes()) +
                ':' +
                (b.getSeconds() < 10 ? "0" + b.getSeconds() : b.getSeconds());
              this.getLive()
              this.getLiveNue()
            })
          })
        })
      },
      // 观众预约直播
      reservationLive() {
        applet_live_reservation({
          liveId: this.liveDate._id
        }).then(res => {
          // console.log(res, 'res')
          this.subMsg('wIxZlS0Q6WzPkwstUebWXtMmOY_szq4YPDP8IiZKFYM')
        })
      },
      floatFrame() {
        this.ispop = true
        // console.log(this.ispop)
        uni.navigateBack({
          success: () => { //存在上一个页面
            //console.log('success')
          },
          fail: () => { //不存在上一个页面 即转发进入 则跳转到群聊详情页面
            uni.switchTab({
              url: '/tabBar/message/index'
            })
          }
        })
        // uni.navigateTo({
        //   url: `../../message/TUI-Chat/chat?conversationID=${this.conversationID}`
        // })
      },
      parentOutLive() {
        // this.ispop = []
        // console.log(this.ispop)
        uni.navigateBack({
          success: () => { //存在上一个页面
            //console.log('success')
          },
          fail: () => { //不存在上一个页面 即转发进入 则跳转到群聊详情页面
            uni.switchTab({
              // url: `../../message/TUI-Chat/chat?conversationID=${this.conversationID}`
              url: '/tabBar/message/index'
            })
          }
        })
        uni.$TUIKit.quitGroup(
          this.liveDate._id
        )
      },
      getLive() {
        let anList = []
        let groupProfile = uni.$TUIKit.getGroupMemberList({
          groupID: this.liveDate._id,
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
      },
      //计时器获取直播在线人数
      getLiveNue() {
        let anList = []
        let setTime = setInterval(() => {
          try {
            let groupProfile = uni.$TUIKit.getGroupMemberList({
              groupID: this.liveDate._id,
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
          } catch (e) {
            clearInterval(setTime)
            //TODO handle the exception
          }
        }, 15000)
      },
      sendMessage(event) {
        let msgids = event.ID.split('-')
        let msgid = ''
        console.log(event)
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
        // 将自己发送的消息写进消息列表里面
        uni.$TUIKit.sendMessage(event)
        this.$refs.messageList.updateMessageList(event);
        console.log(this.liveDate, 'getMessageList.')
        let getList = uni.$TUIKit.getMessageList({
          conversationID: event.conversationID
        })
        getList.then(res => {
          console.log(res, 'getMessageList.')
        })
      },
      statechange(e) {
        let numb = ''
        let code = e.detail.code
        if (this.liveDate.liveRoomStatus != 0) {
          let layerContext = uni.createLivePlayerContext('livePlayer', this);
          switch (code) {
            case 2007: //启动loading
              this.backImg = false
              break
            case 2001: //连接服务器
              break
            case 2002: //已经连接 RTMP 服务器,开始拉流
              break
            case 2008: // 解码器启动
              break;
            case 2009: //视频分辨率改动
              break;
            case 2004: // 视频播放开始
              break
            case 2105:
              this.backImg = true
              break
            case 2003: //网络接收到首个视频数据包(IDR)
              break
            case 2103: //网络断连, 已启动自动重连
              break
            case 3001:
            case 3002:
            case 3003:
            case 3005: // 播放失败
              console.log('失败')
              uni.getNetworkType({
                success: res => {
                  if (res.networkType != "none") { //是主播网络异常或主播异常退出
                  this.playUrl = ''
                    uni.showModal({
                      	content: '直播已结束',
                        showCancel:false,
                      	success: function (res) {
                      		if (res.confirm) {
                      			uni.switchTab({
                      			  url:'/tabBar/message/index'
                      			})
                      		}
                      	}
                    })
                  }
                }
              })
              break
            case -2301: // 经多次重连抢救无效，更多重试请自行重启播放d
              console.log('-2301')
              uni.hideLoading()
              layerContext.stop({
                success: function() {
                  layerContext.play();
                },
                fail: function() {
                  console.log('stop failed!')
                }
              })
              //判断 观众自个儿 是否断网
              uni.getNetworkType({
                success: res => {
                  if (res.networkType != "none") { //是主播网络异常或主播异常退出
                    uni.showToast({
                      title: '主播跑丢了',
                      icon: 'loading',
                      duration: 2000
                    })
                  } else { //观众自个儿的网络异常
                    uni.showToast({
                      title: '请检查你的网络连接是否正常',
                      icon: 'loading',
                      duration: 2000
                    })
                  }
                }
              })
              break
          }
        }
      }
    }
  }
</script>

<style lang='scss'>
  .play-live-room {
    height: 100vh;
    width: 100vw;
    position: relative;

    .livePlayer {
      z-index: 1;
    }

    .mban {
      width: 100%;
      height: 100%;
      z-index: 2;
      background-image: url('https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202302091453060.png');
      background-size: cover;
    }

    .notice,
    .loadingLive,
    .endLive {
      position: absolute;
      top: 600rpx;
      left: 0rpx;
      z-index: 3;
    }

    .anchor {
      position: absolute;
      top: 80rpx;
      left: 20rpx;
      z-index: 5;

      .live-data {
        /deep/ .uni-popup__wrapper-box {
          padding: 0;
        }
      }
    }

    .message-list {
      width: 60vw;
      height: 25vh;
      position: absolute;
      top: 1030rpx;
      z-index: 3;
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
