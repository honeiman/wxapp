/*
* @Description: ChatGPT对话页
* @Version: 1.0.0
* FJW
*/
<template>
	<view class="container">
		<uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :status-bar="true"
			:title="conversationName">
			<view slot="left">
				<uni-icons type="arrowleft" @tap="goBack" color="#ffffff" size="24"></uni-icons>
			</view>
		</uni-nav-bar>
		<view class="message-list" @tap="triggerClose">
			<TUI-message-list-new id="message-list" ref="messageList" @sendMessage="sendMessage"
				@CloseNotice="CloseNotice" @ShowNotice="ShowNotice"	:conversation="conversation" :upgrade="upgrade" />
		</view>
		<view v-if="showChat" class="message-input">
			<TUI-message-input @funcbottom="getMsgFormSon" id="message-input" ref="messageInput"
				@handleEditToggle="hideToggle" :groupid="groupId" :conversation="conversation" :upgrade="upgrade"
				@sendMessage="sendMessage" :flagCommonWord="flagCommonWord" :conversationID="conversationID" />
		</view>
	</view>
</template>

<script>
	//import logger from '../../utils/logger';
	import TUIMessageListNew from '../components/chat-gpt/message-list-new/index';
	import TUIMessageInput from '../components/chat-gpt/message-input/index';
	import TUIGroupProfile from '../components/tui-group/group-profile/index';
	import {
		send_allKindsOf_msg,
		list_im_group_content,
		list_im_group_user,
		list_im_group_new_content,
		send_msg,
		create_im_group,
		send_job_msg,
		chatGPT_deleteHistory
	} from '@/api/im';
	const app = getApp();
	export default {
		components: {
			TUIMessageListNew,
			TUIMessageInput,
			TUIGroupProfile
		},
		props: {},
		data() {
			return {
				inputBottom: 0,
				conversationName: '',  // 页面标题
				conversation: {},
				messageList: [],
				userInfos: [],  // 对话双方的用户信息
				showChat: true,  // 显示输入框
				conversationID: '',  // 对话ID
				groupId: 0,  // 群聊Id
				flagCommonWord: false, // 常用语组件监听的信号量
				upgrade: "",  // 用户是否选择升级AI
			};
		},
    beforeDestroy() {
      this.$refs.messageList.stopAudioPlay()
      // console.log('beforeDestroy');
    },
		onReady() {
			//动态修改状态栏的颜色
			uni.setNavigationBarColor({
				frontColor: '#ffffff',
				backgroundColor: '#034462'
			})
		},
		/**
		 * 生命周期函数--监听页面加载
		 */
		onLoad(options) {
			// conversationID: C2C、 GROUP
			const {
				conversationID
			} = options;
			// 获取用户是否升级AI的信息
			this.upgrade = JSON.parse(options.upgrade)
			this.conversationID = conversationID
			if (conversationID.indexOf("C2C") != -1) {

				// uni.$TUIKit
				// 	.getUserProfile({
				// 		userIDList: [conversationID.replace('C2C', '')]
				// 	})
				// 	.then(imRes => {
				// 		if (imRes.data.length <= 0) {

				// 			// uni.showToast({
				// 			// 	title: 'IM用户问题，请等待用户上线！',
				// 			// 	icon: 'error'
				// 			// });
				// 			uni.showToast({
				// 				title: 'IM用户问题！',
				// 				icon: 'error',
				// 				duration: 3000,
				// 				success() {
				// 					setTimeout(function() {
				// 						uni.navigateBack({
				// 							delta: 1
				// 						});
				// 					}, 2000);
				// 				}
				// 			})

				// 		}
				// 	});
				let toId = conversationID.replace("C2C", "");
				let type = 'C2C';
				let groupname = ''
				if (toId) {
					create_im_group({
						toId,
						type,
						conversationID,
						groupname
					}).then(data => {
						// console.log(data)
						this.groupId = data.groupId;
						this.conversation.groupId = this.groupId;
						this.conversation.type = 'C2C';
						let userProfile = {
							avatar: 'https://sdk-web-1252463788.cos.ap-hongkong.myqcloud.com/component/TUIKit/assets/avatar_21.png'
						}
						this.conversation.userProfile = userProfile
						this.conversation.conversationID = conversationID;
						this.conversationName = 'RDR AI 鱼子曰'
						uni.setNavigationBarTitle({
							title: 'RDR AI 鱼子曰'
						});
						//console.log(this.groupId)
						//this.getConversationProfile(conversationID)
						this.initMessageData();
					})
				}
			} else if (conversationID.indexOf("GROUP") != -1) {
				let groupname = conversationID.replace('GROUP', '');
				let toId = conversationID;
				let type = 'GROUP';

				if (toId) {
					create_im_group({
						toId,
						type,
						conversationID,
						groupname
					}).then(data => {
						//console.log(data)
						this.groupId = data.groupId;
						this.conversation.groupId = this.groupId;
						this.conversation.conversationID = conversationID
						this.conversation.type = 'C2C'
						//console.log(this.groupId)
						this.initMessageData()
					})
				}
			}
			uni.$TUIKit
				.setMessageRead({
					conversationID
				})
				.then(() => {
					//logger.log('TUI-chat | setMessageRead  | ok');
				});
			// this.getConversationProfile(conversationID)
		},
		onShow() {
			this.conversation.inputBottom = this.inputBottom
			//if(this.conversationID.indexOf("GROUP") != -1)
			//this.$refs.groipprofile.loadMember()
			// 修改信号量以便子组件监听变化
			this.flagCommonWord = !this.flagCommonWord;
		},
		onUnload() {
			// #ifdef MP-WEIXIN
			//   this.$refs.TUICalling.destroyed();
			// // #endif
			// uni.switchTab({
			// 	url: '/tabBar/message/index'
			// })
		},
		methods: {
			// 关闭 Toggle
			hideToggle() {
				this.$refs.messageList.handleEditToggleAvatar();
			},
			getMsgFormSon(data) {
				//console.log(data)
				this.$refs.messageList.reflashBottom(data)

			},
			loadMember() {
				this.$refs.groipprofile.loadMember()
			},
			initMessageData() {
				const that = this;
				list_im_group_user(this.groupId).then(data => {
					this.userInfos = data.items;
					this.conversation.userInfos = data.items;
				});
			},
			//发送后端保存消息，msg是消息内容，msgId消息
			saveAllKindsOfMsg(msg, message) {
        // console.log('message',message);
        if (message.payload.data == 'aac') {
          // console.log('stop');
          message.type = 'TIMSoundElem'
          message.time = parseInt(msg.duration / 1000)
          this.$refs.messageList.updateMessageList(message);
        } else{
          // console.log('stop1');
          uni.$TUIKit.sendMessage(message)
          	.then((res) => { // 将自己发送的消息写进消息列表里面
          		send_allKindsOf_msg({
          				toId: this.userInfos.length > 1 ? this.userInfos[1]._id : this.userInfos[0]._id,
          				groupId: this.conversation.groupId,
          				msg,
          			})
          			.then(res => {
          				message.payload.historyid = res.id
          				this.$refs.messageList.updateMessageList(message);
          			});
          	})
          	.catch((error) => {
          		switch (error.code) {
          			case 10017:
          				uni.showToast({
          					title: "您已被禁言",
          					icon: 'none',
          					duration: 1500
          				});
          				break;
          			default:
          				uni.showToast({
          					title: error.message,
          					icon: 'none',
          					duration: 1500
          				});
          		}
          	});
        }
			},
			getConversationProfile(conversationID) {
				uni.$TUIKit.getConversationProfile(conversationID).then(res => {
					const {
						conversation
					} = res.data;
					this.conversation = conversation;
					console.log('Conversation:', conversation)
					this.conversation.groupId = this.groupId
					uni.setNavigationBarTitle({
						title: this.getConversationName(conversation)
					});
					this.setData({
						conversationName: this.getConversationName(conversation),
					});
				});
			},
			getConversationName(conversation) {
				if (conversation.type === '@TIM#SYSTEM') {
					this.setData({
						showChat: false
					});
					return '系统通知';
				}

				if (conversation.type === 'C2C') {
					if (conversation.jcitem)
						return conversation.userProfile.nick || conversation.userProfile.userID;
					else
						return conversation.userProfile.nick || conversation.userProfile.userID;
				}

				if (conversation.type === 'GROUP') {
					//debugger;
					return "ID:" + conversation.groupProfile.groupID + ' | ' + conversation.groupProfile.name;
				}
			},

			sendMessage(event) {

				// console.log("event.detail.message",event)
				const {
					hasAuth,
					userInfo
				} = this.$store.state.user;
				//console.log(userInfo)
				let userId = userInfo.userid
				let avatarUrl = userInfo.avatarUrl
				let nickName = userInfo.nickName
				let msgids = event.detail.message.ID.split('-')
				//console.log(msgids.length)
				//console.log('-----9999------')
				//console.log(event.detail.message.ID)
				let msgid = ''
				if (msgids.length == 4)
					msgid = msgids[1] + '-' + msgids[2]
				//console.log(msgid)
				if (event.detail.message.type == "TIMCustomElem") {
					if (event.detail.message.payload.data == "aac") {
						var msg = {
							imid: "",
							duration: "",
							fileSize: "",
							tempFilePath: "",
							nickName: nickName,
							avatarUrl: avatarUrl,
							fromId: userId,
							type: 'audio'
						};
						var extension = JSON.parse(event.detail.message.payload.extension);
						msg.imid = msgid;
						msg.duration = extension.file.duration;
						msg.fileSize = extension.file.fileSize;
						msg.tempFilePath = extension.file.tempFilePath;
						this.saveAllKindsOfMsg(msg, event.detail.message);
					} else if (event.detail.message.payload.data == "image") {
						var msg = {
							imid: "",
							path: "",
							size: "",
							nickName: nickName,
							avatarUrl: avatarUrl,
							fromId: userId,
							type: 'picture'
						};
						var extension = JSON.parse(event.detail.message.payload.extension);
						msg.imid = msgid;
						msg.path = extension.fileUrl;
						msg.size = extension.size;

						this.saveAllKindsOfMsg(msg, event.detail.message);
					} else if (event.detail.message.payload.data == "mp4") {
						var msg = {
							imid: "",
							temPath: "",
							tempFilePath: "",
							nickName: nickName,
							avatarUrl: avatarUrl,
							fromId: userId,
							type: 'video'
						};
						var extension = JSON.parse(event.detail.message.payload.extension);
						msg.imid = msgid;
						msg.temPath = extension.tmpfileUrl;
						msg.tempFilePath = extension.fileUrl;

						this.saveAllKindsOfMsg(msg, event.detail.message);
					} else if (event.detail.message.payload.data == "videoresume") {
						var msg = {
							imid: "",
							temPath: "",
							tempFilePath: "",
							nickName: nickName,
							avatarUrl: avatarUrl,
							fromId: userId,
							type: 'video'
						};
						var extension = JSON.parse(event.detail.message.payload.extension);
						msg.imid = msgid;
						msg.temPath = extension.videoUrl;
						msg.tempFilePath = extension.videoUrl;

						this.saveAllKindsOfMsg(msg, event.detail.message);
					} else if (event.detail.message.payload.data == "resume") {
						var msg = {
							imid: "",
							extType: "",
							fileName: "",
							filePath: "",
							nickName: nickName,
							avatarUrl: avatarUrl,
							fromId: userId,
							type: 'resume'
						};
						var extension = JSON.parse(event.detail.message.payload.extension);
						msg.imid = msgid;
						if (extension.title.split(".").length > 1)
							msg.extType = extension.title.split(".")[1];
						msg.fileName = extension.title
						msg.filePath = extension.resumeUrl;

						this.saveAllKindsOfMsg(msg, event.detail.message);
					} else if (event.detail.message.payload.data == "file") {
						const date = new Date()
						var msg = {
							imid: "",
							path: "",
							size: "",
							time: "",
							nickName: nickName,
							avatarUrl: avatarUrl,
							fromId: userId,
							type: 'document'
						};
						var extension = JSON.parse(event.detail.message.payload.extension);
						msg.imid = msgid;
						msg.name = extension.title
						msg.size = extension.size;
						msg.path = extension.fileUrl;
						msg.time = date.getTime() / 1000;
						//console.log(msg)
						this.saveAllKindsOfMsg(msg, event.detail.message);
					}
				} else if (event.detail.message.type == "TIMTextElem") {
					var msg = {
						imid: "",
						content: event.detail.message.payload.text,
						progress: 1,
						nickName: nickName,
						avatarUrl: avatarUrl,
						fromId: userId,
						type: 'text'
					};
					msg.imid = msgid;
					this.saveAllKindsOfMsg(msg, event.detail.message);
				}


			},

			triggerClose() {
				if (this.showChat) {
					this.$refs.messageInput.handleClose();
				}
			},

			goBack() {
				// uni.switchTab({
				// 	url: '/tabBar/message/index'
				// })
        this.$refs.messageList.stopAudioPlay()
				uni.navigateBack({
					delta: -1
				})
			}
		}
	};
