<template>
  <view class="message-list">
    <block v-for="(it,i) of messagesList" :key="i">
      <view class="uni-swipe-action" v-if="it.isdelete!=true">
        <view :class="it.isPinned === true?'uni-swipe-action__containerpin':'uni-swipe-action__container'"
          @touchstart="touchStart" @touchmove="touchMove" @touchend="touchEnd" @touchcancel="touchEnd"
          :style="{'transform':messageIndex == i ? transformX : 'translateX(0px)','-webkit-transform':messageIndex == i ? transformX : 'translateX(0px)'}"
          :data-index="i" :data-disabled="it.disabled">
          <view class="uni-swipe-action__content ">
            <view class="item" :style="it.isPinned === true?'background-color: #F8F8FF;':'background-color: #FFFFFF;'">

              <block>
                <view @click="navTo(it.jcitem,it.conversationID,it.type)" class="item-left">
                  <avator-group :avator="setConversationAvatarHandler(it)"></avator-group>
                </view>
                <view class="item-middle" @click="handleRoute(it.conversationID, it.type)">
                  <text class="title">{{getConversationName(it)}}</text>
                  <view class="message">
                    <view v-for="(item, index) in it.lastMessage.mt_messageForShow" :key="index"
                      class="message-body-span">
                      <span class="message-body-span-text" v-if="item.name === 'span'">{{ item.text }}</span>
                      <image v-if="item.name === 'img'" class="emoji-icon" :src="item.src">
                      </image>
                    </view>
                  </view>
                </view>
                <view class="item-right">
                  <view class="mark" v-if="it.unreadCount !== 0">{{it.unreadCount}}</view>
                  <view class="time">{{it.lastMessage.timeago}}</view>
                </view>
              </block>
            </view>
          </view>
          <view class="uni-swipe-action__btn-group" :id="elId">
            <div v-for="(item,index) in options" :key="index" class="uni-swipe-action--btn"
              :style="{backgroundColor: item.style && item.style.backgroundColor ? item.style.backgroundColor : '#C7C6CD',color: item.style && item.style.color ? item.style.color : '#FFFFFF',fontSize: item.style && item.style.fontSize ? item.style.fontSize : '28upx'}"
              @click="bindClickBtn(item,it)">
              {{getpinName(item.text,it) }}
            </div>
          </view>
        </view>
      </view>
    </block>
  </view>
</template>

