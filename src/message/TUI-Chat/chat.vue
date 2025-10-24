<template>
	<view class="container">
		<!-- #ifdef MP-WEIXIN -->
		<!-- <tuicalling
		ref="TUICalling"
		id="TUICalling-component"
		:config="config">
	</tuicalling> -->
		<!-- #endif -->

   <uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :status-bar="true" :title="conversationName">
      <view slot="left">
        <uni-icons type="arrowleft" @tap="goBack" color="#ffffff" size="24"></uni-icons>
      </view>
    </uni-nav-bar>
		<view class="group-profile"><TUI-group-profile v-if="isShow" ref='groipprofile' id="groip-profile"  @changeGetConversationProfile="getConversationProfile" :Noticehidden="Noticehidden" @CloseNotice="CloseNotice" :conversation="conversation" /></view>
		<view class="message-list" @tap="triggerClose">
      <TUI-message-list id="message-list" ref="messageList"  @sendMessage="sendMessage" @sendJobMessage="sendJobMessage" @CloseNotice="CloseNotice" @ShowNotice="ShowNotice"  :conversation="conversation" :jobInfo="jobInfo" :pageInfo="pageInfo" :sendMessageFlag="sendMessageFlag"/></view>
		<view v-if="videoPlay" class="container-box" @tap.stop="stopVideoHander">
			<video
				v-if="videoPlay"
				class="video-message"
				:src="videoMessage.payload.videoUrl"
				:poster="videoMessage.payload.thumbUrl"
				object-fit="cover"
				error="videoError"
				autoplay="true"
				direction="0"
			/>
		</view>
		<view v-if="showChat" class="message-input">
			<TUI-message-input @funcbottom="getMsgFormSon" id="message-input" ref="messageInput" @handleEditToggle="hideToggle" :groupid="groupId"  :conversation="conversation" @sendMessage="sendMessage" :flagCommonWord="flagCommonWord" :conversationID="conversationID"/>
		</view>
	</view>
</template>

