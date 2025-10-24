<template>
	<!--TODO: 默认图片在 cos 上添加 -->
	<movable-area  v-if="conversation.conversationID" class="t-conversation-item-container">
		<movable-view class="t-conversation-item"  direction="horizontal"  @change="handleTouchMove" damping="100" :x="xScale" inertia out-of-bounds>
			<view class="avatar-box">
				<image class="t-conversation-item-avatar" :src="setConversationAvatar" @error="handleImageError"></image>
				<view class="unread" v-if="conversation.unreadCount !== 0">
					<view class="read-text" v-if="conversation.unreadCount > 99">99+</view>
					<view class="read-text" v-else>{{ conversation.unreadCount }}</view>
				</view>
			</view>
			<view class="t-conversation-item-content">
				<label class="tui-conversation-item-name">{{ conversationName }}</label>
				<view class="tui-conversation-lastMessage"   >




            <view class="text-message">
            	<view v-for="(item, index) in conversation.lastMessage.mt_messageForShow" :key="index" class="message-body-span">
            		<span class="message-body-span-text" v-if="item.name === 'span'">{{ item.text }}</span>
            		<image v-if="item.name === 'img'" class="emoji-icon" :src="item.src"></image>
            	</view>
            </view>



				</view>
			</view>
			<view class="t-conversation-item-info">{{ conversation.lastMessage.timeago }}</view>
     <view class="t-conversation-box">
          <view  class="t-conversation-pinconversation" @tap.stop="pinConversation">{{showPin}}</view>
          <view class="t-conversation-delete" @tap.stop="deleteConversation">删除</view>
     </view>
			<!--    <view class="t-conversation-delete" @tap.stop="deleteConversation">删除</view>-->
		</movable-view>
	</movable-area >
</template>

<script>
import { caculateTimeago } from '../../base/common';
import { parseText_2 } from '../../base/message-facade';
import {
  del_im_group
} from '@/api/im';
export default {
	data() {
		return {
			xScale: 0,
      showPin: '置顶聊天',
      messageForShow:'',
			conversationName: '',
			conversationAvatar: '',
			setConversationAvatar: '',
      //isPinned:false,
      lock:false,
			timeago: ''
		};
	},

	components: {},
	props: {
		conversation: {
			type: Object,
			default: () => {}
		}
	},
	watch: {
		conversation: {
			handler: function(conversation) {
				// 计算时间戳
			    this.getData()

			  },
			immediate: true,
			deep: true
		}
	},

	methods: {
    getData(){
      let conversation = this.conversation
      this.setData({
      	conversationName: this.getConversationName(conversation),
      	setConversationAvatar: this.setConversationAvatarHandler(conversation),
      	// timeago: caculateTimeago(conversation.lastMessage.lastTime * 1000)
      });
      // this.updateTimeAgo(conversation);
      this.setPinName(conversation.isPinned);
    },
    setPinName(isPinned) {
          this.setData({
            showPin: isPinned ? '取消置顶' : '置顶聊天',
          });
     },
		// 先查 remark；无 remark 查 (c2c)nick/(group)name；最后查 (c2c)userID/(group)groupID
		getConversationName(conversation) {
			if (conversation.type === '@TIM#SYSTEM') {
				return '系统通知';
			}
      //console.log(conversation)
			if (conversation.type === 'C2C') {
				return conversation.remark || conversation.userProfile.nick || conversation.userProfile.userID;
			}

			if (conversation.type === 'GROUP') {
				return conversation.groupProfile.name || conversation.groupProfile.groupID;
			}
		},

		setConversationAvatarHandler(conversation) {
			if (conversation.type === '@TIM#SYSTEM') {
				return 'https://web.sdk.qcloud.com/component/TUIKit/assets/system.png';
			}

			if (conversation.type === 'C2C') {
				return conversation.userProfile.avatar || 'https://sdk-web-1252463788.cos.ap-hongkong.myqcloud.com/component/TUIKit/assets/avatar_21.png';
			}

			if (conversation.type === 'GROUP') {
				return conversation.groupProfile.avatar || 'https://qiniu.chinardr.net/static/im/gruopavatar.svg';
			}
		},
    detetehistory(item)
    {
        const body = {
        	groupid:item.groupId,
          conversationID:item.conversationID
        }
        return del_im_group(body).then(res => {
             uni.$TUIKit.deleteConversation(this.conversation.conversationID);
             this.setData({
             	conversation: {},
             	xScale: 0
             });

        })
    },
		deleteConversation() {
			uni.showModal({
				content: '确认删除会话？',
				success: res => {
					if (res.confirm) {
            this.detetehistory(this.conversation)
					}
				}
			});
		},
    // 消息置顶
    pinConversation() {
     //console.log(this.conversation.conversationID);
      let that =this;

      if (this.showPin === '取消置顶') {
        uni.$TUIKit.pinConversation({ conversationID: this.conversation.conversationID, isPinned: false })
          .then(() => {
            that.setData({
              xScale: 0,
              lock:false
            });
            that.setPinName(that.conversation.isPinned);
            that.updateTimeAgo(that.conversation);
          })
          .catch((imError) => {
            console.warn('pinConversation error:', imError); // 置顶会话失败的相关信息
          });
      }
      else
      {
        uni.$TUIKit.pinConversation({ conversationID: that.conversation.conversationID, isPinned: true })
          .then(() => {
            that.setData({
              xScale: 0,
              lock:false
            });
           //console.log('pinConversation ok:');
            that.setPinName(that.conversation.isPinned);
            that.updateTimeAgo(that.conversation);
          })
          .catch((imError) => {
            console.warn('pinConversation error:', imError); // 置顶会话失败的相关信息
          });
      }
    },
		handleTouchMove(e) {
			if (!this.lock) {
				this.last = e.detail.x;
				this.lock = true;
			}
      //console.log("a="+this.xScale+"+"+this.last+"+"+e.detail.x);
			if (this.lock && e.detail.x - this.last < -9) {
				this.setData({
					xScale: -145
				});
       //console.log("a1="+this.xScale+"+"+e.detail.x+"+"+this.last+"-"+(e.detail.x - this.last));
        //console.log("a="+this.xScale+"-"+this.last+this.lock);
				setTimeout(() => {
					this.lock = false;
				}, 2500);
			} else if (this.lock && e.detail.x - this.last > 9) {
				this.setData({
					xScale: 0
				});
         //console.log("a2="+this.xScale+"+"+e.detail.x+"+"+this.last+"-"+(e.detail.x - this.last));

				setTimeout(() => {
					this.lock = false;
				}, 2500);
			}
		},

		updateTimeAgo(conversation) {
			if (conversation.conversationID) {
        if (conversation.lastMessage.mt_messageForShow.length<=0)
        {
            //console.log(conversation.lastMessage.messageForShow)
            let messageForShow = parseText_2(conversation.lastMessage.messageForShow);


            //this.messageForShow =messageForShow
          	// conversation.lastMessage.timeago = caculateTimeago(conversation.lastMessage.lastTime * 1000);
          	conversation.lastMessage.mt_messageForShow = messageForShow;//conversation.lastMessage.messageForShow.slice(0, 15);

        }
			}
			this.setData({
				conversation,
        messageForShow:this.messageForShow
			});
		},

		handleImageError() {
			this.setData({
				setConversationAvatar: 'https://qiniu.chinardr.net/static/im/assets/gruopavatar.svg'
			});
		}
	}
};
</script>
<style>
@import './index.css';
</style>