<script>
  import avatorGroup from "./avator-group.vue"
  import {
    caculateTimeago
  } from '../../base/common';
  import {
    parseText_2
  } from '../../base/message-facade';
  import {
    //获取他的主页信息
    get_person_personInfo
  } from '@/api/user'
  import {
    del_im_group,
    create_im_group,
  } from '@/api/im';
  export default {
    name: 'swipe-action',
    props: {
      options: Array,
      messagesList: Array,
      // source: {
      // 	type: String,
      // 	default: ""
      // }
    },
    components: {
      avatorGroup
    },
    data() {
      const elId = `Uni_${Math.ceil(Math.random() * 10e5).toString(36)}`
      return {
        elId: elId,
        transformX: 'translateX(0px)',
        messageIndex: -1,
        msgList: [], // 接收会话列表
      }
    },
    // watch: {
    // 	messagesList: {
    // 		handler:function(newVal){
    // 			console.log("消息列表：", newVal);
    // 			let chatGPT_Msg = {
    // 				conversationID: "C2C62d4c98bdae9a9dfed1a13c8",
    // 				isPinned: true,
    // 				lastMessage:{
    // 					timeago: ""
    // 				},
    // 				type: "ChatGPT",
    // 				unreadCount: 0,
    // 				userProfile: {
    // 					nick: "RDR AI 鱼子曰",
    // 					avatar: "https://qiniu.chinardr.net/avatar_m_62d4c98bdae9a9dfed1a13c8_20230224133108.jpg"
    // 				}
    // 			}
    // 			this.msgList = newVal
    // 			// this.msgList.unshift(chatGPT_Msg)
    // 		}
    // 	}
    // },
    created() {
      this.direction = ''
      this.startX = 0
      this.startY = 0
      this.btnGroupWidth = 0
      this.isMoving = false
    },
    // #ifdef H5
    // mounted() {
    // 	this.getSize()
    // },
    // #endif
    mounted() {
      uni.showLoading({
        title: '加载中'
      });
      setTimeout(() => {
        this.getSize()
      }, 1200);
    },

    methods: {
      getConversationName(conversation) {
        if (conversation.type === '@TIM#SYSTEM') {
          return '系统通知';
        }
        if (conversation.type === 'ChatGPT') {
          return 'RDR AI 鱼子曰'
        }
        //console.log(conversation)
        if (conversation.type === 'C2C') {
          return conversation.userProfile.nick || conversation.userProfile.userID;
        }

        if (conversation.type === 'GROUP') {
          let grouptype = ""
          if (conversation.groupProfile.type == "Private") {
            grouptype = '好友群'
          } else if (conversation.groupProfile.type == "Public") {
            grouptype = '专属群'
          } else if (conversation.groupProfile.type == "ChatRoom") {
            grouptype = '会议群'
          }
          return conversation.groupProfile.name + "（" + grouptype + "）" || conversation.groupProfile.groupID;
        }
      },
      setConversationAvatarHandler(conversation) {
        if (conversation.type === '@TIM#SYSTEM') {
          return 'https://web.sdk.qcloud.com/component/TUIKit/assets/system.png';
        }

        // if (conversation.type === 'ChatGPT'){
        // 	return 'https://qiniu.chinardr.net/avatar_m_62d4c98bdae9a9dfed1a13c8_20230224133108.jpg'
        // }
        if (conversation.type === 'C2C' || conversation.type === 'ChatGPT') {
          return conversation.userProfile.avatar ||
            'https://sdk-web-1252463788.cos.ap-hongkong.myqcloud.com/component/TUIKit/assets/avatar_21.png';
        }
        if (conversation.type === 'GROUP') {
          //conversation.groupProfile.avatar ||
          return 'https://sdk-web-1252463788.cos.ap-hongkong.myqcloud.com/component/TUIKit/assets/avatar_21.png';
        }
      },
      // 跳转到聊天页
      handleRoute(id, type) {
        // chatGPTv2_setUserEdition({
        // 	userEdition: false
        // })
        // console.log(id)
        let url
        if (type == 'ChatGPT') {
          url = `/message/ChatGPT/ChatGPT?conversationID=C2C633678018a37d20bcd415110&upgrade=true`;
          uni.navigateTo({
            url
          });
          // url = `/message/ChatGPT/ChatGPT?conversationID=C2C633678018a37d20bcd415110`;
          // uni.navigateTo({
          // 	url
          // });
        } else {
          url = `../../message/TUI-Chat/chat?conversationID=${id}`;
          uni.navigateTo({
            url
          });
        }
      },
      // 点击头像跳转
      navTo(item, conversationID, type) {
        // //console.log(item)
        // AI会话点击头像不跳转
        if (type == 'ChatGPT') return
        var that = this;
        // if(item==undefined)
        if (1 == 1) {
          if (conversationID.indexOf("GROUP") > -1 || conversationID.indexOf("SYSTEM") > -1) {
            return
          }
          let personid = conversationID.replace("C2C", "");
          get_person_personInfo({
            personid
          }).then(res => {
            //console.log(res)
            res = res || {
              myCardInfo: {
                userRole: 1
              }
            };
            // const {
            //   myCardInfo: {
            //     userRole
            //   }
            // } = res;
            if (res.userCardInfo.isEnterpriseFounder && res.userCardInfo.enterpriseId) {
              //console.log(res.userCardInfo)
              that.navToEnterprise(res.userCardInfo);
            } else {
              const pages = getCurrentPages()
              const path = pages[pages.length - 1].$page.fullPath.substring(0, 18)
              if (path == '/person-pages/user') {
                return;
              }
              that.navToUser(res.userCardInfo)

            }
            //return userCardInfo
          })
          return
        }
        // if(item.isEnterpriseFounder && item.enterpriseId){
        //   that.navToEnterprise(item);
        // }
        // else{
        //   const pages = getCurrentPages()
        //   const path = pages[pages.length-1].$page.fullPath.substring(0,18)
        //   if(path == '/person-pages/user') {
        //     return;
        //   }
        //   that.navToUser(item)

        // }
      },
      toMessageDetail(i, type) {
        if (type == 2) {
          //console.log('进入到聊天界面'+i)
          uni.navigateTo({
            url: "../message_info/message_info"
          })
        } else if (type == 1) {
          //console.log('进入系统消息界面'+i)
        }
      },
      getSize() {
        this.btnGroupWidth = 125
        //console.log(this.elId)
        uni.createSelectorQuery().in(this).select(`#${this.elId}`).boundingClientRect().exec((ret) => {
          // console.log(ret[0].width)
          if (ret[0] != null) {
            this.btnGroupWidth = ret[0].width;
            //console.log(ret[0].width)
          }

          uni.hideLoading();
        });
      },
      bindClickBtn(item, conversation) {
        //this.messageIndex = -1;
        //console.log(item.text +'message第'+ conversation.conversationID+ '项');
        if (item.text == '删除') {
          if (conversation.type == 'ChatGPT') {
            this.toast('不允许删除')
            this.messageIndex = -1;
            return
          }
          this.deleteConversation(conversation)
        } else {
          if (conversation.type == 'ChatGPT') {
            this.toast('不允许取消置顶')
            this.messageIndex = -1;
            return
          }
          // uni.createSelectorQuery().in(this).select(`#${this.elId}`).boundingClientRect().exec((ret) => {
          //  //console.log(ret)
          // 	//this.btnGroupWidth = ret[0].width;
          // });
          this.pinConversation(conversation)
        }


      },
      updateTimeAgo(conversation) {
        if (conversation.conversationID) {
          if (conversation.lastMessage.mt_messageForShow.length <= 0) {
            //console.log(conversation.lastMessage.messageForShow)
            let messageForShow = parseText_2(conversation.lastMessage.messageForShow);


            //this.messageForShow =messageForShow
            // conversation.lastMessage.timeago = caculateTimeago(conversation.lastMessage.lastTime * 1000);
            conversation.lastMessage.mt_messageForShow =
              messageForShow; //conversation.lastMessage.messageForShow.slice(0, 15);

          }
        }
        this.$parent.getConversationList();
        this.messageIndex = -1;
        // this.setData({
        // 	conversation,
        //    messageForShow:messageForShow
        // });
      },
      getpinName(text, conversation) {
        // console.log(conversation)
        if (text == "删除") {
          return text;
        }
        if (conversation.isPinned === true) {
          return "消顶";
        } else {
          return "置顶";
        }

      },
      pinConversation(conversation) {
        // console.log(conversation);
        let that = this;

        if (conversation.isPinned === true) {
          uni.$TUIKit.pinConversation({
              conversationID: conversation.conversationID,
              isPinned: false
            })
            .then(() => {

              //that.setPinName(conversation.isPinned);
              that.updateTimeAgo(conversation);
            })
            .catch((imError) => {
              uni.showToast({
                title: '历史会话无法置顶',
                icon: 'none'
              });
              console.warn('pinConversation error:', imError); // 置顶会话失败的相关信息
            });
        } else {
          uni.$TUIKit.pinConversation({
              conversationID: conversation.conversationID,
              isPinned: true
            })
            .then(() => {

              //console.log('pinConversation ok:');
              //that.setPinName(conversation.isPinned);
              that.updateTimeAgo(conversation);
            })
            .catch((imError) => {
              uni.showToast({
                title: '历史会话无法置顶',
                icon: 'none'
              });
              console.warn('pinConversation error:', imError); // 置顶会话失败的相关信息
            });
        }
      },
      detetehistory(item) {
        const body = {
          groupid: item.groupId,
          conversationID: item.conversationID
        }
        // console.log(body)

        return del_im_group(body).then(res => {
          //  //console.log(item)
          this.messageIndex = -1;
          // item.isdelete=true
          // item={}
          //this.messagesList.pop(item)
          //   if (body.groupId)
          // this.$emit("removehistory",body.groupId,body.conversationID)
          this.$parent.removehistory(body.groupid, body.conversationID)
          this.messagesList.pop(item)

          uni.$TUIKit.deleteConversation(body.conversationID);
          this.updateTimeAgo(item);



        })
      },
      deleteConversation(conversation) {
        uni.showModal({
          content: '确认删除会话？',
          success: res => {
            if (res.confirm) {
              if (conversation.groupId == undefined && conversation.conversationID.indexOf(
                  "GROUP") == -1) {
                if (conversation.conversationID.indexOf("SYSTEM") != -1) {
                  this.messageIndex = -1;
                  uni.$TUIKit.deleteConversation(conversation.conversationID);
                  this.messagesList.pop(conversation)
                  return
                }
                let conversationID = conversation.conversationID
                let toId = conversation.conversationID.replace("C2C", "");
                let type = 'C2C';
                let groupname = ''
                if (toId) {
                  create_im_group({
                    toId,
                    type,
                    conversationID,
                    groupname
                  }).then(data => {
                    // //console.log(data)

                    conversation.groupId = data.groupId;
                    this.detetehistory(conversation)
                  })
                }
              } else {
                this.detetehistory(conversation)
              }

            }
          }
        });
      },
      touchStart(event) {
        if (event.currentTarget.dataset.disabled === true) {
          return;
        }
        this.startX = event.touches[0].pageX;
        this.startY = event.touches[0].pageY;
      },
      touchMove(event) {
        if (this.direction === 'Y' || event.currentTarget.dataset.disabled === true) {
          this.direction = '';
          return;
        }
        var moveY = event.touches[0].pageY - this.startY,
          moveX = event.touches[0].pageX - this.startX;
        if (!this.isMoving && Math.abs(moveY) > Math.abs(moveX) || Math.abs(moveY) > 100 || Math.abs(moveX) <
          50) { //纵向滑动//参数100与50可调节侧滑灵敏度
          this.direction = 'Y';
          return;
        }
        this.direction = moveX > 0 ? 'right' : 'left';
        this.messageIndex = moveX < 0 ? event.currentTarget.dataset.index : -1;
        this.isMoving = true;
      },
      touchEnd(event) {
        this.isMoving = false;
        if (this.direction !== 'right' && this.direction !== 'left') {
          this.direction = '';
          return;
        }
        if (this.direction == 'right') {
          this.messageIndex = -1;
        }
        this.endMove(event)
      },
      endMove(event) {
        if (this.direction === 'Y' || event.currentTarget.dataset.disabled === true) {
          this.direction = '';
          return;
        }
        if (this.messageIndex !== -1) {
          this.transformX = `translateX(${-this.btnGroupWidth}px)`;
          this.$emit('opened');
        } else {
          this.transformX = 'translateX(0px)';
          this.$emit('closed');
        }
        this.direction = '';
      }
    }
  }
