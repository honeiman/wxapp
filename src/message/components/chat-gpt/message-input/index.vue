/*
* @Description: ChatGPT对话页——消息发送组件
* @Version: 1.0.0
* FJW
*/
<template>
  <view>
    <!-- <view class="TUI-message-input-container" :style="{bottom: inputBottom+'px'}"> -->
    <view class="TUI-message-input-container">
      <!-- <view class="TUI-commom-function" v-if="showresume">
				<view v-for="(item, index) in commonFunction" :key="index" class="TUI-commom-function-item"
					:data-function="item" @tap="handleCommonFunctions">
					{{ item.name }}
				</view>
			</view>
			<view class="TUI-commom-function-nome" v-if="!showresume">

			</view> -->
      <view class="TUI-message-input" :style="{marginBottom: inputBottom+'px'}">
        <!-- <image class="TUI-icon" @tap="switchAudio"
					:src="isAudio ? 'https://qiniu.chinardr.net/static/im/assets/keyboard.svg' : 'https://qiniu.chinardr.net/static/im/assets/audio.svg'">
				</image> -->
        <view class="TUI-icon">
          <image class="TUI-icon" @tap="switchAudio"
            :src="isAudio ? 'https://qiniu.chinardr.net/static/im/assets/keyboard.svg' : 'https://qiniu.chinardr.net/static/im/assets/audio.svg'">
          </image>
        </view>
        <textarea class="TUI-message-input-area" v-if="!isAudio" :adjust-position="false" cursor-spacing="220"
          v-model="inputText" maxlength="-1" type="text" confirm-type="send" :show-confirm-bar="false"
          :style="{height:inputHeight}" @input="onInputValueChange" @tap.stop @confirm="sendTextMessage"
          @focus="inputBindFocus" @blur="inputBindBlur" @linechange="inputLinechange" />
        <view v-else class="TUI-message-input-main" @longpress="handleLongPress" @touchmove="handleTouchMove"
          @touchend="handleTouchEnd" :class="[allowSend?'input-allow':'input-notAllow']"
          style="display: flex; justify-content: center; font-size: 32rpx; font-family: PingFangSC-Regular;">
          <text>{{ text }}</text>
        </view>
        <view class="TUI-message-input-functions" hover-class="none">
          <!-- <image class="TUI-icon" @tap="handleEmoji"
						src="https://qiniu.chinardr.net/static/im/assets/face-emoji.svg">
					</image>
					<view v-if="!sendMessageBtn" @tap="handleExtensions">
						<image class="TUI-icon" src="https://qiniu.chinardr.net/static/im/assets/more.svg"></image>
					</view>
					<view v-else class="TUI-sendMessage-btn"><button class='send' @tap="sendTextMessage"
							hover-class="send-hover">发送</button></view> -->
          <view class="TUI-sendMessage-btn"><button class='send'
              :style="{backgroundColor: allowSend?'#4a90e2':'#a2a2a2'}" @tap="sendTextMessage"
              hover-class="send-hover">发送</button></view>
        </view>
      </view>
      <view v-if="displayFlag === 'emoji'" class="TUI-Emoji-area">
        <TUI-Emoji @enterEmoji="appendMessage"></TUI-Emoji>
      </view>
      <!-- <view v-if="displayFlag === 'extension'" class="TUI-Extensions"> -->
      <!-- TODO: 这里功能还没实现 -->
      <!--        <camera device-position="back" flash="off" binderror="error" style="width: 100%; height: 300px;"></camera>-->
      <!-- 	<view class="TUI-Extension-slot" @tap="handleSendPicture">
					<image class="TUI-Extension-icon" src="https://qiniu.chinardr.net/static/im/assets/take-photo.svg">
					</image>
					<view class="TUI-Extension-slot-name">拍摄照片</view>
				</view>
				<view class="TUI-Extension-slot" @tap="handleSendImage">
					<image class="TUI-Extension-icon" src="https://qiniu.chinardr.net/static/im/assets/send-img.svg">
					</image>
					<view class="TUI-Extension-slot-name">发送图片</view>
				</view>
				<view class="TUI-Extension-slot" @tap="handleShootVideo">
					<image class="TUI-Extension-icon" src="https://qiniu.chinardr.net/static/im/assets/take-video.svg">
					</image>
					<view class="TUI-Extension-slot-name">拍摄视频</view>
				</view>
				<view class="TUI-Extension-slot" @tap="handleSendVideo">
					<image class="TUI-Extension-icon" src="https://qiniu.chinardr.net/static/im/assets/send-video.svg">
					</image>
					<view class="TUI-Extension-slot-name">发送视频</view>
				</view>
				<view class="TUI-Extension-slot" @tap="handleCalling(1)">
					<image class="TUI-Extension-icon"
						src="https://qiniu.chinardr.net/static/im/assets/audio-calling.svg"></image>
					<view class="TUI-Extension-slot-name">语音通话</view>
				</view>
				<view class="TUI-Extension-slot" @tap="handleCalling(2)">
					<image class="TUI-Extension-icon"
						src="https://qiniu.chinardr.net/static/im/assets/video-calling.svg"></image>
					<view class="TUI-Extension-slot-name">视频通话</view>
				</view>
				<view class="TUI-Extension-slot" @tap="sendDocumentMsg">
					<image class="TUI-Extension-icon"
						src="https://qiniu.chinardr.net/static/im/assets/service-assess.svg">
					</image>
					<view class="TUI-Extension-slot-name">发送文档</view>
				</view>
				<view class="TUI-Extension-slot" @tap="handleSendResume" v-if="showresume">
					<image class="TUI-Extension-icon" src="https://qiniu.chinardr.net/static/im/assets/send-order.svg">
					</image>
					<view class="TUI-Extension-slot-name">发送简历</view>
				</view>
				<view class="TUI-Extension-slot" @tap="openLive" v-if="hideOpen">
					<image class="TUI-Extension-icon"
						src="https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202302091432161.png">
					</image>
					<view class="TUI-Extension-slot-name">发起直播</view>
				</view>
				<view class="TUI-Extension-slot" @tap="entranceLive" v-if="isgroup">
					<image class="TUI-Extension-icon" src="https://qiniu.chinardr.net/static/im/assets/send-order.svg">
					</image>
					<view class="TUI-Extension-slot-name">进入直播间</view>
				</view>
			</view> -->
      <!-- <TUI-Common-Words class="tui-cards" ref="commonWords" :display="displayCommonWords"
				@sendMessage="$handleSendTextMessage" @close="$handleCloseCards" :flagCommonWord="flagCommonWord">
			</TUI-Common-Words>
			<TUIResumeList class="tui-cards" :display="displayResumeList" @sendCustomMessage="$handleSendCustomMessage"
				@close="$handleCloseCards"></TUIResumeList>
			<TUI-Service-Evaluation class="tui-cards" :display="displayServiceEvaluation"
				@sendCustomMessage="$handleSendCustomMessage" @close="$handleCloseCards"></TUI-Service-Evaluation> -->
    </view>
    <view class="record-modal" v-if="popupToggle" @longpress="handleLongPress" @touchmove="handleTouchMove"
      @touchend="handleTouchEnd">
      <view class="wrapper">
        <view class="modal-loading"></view>
      </view>
      <view class="modal-title">{{ title }}</view>
    </view>
  </view>
