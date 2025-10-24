/*
* @Description: ChatGPT对话页——消息显示组件
* @Version: 1.0.0
* FJW
*/
<template>
  <scroll-view class="message-list-container" scroll-y="true" scroll-x="false" :scroll-into-view="scrollView"
    :refresher-enabled="true" @refresherrefresh="refresh" :scroll-top="scrollTop" :refresher-triggered="triggered">

    <view id="message-scroll" style="width:100%;padding:30px 0;">
      <view class="no-message" v-if="isCompleted">没有更多啦</view>

      <view v-for="(item,index) in messageList" :key="index" class="t-message">
        <view class="time-pop-mask">
          <!-- v-if="showMessageTime" -->
          <view class="showmessagetime">
            <text class="time" v-if="item.cTime!=undefined">{{item.cTime | formatTimeS()}}</text>
          </view>
        </view>
        <view class="time-pop-mask"
          v-if="item.type != 'TIMGroupTipElem'&&!item.isDeleted && !item.isRevoked && conversation.type === 'GROUP' && item.flow === 'out' ">
          <view class="showmessagetimeleft">
            <text class="nickname">{{item.nick}}</text>
          </view>
        </view>

        <view class="time-pop-mask"
          v-if="item.type != 'TIMGroupTipElem'&&!item.isDeleted && !item.isRevoked && conversation.type === 'GROUP' && item.flow === 'in' ">
          <view class="showmessagetimeright">
            <text class="nickname">{{item.nick}}</text>
          </view>
        </view>

        <view v-if="conversation.type !== '@TIM#SYSTEM' " :id="item.ID">
          <view class="t-message-item" @tap="handleEditToggleAvatar">
            <view v-if="Show" style="width: 100%;" @tap="handleEditToggleAvatar">
              <view class="label-pop" v-if="messageID == index"
              :style="{'width': (item.type == 'TIMSoundElem') ? '100rpx' : '330rpx' }"
                :class="item.self === 1 ? 'label-self-body' : 'label-recieve-body'">
                <view class="label-pop-mask">
                  <view class="copymessage"
                    v-if="item.type === 'TIMTextElem'|| item.type === 'TIMFaceElem' || item.type === 'GPTTextElem'"
                    @tap="copyMessage"> <text>复制｜</text>
                  </view>
                  <view class="deletemessage" @tap="deleteMessage"> <text> 删除 </text>
                  </view>
                  <view class="deletemessage" @tap="textToSpeech(item,index)" v-if="item.type != 'TIMSoundElem'"> <text>｜文字转语音</text>
                  </view>
                  <!-- <view class="revokemessage" v-if="item.flow === 'out'" @tap="revokeMessage"><text>
											｜撤回</text>
									</view> -->
                </view>
              </view>
            </view>
            <!-- <TUI-TipMessage v-if="item.type === 'TIMGroupTipElem'" :message="item"></TUI-TipMessage> -->
            <view
              v-if="item.type === 'TIMTextElem' || item.type === 'TIMImageElem' || item.type === 'TIMVideoFileElem' || item.type === 'TIMSoundElem' || item.type === 'TIMCustomElem' || item.type === 'TIMFaceElem' || item.type === 'TIMFileElem' || item.type === 'GPTTextElem'"
              :class="item.self === 1 ? 't-self-message' : 't-recieve-message'">

              <image class="t-message-avatar" v-if="item.self === 0"
                :src="item.avataUrl || 'https://sdk-web-1252463788.cos.ap-hongkong.myqcloud.com/component/TUIKit/assets/avatar_21.png'">
              </image>
              <!-- <view class="read-receipts"
								v-if="conversation.type === 'C2C' && item.flow === 'out'  && item.payload.text!='撤回一条消息'">
								<view v-if="item.isPeerRead">已读</view>
								<view v-else>未读</view>
							</view> -->

              <!-- <view class="read-receipts" v-if="conversation.type === 'GROUP' && item.flow === 'out' ">

              	<view>{{item.nick}}</view>
              </view> -->
              <view :class="item.self === 1?'t-self-message-body':'t-recieve-message-body'"
                @longpress="handleLongPress(item, index)">
                <TUI-TextMessage v-if="item.type === 'TIMTextElem' || item.type === 'GPTTextElem'" :message="item"
                  :isMine="item.self === 1"></TUI-TextMessage>
                <TUI-ImageMessage v-if="item.type === 'TIMImageElem'" :message="item"
                  :isMine="item.flow === 'out'"></TUI-ImageMessage>
                <TUI-VideoMessage v-if="item.type === 'TIMVideoFileElem'" :message="item"
                  :isMine="item.flow === 'out'"></TUI-VideoMessage>
                <TUI-AudioMessage v-if="item.type === 'TIMSoundElem'" :message="item"
                  :isMine="item.flow === 'out'" @stopAudioPlay = "stopAudioPlay()" @AudioPlay = "AudioPlay(item)"></TUI-AudioMessage>
                <TUI-CustomMessage v-if="item.type === 'TIMCustomElem'" :message="item" :isMine="item.flow === 'out'"
                  @setAudioPlay="setAudioPlay"></TUI-CustomMessage>
                <TUI-FaceMessage v-if="item.type === 'TIMFaceElem'" :message="item"
                  :isMine="item.flow === 'out'"></TUI-FaceMessage>
                <TUI-FileMessage v-if="item.type === 'TIMFileElem'" :message="item"
                  :isMine="item.flow === 'out'"></TUI-FileMessage>
              </view>
              <!--     <view class="read-receipts" v-if="conversation.type === 'GROUP' && item.flow === 'in'">

              	<view>{{item.nick}}</view>
              </view> -->
              <image class="t-message-avatar" v-if="item.self === 1"
                :src="item.avataUrl || 'https://sdk-web-1252463788.cos.ap-hongkong.myqcloud.com/component/TUIKit/assets/avatar_21.png'">
              </image>
            </view>
          </view>
        </view>
        <view v-else :id="item.ID" :data-value="item.ID">
          <TUI-SystemMessage :message="item"></TUI-SystemMessage>
        </view>
      </view>
    </view>
  </scroll-view>