</script>

<style lang="scss">
  .message-body-span {
    display: flex;
    justify-content: center;
    align-items: center;
    /*justify-content: flex-start;*/
    flex-wrap: wrap;
    outline: none;
    font-size: 28rpx;
    color: #333333;
    position: relative;
    max-width: 60vw;
  }

  .message-body-span-text {
    width: 100%;
    display: inline;
    word-wrap: break-word;
    word-break: break-all;
  }

  .message-body-span-image {
    display: inline-block;
    width: 32rpx;
    height: 32rpx;
    margin: 0 4rpx;
  }

  .emoji-icon {
    width: 20px;
    height: 20px;
  }

  .uni-swipe-action {
    width: 100%;
    overflow: hidden;

    &__container {
      background-color: #FFFFFF;
      width: 200%;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      transition: transform 350ms cubic-bezier(.165, .84, .44, 1);
    }

    &__containerpin {
      background-color: #E6E6FA;
      width: 200%;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      transition: transform 350ms cubic-bezier(.165, .84, .44, 1);
    }

    &__content {
      width: 50%;
    }

    &__btn-group {
      display: flex;
      flex-direction: row;
    }

    &--btn {
      padding: 0 32upx;
      color: #FFFFFF;
      background-color: #C7C6CD;
      font-size: 28upx;
      display: inline-flex;
      text-align: center;
      flex-direction: row;
      align-items: center;
    }
  }

  .item {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding: 10upx 16upx;
    background-color: #fff;
    border-bottom: 1px solid rgb(243, 243, 243);

    &.stick {
      background-color: rgba(243, 236, 221, .5);
    }

    .item-left {
      text-align: center;

      .image {
        width: 120upx;
        height: 120upx;
        border-radius: 50upx;
        background-color: #eee;
      }

      .avator {
        width: 120upx;
        height: 120upx;
        text-align: center;
        line-height: 120upx;
        background: #4191ea;
        border-radius: 50%;
        overflow: hidden;

        .iconfont {
          width: 120upx;
          height: 120upx;
          text-align: center;
          line-height: 120upx;
          color: #fff;
          font-size: 40upx;
        }
      }
    }

    .item-middle {
      display: flex;
      flex: 1;
      flex-wrap: wrap;
      flex-direction: row;
      justify-content: flex-start;
      margin-left: 15upx;
      overflow: hidden;

      .title {
        width: 100%;
        color: #000;
        font-family: "微软雅黑";
        font-weight: 400;
        font-size: 30upx;
        height: 60upx;
        line-height: 60upx;
        overflow: hidden;
        /*自动隐藏文字*/
        text-overflow: ellipsis;
        /*文字隐藏后添加省略号*/
        white-space: nowrap;
        /**强制不换行*/
      }

      .message {
        width: 100%;
        font-family: "微软雅黑";
        color: #808080;
        height: 60upx;
        line-height: 40upx;
        font-size: 24upx;
        overflow: hidden;
        /**自动隐藏文字*/
        text-overflow: ellipsis;
        /**文字隐藏后添加省略号*/
        white-space: nowrap;
        /**强制不换行*/


        // max-width: 60vw;
        // line-height: 52rpx;
        // padding: 7rpx 5rpx;
        /* background: #F8F8F8;
        border: 1px solid #D9D9D9;
        border-radius: 2px 10px 10px 10px; */
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        white-space: pre-wrap;
      }
    }

    .item-right {
      overflow: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;

      .time {
        color: #808080;
        font-size: 22upx;
        height: 60upx;
        line-height: 60upx;
      }

      .mark {
        background-color: #f74c31;
        line-height: 35upx;
        text-align: center;
        font-size: 18upx;
        min-width: 35upx;
        min-height: 35upx;
        border-radius: 18upx;
        color: #fff;
      }
    }
  }
</style>