</template>

<script>
  import TUIEmoji from '../../tui-chat/message-elements/emoji/index';
  import TUICommonWords from '../../tui-chat/message-private/common-words/index';
  import TUIResumeList from '../../tui-chat/message-private/resume-list/index';
  import qiniuUploader from "@/utils/qiniuUploader";
  import dayjs from "dayjs";
  import {
    EventBus
  } from "@/utils/event-bus.js"
  import {
    baseURL
  } from '@/utils/const.js';
  import {
    applet_live_getLive,
    applet_live_detailedAudience
  } from "@/api/live/index.js"
  import {
    chatGPT_newsIM
  } from "@/api/im"
  export default {
    data() {
      return {
        // todo  conversation
        // conversation: {},
        inputBottom: 0,
        inputText: '',
        extensionArea: false,
        sendMessageBtn: false,
        displayFlag: '',
        isAudio: false,
        bottomVal: 0,
        startPoint: 0,
        popupToggle: false,
        isRecording: false,
        canSend: true,
        text: '按住说话',
        title: ' ',
        notShow: false,
        isShow: true,
        recordTime: 0,
        recordTimer: null,
        showresume: true,
        inputHeight: 36,
        isgroup: false,
        commonFunction: [{
            name: '常用语',
            key: '0'
          },
          {
            name: '发送简历',
            key: '1'
          } //,
          // {
          // 	name: '服务评价',
          // 	key: '2'
          // }
        ],
        displayServiceEvaluation: false,
        displayCommonWords: false,
        displayResumeList: false,
        grouplist: {}, //群成员列表
        hideOpen: true, //群成员隐藏开播按钮
        liveList: [], //直播列表,
        nick: "", // 用户昵称
        avatar: "", // 用户头像
        AIname: "", // 机器人昵称
        AIavatar: "", // 机器人头像
        allowSend: true ,// 是否允许向机器人发送消息
        message111: null
      };
    },

    components: {
      TUIEmoji,
      TUICommonWords,
      TUIResumeList
    },
    props: {
      conversation: {
        type: Object,
        default: () => {}
      },
      flagCommonWord: {
        type: Boolean,
        default: () => {}
      },
      conversationID: {
        type: String,
      },
      upgrade: {
        type: Boolean,
        default: false
      }
    },
    watch: {
      conversation: {
        handler: function(newVal) {
          // todo 值会被改变
          //console.log(newVal)
          if (newVal != undefined && newVal.conversationID != undefined) {
            let showresume = newVal.conversationID.indexOf('GROUP') == -1 ? true : false
            this.setData({
              inputBottom: newVal.inputBottom
            })
            this.setData({
              startPoint: 0,
              popupToggle: false,
              isRecording: false,
              canSend: true,
              title: ' ',
              text: '按住说话'
            });
          }
        }
      }
    },
    created() {
      this.$emit('funcbottom', 0)
      this.inputBottom = 0;
      this.initQiniu();
    },
    mounted() {
      let that = this
      console.log(this.conversationID, 'hhhhhhhhhh')
      uni.$TUIKit.getMyProfile().then(res => {
        that.nick = res.data.nick;
        that.avatar = res.data.avatar;
      });
      this.$store.dispatch('user/get_personInfo', {
        personid: "62d4c98bdae9a9dfed1a13c8"
      }).then(res => {
        // console.log('机器人userId：', res);
        that.AIname = res.realName
        that.AIavatar = res.avatar
      })
	  EventBus.$on('allowSend', function(e) {
	  	that.allowSend = e
	  })
    },
	beforeDestroy() {
		EventBus.$off('allowSend')
	},
    beforeMount() {
      // 加载声音录制管理器
      const self = this;
      this.recorderManager = uni.getRecorderManager();
      this.recorderManager.onStop(res => {
        clearInterval(this.recordTimer);
        // 兼容 uniapp 打包app，duration 和 fileSize 需要用户自己补充
        // 文件大小 ＝ (音频码率) x 时间长度(单位:秒) / 8
        let msg = {
          duration: res.duration ? res.duration : this.recordTime * 1000,
          tempFilePath: res.tempFilePath,
          fileSize: res.fileSize ? res.fileSize : ((48 * this.recordTime) / 8) * 1024
        };
        // console.log('self111111111111',res.tempFilePath);
        // 兼容 uniapp 语音消息没有duration
        if (this.canSend) {
          if (msg.duration < 1000) {
            uni.showToast({
              title: '录音时间太短',
              icon: 'none'
            });
          } else {
            // res.tempFilePath 存储录音文件的临时路径
            // const message = uni.$TUIKit.createAudioMessage({
            // 	to: this.getToAccount(),
            // 	conversationType: this.conversation.type,
            // 	payload: {
            // 		file: msg
            // 	}
            // });
            // this.uploadFile(msg)
            self.message111 = res.tempFilePath
            // console.log('self.message111',self.message111);
            uni.showLoading({
              title: '上载中'
            });
            const temPath = res.tempFilePath;
            const token = uni.getStorageSync('token')
            const name = "aac";
            let userid = uni.getStorageSync('userid');
            let uploadFileNameKey = "im_" + userid + '_' + dayjs().format('YYYYMMDDHHmmss') + '.wav';
            qiniuUploader.upload(
              temPath,
              (realFile) => {
                let fileUrl = realFile.fileURL;
                msg.tempFilePath = fileUrl;
                let payload = {
                  // data 字段作为表示，可以自定义
                  data: 'aac',
                  extension: JSON.stringify({
                    title: name,
                    file: msg
                  })
                }
                const message = uni.$TUIKit.createCustomMessage({
                  to: self.getToAccount(),
                  conversationType: self.conversation.type,
                  payload: payload
                });
                let message11122 = msg
                message11122.tempFilePath = self.message111
                // console.log('self.message11122',message11122);
                self.uploadFile(message11122,fileUrl)
                // console.log('qiniuUploader',message);
                self.$sendTIMMessage(message);
                uni.hideLoading();
              },
              (e) => {
                //console.log(e)
                uni.showToast({
                  title: '文件上传失败',
                  icon: 'none',
                });
                uni.hideLoading();
              }, {
                key: uploadFileNameKey
              },
              (res) => {})
            //this.$sendTIMMessage(message);
          }
        }
        this.setData({
          startPoint: 0,
          popupToggle: false,
          isRecording: false,
          canSend: true,
          title: ' ',
          text: '按住说话'
        });
      });
    },
    methods: {
      // 录音上传
      uploadFile(msg,fileUrl) {
        // console.log('msg',msg);
        // const self = this;
        // let payload = {
        //   // data 字段作为表示，可以自定义
        //   data: 'aac',
        //   extension: JSON.stringify({
        //     title: 'file',
        //     file: msg
        //   }),
        // }
        // const message = uni.$TUIKit.createCustomMessage({
        //   to: self.getToAccount(),
        //   conversationType: self.conversation.type,
        //   payload: payload,
        // });
        // // console.log('message1', message);
        // self.$sendTIMMessage(message);
		this.allowSend = false
        uni.uploadFile({
          url: baseURL + 'ai/voice/send',
          filePath: msg.tempFilePath,
          name: 'file',
          fileType: 'audio',
          header: {
            // 'content-type': 'multipart/form-data',
            'token': uni.getStorageSync('token')
          },
          formData: {
            // method: 'POST'   //请求方式
            'duration': msg.duration,
            'fileUrl':fileUrl
          },
          success: (res) => {
            // uni.hideLoading();
            // console.log(JSON.parse(res.data));
            const text1 = JSON.parse(res.data)
            console.log('text', text1.result);
            // JSON.parse(res.data.result.AIText)
            let message0 = {
              avataUrl: this.AIavatar,
              cTime: new Date(),
              name: this.AIname,
              self: 0,
              text: '',
			  msg: {
			  	output: '',
			  	isEnd: false,
			  	speed: 60,
			  	singleBack: false,
			  	sleep: 0,
			  	type: 'normal',
			  	backSpeed: 40,
			  	sentencePause: false
			  },
              userid: "62d4c98bdae9a9dfed1a13c8",
              type: "GPTTextElem",
              id: 'GPT' + Math.floor((Math.random() + Math.floor(Math.random() * 9 + 1)) * Math.pow(10, 9)),
              // newsid: text1.result.newsid
            }
			if(text1.result){
				// 识别到内容并获得回复
				message0.text = text1.result.AIText.replace(/↵/g, '\n')
				// message0.id = text1.result.aiid
				// message0.newsid = text1.result.newsid
			}else{
				// 识别内容为空，提示报错反馈
				message0.text = '无法识别您的内容，请在安静的环境下再次尝试'
				// message0.id = 'GPT' + Math.floor((Math.random() + Math.floor(Math.random() * 9 + 1)) * Math.pow(10, 9))
			}
            // console.log('message0', message0);
            EventBus.$emit('updateMessageList_new', message0)
          },
          fail(err) {
            console.log(err);
			let message0 = {
				avataUrl: this.AIavatar,
				cTime: new Date(),
				name: this.AIname,
				self: 0,
				text: '无法识别您的内容，请在安静的环境下再次尝试',
				msg: {
					output: '',
					isEnd: false,
					speed: 60,
					singleBack: false,
					sleep: 0,
					type: 'normal',
					backSpeed: 40,
					sentencePause: false
				},
				userid: uni.getStorageSync('userid'),
				type: "GPTTextElem",
				id: 'GPT' + Math.floor((Math.random() + Math.floor(Math.random() * 9 + 1)) * Math
					.pow(10, 9)),
			}
			EventBus.$emit('updateMessageList_new', message0)
          }
        })
      },
      entranceLive() {
        if (this.conversation.type != 'h') {
          uni.showToast({
            title: '暂不支持',
            icon: 'none'
          });
          return;
        }
        let liveType = 'subscribe'
        let type = 'Member'
        console.log(this.liveList)
        if (this.liveList.length != 0) {
          uni.navigateTo({
            url: `/pages/live-streaming/play-live-room?userleibie=${type}&liveType=${liveType}&conversation=${JSON.stringify(this.conversation)}&liveRoomStatus=${item.liveRoomStatus}`,
          });
        } else {
          uni.showToast({
            title: '当前没有正在直播的直播间',
            duration: 3000,
            icon: 'none'
          })
        }
      },
      openLive() {
        if (this.conversation.type != 'h') {
          uni.showToast({
            title: '暂不支持',
            icon: 'none'
          });
          return;
        }
        console.log(this.conversationID);
        let type = 'Owner'
        let liveType = 'open'
        let liveRoomId = ''
        let showBtn = 'true'
        let conversation = {
          conversationID: '',
          type: 'GROUP'
        }
        let groupID = this.conversationID.replace("GROUP", "")
        applet_live_detailedAudience({
          IMId: this.conversationID,
          liveRoomStatus: 1
        }).then(res => {
          console.log(res)
          liveRoomId = res._id
          conversation.conversationID = res._id
          if (res.length === 0) {
            uni.navigateTo({
              url: `/pages/live-streaming/establish-live?conversationID=${groupID}&userleibie=${type}&conversation=${JSON.stringify(this.conversation)}`,
            });
          } else {
            liveType = 'subscribe'
            uni.navigateTo({
              url: `/pages/live-streaming/push-live-room?liveType=${liveType}&conversation=${JSON.stringify(conversation)}&userleibie=${type}&liveId=${liveRoomId}&showBtn=${showBtn}`
            });
          }
        })
        // this.liveList.map(item => {
        //   console.log(item);
        //   if (item.liveRoomStatus === 0) {
        //     uni.navigateTo({
        //       url: `/pages/live-streaming/establish-live?conversationID=${groupID}&userleibie=${type}&conversation=${JSON.stringify(this.conversation)}`,
        //     });
        //   }
        //   if (item.liveRoomStatus === 1) {
        //     uni.navigateTo({
        //       url: `/pages/live-streaming/push-live-room?conversationID=${groupID}&userleibie=${type}&conversation=${JSON.stringify(this.conversation)}`,
        //     });
        //   }else{
        //     uni.navigateTo({
        //       url: `/pages/live-streaming/establish-live?conversationID=${groupID}&userleibie=${type}&conversation=${JSON.stringify(this.conversation)}`,
        //     });
        //   }
        // })
      },
      //发送后端保存消息，msg是消息内容，msgId消息
      // 输入框行数变化
      inputLinechange(event) {
        // console.log("行数发生变化", event.detail);
        if (event.detail.lineCount <= 5) {
          // 修改高度
          this.inputHeight = event.detail.lineCount * 36 + "px";
        } else if (event.detail.lineCount > 5) {
          this.inputHeight = "180px";
        } else {
          return;
        }
      },
      //发送后端保存消息，msg是消息内容，msgId消息
      initQiniu() {
        const option = {
          region: 'ECN',
          domain: 'https://qiniu.chinardr.net',
          //从指定 url 通过 HTTP GET 获取 uptoken，返回的格式必须是 json 且包含 uptoken 字段，例如： {"uptoken": "0MLvWPnyy..."}
          uptokenURL: baseURL + 'applet/upload/getQiniuUploadToken',
          shouldUseQiniuFileName: false,
        }
        qiniuUploader.init(option);
      },
      switchAudio() {
        this.conversation.inputBottom = 0;
        this.inputBottom = 0;
        this.$emit('funcbottom', 0)
        this.setData({
          isAudio: !this.isAudio,
          text: '按住说话'
        });
      },
      sendDocumentMsg() {
        const self = this;

        // uni-app 发送文件，使用前请将 SDK 升级至v2.16.2或更高版本，将 tim-upload-plugin 升级至v1.0.2或更高版本
        // 1. 选择文件
        wx.chooseMessageFile({
          type: "file",
          //extension:['doc', 'docx', 'pdf'],
          extension: ['doc', 'ppt', 'pdf', 'docx', 'pptx', 'xls', 'xlsx'],
          success: function(info) {
            //console.log(info)
            const docType = info.tempFiles[0].type
            if (docType !== 'file') {
              uni.showToast({
                title: '请选择正确文档格式',
                icon: 'none',
              })
              return;
            }
            let resSize = info.tempFiles[0].size;
            if (resSize > 10971520) {
              uni.showToast({
                title: "上传的文件大小不超过10m",
                icon: 'none',
                duration: 2000,
                mask: true
              });
              return
            }


            uni.showLoading({
              title: '上载中'
            });
            info && info.tempFiles.forEach((docInfo, index) => {
              //console.log(docInfo.name.split('.'))
              const temPath = docInfo.path;
              //console.log(docInfo)
              const token = uni.getStorageSync('token')
              const name = docInfo.name || "image";
              let userid = uni.getStorageSync('userid');
              let uploadFileNameKey = "im_" + userid + '_' + dayjs().format(
                  'YYYYMMDDHHmmss') + '_' + index + '.' +
                docInfo
                .path.split('.').pop();

              qiniuUploader.upload(
                temPath,
                (realFile) => {

                  let fileUrl = realFile.fileURL;
                  // console.log(fileUrl)
                  let payload = {
                    // data 字段作为表示，可以自定义
                    data: 'file',
                    extension: JSON.stringify({
                      title: name,
                      size: resSize,
                      fileUrl: fileUrl
                    })
                  }
                  const message = uni.$TUIKit.createCustomMessage({
                    to: self.getToAccount(),
                    conversationType: self.conversation.type,
                    payload: payload
                  });
                  self.$sendTIMMessage(message);
                  // self.$sendTIMMessage(message);
                  uni.hideLoading();
                },
                (e) => {
                  //console.log(e)
                  uni.showToast({
                    title: '文件上传失败',
                    icon: 'none',
                  });
                  uni.hideLoading();
                }, {
                  key: uploadFileNameKey
                },
                (res) => {

                })
            })

          }
        });
      },
      handleLongPress(e) {
		if (!this.allowSend) return
        this.recorderManager.start({
          duration: 60000,
          // 录音的时长，单位 ms，最大值 600000（10 分钟）
          sampleRate: 16000,
          // 采样率
          numberOfChannels: 1,
          // 录音通道数
          encodeBitRate: 96000,
          // 编码码率
          format: 'wav' // 音频格式，选择此格式创建的音频消息，可以在即时通信 IM 全平台（Android、iOS、微信小程序和Web）互通
        });
        this.setData({
          startPoint: e.touches[0],
          title: '正在录音',
          // isRecording : true,
          // canSend: true,
          notShow: true,
          isShow: false,
          isRecording: true,
          popupToggle: true,
          recordTime: 0
        });
        this.recordTimer = setInterval(() => {
          this.recordTime++;
        }, 1000);
      },

      // 录音时的手势上划移动距离对应文案变化
      handleTouchMove(e) {
        if (this.isRecording) {
          if (this.startPoint.clientY - e.touches[e.touches.length - 1].clientY > 100) {
            this.setData({
              text: '抬起停止',
              title: '松开手指，取消发送',
              canSend: false
            });
          } else if (this.startPoint.clientY - e.touches[e.touches.length - 1].clientY > 20) {
            this.setData({
              text: '抬起停止',
              title: '上划可取消',
              canSend: true
            });
          } else {
            this.setData({
              text: '抬起停止',
              title: '正在录音',
              canSend: true
            });
          }
        }
      },

      // 手指离开页面滑动
      handleTouchEnd() {
        this.setData({
          isRecording: false,
          popupToggle: false
        });
        uni.hideLoading();
        this.recorderManager.stop();
      },
      handleEmoji() {
        this.conversation.inputBottom = 0;
        this.inputBottom = 0;
        this.$emit('funcbottom', 0)
        let targetFlag = 'emoji';

        if (this.displayFlag === 'emoji') {
          targetFlag = '';
        }

        this.setData({
          displayFlag: targetFlag
        });
      },

      handleExtensions() {
        let userid = uni.getStorageSync('userid')
        console.log(this.grouplist)
        let targetFlag = 'extension';
        this.inputBottom = 0;
        this.conversation.inputBottom = 0;
        this.$emit('funcbottom', 0)
        if (this.displayFlag === 'extension') {
          targetFlag = '';
        }

        this.setData({
          displayFlag: targetFlag
        });
        if (this.grouplist.data) {
          this.grouplist.data.memberList.map(item => {
            if (item.role === 'Owner') {
              if (item.userID === userid) {} else {
                this.hideOpen = false
              }
            }
          })
        }
      },

      error(e) {
        console.log(e.detail);
      },

      handleSendPicture() {
        this.sendImageMessage('camera');
      },

      handleSendImage() {
        this.sendImageMessage('album');
      },

      sendImageMessage(type) {
        const self = this
        uni.chooseImage({
          sourceType: [type],
          count: 1,
          success: info => {
            if (info) {
              //console.log(info)

              // const message = uni.$TUIKit.createImageMessage({
              // 	to: this.getToAccount(),
              // 	conversationType: this.conversation.type,
              // 	payload: {
              // 		file: res
              // 	},
              // 	onProgress: percent => {
              // 		message.percent = percent;
              // 	}
              // });
              let resSize = info.tempFiles[0].size;
              if (resSize > 10971520) {
                uni.showToast({
                  title: "上传的图片大小不超过10m",
                  icon: 'none',
                  duration: 2000,
                  mask: true
                });
                return
              }

              uni.showLoading({
                title: '上载中'
              });
              info && info.tempFiles.forEach(docInfo => {


                const temPath = docInfo.path;
                const token = uni.getStorageSync('token')
                const name = docInfo.name || "image";
                let userid = uni.getStorageSync('userid');
                let uploadFileNameKey = "im_" + userid + '_' + dayjs().format(
                    'YYYYMMDDHHmmss') + '.' +
                  docInfo.path.split('.').pop();

                qiniuUploader.upload(
                  temPath,
                  (realFile) => {

                    let fileUrl = realFile.fileURL;

                    let payload = {
                      // data 字段作为表示，可以自定义
                      data: 'image',
                      extension: JSON.stringify({
                        title: name,
                        size: resSize,
                        fileUrl: fileUrl
                      })
                    }
                    const message = uni.$TUIKit.createCustomMessage({
                      to: self.getToAccount(),
                      conversationType: self.conversation.type,
                      payload: payload
                    });
                    self.$sendTIMMessage(message);
                    // self.$sendTIMMessage(message);
                    uni.hideLoading();
                  },
                  (e) => {
                    //console.log(e)
                    uni.showToast({
                      title: '文件上传失败',
                      icon: 'none',
                    });
                    uni.hideLoading();
                  }, {
                    key: uploadFileNameKey
                  },
                  (res) => {

                  })

                // 2. 发送消息

              })

              //	this.$sendTIMMessage(message);
            }
          }
        });
      },

      handleShootVideo() {
        this.sendVideoMessage('camera');
      },

      handleSendVideo() {
        this.sendVideoMessage('album');
      },

      sendVideoMessage(type) {
        const self = this;
        uni.chooseVideo({
          sourceType: [type],
          // 来源相册或者拍摄
          maxDuration: 60,
          // 设置最长时间60s
          camera: 'back',
          // 后置摄像头
          success: info => {
            if (info) {
              //console.log(info)
              let resSize = info.size;
              if (resSize > 10971520) {
                uni.showToast({
                  title: "上传的视频大小不超过10m",
                  icon: 'none',
                  duration: 2000,
                  mask: true
                });
                return
              }
              uni.showLoading({
                title: '上传中'
              });


              const temPath = info.tempFilePath;
              const token = uni.getStorageSync('token')

              let userid = uni.getStorageSync('userid');
              let uploadFileNameKey = "im_" + userid + '_' + dayjs().format('YYYYMMDDHHmmss') +
                '.mp4';
              const name = uploadFileNameKey;
              qiniuUploader.upload(
                temPath,
                (realFile) => {

                  let fileUrl = realFile.fileURL;
                  let payload = {
                    // data 字段作为表示，可以自定义
                    data: 'mp4',
                    extension: JSON.stringify({
                      title: name,
                      size: resSize,
                      tmpfileUrl: temPath,
                      fileUrl: fileUrl
                    })
                  }
                  const message = uni.$TUIKit.createCustomMessage({
                    to: self.getToAccount(),
                    conversationType: self.conversation.type,
                    payload: payload
                  });
                  self.$sendTIMMessage(message);
                  // self.$sendTIMMessage(message);
                  uni.hideLoading();
                },
                (e) => {
                  //console.log(e)
                  uni.showToast({
                    title: '文件上传失败',
                    icon: 'none',
                  });
                  uni.hideLoading();
                }, {
                  key: uploadFileNameKey
                },
                (res) => {

                })

            }
          }
        });
      },

      handleCommonFunctions(e) {
        switch (e.target.dataset.function.key) {
          case '0':
            this.setData({
              displayCommonWords: true
            });
            break;

          case '1':
            this.setData({
              displayResumeList: true
            });
            break;

          case '2':
            this.setData({
              displayServiceEvaluation: true
            });
            break;

          default:
            break;

        }
      },

      handleSendResume() {
        this.setData({
          displayResumeList: true
        });
      },

      appendMessage(e) {
        this.setData({
          inputText: this.inputText + e.detail.message,
          sendMessageBtn: true
        });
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
      handleCalling(value) {
        // todo 目前支持单聊
        if (this.conversation.type === 'GROUP') {
          uni.showToast({
            title: '群聊暂不支持',
            icon: 'none'
          });
          return;
        }
        const {
          userID
        } = this.conversation.userProfile;

        // #ifdef APP-PLUS
        uni.$TUICalling.call({
            userID: userID,
            type: value
          },
          res => {
            //console.log(JSON.stringify(res));
          }
        );
        // #endif
        // #ifdef MP-WEIXIN
        uni.showToast({
          title: '微信小程序暂不支持',
          icon: 'none'
        });
        // uni.$wxTUICalling.call({userID, type: value})
        // #endif
      },
      sendTextMessage(msg, flag) {
        if (!this.allowSend) return
        //console.log(this.conversation.groupId+"gggg")
        const to = this.getToAccount();
        const text = flag ? msg : this.inputText;
        if (text == "") {
          this.toast("请输入内容")
          return
        }
        // console.log('询问内容：', this.avatar)
        let message1 = {
          avataUrl: this.avatar,
          cTime: new Date(),
          name: this.nick,
          self: 1,
		  msg: {
			output: text,
			isEnd: false,
			speed: 60,
			singleBack: false,
			sleep: 0,
			type: 'normal',
			backSpeed: 40,
			sentencePause: false
		  },
          userid: uni.getStorageSync('userid'),
          type: "GPTTextElem",
          id: 'GPT' + Math.floor((Math.random() + Math.floor(Math.random() * 9 + 1)) * Math.pow(10, 9))
        }
        this.allowSend = false
        // 调用接口将问题内容发送到openAI
        EventBus.$emit('updateMessageList_new', message1)
        chatGPT_newsIM({
          text: text
        }).then(res => {
          let message0 = {
            avataUrl: this.AIavatar,
            cTime: new Date(),
            name: this.AIname,
            self: 0,
            text: res.AIText.replace(/↵/g, '\n'),
			msg: {
				output: '',
				isEnd: false,
				speed: 60,
				singleBack: false,
				sleep: 0,
				type: 'normal',
				backSpeed: 40,
				sentencePause: false
			},
            userid: "62d4c98bdae9a9dfed1a13c8",
            type: "GPTTextElem",
            id: res.aiid,
            newsid: res.newsid
          }
          EventBus.$emit('updateMessageList_new', message0)
          // this.allowSend = true
        }).catch(err => {
          // console.log('报错：', err);
          this.allowSend = true
        })
        // console.log(this.conversation.type)
        // const message = uni.$TUIKit.createTextMessage({
        // 	to,
        // 	conversationType: this.conversation.type,
        // 	payload: {

        // 		text: text
        // 	}
        // });
        // console.log('消息发送内容：', message);
        this.setData({
          inputText: '',
          sendMessageBtn: false
        });
        // this.$sendTIMMessage(message);
      },

      onInputValueChange(event) {
        if (event.detail.value) {
          this.setData({
            sendMessageBtn: true
          });
        } else {
          this.setData({
            sendMessageBtn: false
          });
        }
      },

      $handleSendTextMessage(event) {
        this.setData({
          inputText: event.detail.message,
          sendMessageBtn: true,
          displayCommonWords: false
        });
        //send message
        // this.sendTextMessage(event.detail.message, true);
        // this.setData({
        // 	displayCommonWords: false
        // });
      },

      $handleSendCustomMessage(e) {
        const message = uni.$TUIKit.createCustomMessage({
          to: this.getToAccount(),
          conversationType: this.conversation.type,
          payload: e.detail.payload
        });
        this.$sendTIMMessage(message);
        this.setData({
          displayResumeList: false
        });
      },

      $handleCloseCards(e) {
        switch (e.detail.key) {
          case '0':
            this.setData({
              displayCommonWords: false
            });
            break;

          case '1':
            this.setData({
              displayResumeList: false
            });
            break;

          case '2':
            this.setData({
              displayServiceEvaluation: false
            });
            break;

          default:
            break;
        }
      },

      $sendTIMMessage(message) {
        //   this.inputBottom = 0;
        // this.$emit('funcbottom',0)
        //    this.conversation.inputBottom=0;
        //console.log(message)
        this.$emit('sendMessage', {
          detail: {
            message
          }
        });
        // uni.$TUIKit.sendMessage(message).catch((error) => {
        //      uni.showToast({
        //      	title: message,
        //      	icon: 'none'
        //      });
        //      // logger.log(`| TUI-chat | message-input | sendMessageError: ${error.code} `);
        //      // this.triggerEvent('showMessageErrorImage', {
        //      //   showErrorImageFlag: error.code,
        //      //   message,
        //      // });
        //    });
        this.setData({
          displayFlag: ''
        });
      },

      handleClose() {
        this.setData({
          displayFlag: ''
        });
      },

      handleServiceEvaluation() {
        // this.inputBottom = 0;
        this.setData({
          displayServiceEvaluation: true
        });
      },
      inputBindFocus(e) {
        // console.log('占位：函数 inputBindFocus 未声明'+e.detail.height);
        this.$emit('funcbottom', e.detail.height)
        this.inputBottom = e.detail.height; //e.detail.height;
        this.conversation.inputBottom = e.detail.height //e.detail.height;
        this.displayCommonWords = false;
        setTimeout(() => {
          EventBus.$emit('scrollToBottom', true)
        }, 10)
      },
      inputBindBlur() {
        this.inputBottom = 0;
        this.$emit('funcbottom', 0)
        this.conversation.inputBottom = 0;
        setTimeout(() => {
          EventBus.$emit('scrollToBottom', true)
        }, 10)
        //console.log('占位：函数 inputBindBlur 未声明');
      }
    }
  }
</script>
<style>
  @import './index.css';
</style>