<script>
//import logger from '../../utils/logger';
import TUIMessageList from '../components/tui-chat/message-list/index';
import TUIMessageInput from '../components/tui-chat/message-input/index';
import TUIGroupProfile from '../components/tui-group/group-profile/index';
import {
  send_allKindsOf_msg,
  list_im_group_content,
  list_im_group_user,
  list_im_group_new_content,
  send_msg,
  create_im_group,
  send_job_msg
} from '@/api/im';
const app = getApp();
export default {
	components: {
		TUIMessageList,
		TUIMessageInput,
		TUIGroupProfile
	},
	props: {},
	data() {
		return {
      inputBottom:0,
			conversationName: '',
			conversation: {},
			messageList: [],
      userInfos: [],
			isShow: false,
			showChat: true,
			conversationID: '',
			videoPlay: false,
			videoMessage: {},
      groupId:0,
      Noticehidden:false,
			config: {
				sdkAppID: '',
				userID: '',
				userSig: '',
				type: 1,
				tim: null
			},
      flagCommonWord: false, // 常用语组件监听的信号量
      sendMessageFlag: false, // 是否发送打招呼和职位信息信号量
      // 职位信息
      jobInfo: {
      	status: false, // 标记
      	title: "", // 职位名称
      	year: "", // 职位经验要求
      	education: "", // 学历要求
      	salary: "", // 薪资范围
      	city: "" // 城市
      },
      pageInfo:{}
		};
	},
	created() {
		uni.$on('videoPlayerHandler', value => {
			this.videoPlay = value.isPlay;
			this.videoMessage = value.message;
		});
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
		//console.log(` TUI-chat | onLoad | conversationID: ${options.conversationID}`);
		const { conversationID,realName,jobInfo, pageInfo } = options;
		this.setData({
			conversationID,
      realName
		});
    if (conversationID.indexOf("C2C") != -1)
    {

        uni.$TUIKit
        	.getUserProfile({
        		userIDList: [conversationID.replace('C2C','')]
        	})
        	.then(imRes => {
        		if (imRes.data.length <= 0) {

        			// uni.showToast({
        			// 	title: 'IM用户问题，请等待用户上线！',
        			// 	icon: 'error'
        			// });
              uni.showToast({
                title: 'IM用户问题！',
                icon: 'error',
                duration: 3000,
                success() {
                  setTimeout(function() {
                     uni.navigateBack({
                     	delta: 1
                     });
                  }, 2000);
                }
              })

        		}
        	});
          let toId = conversationID.replace("C2C","");
          let type = 'C2C';
          let groupname =''
          if (toId) {
            create_im_group({
              toId,
              type,
              conversationID,
              groupname
            }).then(data => {
               console.log(data)
               console.log('获取聊天gropid')
                this.groupId = data.groupId;
                this.conversation.groupId = this.groupId;
               //console.log(this.groupId)
                //this.getConversationProfile(conversationID)
                this.initMessageData();
                // 初始化职位信息
                setTimeout(()=>{
                  //企业职业消息,自绘制消息,有bug,无法撤销删除无法显示发送人头像等
                  if (jobInfo != undefined) {
                  	this.sendMessageFlag = true;
                  	const jsonJobInfo = JSON.parse((jobInfo));
                  	console.log("有职位信息", jsonJobInfo);
                  	this.jobInfo.title = jsonJobInfo.title;
                  	this.jobInfo.year = jsonJobInfo.year;
                  	this.jobInfo.education = jsonJobInfo.education;
                  	this.jobInfo.salary = jsonJobInfo.salary;
                  	this.jobInfo.city = jsonJobInfo.city;
                  	this.jobInfo.status = true;
                  }

                  //插入主页消息,走自定义消息,type类型为page
                  if (pageInfo && pageInfo.length > 10) {
                  	let _pageInfo = JSON.parse(pageInfo);
                    if(!_pageInfo || !_pageInfo.userid || !_pageInfo.type){
                      return;
                    }
                    let toId = _pageInfo.toId;
                    const message = uni.$TUIKit.createCustomMessage({
                      to: toId,
                      conversationType: "C2C",
                      payload: {
                        data: "page",
                        extension: pageInfo
                      }
                    });
                    this.sendMessage({detail:{message}});
                  }
                },500);

            })
          }
    }
    else if(conversationID.indexOf("GROUP") != -1)
    {
        let groupname = conversationID.replace('GROUP','');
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
             //console.log(this.groupId)

              this.initMessageData()
          })
        }
    }
		// #ifdef MP-WEIXIN
		// this.config = {
		// 	sdkAppID: app.globalData.SDKAppID,
		// 	userID: app.globalData.userInfo.userID,
		// 	userSig: app.globalData.userInfo.userSig
		// }
		// logger.log(`TUI-chat | TUICalling-config  | config:${JSON.stringify(this.callingConfig)}`);
		// // 挂载在 uni 上
		// uni.$wxTUICalling = this.$refs.TUICalling;
		// 		this.$nextTick(() => {
		// 			uni.$wxTUICalling.init()
		// })
		// #endif
     uni.$TUIKit
    	.setMessageRead({
    		conversationID
    	})
    	.then(() => {
    		//logger.log('TUI-chat | setMessageRead  | ok');
    	});
      this.getConversationProfile(conversationID)
	},
  onShow()
  {
     this.conversation.inputBottom=this.inputBottom
    //if(this.conversationID.indexOf("GROUP") != -1)
        //this.$refs.groipprofile.loadMember()
    // 修改信号量以便子组件监听变化
    this.flagCommonWord = !this.flagCommonWord;
  },
	mounted() {
  },
  beforeDestroy() {
    const messageInput = this.$refs.messageInput; // 获取对 TUI-message-input 组件的引用
    if (messageInput.inputText.trim() !== "") {
      console.log(this.groupId)
      console.log(this.$refs.messageInput)
      var chatmessageData = uni.getStorageSync('chatmessage') || []
      chatmessageData.push({
        groupId: this.groupId,
        messageText: this.$refs.messageInput.inputText
      })
      uni.setStorageSync('chatmessage', chatmessageData);
      console.log(uni.getStorageSync('chatmessage'))
    }
  },
	onUnload() {
		// #ifdef MP-WEIXIN
		//   this.$refs.TUICalling.destroyed();
		// // #endif
	},
	methods: {
    // 关闭 Toggle
    hideToggle(){
      this.$refs.messageList.handleEditToggleAvatar();
    },
    getMsgFormSon(data){
     //console.log(data)
      this.$refs.messageList.reflashBottom(data)

    },
    loadMember(){
      this.$refs.groipprofile.loadMember()
    },
    CloseNotice(){
      this.setData({
        Noticehidden: false
      });
    },
    ShowNotice(){
      this.setData({
        Noticehidden: true
      });
    },
    initMessageData() {
      // 获取本地存储中的数据
       var chatmessageData = uni.getStorageSync('chatmessage') || [];
       // 循环数据中的groupId
           for (let i = 0; i < chatmessageData.length; i++) {
               const item = chatmessageData[i];
               // 如果当前数据的groupId与页面的groupId相同
               if (item.groupId === this.groupId) {
                   // 赋值操作
                   this.$refs.messageInput.inputText = item.messageText;
                   this.$refs.messageInput.sendMessageBtn = true
                   // 从数组中删除此条数据
                   chatmessageData.splice(i, 1);
                   // 更新本地存储的数据
                   uni.setStorageSync('chatmessage', chatmessageData);
                   // 退出循环，因为我们已经找到了匹配的groupId并处理了它
                   break;
               }
           }
      const that = this;
      list_im_group_user(this.groupId).then(data => {
        this.userInfos = data.items;
        this.conversation.userInfos = data.items;
      });
    },
   //  loadMessages() {
   //      const that = this;
   //     //console.log(this.messages);
   //      list_im_group_content(this.groupId, {
   //        startId: this.messages.length > 0 ? this.messages[0].id : ''
   //      }).then(data => {
   //       //console.log(data)
   //        data.items.reverse().forEach(item=>{
   //          this.pushIntoMsgList(item, true);
   //        })
   //        this.toView = (data.items.reverse())[data.items.length - 1].id
   //      });
   // },
    //发送后端保存消息，msg是消息内容，msgId消息
    saveAllKindsOfMsg(msg,message){
      uni.$TUIKit.sendMessage(message)
      	.then((res) => { // 将自己发送的消息写进消息列表里面
      		send_allKindsOf_msg({
      			toId: this.userInfos.length>1?this.userInfos[1]._id:this.userInfos[0]._id,
      			groupId: this.conversation.groupId,
      			msg,
      		})
          .then(res => {
      			message.payload.historyid = res.id
      			this.$refs.messageList.updateMessageList(message);
      		});
      	})
      	.catch((error) => {
      		switch(error.code)
      		{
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
    },
    getConversationProfile(conversationID) {
        uni.$TUIKit.getConversationProfile(conversationID).then(res => {
          const { conversation } = res.data;
          this.conversation = conversation;
         //console.log(this.groupId)
          this.conversation.groupId = this.groupId
          uni.setNavigationBarTitle({
          	title: this.getConversationName(conversation)
          });
          this.setData({
            conversationName: this.getConversationName(conversation),
            isShow: conversation.type === 'GROUP'
          });
        });
    },
		stopVideoHander() {
			this.videoPlay = false;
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
				return "ID:" + conversation.groupProfile.groupID +' | ' + conversation.groupProfile.name;
			}
		},

		sendMessage(event) {

     //console.log("event.detail.message")
      const { hasAuth,userInfo } = this.$store.state.user;
     //console.log(userInfo)
      let userId = userInfo.userid
      let avatarUrl = userInfo.avatarUrl
      let nickName =userInfo.nickName
      let msgids = event.detail.message.ID.split('-')
     //console.log(msgids.length)
     //console.log('-----9999------')
     //console.log(event.detail.message.ID)
      let msgid = ''
      if (msgids.length==4)
          msgid = msgids[1]+'-'+msgids[2]
      //console.log(msgid)
      if (event.detail.message.type=="TIMCustomElem")
      {
          if (event.detail.message.payload.data=="aac")
          {
              var msg={imid:"",duration:"",fileSize:"",tempFilePath:"",nickName:nickName,avatarUrl:avatarUrl,fromId:userId,type: 'audio'};
              var extension = JSON.parse(event.detail.message.payload.extension);
              msg.imid = msgid;
              msg.duration = extension.file.duration;
              msg.fileSize = extension.file.fileSize;
              msg.tempFilePath = extension.file.tempFilePath;
              this.saveAllKindsOfMsg(msg,event.detail.message);
          }
          else if (event.detail.message.payload.data=="image")
          {
              var msg={imid:"",path:"",size:"",nickName:nickName,avatarUrl:avatarUrl,fromId:userId,type: 'picture'};
              var extension = JSON.parse(event.detail.message.payload.extension);
              msg.imid = msgid;
              msg.path = extension.fileUrl;
              msg.size = extension.size;

              this.saveAllKindsOfMsg(msg,event.detail.message);
          }
          else if (event.detail.message.payload.data=="mp4")
          {
              var msg={imid:"",temPath:"",tempFilePath:"",nickName:nickName,avatarUrl:avatarUrl,fromId:userId,type: 'video'};
              var extension = JSON.parse(event.detail.message.payload.extension);
              msg.imid = msgid;
              msg.temPath = extension.tmpfileUrl;
              msg.tempFilePath =extension.fileUrl;

              this.saveAllKindsOfMsg(msg,event.detail.message);
          }
          else if (event.detail.message.payload.data=="videoresume")
          {
              var msg={imid:"",temPath:"",tempFilePath:"",nickName:nickName,avatarUrl:avatarUrl,fromId:userId,type: 'video'};
              var extension = JSON.parse(event.detail.message.payload.extension);
              msg.imid = msgid;
              msg.temPath = extension.videoUrl;
              msg.tempFilePath =extension.videoUrl;

              this.saveAllKindsOfMsg(msg,event.detail.message);
          }
          else if (event.detail.message.payload.data=="resume")
          {
              var msg={imid:"",extType:"",fileName:"",filePath:"",nickName:nickName,avatarUrl:avatarUrl,fromId:userId,type: 'resume'};
              var extension = JSON.parse(event.detail.message.payload.extension);
              msg.imid = msgid;
              if (extension.title.split(".").length>1)
                  msg.extType = extension.title.split(".")[1];
              msg.fileName= extension.title
              msg.filePath =extension.resumeUrl;

              this.saveAllKindsOfMsg(msg,event.detail.message);
          }
          else if (event.detail.message.payload.data=="file")
          {
             const date = new Date()
              var msg={imid:"",path:"",size:"",time:"",nickName:nickName,avatarUrl:avatarUrl,fromId:userId,type: 'document'};
              var extension = JSON.parse(event.detail.message.payload.extension);
              msg.imid = msgid;
              msg.name= extension.title
              msg.size =extension.size;
               msg.path =extension.fileUrl;
               msg.time =date.getTime()/1000;
              //console.log(msg)
              this.saveAllKindsOfMsg(msg,event.detail.message);
          }
          else if (event.detail.message.payload.data=="page")
          {
              var msg={imid:"",extType:"",fileName:"",filePath:"",nickName:nickName,avatarUrl:avatarUrl,fromId:userId,type: 'page'};
              var extension = JSON.parse(event.detail.message.payload.extension);
              msg.imid = msgid;
              msg.extType = "page";
              msg.fileName= "";
              msg.filePath = "";
              msg.extension = extension;
              this.saveAllKindsOfMsg(msg, event.detail.message);
          }
      }
      else if  (event.detail.message.type=="TIMTextElem")
      {
           var msg={imid:"",content:event.detail.message.payload.text,progress:1,nickName:nickName,avatarUrl:avatarUrl,fromId:userId,type: 'text'};
            msg.imid = msgid;
            this.saveAllKindsOfMsg(msg,event.detail.message);
      }


		},

		triggerClose() {
			if (this.showChat) {
				this.$refs.messageInput.handleClose();
			}
		},

		goBack() {
			const pages = getCurrentPages(); // 当前页面栈

			if (
				pages[pages.length - 2].route === '/message/TUI-Conversation/create-conversation/create' ||
				pages[pages.length - 2].route === '/message/TUI-Group/create-group/create' ||
				pages[pages.length - 2].route === '/message/TUI-Group/join-group/join'
			) {
				uni.navigateBack({
					delta: 2
				});
			} else {
				uni.navigateBack({
					delta: 1
				});
			}

			uni.$TUIKit
				.setMessageRead({
					conversationID: this.conversationID
				})
				.then(() => {});
		},
    // 发送职位消息
    sendJobMessage(event) {
    	//console.log("event.detail.message")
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
    			this.sendJobMsg(msg, event.detail.message);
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

    			this.sendJobMsg(msg, event.detail.message);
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

    			this.sendJobMsg(msg, event.detail.message);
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

    			this.sendJobMsg(msg, event.detail.message);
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

    			this.sendJobMsg(msg, event.detail.message);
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
    			this.sendJobMsg(msg, event.detail.message);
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
    		this.sendJobMsg(msg, event.detail.message);
    	}


    	// 将自己发送的消息写进消息列表里面
    	this.$refs.messageList.updateMessageList(event.detail.message);
    },
    //发送职位消息到后端
    sendJobMsg(msg, message) {
    	send_job_msg({
    		toId: this.conversation.conversationID.replace("C2C", ""),
    		groupId: this.conversation.groupId,
    		msg,
    	}).then(res => {
    		message.payload.historyid = res.id
    		//console.log(message)
    		//console.log("-------send msg-------")
    		//console.log(res)
    		uni.$TUIKit.sendMessage(message).then((res) => {
          //todo
      	}).catch((error) => {
    			uni.showToast({
    				title: message,
    				icon: 'none'
    			});
    			// logger.log(`| TUI-chat | message-input | sendMessageError: ${error.code} `);
    			// this.triggerEvent('showMessageErrorImage', {
    			//   showErrorImageFlag: error.code,
    			//   message,
    			// });
    		});
    		// const index = this.messages.findIndex(item => item.id === msgId);
    		// this.messages[index].id = res.id;
    	})
    }
	}
};
</script>
<style>
@import './chat.css';
</style>
