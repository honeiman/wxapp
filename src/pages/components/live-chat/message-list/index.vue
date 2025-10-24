<template>
  <scroll-view class="message-list-container" :style="{bottom: listbottom+'px'}" scroll-y="true" scroll-x="false"
    :show-scrollbar="false" :scroll-top="scrollTop">
    <view id="message-scroll" style="max-width: 100%;">
      <view class="t-message">
        <view style="width: 100%;">
          <text class="nickname">系统公告: 微信倡导健康的直播环境。若发布违法、违规、低俗等不良信息，我们将会对违规内容及账号进行封禁处理。</text>
        </view>
        <!-- 消息 -->
        <!-- <view style="color: #fff;">
          微信倡导健康的直播环境。若发布违法、违规、低俗等不良信息，我们将会对违规内容及账号进行封禁处理。
        </view> -->
      </view>
      <view v-for="item in messageList" :key="item.ID" class="t-message">
        <view v-if="item.type === 'TIMTextElem'" class="flex">
          <!-- 昵称 -->
          <!-- <view class="showmessagetime">
            <text class="nickname text-ellipsis">{{item.nick}}: </text> -->
          <TUI-TextMessage v-if="item.type === 'TIMTextElem'" :message="item" :isMine="item.flow === 'out'" :nick='item.nick'>
          </TUI-TextMessage>
          <!-- </view> -->
          <!-- 消息 -->
          <!-- <view :id="item.ID">
            <TUI-TextMessage v-if="item.type === 'TIMTextElem'" :message="item" :isMine="item.flow === 'out'">
            </TUI-TextMessage>
          </view> -->
        </view>
        <!-- 加入直播间提示 -->
        <view v-else-if="item.type === 'TIMGroupTipElem'">
          <TUI-TipMessage :message="item"></TUI-TipMessage>
        </view>
      </view>
    </view>
  </scroll-view>
</template>

<script>
  import TUITextMessage from '../message-elements/text-message/index';
  import TUIImageMessage from '../message-elements/image-message/index';
  import TUITipMessage from '../message-elements/tip-message/index'
  import store from "@/store";
  import {
    mapState
  } from "vuex";
  const {
    state
  } = store
  export default {
    data() {
      return {
        lasttime: '',
        userID: uni.getStorageSync('userid'), // 用户Id
        Show: false,
        listbottom: 77,
        iffirstload: true,
        // 当前会话
        messageList: [],
        // 自己的 ID 用于区分历史消息中，哪部分是自己发出的
        scrollView: '',
        scrollTop: 0,
        triggered: true,
        nextReqMessageID: '',
        messageID: '',
        groupId: '',
        // 下一条消息标志
        isCompleted: false, // 当前会话消息是否已经请求完毕
        isIMCompleted: false,
        // systemNotice: {
        //   nick: '系统公告',
        //   _elements: [{
        //     content: {
        //       text: 'hhhh'
        //     },
        //     type: "TIMTextElem"
        //   }]
        // },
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
      TUITipMessage
    },
    props: {
      liveDate: {
        type: Object,
        default: () => {}
      }
    },
    mounted() {
      // this.getMessageList(this.liveDate)
      uni.$TUIKit.on(uni.$TUIKitEvent.MESSAGE_RECEIVED, this.$onMessageReceived, this);
    },
    destroyed() {
      // 一定要解除相关的事件绑定
      uni.$TUIKit.off(uni.$TUIKitEvent.MESSAGE_RECEIVED, this.$onMessageReceived);
    },
    methods: {
      // 收到的消息
      $onMessageReceived(value) {
        // console.log(value, 'aaaaaa');
        // 若需修改消息，需将内存的消息复制一份，不能直接更改消息，防止修复内存消息，导致其他消息监听处发生消息错误
        const event = value;
        const list = [];
        event.data.forEach(item => {
          if (item.conversationID === `GROUP${this.liveDate.liveId}`) {
            // 过滤主播加入直播群消息
            if (!(item.payload.operationType && item.payload.operationType == 1 && item.payload.operatorID == this
                .userID)) {
              list.push(Object.assign(item));
            }
          }
        });
        if (this.messageList.length == 0 && list.length > 0)
          this.nextReqMessageID = list[0].ID;
        //console.log(list)
        this.messageList = this.messageList.concat(list);
        console.log('直播弹幕：', this.messageList);
        this.scrollToButtom();
      },
      // 自己的消息上屏
      updateMessageList(msg) {
        console.log(msg, 'msg')
        if (this.messageList.length == 0)
          this.nextReqMessageID = msg.ID;
        this.messageList = [...this.messageList, msg];
        this.$nextTick(() => this.scrollToButtom());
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
      refresh() {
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

        // this.getMessageList(this.conversation);
        setTimeout(() => {
          this.setData({
            triggered: false
          });
        }, 2000);
      },
      getMessageList(conversation) {
        console.log(conversation, 'llllll')
        var messageparam = {
          conversationID: `GROUP${conversation.liveId}`,
          nextReqMessageID: this.nextReqMessageID,
        };
        if (this.nextReqMessageID == '') {
          messageparam = {
            conversationID: `GROUP${conversation.liveId}`,
          };
        }
        uni.$TUIKit.getMessageList(messageparam)
          .then(res => {
            const {
              messageList
            } = res.data; // 消息列表。
          }).catch(res => {})
      },
      scrollToButtom() {
        const query = uni.createSelectorQuery().in(this);
        let nodesRef = query.select('#message-scroll');
        let conversationID = this.liveDate.liveId;
        nodesRef
          .boundingClientRect(res => {
            this.$nextTick(() => {
              //console.log(res.height)
              //进入页面滚动到底部
              this.scrollTop = res.height + 100;
            });
          })
          .exec();
      },
      // 历史消息渲染
      $handleMessageRender(messageList, messageList2) {
        this.messageList = [...messageList2, ...messageList];
        if (messageList.length == 0) {

          var that = this

          setTimeout(
            function() {

              that.scrollToButtom()

            }, 900);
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