</script>
<style>
	.container {
		width: 100vw;
		height: 100vh;
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		display: flex;
		flex-direction: column;
	}

	.tui-chatroom-navigatorbar {
		position: relative;
		/*top: 0;*/
		flex-shrink: 0;
		width: 750rpx;
		height: 176rpx;
		background-color: #006EFF;
	}

	.tui-chatroom-navigatorbar-back {
		position: absolute;
		width: 48rpx;
		height: 48rpx;
		left: 24rpx;
		bottom: 20rpx;
	}

	.conversation-title {
		position: absolute;
		width: 350rpx;
		height: 88rpx;
		line-height: 56rpx;
		font-size: 36rpx;
		color: #FFFFFF;
		z-index: 100;
		bottom: 0;
		left: 200rpx;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.message-list {
		flex: 1;
		width: 100vw;
		overflow-y: scroll;
	}

	.message-input {
		flex-shrink: 0;
		width: 100%;
	}

	.calling {
		position: fixed;
		z-index: 199;
		top: 0;
		/*  #ifdef  H5  */
		top: calc(88rpx + constant(safe-area-inset-top));
		top: calc(88rpx + env(safe-area-inset-top));
		/*  #endif  */
		bottom: 0;
		right: 0;
	}

	.group-profile {
		top: 176rpx;
		left: 0;
		z-index: 1111
	}

	.container-box {
		position: fixed;
		display: flex;
		justify-content: center;
		align-items: center;
		left: 0;
		right: 0;
		bottom: 0;
		top: 0;
		background-color: rgba(0, 0, 0, 0.5);
	}

	.video-message {
		width: 90vw;
		height: 300px;
	}



	.button {
		color: blue;
		border-radius: 8px;
		line-height: 30px;
		font-size: 16px;
		width: 70px;
	}

	.handle {
		display: flex;
		justify-content: space-between;
	}

	.card {
		font-size: 14px;
		margin: 20px;
		padding: 20px;
		box-sizing: border-box;
		border: 1px solid #abdcff;
		background-color: #f0faff;
		border-radius: 12px;


	}
</style>
