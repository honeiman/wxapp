<template>


	<scroll-view class="message-list-container" :style="{bottom: listbottom+'px'}" scroll-y="true" scroll-x="false"
		:scroll-into-view="scrollView" :refresher-enabled="true" @refresherrefresh="refresh" :scroll-top="scrollTop"
		:refresher-triggered="triggered">

		<view id="message-scroll" style="width:100%;padding:30px 0;">
			<view class="no-message" v-if="isCompleted">没有更多啦</view>

			<view v-for="item in messageList" :key="item.ID" class="t-message">
				<view class="time-pop-mask">
					<!-- v-if="showMessageTime" -->
					<view class="showmessagetime">
						<text class="time"
							v-if="!item.isDeleted && !item.isRevoked && item.time_a!=undefined">{{item.time_a}} </text>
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
					<jobMessage   v-if="!isJobInfo(item)" :job="item"></jobMessage>
					<liveMessage  v-if="!isLiveInfo(item)" :live="item" :conversation='conversation'></liveMessage>
					<view class="t-message-item" v-show="!(!isJobInfo(item) || !isLiveInfo(item) )"
						v-if="!item.isDeleted && !item.isRevoked" @tap="handleEditToggleAvatar">
						<view v-if="Show" style="width: 100%;" @tap="handleEditToggleAvatar">
							<view class="label-pop" v-if="messageID === item.ID"
								:class="item.flow === 'out' ? 'label-self-body' : 'label-recieve-body'">
								<view class="label-pop-mask">
									<view class="copymessage"
										v-if="item.type === 'TIMTextElem'|| item.type === 'TIMFaceElem'"
										@tap="copyMessage"> <text>复制｜</text>
									</view>
									<view class="deletemessage" @tap="deleteMessage"> <text> 删除</text>
									</view>
									<view class="revokemessage" v-if="item.flow === 'out'" @tap="revokeMessage"><text>
											｜撤回</text>
									</view>
								</view>
							</view>
						</view>
						<TUI-TipMessage v-if="item.type === 'TIMGroupTipElem'" :message="item"></TUI-TipMessage>
						<view
							v-if="item.type === 'TIMTextElem' || item.type === 'TIMImageElem' || item.type === 'TIMVideoFileElem' || item.type === 'TIMSoundElem' || item.type === 'TIMCustomElem' || item.type === 'TIMFaceElem' || item.type === 'TIMFileElem'"
							:class="item.flow === 'out' ? 't-self-message' : 't-recieve-message'">

							<image @click="handleRoute(item.from)" class="t-message-avatar" v-if="item.flow === 'in'"
								:src="item.avatar || 'https://sdk-web-1252463788.cos.ap-hongkong.myqcloud.com/component/TUIKit/assets/avatar_21.png'">
							</image>
							<view class="read-receipts"
								v-if="conversation.type === 'C2C' && item.flow === 'out'  && item.payload.text!='撤回一条消息'">
								<view v-if="item.isPeerRead">已读</view>
								<view v-else>未读</view>
							</view>

							<!-- <view class="read-receipts" v-if="conversation.type === 'GROUP' && item.flow === 'out' ">

              	<view>{{item.nick}}</view>
              </view> -->
							<view :class="item.flow === 'out'?'t-self-message-body':'t-recieve-message-body'"
								@longpress="handleLongPress(item)">
								<TUI-TextMessage v-if="item.type === 'TIMTextElem'" :message="item"
									:isMine="item.flow === 'out'"></TUI-TextMessage>
								<TUI-ImageMessage v-if="item.type === 'TIMImageElem'" :message="item"
									:isMine="item.flow === 'out'"></TUI-ImageMessage>
								<TUI-VideoMessage v-if="item.type === 'TIMVideoFileElem'" :message="item"
									:isMine="item.flow === 'out'"></TUI-VideoMessage>
								<TUI-AudioMessage v-if="item.type === 'TIMSoundElem'" :message="item"
									:isMine="item.flow === 'out'"></TUI-AudioMessage>
								<TUI-CustomMessage v-if="item.type === 'TIMCustomElem'" :message="item"
									:isMine="item.flow === 'out'" @setAudioPlay="setAudioPlay"></TUI-CustomMessage>
								<TUI-FaceMessage v-if="item.type === 'TIMFaceElem'" :message="item"
									:isMine="item.flow === 'out'"></TUI-FaceMessage>
								<TUI-FileMessage v-if="item.type === 'TIMFileElem'" :message="item"
									:isMine="item.flow === 'out'"></TUI-FileMessage>
							</view>
							<!--     <view class="read-receipts" v-if="conversation.type === 'GROUP' && item.flow === 'in'">

              	<view>{{item.nick}}</view>
              </view> -->
							<image class="t-message-avatar" v-if="item.flow === 'out'"
								:src="item.avatar || 'https://sdk-web-1252463788.cos.ap-hongkong.myqcloud.com/component/TUIKit/assets/avatar_21.png'">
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
		del_im_msg
	} from '@/api/im';
  import {
    EventBus
  } from '@/utils/event-bus.js'
  import {
    //获取他的主页信息
    get_person_personInfo
  } from '@/api/user'
	import TUITextMessage from '../message-elements/text-message/index';
	import TUIImageMessage from '../message-elements/image-message/index';
	import TUIVideoMessage from '../message-elements/video-message/index';
	import TUIAudioMessage from '../message-elements/audio-message/index';
	import TUICustomMessage from '../message-elements/custom-message/index';
	import TUITipMessage from '../message-elements/tip-message/index';
	import TUISystemMessage from '../message-elements/system-message/index';
	import TUIFaceMessage from '../message-elements/face-message/index';
	import TUIFileMessage from '../message-elements/file-message/index';
	import jobMessage from "../message-elements/job-message/job-message.vue"
	import liveMessage from "../message-elements/live-message/live-message.vue"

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
				avatar: '',
				userID: '',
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
			jobInfo: {
				type: Object,
				default: () => {}
			},
			sendMessageFlag: {
				type: Boolean,
				default: () => {}
			}
		},
		watch: {
			conversation: {
				handler: function(newVal) {
					console.log('监听到conversation变化:', newVal);
					if (!newVal || !newVal.conversationID || this.groupId || (newVal.groupId == 0 && newVal.type && newVal.type.indexOf('SYSTEM') == -1)){
            return;
          }
					console.log("conversation", newVal);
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
			},
			jobInfo: {
				handler: function(newVal) {
					if (newVal.status) {
						if (this.sendMessageFlag)
							this.sendJobInfo(newVal)();
					}
				},
				immediate: true,
				deep: true
			}
		},
		beforeMount() {
      // 初始化音频播放实例，由子组件来调用该实例播放声音。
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
			uni.$TUIKit.getMyProfile().then(res => {
				//console.log("mounted")
				//console.log(res)
				this.avatar = res.data.avatar;
				this.userID = res.data.userID;
			});
			uni.$TUIKit.on(uni.$TUIKitEvent.MESSAGE_RECEIVED, this.$onMessageReceived, this);
			uni.$TUIKit.on(uni.$TUIKitEvent.MESSAGE_READ_BY_PEER, this.$onMessageReadByPeer, this);
      let that = this
      EventBus.$on('scrollToBottom', function() {
        that.scrollToButtom(true)
      })
    },
		beforeDestroy() {
			// 一定要解除相关的事件绑定
			uni.$TUIKit.off(uni.$TUIKitEvent.MESSAGE_RECEIVED, this.$onMessageReceived);
			this.audio.destroy();
      EventBus.$off('scrollToBottom')
		},
		methods: {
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

				console.log(id)
				if (this.conversation.type != 'C2C') {
					const url = `../../message/TUI-Chat/chat?conversationID=C2C${id}`;
					uni.redirectTo({
						url
					});
				}else if (this.conversation.type == 'C2C'){
          get_person_personInfo({
            personid: id
          }).then(res => {
            res = res || {
              myCardInfo: {
                userRole: 1
              }
            };
            if (res.userCardInfo.isEnterpriseFounder && res.userCardInfo.enterpriseId) {
              this.navToEnterprise(res.userCardInfo);
            } else {
              const pages = getCurrentPages()
              const path = pages[pages.length - 1].$page.fullPath.substring(0, 18)
              if (path == '/person-pages/user') {
                return;
              }
              this.navToUser(res.userCardInfo)

            }
          })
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

			handleLongPress(item) {
				this.setData({
					messageID: item.ID,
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
				console.log('msgids:', msgids)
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
			deleteMessage() {
				// //console.log(this.selectedMessage)

				if (this.selectedMessage.isdelete == 1) {
					this.detetehistory(this.selectedMessage)
				} else {
					uni.$TUIKit.deleteMessage([this.selectedMessage])
						.then((imResponse) => {
							this.detetehistory(this.selectedMessage)
							//console.log("it's right")
						})
						.catch(() => {
							uni.showToast({
								title: '删除失败!',
								duration: 800,
								icon: 'error',
							});
						});

				}

			},
			copyMessage() {

				let that = this;
				//console.log(that.selectedMessage);
				uni.showModal({
					title: '提示',
					content: '确认复制该消息?',
					success: function(res) {
						if (res.confirm) {
							uni.setClipboardData({
								data: that.selectedMessage.payload.text,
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
			loadMessageshistory(conversation) {
				const that = this;
				if (conversation.groupId == undefined) {
					if (this.groupId == undefined || this.groupId == '')
						return
					else
						conversation.groupId = this.groupId
				}
				//  return
				//  //console.log(conversation.groupId);
				//let time = this.lasttime
				var time = this.dateFormatz(this.lasttime);
				console.log(time)
				list_im_group_content_bytime(conversation.groupId, {
					createTime: time
				}).then(data => {
					// //console.log("history")
					var messageList = [];
					//this.messageList = [...messageList, ...this.messageList];
					// console.log(this.messageList)
					var lasttime = '';
					data.items.reverse().forEach(item => {
						//console.log(item)
						let datetime = new Date(item.ctime)
						//console.log(datetime.getTime())
						if (lasttime == '')
							lasttime = datetime.getTime()
						else
							lasttime = lasttime < datetime.getTime() ? lasttime : datetime.getTime();
						this.lasttime = lasttime;
						//console.log(this.lasttime)
						var historyitem = {
							type: "TIMTextElem",
							flow: "out",
							nick: "",
							avatar: "",
							ID: "",
							payload: {
								text: ""
							},
							time_a: "",
							to: "",
							from: "",
							isdelete: 1,
							historyid: 0,
							isPeerRead: 1
						};
						historyitem.historyid = item.id
						historyitem.nick = item.msg.nickName;
						historyitem.avatar = item.msg.avatarUrl;
						if (item.msg.imid == undefined || item.msg.imid == "")
							historyitem.ID = item.id;
						else
							historyitem.ID = item.msg.imid;
						historyitem.time_a = item.time;
						historyitem.to = item.toId;
						historyitem.from = item.msg.fromId;
						if (parseInt(item.self) == 1) {
							historyitem.flow = "out";
							historyitem.avatar = this.avatar

						} else {
							historyitem.flow = "in";

							if (conversation.type === 'C2C') {

								historyitem.avatar = conversation.userProfile.avatar
							}

						}
						if (item.msg.type == "text") {
							historyitem.type = "TIMTextElem";
							historyitem.payload.text = item.msg.content;
						} else if (item.msg.type == "resume") {
							historyitem.type = "TIMCustomElem";
							let resumeUrl = ''
							if (item.msg.filePath == undefined) {
								resumeUrl = item.msg.resumeUrl
							} else {
								resumeUrl = item.msg.filePath
							}
							var extensiontmp = {
								title: item.msg.fileName,
								resumeUrl: resumeUrl
							};
							var str = JSON.stringify(extensiontmp);
							var payload = {
								data: "resume",
								extension: str
							};
							historyitem.payload = payload;
						} else if (item.msg.type == "picture") {
							historyitem.type = "TIMCustomElem";
							var extensiontmp = {
								size: item.msg.size,
								fileUrl: item.msg.path
							};
							var str = JSON.stringify(extensiontmp);
							var payload = {
								data: "image",
								extension: str
							};
							historyitem.payload = payload;
						} else if (item.msg.type == "audio") {
							historyitem.type = "TIMCustomElem";
							var file = {
								duration: item.msg.duration,
								tempFilePath: item.msg.tempFilePath,
								fileSize: item.msg.fileSize,
							};
							var extensiontmp = {
								title: item.msg.size,
								file: file
							};
							var str = JSON.stringify(extensiontmp);
							var payload = {
								data: "aac",
								extension: str
							};
							historyitem.payload = payload;
						} else if (item.msg.type == "document") {
							historyitem.type = "TIMCustomElem";

							var extensiontmp = {
								title: item.msg.name,
								size: item.msg.size,
								fileUrl: item.msg.path
							};
							var str = JSON.stringify(extensiontmp);
							var payload = {
								data: "file",
								extension: str
							};
							historyitem.payload = payload;
						} else if (item.msg.type == "video") {
							historyitem.type = "TIMCustomElem";

							var extensiontmp = {
								title: "k",
								size: 1024,
								fileUrl: item.msg.tempFilePath,
								tmpfileUrl: item.msg.temPath,
							};
							var str = JSON.stringify(extensiontmp);
							var payload = {
								data: "mp4",
								extension: str
							};
							historyitem.payload = payload;
						}
						//console.log(historyitem)
						messageList.unshift(historyitem);

						//this.pushIntoMsgList(item, true);
					})
					// console.log(this.messageList)

					this.messageList = [...messageList, ...this.messageList];
					console.log(this.messageList);

					// this.triggered=false
					if (data.items.length <= 0) {
						this.isCompleted = true;
					}
				});
			},
      //
			getMessageList(conversation) {
				console.log("conversation---")
				console.log(conversation)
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
              //debugger
              let messageList = []; // 消息列表。
              if(conversation.type == '@TIM#SYSTEM'){
                res.data.messageList.map(item=>{
                  if(item._elements[0].content.groupProfile.groupID.length<11){
                    messageList.push(item)
                  }
                })
              }else{
                messageList = res.data.messageList
              }
							console.log("messageList", messageList);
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
							if (conversation.lastMessage.type == 'TIMGroupTipElem') {
								//console.log(conversation)
								if (conversation.lastMessage.payload.operationType == 6) {
									if (uni.getStorageSync(conversation.conversationID) == conversation.lastMessage
										.lastTime) {
										//this.$emit("CloseNotice")
									} else {
										//wx.setStorageSync(conversation.conversationID, conversation.lastMessage.lastTime);
										this.$emit("ShowNotice")
									}
								}

							}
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
										if (conversation.groupId != 0 && (!that.iffirstload || (that.iffirstload && messageList.length == 0))) {
											that.loadMessageshistory(conversation);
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
							if (conversation.groupId != 0 && !that.iffirstload) {
								that.loadMessageshistory(conversation);
							}
							that.iffirstload = false
						}, 1500);

					this.$handleMessageRender(this.messageList, []);
				}
			},

			// 自己的消息上屏
			updateMessageList(msg) {
				console.log("msg.ID",msg)
				//console.log("msg.ID")
				//console.log(msg.ID)
				if (this.messageList.length == 0)
					this.nextReqMessageID = msg.ID;
				const date = new Date();
				//date.setHours(date.getHours());
				var datetime1 = date.getTime();
				if (datetime1 != '' && datetime1 != undefined) {
					msg.time_a = this.dateFormatz(datetime1);
				} else {
					msg.time_a = '刚刚';
				}
				this.messageList = [...this.messageList, msg];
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
        if (nonAuto) {
          console.log('执行了true')
          this.scrollTop = this.scrollTop + 1
        } else {
				const query = uni.createSelectorQuery().in(this);
				let nodesRef = query.select('#message-scroll');
				let conversationID = this.conversation.conversationID;
				nodesRef
					.boundingClientRect(res => {
						this.$nextTick(() => {
              setTimeout(()=>{
              	// 确保dom渲染完成
              	// console.log('高度：', res.height)
              	//进入页面滚动到底部
              	this.scrollTop = res.height + 100;
              },0)
							//console.log(res.height)
							//进入页面滚动到底部
							// this.scrollTop = res.height + 100;
						});
					})
					.exec();

				uni.$TUIKit
					.setMessageRead({
						conversationID
					})
					.then(() => {
						//logger.log('TUI-chat | setMessageRead  | ok');
					});
          }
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
			},
			isLiveInfo(message) {
				if (message.type == "TIMTextElem")
					if (message.payload.text.indexOf("//直播信息:") != -1) {
						return false;
					}
				return true;
			},
			// 判断是否为职位信息
			isJobInfo(message) {
				if (message.type == "TIMTextElem")
					if (message.payload.text.indexOf("//职位信息:") != -1) {
						return false;
					}
				return true;
			},
			// 发送职位信息的消息 只能使用一次
			sendJobInfo(info) {
				let flag = true;
				return () => {
					if (flag) {
						flag = false;
						const jsonStringInfo = JSON.stringify(info);
						// 职位消息
						let messageJob = uni.$TUIKit.createTextMessage({
							to: this.conversation.conversationID.replace("C2C", ""), // 目标用户的 ID
							conversationType: uni.$TUIKitTypes.CONV_C2C, // 字符串常量
							payload: {
								text: `//职位信息:${jsonStringInfo}`
							},
							needReadReceipt: false
						});
						console.log("职位信息实例", messageJob);
						this.$emit('sendJobMessage', {
							detail: {
								message: messageJob
							}
						});
						// 打招呼消息 延迟 500 ms，防止职位消息比打招呼消息后完成
						setTimeout(() => {
							let messageHello = uni.$TUIKit.createTextMessage({
								to: this.conversation.conversationID.replace("C2C", ""), // 目标用户的 ID
								conversationType: uni.$TUIKitTypes.CONV_C2C, // 字符串常量
								payload: {
									text: `您好，请问${info.title}职位可以进一步沟通吗？`
								},
								needReadReceipt: false
							});
							console.log("打招呼信息实例", messageHello);
							this.$emit('sendMessage', {
								detail: {
									message: messageHello
								}
							});
						}, 1500);
					}
				}
			},
      // // 发送主页信息的消息 只能使用一次
      // sendPageInfo(info) {
      // 	let flag = true;
      // 	return () => {
      // 		if (flag) {
      // 			flag = false;
      // 			const jsonStringInfo = JSON.stringify(info);
      // 			// 职位消息
      // 			let messagePage = uni.$TUIKit.createTextMessage({
      // 				to: this.conversation.conversationID.replace("C2C", ""), // 目标用户的 ID
      // 				conversationType: uni.$TUIKitTypes.CONV_C2C, // 字符串常量
      // 				payload: {
      // 					text: `//主页信息:${jsonStringInfo}`
      // 				},
      // 				needReadReceipt: false
      // 			});

      //       //主页信息和job信息都是有前缀的字符串,用法一致
      // 			this.$emit('sendJobMessage', {
      // 				detail: {
      // 					message: messagePage
      // 				}
      // 			});
      // 		}
      // 	}
      // }
		}
	};
</script>
<style>
	@import './index.css';
</style>