</template>

<script>
  import {
    send_allKindsOf_msg,
    list_im_group_content_bytime,
    list_im_group_user,
    list_im_group_new_content,
    send_msg,
    create_im_group,
    del_im_msg,
    chatGPT_historys,
    chatGPT_deleteHistory,
    chatGPTv2_textToSpeech
  } from '@/api/im';
  import TUITextMessage from '../message-elements/text-message/index';
  import TUIImageMessage from '../../tui-chat/message-elements/image-message/index';
  import TUIVideoMessage from '../../tui-chat/message-elements/video-message/index';
  import TUIAudioMessage from '../message-elements/audio-message/index.vue';
  import TUICustomMessage from '../../tui-chat/message-elements/custom-message/index';
  import TUITipMessage from '../../tui-chat/message-elements/tip-message/index';
  import TUISystemMessage from '../../tui-chat/message-elements/system-message/index';
  import TUIFaceMessage from '../../tui-chat/message-elements/face-message/index';
  import TUIFileMessage from '../../tui-chat/message-elements/file-message/index';
  import jobMessage from "../../tui-chat/message-elements/job-message/job-message.vue"
  import liveMessage from "../../tui-chat/message-elements/live-message/live-message.vue"

  import store from "@/store";
  import EasyTyper from 'easy-typer-js'
  import {
    EventBus
  } from '@/utils/event-bus.js'
  import {
    mapState
  } from "vuex";
  const {
    state
  } = store
  const innerAudioContext = uni.createInnerAudioContext();
  export default {
    data() {
      return {
        lasttime: '',
        avatar: '', // 用户头像
        Show: false, // 是否显示复制框
        listbottom: 77,
        iffirstload: true, // 是否首次加载历史记录
        // 当前会话
        messageList: [],
        // 自己的 ID 用于区分历史消息中，哪部分是自己发出的
        scrollView: '',
        scrollTop: 0,
        triggered: true,
        nextReqMessageID: '',
        messageID: '', // 选中的消息下标
        groupId: '',
        // 下一条消息标志
        isCompleted: false, // 当前从本地获取的会话消息是否已经请求完毕
        isIMCompleted: true, // 当前从腾讯IM获取的会话消息是否已经请求完毕
        audio: {} // 音频播放对象
      };
    },
    computed: {
      ...mapState({
        userInfo: (state) => state.user.userInfo, // 用户信息
      }),
    },
    components: {
      TUITextMessage,
      TUIImageMessage,
      TUIVideoMessage,
      TUIAudioMessage,
      TUICustomMessage,
      TUITipMessage,
      TUISystemMessage,
      TUIFaceMessage,
      TUIFileMessage,
      jobMessage,
      liveMessage
    },
    props: {
      conversation: {
        type: Object,
        default: () => {}
      },
      upgrade: {
        type: Boolean,
        default: false
      }
    },
    watch: {
      conversation: {
        handler: function(newVal) {
          // console.log('监听到conversation变化:', newVal);
          if (!newVal.conversationID || this.groupId || (newVal.groupId == 0 && newVal.type.indexOf(
              'SYSTEM') == -1)) return;
          // console.log("conversation", newVal);
          this.setData({
              // conversation: newVal,
              //  listbottom:23+newVal.inputBottom,
              groupId: newVal.groupId
            },
            () => {
              this.getMessageList(newVal);
            }
          );
        },
        immediate: true,
        deep: true
      }
    },
    beforeMount() {
      this.audio = uni.createInnerAudioContext();
      this.audio.onPlay(() => {
        console.log("开始播放");
      });
      this.audio.onEnded(() => {
        console.log("播放完毕");
      });
      this.audio.onError(e => {
        console.log("播放错误");
      });
      this.audio.onStop(() => {
        console.log("停止播放");
      });
    },
    mounted() {
      let that = this
      // 监听会话消息，及时渲染
      EventBus.$on('updateMessageList_new', function(msg) {
        // console.log('更新消息：', msg)
        that.updateMessageList(msg)
      })
      EventBus.$on('scrollToBottom', function() {
        that.scrollToButtom(true)
      })
      uni.$TUIKit.getMyProfile().then(res => {
        //console.log("mounted")
        //console.log(res)
        this.avatar = res.data.avatar;
      });
      uni.$TUIKit.on(uni.$TUIKitEvent.MESSAGE_RECEIVED, this.$onMessageReceived, this);
      uni.$TUIKit.on(uni.$TUIKitEvent.MESSAGE_READ_BY_PEER, this.$onMessageReadByPeer, this);
    },
    beforeDestroy() {
      // 一定要解除相关的事件绑定
      uni.$TUIKit.off(uni.$TUIKitEvent.MESSAGE_RECEIVED, this.$onMessageReceived);
      this.audio.destroy();
      EventBus.$off('updateMessageList_new')
      EventBus.$off('scrollToBottom')
    },
    methods: {
      // 文字转语音
      textToSpeech(item, index) {
        // console.log('textToSpeech', item, index);
        var param = {
          text: item.msg.output
        }
        chatGPTv2_textToSpeech(param).then(res => {
          // console.log('res', res);
          this.AudioPlay(res)
        }).catch(err => {
          console.log('err', err);
        })
      },
      // 文字转语音播放组件
      AudioPlay(res) {
        // console.log('AudioPlay', res);
        if (res.payload != undefined && res.payload.extension) {
          let msg = JSON.parse(res.payload.extension)
          // console.log('res.payload.extension', msg.file.tempFilePath);
          innerAudioContext.pause();
          innerAudioContext.autoplay = true;
          innerAudioContext.src = msg.file.tempFilePath;

        } else if(res.text != undefined && res.text.includes('wav')) {
          innerAudioContext.pause();
          innerAudioContext.autoplay = true;
          innerAudioContext.src = res.text;
          // innerAudioContext.play(() => {
          //   console.log('开始播放');
          // });
          // innerAudioContext.onError((res) => {
          //   console.log(res.errMsg);
          //   console.log(res.errCode);
          // });
        } else {
          innerAudioContext.pause();
          innerAudioContext.autoplay = true;
          innerAudioContext.src = res;
          // innerAudioContext.play(() => {
          //   console.log('开始播放');
          // });
          // innerAudioContext.onError((res) => {
          //   console.log(res.errMsg);
          //   console.log(res.errCode);
          // });
        }
        innerAudioContext.play(() => {
          console.log('开始播放');
        });
        innerAudioContext.onError((res) => {
          console.log(res.errMsg);
          console.log(res.errCode);
        });
        // innerAudioContext.pause();
        // innerAudioContext.autoplay = true;
        // innerAudioContext.src = res;
        // innerAudioContext.play(() => {
        //   console.log('开始播放');
        // });
        // innerAudioContext.onError((res) => {
        //   console.log(res.errMsg);
        //   console.log(res.errCode);
        // });
      },
      stopAudioPlay() {
        // console.log('stopAudioPlay');
        innerAudioContext.pause();
      },
      // 子组件播放音频
      setAudioPlay(path) {
        if (this.audio.paused) {
          this.audio.src = path;
          this.audio.play();
        } else {
          this.audio.stop();
          this.audio.src = path;
          this.audio.play();
        }
      },
      reflashBottom(data) {
        //console.log(data)
        let arr = []
        if (this.messageList.length) {
          arr = this.messageList.filter(item => {
            return item.isDeleted == true
          })
        }
        let leht = this.messageList.length - arr.length
        if (leht > 4)
          this.listbottom = data + 77
        else
          this.listbottom = 77
      },
      handleRoute(id) {
        if (this.conversation.type == 'C2C')
          return
        console.log(id)
        if (this.conversation.type != 'C2C') {
          const url = `../../message/TUI-Chat/chat?conversationID=C2C${id}`;
          uni.redirectTo({
            url
          });
        }

      },
      getToAccount() {
        if (!this.conversation || !this.conversation.conversationID) {
          return '';
        }

        switch (this.conversation.type) {
          case 'C2C':
            return this.conversation.conversationID.replace('C2C', '');

          case 'GROUP':
            return this.conversation.conversationID.replace('GROUP', '');

          default:
            return this.conversation.conversationID;
        }
      },
      sendTextMessage() {
        //console.log(this.conversation.groupId+"gggg")
        const to = this.getToAccount();
        const text = "撤回一条消息";
        //console.log(text)
        //console.log(this.conversation.type)
        const message = uni.$TUIKit.createTextMessage({
          to,
          conversationType: this.conversation.type,
          payload: {
            text: text
          }
        });
        // this.setData({
        //   inputText: '',
        //   sendMessageBtn: false
        // });
        this.$sendTIMMessage(message);
      },
      $sendTIMMessage(message) {
        //console.log(message)
        this.$emit('sendMessage', {
          detail: {
            message
          }
        });
        uni.$TUIKit.sendMessage(message).catch((error) => {
          uni.showToast({
            title: message,
            icon: 'none'
          });
        });
        // this.setData({
        // 	displayFlag: ''
        // });
      },
      dateFormatz(time) {
        let date = new Date(time);
        let year = date.getFullYear();
        // 在日期格式中，月份是从0开始的，因此要加0，使用三元表达式在小于10的前面加0，以达到格式统一  如 09:11:05
        let month = date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1;
        let day = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        let hours = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
        let minutes = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
        let seconds = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
        // 拼接
        return year + "-" + month + "-" + day + " " + hours + ":" + minutes + ":" + seconds;
        // console.log(year + "-" + month + "-" + day + " " + hours + ":" + minutes + ":" + seconds);
        // return "ddddd";
      },

      handleLongPress(item, index) {
        this.setData({
          messageID: index,
          Show: true,
          selectedMessage: item

        });
      },
      revokeMessage() {
        uni.$TUIKit.revokeMessage(this.selectedMessage)
          .then((imResponse) => {
            this.setData({
              resendMessage: imResponse.data.message,
            });
            this.detetehistory_re(this.selectedMessage)
            // this.updateMessageByID(imResponse.data.message.ID);
            // if (imResponse.data.message.from === app.globalData.userInfo.userID) {
            //   this.setData({
            //     showName: '你',
            //     isRevoke: true,
            //     isRewrite: true,
            //   });
            // }
            // 消息撤回成功
          })
          .catch((imError) => {
            uni.showToast({
                title: '超过2分钟消息不支持撤回',
                duration: 800,
                icon: 'none',
              }),
              this.setData({
                Show: false,
              });
            // 消息撤回失败
            console.warn('revokeMessage error:', imError);
          });
      },
      detetehistory_re(message) {
        let msgID = ''
        if (message.ID != undefined)
          msgID = message.ID
        //messageList
        var msgid = message.historyid
        //var imid = message.ID
        let msgids = msgID.split('-')
        //console.log(msgids.length)
        //console.log('-----9999------')
        //console.log(event.detail.message.ID)
        let imid = 'noimid'
        if (msgids.length == 4)
          imid = msgids[1] + '-' + msgids[2]
        //console.log(imid)
        del_im_msg({
          msgid,
          imid
        }).then(data => {
          let messagetmp = this.messageList.filter(item => {
            return item.ID == message.ID
          });
          //console.log(messagetmp)
          if (messagetmp.length == 1) {
            messagetmp[0].isDeleted = true
            // this.iffirstload=true
            //this.getMessageList(this.conversation);
            //这一步也许是必须的
            this.messageList = [...[], ...this.messageList];
            //this.loadMessageshistory(this.conversation);
          }

          this.sendTextMessage();
          uni.showToast({
            title: '撤回成功!',
            duration: 800,
            icon: 'none',
          });
          let that = this
          setTimeout(
            function() {

              that.scrollToButtom()

            }, 900);

        })
      },
      detetehistory(message) {
        let msgID = ''
        if (message.ID != undefined)
          msgID = message.ID


        //messageList
        var msgid = message.historyid
        let msgids = msgID.split('-')
        //console.log(msgids.length)
        //console.log(msgid)
        //console.log('-----9999------')
        // console.log(event.detail.message.ID)
        let imid = 'noimid'
        if (msgids.length == 4)
          imid = msgids[1] + '-' + msgids[2]
        //console.log(imid)


        del_im_msg({
          msgid,
          imid
        }).then(data => {
          // //console.log(data)
          //this.messageList.pop(message);
          let messagetmp = this.messageList.filter(item => {
            return item.ID == message.ID
          });
          //console.log(messagetmp)
          if (messagetmp.length == 1) {
            messagetmp[0].isDeleted = true
            // this.iffirstload=true
            //this.getMessageList(this.conversation);
            //这一步也许是必须的
            this.messageList = [...[], ...this.messageList];
            // this.loadMessageshistory(this.conversation);
          }

          uni.showToast({
            title: '删除成功!',
            duration: 800,
            icon: 'none',
          });
          let that = this
          // setTimeout(
          // function() {

          //     that.scrollToButtom()

          // },900);

        })
      },
      // 删除单条消息
      deleteMessage() {
        if (this.selectedMessage.id.indexOf('GPT') != -1) {
          this.messageList = this.messageList.filter(item => item.id != this.selectedMessage.id)
        } else {
          chatGPT_deleteHistory({
            newsid: this.selectedMessage.id
          }).then(res => {
            this.messageList = this.messageList.filter(item => item.id != this.selectedMessage.id)
          })
        }
        // if (this.selectedMessage.isdelete == 1) {
        // 	this.detetehistory(this.selectedMessage)
        // } else {
        // 	uni.$TUIKit.deleteMessage([this.selectedMessage])
        // 		.then((imResponse) => {
        // 			this.detetehistory(this.selectedMessage)
        // 			//console.log("it's right")
        // 		})
        // 		.catch(() => {
        // 			uni.showToast({
        // 				title: '删除失败!',
        // 				duration: 800,
        // 				icon: 'error',
        // 			});
        // 		});

        // }

      },
      copyMessage() {
        // this.scrollToButtom(true)
        let that = this;
        //console.log(that.selectedMessage);
        uni.showModal({
          title: '提示',
          content: '确认复制该消息?',
          success: function(res) {
            if (res.confirm) {
              uni.setClipboardData({
                data: that.selectedMessage.msg.output,
                success() {
                  uni.getClipboardData({
                    success(res) {
                      //logger.log(`| TUI-chat | message-list | copyMessage: ${res.data} `);
                      // //console.log(`| TUI-chat | message-list | copyMessage: ${res.data} `)
                    },
                  });
                }
              });

            }
          }
        })
      },
      // 关闭弹窗
      handleEditToggleAvatar() {
        this.setData({
          Show: false,
        });
      },
      refresh() {
        console.log('refresh');
        this.setData({
          triggered: true
        });
        if (this.isCompleted) {

          setTimeout(() => {
            this.setData({
              triggered: false
            });
          }, 2000);
          return;
        }

        this.getMessageList(this.conversation);
        setTimeout(() => {
          this.setData({
            triggered: false
          });
        }, 2000);
      },
      ShowNotice() {
        if (this.userInfo.userid == this.conversation.groupProfile.ownerID) {
          uni.navigateTo({
            url: "/message/TUI-Group/group-notice/group-notice?groupProfile=" + JSON.stringify(this
              .conversation.groupProfile)
          });
        }
        //console.log(this.conversation.groupProfile.ownerID)
      },
      // 获取AI3.5版本的历史记录
      loadMessageshistory_new(conversation) {
        const that = this;
        // 临时处理首次调用历史记录接口不返回欢迎词问题
        chatGPT_historys().then(res => {
          if (!res) {
            // console.log('历史记录为空');
            that.loadMessageshistory_new()
          } else {
            // console.log('历史记录变量类型：', Object.prototype.toString.call([res])=='[object Array]');
            // 判断接口返回数据类型，如果是对象则统一封装成数组
            let isObject = Object.prototype.toString.call(res) == '[object Object]'
            if (isObject) {
              res = [res]
            }

            let messageList = []
            res.reverse().forEach(item => {
              let historyitem = {
                avataUrl: "",
                cTime: "",
                name: "",
                self: 0,
                text: "",
				msg: {},
                userid: "",
                type: "GPTTextElem",
                id: ""
              }
              historyitem.name = item.msg[0].name
              historyitem.avataUrl = item.msg[0].avataUrl
              historyitem.cTime = item.msg[0].cTime
              historyitem.self = item.msg[0].self
              historyitem.id = item._id
              // console.log('替换结果：', item.text.replace(/\$\{name\}/g, "RDR AI 鱼子曰"));
			  let text = ''
			  if(item.msg[0].text){
			  	text = item.msg[0].text.replace(/\$\{name\}/g, "RDR AI 鱼子曰")
			  }
			  historyitem.msg = {
			  	output: text,
			  	isEnd: false,
			  	speed: 60,
			  	singleBack: false,
			  	sleep: 0,
			  	type: 'normal',
			  	backSpeed: 40,
			  	sentencePause: false
			  }
              if (item.msg[0].type == 'voice') {
                historyitem.type = 'TIMSoundElem'
                historyitem.time = item.msg[0].time
              }
              if (parseInt(item.self) == 1) {
                // historyitem.flow = "out";
                historyitem.avataUrl = this.avatar
              } else {
                // historyitem.flow = "in";
              }
              messageList.unshift(historyitem);
            })
            this.messageList = []
            that.messageList = [...messageList, ...this.messageList];
            console.log('messageList:', this.messageList);
            that.isCompleted = true
          }
        })
      },
      getMessageList(conversation) {
        // console.log("conversation---", this.upgrade)
        //console.log(conversation)
        var messageparam = {
          conversationID: conversation.conversationID,
          nextReqMessageID: this.nextReqMessageID,
          count: 15
        };
        if (this.nextReqMessageID == '') {
          messageparam = {
            conversationID: conversation.conversationID,
            count: 15
          };
        }
        if (!this.isCompleted && !this.isIMCompleted) {
          uni.$TUIKit
            .getMessageList(messageparam)
            .then(res => {
              const {
                messageList
              } = res.data; // 消息列表。

              // console.log("messageList", messageList);
              // if(messageList.length==0){
              //   this.refresh();
              //   setTimeout(()=>{
              //     this.scrollToButtom()
              //   },2000);
              // }
              const date = new Date();
              //date.setHours(date.getHours());
              var lasttime = date.getTime();
              //console.log(res.data)
              if (this.lasttime != '')
                lasttime = this.lasttime
              var Noticehidden = false
              for (let index = 0; index < messageList.length; index++) {
                let datetime1 = messageList[index].time * 1000;
                lasttime = lasttime < datetime1 ? lasttime : datetime1;

                if (datetime1 != '' && datetime1 != undefined) {
                  messageList[index].time_a = this.dateFormatz(datetime1);
                } else {
                  messageList[index].time_a = '刚刚';
                }
              }
              // if (conversation.lastMessage.type == 'TIMGroupTipElem') {
              // 	//console.log(conversation)
              // 	if (conversation.lastMessage.payload.operationType == 6) {
              // 		if (uni.getStorageSync(conversation.conversationID) == conversation.lastMessage
              // 			.lastTime) {
              // 			//this.$emit("CloseNotice")
              // 		} else {
              // 			//wx.setStorageSync(conversation.conversationID, conversation.lastMessage.lastTime);
              // 			this.$emit("ShowNotice")
              // 		}
              // 	}

              // }
              this.nextReqMessageID = res.data.nextReqMessageID;

              // 用于续拉，分页续拉时需传入该字段。
              //this.isCompleted = res.data.isCompleted; // 表示是否已经拉完所有消息。
              //this.messageList = [...messageList, ...this.messageList];
              // this.lasttime = lasttime-parseInt(450000) ;
              this.lasttime = lasttime - parseInt(450000);
              if (res.data.isCompleted) {
                //console.log("time show")
                //console.log(lasttime)

                this.isIMCompleted = res.data.isCompleted

                //console.log(this.dateFormatz(this.lasttime))
                var that = this
                setTimeout(
                  function() {
                    if (conversation.groupId != 0 && (!that.iffirstload || (that.iffirstload &&
                        messageList.length == 0))) {
                      that.loadMessageshistory_new(conversation);
                      that.$handleMessageRender([], messageList);
                    }
                    that.iffirstload = false
                  }, 1500);

                //console.log(ftime)
                //console.log(this.messageList.length)
              }

              this.$handleMessageRender(this.messageList, messageList);
            });
        } else if (!this.isCompleted && this.isIMCompleted) {
          const date = new Date();
          //date.setHours(date.getHours());
          var lasttime = date.getTime();

          if (this.lasttime != '')
            lasttime = this.lasttime
          // this.lasttime = lasttime-450000;
          this.lasttime = lasttime - 450000;
          //console.log("time show")
          //console.log(lasttime)

          //console.log(this.dateFormatz(this.lasttime))
          var that = this
          setTimeout(
            function() {
              if (conversation.groupId != 0) {
                that.loadMessageshistory_new(conversation);
                if (that.iffirstload) {
                  setTimeout(
                    function() {
                      that.scrollToButtom()
                    }, 500);
                }
              }
              that.iffirstload = false
            }, 1500);

          this.$handleMessageRender(this.messageList, []);
        }
      },

      // 自己的消息上屏
      updateMessageList(msg) {
        if (msg.payload != undefined && msg.payload.data == 'aac') {
          let userInfo = uni.getStorageSync('userInfo')
          msg.avataUrl = userInfo.avatar
          msg.self = 1;
        }
        if (msg.newsid) {
          let lastIndex = this.messageList.length - 1
          this.messageList[lastIndex].id = msg.newsid
        }
		// 打字机效果
		let that = this
        this.messageList = [...this.messageList, msg];
		if(msg.self==0){
			let lastIndex = this.messageList.length - 1
			// console.log('length:', lastIndex);
			new EasyTyper(this.messageList[lastIndex].msg, msg.text, (instance)=>{
				// 输出完毕，可以继续发送问题
				EventBus.$emit('allowSend', true)
			}, (output,instance)=>{
				that.scrollToButtom(true)
			})
		}
        // console.log('消息列表：', this.messageList);
        this.$nextTick(() => this.scrollToButtom());
      },

      // 消息已读更新
      $onMessageReadByPeer() {
        //console.log(this.messageList)
        this.setData({
          messageList: this.messageList
        });
      },
      scrollToButtom(nonAuto) {
        // console.log('nonAuto:', nonAuto);
		let that = this
        let conversationID = this.conversation.conversationID;
        if (nonAuto) {
          this.scrollTop = this.scrollTop + 1
        } else {
          const query = uni.createSelectorQuery().in(this);
          let nodesRef = query.select('#message-scroll');
          nodesRef
            .boundingClientRect(res => {
              this.$nextTick(() => {
				setTimeout(()=>{
					// 确保dom渲染完成
					// console.log('高度：', res.height)
					//进入页面滚动到底部
					that.scrollTop = res.height + 308;
				},0)
              });
            })
            .exec();
        }

        // uni.$TUIKit
        // 	.setMessageRead({
        // 		conversationID
        // 	})
        // 	.then(() => {
        // 		//logger.log('TUI-chat | setMessageRead  | ok');
        // 	});
      },
      // 收到的消息
      $onMessageReceived(value) {
        // 若需修改消息，需将内存的消息复制一份，不能直接更改消息，防止修复内存消息，导致其他消息监听处发生消息错误
        const event = value;
        const list = [];
        event.data.forEach(item => {
          if (item.conversationID === this.conversation.conversationID) {
            list.push(Object.assign(item));
          }
        });
        if (this.messageList.length == 0 && list.length > 0)
          this.nextReqMessageID = list[0].ID;
        //console.log(list)
        this.messageList = this.messageList.concat(list);
        this.scrollToButtom();
      },

      // 历史消息渲染
      $handleMessageRender(messageList, messageList2) {
        this.messageList = [...messageList2, ...messageList];
        if (messageList.length == 0) {

          var that = this

          setTimeout(
            function() {

              that.scrollToButtom()

            }, 500);
          // this.$nextTick(() => {
          // 	//进入页面滚动到底部
          //      //console.log(9999)
          // 	this.scrollTop = 9999;
          // });
        }
      }
    }
  };
</script>
<style>
  @import './index.css';
</style>