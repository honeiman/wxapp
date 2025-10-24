<template>
  <view class="contains">
    <view class="mask" v-if="showSendResumeListStatus" @tap="hideSendBox" catch:touchmove="stopMove"></view>
    <uni-nav-bar :fixed="true" color="#ffffff" :border="false" :status-bar="true" :title="title"
                 titleAlign="left" :style="{top:keyboardHeight}">
      <view slot="left">
        <uni-icons type="arrowleft" @tap="back" color="#ffffff" size="24"></uni-icons>
      </view>
    </uni-nav-bar>
    <scroll-view scroll-y="true" scroll-with-animation="false" :class="['messages',showMore?'messages-show-more':'']"
                 @scrolltoupper="loadMessages" :style="{height: showMore ? `calc(${scorllHeight} - 518.11rpx)` : `calc(${scorllHeight} - 172.1rpx)`}"
                 upper-threshold="5" :scroll-into-view="toView" autoplay="true" >
      <view v-for="(item,index) in messages" :id="item.id" :key="item.id" style="padding-top: 20rpx;">
        <!-- 别人发的消息 -->
        <view class="msg-item other" v-if="!item.self">
          <view class="avater-wapper">
            <image :src="userInfos[1].avatar" class="avater"></image>
          </view>
          <view class="message-wapper">
            <view class="nickname">{{userInfos[1].realName || userInfos[1].nickName}}</view>
            <!-- 文字消息 -->
            <view class="text" v-if="item.msg.type === 'text'">
              <view class="image-border right">
                <text :user-select="true">{{item.msg.content}}</text>
              </view>
            </view>
            <view class="document" v-if="item.msg.type === 'resume'">
              <view class="document-msg flex" @tap="tapDocumentMsg(item.msg.filePath)">
                <view class="document-title">{{item.msg.fileName}}</view>
                <view class="iconfont icon-wendang"></view>
              </view>
            </view>
            <view class="audio" v-if="item.msg.type === 'audio'">
              <button class="msg-loading" plain="ture" loading="true" v-if="item.progress&&item.progress!==100" >
                {{item.progress}}%
              </button>
              <view class="audio-message flex" @tap="tapAudioMessage(item)"
                    :style="{width: item.msg.duration/50+'rpx'}" hover-class="audio-message-hover">
                <view class="iconfont icon-yuyin"></view>
              </view>
              <view class="voice-time">{{parseInt(item.msg.duration/1000,10)}}s</view>
            </view>
            <view class="picture flex" v-if="item.msg.type === 'picture'">
              <button class="msg-loading" plain="ture" loading="true" v-if="item.progress&&item.progress!==100" >
                {{item.progress}}%
              </button>
              <image class="msg-picture" :src="item.msg.path" lazy-load="true"
                     mode="heightFix" @tap="tapPictureMsg(item.msg)"/>
            </view>
            <view class="video" v-if="item.msg.type === 'video'">
              <button class="msg-loading" plain="ture" loading="true" v-if="item.progress&&item.progress!==100" >
                {{item.progress}}%
              </button>
              <video class="msg-video" :src="item.msg.tempFilePath"/>
            </view>
            <view class="document" v-if="item.msg.type === 'document'">
              <button class="msg-loading" plain="ture" loading="true" v-if="item.progress&&item.progress!==100" >
                {{item.progress}}%
              </button>
              <view class="document-msg flex" @tap="tapDocumentMsg(item.msg.path)">
                <view class="document-title">{{item.msg.name}}</view>
                <view class="iconfont icon-wendangwenjian"></view>
              </view>
            </view>
          <view class="time">{{item.time}}</view>
          </view>
        </view>
        <!-- 自己发的消息 -->
        <view class="msg-item" v-else>
          <view class="message-wapper self">
            <view class="nickname">{{userInfos[0].realName}}</view>
            <!-- 文字消息 -->
            <view class="text" v-if="item.msg.type === 'text'">
              <view class="image-border right" style="background-color: #4a90e2;color: #FFFFFF;text-align: left;">
                <text user-select>{{item.msg.content}}</text>
              </view>
            </view>
            <view class="document" v-if="item.msg.type === 'resume'">
              <view class="document-msg flex" @tap="tapDocumentMsg(item.msg.filePath)">
                <view class="document-title">{{item.msg.fileName}}</view>
                <view class="iconfont icon-wendangwenjian"></view>
              </view>
            </view>
            <view class="audio" v-if="item.msg.type === 'audio'">
              <button class="msg-loading" plain="ture" loading="true" v-if="item.progress&&item.progress!==100" >
                {{item.progress}}%
              </button>
              <view class="audio-message flex" @tap="tapAudioMessage(item)"
                    :style="{width: item.msg.duration/50+'rpx'}" hover-class="audio-message-hover">
                <view class="iconfont icon-yuyin"></view>
              </view>
              <view class="voice-time">{{parseInt(item.msg.duration/1000,10)}}s</view>
            </view>
            <view class="picture" v-if="item.msg.type === 'picture'">
              <button class="msg-loading" plain="ture" loading="true" v-if="item.progress&&item.progress!==100" >
                {{item.progress}}%
              </button>
              <image class="msg-picture" :src="item.msg.path" lazy-load="true"
                     mode="heightFix" @tap="tapPictureMsg(item.msg)"/>
            </view>
            <view class="video" v-if="item.msg.type === 'video'">
              <button class="msg-loading" plain="ture" loading="true" v-if="item.progress&&item.progress!==100" >
                {{item.progress}}%
              </button>
              <video class="msg-video" :src="item.msg.tempFilePath" show-center-play-btn="false"/>
            </view>
            <view class="document" v-if="item.msg.type === 'document'">
              <button class="msg-loading" plain="ture" loading="true" v-if="item.progress&&item.progress!==100" >
                {{item.progress}}%
              </button>
              <view class="document-msg flex" @tap="tapDocumentMsg(item.msg.path)">
                <view class="document-title">{{item.msg.name}}</view>
                <view class="iconfont icon-wendangwenjian"></view>
              </view>
            </view>
            <view class="time">{{item.time}}</view>
            <view class="time">{{item.sendStatus || ""}}</view>
          </view>
          <view class="avater-wapper-right">
            <image :src="userInfos[0].avatar" class="avater"></image>
          </view>
        </view>
      </view>
    </scroll-view>



    <view :class="['send-container', showMore?'show-more':'']" catch:touchmove>
      <view class="sendResumeBox" :animation="animationData">
        <view>
          <scroll-view scroll-y class="sendResumeBoxScroll">
            <template v-if="myResumeList.traditionalList.length">
              <view class="resumeType">传统简历</view>
              <view v-for="(item,index) in myResumeList.traditionalList" :key="index">
              </view>
              <radio-group @change="traditionalListRadioChange">
                  <label v-for="(item,index) in myResumeList.traditionalList" :key="index">
                      <view class="flex center-v listItem">
                          <radio :value="item.resumeId" :checked="index === radioCurrent1"/>
                          <text>{{item.resumeName}}</text>
                      </view>
                  </label>
              </radio-group>
            </template>
            <template v-if="myResumeList.videoList.length">
              <view class="resumeType">视频简历</view>
              <radio-group @change="videoListRadioChange">
                  <label v-for="(item,index) in myResumeList.videoList" :key="index">
                      <view class="flex center-v listItem">
                          <radio :value="item._id" :checked="index === radioCurrent"/>
                          <text>{{item.videoDesc}}</text>
                      </view>
                  </label>
              </radio-group>
            </template>
          </scroll-view>
        </view>
      </view>
      <view class="positionTag">
        <view class="tag-container" @tap="click">
          <view data-id='0'>咨询</view>
          <view data-id='1'>感兴趣</view>
          <view data-id='2'>沟通岗位细节</view>
        </view>
        <view class='input-container'>
          <textarea
            v-model="input"
            confirm-type='send'
            type="text"
            @confirm="sendTextMsg"
            placeholder="开始聊天吧!"
            class = "input_text"
            @keyboardheightchange="keyboardHeightChange"
            auto-height
            maxlength="-1"
            :show-confirm-bar="false"
            :style="{padding:system == 'ios'? '0':''}"
            />
          <button class='send' @tap="sendTextMsg" hover-class="send-hover" :disabled="disabled">发送</button>
          <view class='paperplane'>
            <view class="iconfont icon-danchuqian-copy" @tap="showMoreContent"></view>
            <svg class="icon" aria-hidden="true">
              <use xlink:href="#icon-user"></use>
            </svg>
          </view>
        </view>
      </view>
      <view class="input-box-root">
        <view class="input-box" v-if="showMore">
          <view class="box-item" @tap="sendResume" v-if="!isEnterpriseHr">
            <view class="iconfont icon-a-fasongjianli2" hover-class="item-hover"></view>
            <view class="item-title">发送简历</view>
          </view>
          <view class="box-item" @tap="sendPicture">
            <view class="iconfont icon-a-tupian2" hover-class="item-hover"></view>
            <view class="item-title">图片</view>
          </view>
          <view class="box-item" @tap="sendVideoMsg">
            <view class="iconfont icon-a-shipin2" hover-class="item-hover"></view>
            <view class="item-title">视频</view>
          </view>
          <view class="box-item" @tap="sendDocumentMsg">
            <view class="iconfont icon-a-wendang2" hover-class="item-hover"></view>
            <view class="item-title">文档</view>
          </view>
          <view class="box-item">
            <view class="iconfont icon-yuyin2" @touchmove="recordMove" hover-class="item-hover"
                 @touchstart="recordStart" @touchend="recordEnd">
            </view>
            <view class="item-title">语音</view>
          </view>
        </view>
      </view>
    </view>
    <view class="record-show" v-if="onRecord">
      <view class="iconfont icon-yuyin"></view>
      <view class="record-tip">{{recordTip}}</view>
    </view>
  </view>
</template>
<script>
import {
  send_allKindsOf_msg,
  list_im_group_content,
  list_im_group_user,
  list_im_group_new_content,
  send_msg,
  create_im_group
} from '@/api/im';
	import {applet_resume_List,applet_resume_videoResumeList} from '@/api/user'
import {mapState} from "vuex";
import dayjs from "dayjs";
import qiniuUploader from "@/utils/qiniuUploader";
import {baseURL} from "@/utils/const";
export default {
  data() {
    return {
      radioCurrent: -1, //视频的控制选中按钮
      radioCurrent1: -1, //传统的控制选中按钮
      showSendResumeListStatus: false, //显示遮罩层的状态
      animationData: {},
      keyBoardFlag: false,
      keyboardHeight:'0px',
      disabled: true,
      cancelFlag: false,
      recordTip: '向右划动取消发送',
      voiceTip:'',
      onRecord: false,
      initPointX: '',
      currentAudioMessage: '',
      id: 11,
      recorderManager: uni.getRecorderManager(),
      innerAudioContext: uni.createInnerAudioContext(),
      showMore: true,
      userInfos: [],
      messages: [],
      toView: '',
      input: '',
      title: '',
      groupId: '',
      resumeUrl: '',
      timer: '',
      isSending:false,
      event: ['您好，我想咨询一下', '您好，我对这份工作非常感兴趣', '您好，我想沟通一下岗位细节']
    }
  },
  computed: {
    ...mapState({
      myResumeList: state => state.user.myResumeList, //两种简历列表
	    isEnterpriseHr: state => state.user.isEnterpriseHr,
      statusBarHeight: state => state.common.systemInfo.statusBarHeight || 0,
      system: state => state.common.systemInfo.platform,
      windowHeight: state => state.common.systemInfo.windowHeight || 0,
    }),
    scorllHeight() {
      if(this.showMore && this.system !== 'windows') {
        // debugger
        return this.windowHeight-this.statusBarHeight-44+'px'
      }else if(this.showMore && this.system == 'windows') {
        return this.windowHeight+'px'
      }else {
        return this.windowHeight-this.statusBarHeight-44+'px'
      }
    }
  },
  watch:{
    input(n){
     //console.log(n)
      if(n == "") {
        this.disabled = true
      }else {
        this.disabled = false
      }
    },
  },
  onLoad(option) {
    const {
      toId,
      name,
      groupId
    } = option;
    this.loadInitData(name, toId, groupId);
    this.initAudioRecord();
  },
  onShow(){
    let animation = uni.createAnimation({ //创建弹出动画
      duration: 300,
      timingFunction: 'ease',
    })
    this.animation = animation
    this.initQiniu();
  },
  onUnload(){
    clearInterval(this.timer);
  },
  mounted(){
    this.getData() //获取简历数据
  },
  methods: {
    traditionalListRadioChange({detail}){ //发送传统简历
      const vthis = this
      this.myResumeList.traditionalList.map( (item,index) => {
        if(item.resumeId == detail.value){
          let resumeUrl = item.resumeUrl
          const realName = this.getMyCardInfo().realName
          const extType = resumeUrl.split(".").pop();
          const filePath = resumeUrl
          const fileName = realName + "的简历." + extType;
          this.radioCurrent1 = index
          uni.showModal({
            title: '提示',
            content: '确定要发送您的简历给对方?',
            success: function (res) {
              if (res.confirm) {
                vthis.hideSendBox()
                vthis.addIntoMsgList({
                  msg: {extType,filePath,fileName, type: "resume"},
                  progress: 1, id: 'm'+vthis.id, self:1,
                  time: '刚刚'
                }, false, false)
                vthis.radioCurrent1 = -1
              }else {
               //console.log(1)
                vthis.radioCurrent1 = -1
              }
            }
          })
        }
      })

    },
    videoListRadioChange({detail}) { //发送视频简历
      const vthis = this
      const pid = this.id
      this.myResumeList.videoList.map( (item,index) => {
        if(item._id == detail.value) {
          this.radioCurrent = index
          const tempFilePath = item.videoUrl
          uni.showModal({
            title: '提示',
            content: '确定要发送您的视频简历给对方?',
            success: function (res) {
              if (res.confirm) {
                vthis.hideSendBox()
                //逻辑部分
                const {id, msg, self, time, progress,back} = {
                  msg: {tempFilePath, type: 'video'},
                  progress: 1, id: 'm'+pid, self: 1,back:false,
                  time: '刚刚',
                }
                const flag = vthis.messages.findIndex(item=> item.id===id);
                if(flag<0){
                  if(back){
                    vthis.messages.unshift({id, msg, self, time, progress})
                  } else {
                    vthis.messages.push({id, msg, self, time, progress});
                    vthis.toView = id;
                  }
                }
                vthis.saveAllKindsOfMsg(msg, id);
                const arrIndex = vthis.messages.findIndex(item => item.id === id);
                vthis.$set(vthis.messages[arrIndex], 'progress', 100);
                vthis.id = vthis.id + 1;
                vthis.radioCurrent = -1
                //逻辑部分-end
              }else {
                vthis.radioCurrent = -1
              }
            }
          })
        }
      })
    },
    //获取简历数据
    getData(){
      if(this.myResumeList.traditionalList.length || this.myResumeList.videoList.length) { //如果存在则不必请求
        return
      }
      const myid = uni.getStorageSync('userid')
      let params={
        personid:myid,
        currentPage: 1,
        pageSize: 9
      }
      applet_resume_List({personid:myid}).then(res => {
        let arr = res
        if(arr.length){
          // 获取文件后缀名
          arr.map((item)=>{
            let minSuffix=item.resumeUrl.slice(item.resumeUrl.length-6,item.resumeUrl.length)
            item.suffix=minSuffix.slice(minSuffix.search(/\./)+1,minSuffix.length)
          })
         //console.log(arr)
          this.$store.commit('user/setMyResumeList',{list:arr,type:1})
        }
      })
      applet_resume_videoResumeList(params).then(res=>{
        this.$store.commit('user/setMyResumeList',{list:res.list,type:2})
      })
    },
    //隐藏弹出框
    hideSendBox(){
      this.showSendResumeListStatus = false
      this.animation.height('0').step()
      this.animationData = this.animation.export()
    },
    // 显示隐藏发送简历的菜单栏
    showSendListBox () {
      this.showSendResumeListStatus = true
      this.animation.height('100%').step()
      this.animationData = this.animation.export()
    },
    //键盘失去焦点
    inputBlur(){
      this.keyboardHeight='0px'
      this.keyBoardFlag = false
    },
    //键盘高度变化
    keyboardHeightChange(e){
      this.keyBoardFlag = true
      this.keyboardHeight=e.detail.height + "px"
    },
    //back代表加载的是从前的消息，从头部加入到message数组里
    pushIntoMsgList(msgItem, back){
      const {self, msg, id, time, progress} = msgItem;
      //message消息数组去重，防止重复
      const flag = this.messages.findIndex(item=> item.id===msgItem.id);
      if(flag<0) {
        if(back){
          //如果是加载以前的消息，则从头部加入
          this.messages.unshift({id, msg, self, time,});
        } else {
          //加载的是当前的新消息，从尾部加入并跳转到当前消息
          this.messages.push({id, msg, self, time});
          this.setTimeout(()=> {
            this.toView = id;
          }, 100);
        }
      }
    },
    //发送消息到消息列表，msgItem是消息信息，temPath是需要上传的临时地址，back标志加入的前后
    addIntoMsgList(msgItem, temPath, back){
      const {id, msg, self, time, progress} = msgItem;
      let sendStatus = "发送中...";
      const flag = this.messages.findIndex(item=> item.id===msgItem.id);
      if(flag<0){
        if(back){
          this.messages.unshift({id, msg, self, time, progress, sendStatus})
        } else {
          this.messages.push({id, msg, self, time, progress, sendStatus});
          this.toView = id;
        }
      }
      if(temPath){
        this.uploadAllKindsOfFileMsg(id, temPath, msg);
      }else{
        this.saveAllKindsOfMsg(msg, id);
      }
      this.id = this.id + 1;
    },
    uploadAllKindsOfFileMsg(msgId, fileTemPath, msg){
      const self = this;
      let userid = uni.getStorageSync('userid');
      let fileType = this.parseFileType(fileTemPath);
      let uploadFileNameKey = "im_" + userid + '_' +dayjs().format('YYYYMMDDHHmmss')+'.'+fileType;
      const msgUrlType = this.parseMsgUrlType(msg.type);
      qiniuUploader.upload(
        fileTemPath,
        (realFile)=>{
          msg[msgUrlType] = realFile.fileURL;
		  if(!realFile.fileURL){
			  const arrIndex = self.messages.findIndex(item => item.id === msgId);
			  self.messages[arrIndex].progress = null
			  self.toast('发送失败，请重试！')
		  }
          self.saveAllKindsOfMsg(msg, msgId);
          const arrIndex = self.messages.findIndex(item => item.id === msgId);
          self.messages[arrIndex].progress = 100
        },
        () => {
          const arrIndex = self.messages.findIndex(item => item.id === msgId);
          self.messages[arrIndex].progress = null
          self.toast('发送失败，请重试！')
        },
        {key: uploadFileNameKey},
        (res)=>{
          const arrIndex = self.messages.findIndex(item => item.id === msgId);
          self.$set(self.messages[arrIndex], 'progress', res.progress);
        })
    },
    parseMsgUrlType(type){
      switch (type){
        case 'video': return 'tempFilePath';
        case 'picture': return 'path';
        case 'document': return 'path';
        case 'audio': return 'tempFilePath';
      }
    },
    //发送后端保存消息，msg是消息内容，msgId消息
    saveAllKindsOfMsg(msg, msgId){
      this.isSending = true;
      send_allKindsOf_msg({
        toId: this.userInfos.length>1?this.userInfos[1]._id:this.userInfos[0],
        groupId: this.groupId,
        msg,
      }).then( res =>{
        const index = this.messages.findIndex(item => item.id === msgId);
        this.messages[index].id = res.id;
        this.messages[index].sendStatus = "发送成功";
        this.isSending = false;
      }, fail =>{
        const index = this.messages.findIndex(item => item.id === msgId);
        this.messages[index].sendStatus = "发送失败";
        this.isSending = false;
      })
    },
    sendDocumentMsg(){
      const self = this;
      wx.chooseMessageFile({
				type:"file",
        extension:['doc', 'ppt', 'pdf', 'docx', 'pptx','xls','xlsx'],
        success: (info)=>{
          const docType = info.tempFiles[0].type
          if(docType !== 'file') {
            uni.showToast({
              title: '请选择正确文档格式',
              icon: 'none',
            })
          return;
          }
          info&&info.tempFiles.forEach(docInfo=>{
            const temPath = docInfo.path;
            self.addIntoMsgList({
              msg: {...docInfo, type: 'document'},
              progress: 1, id: 'm'+this.id, self:1,
              time: '刚刚',
            }, temPath, false)
          })
        }
      })
    },
    parseFileType(fileName){
      const names = fileName.split('.');
      return names.pop();
    },
    sendVideoMsg(){
      const self = this;
      let userid = uni.getStorageSync('userid');
      let uploadFileNameKey = "im_" + userid + '_' + dayjs().format('YYYYMMDDHHmmss')
      uni.chooseVideo({
        success: (videoInfo) => {
          const temPath = videoInfo.tempFilePath;
          self.addIntoMsgList({
            msg: {temPath, type: 'video'},
            progress: 1, id: 'm'+this.id, self: 1,
            time: '刚刚',
          }, temPath, false)
        },
      })
    },
    sendPicture(){
      const self = this;
      uni.chooseImage({
        success: (res)=>{
          res.tempFiles.forEach(fileInfo=>{
            const temPath = fileInfo.path;
            self.addIntoMsgList({
              msg: {...fileInfo, type: 'picture'},
              progress: 1, id: 'm'+this.id, self:1,
              time: '刚刚'
            }, temPath, false)
          })
        },
      })
    },
    async sendTextMsg(){
      if(!this.input.trim()){
        return;
      }
      const msg = this.input;
      let flag = true;
      this.disabled = true
      await this.sensitiveDetection(msg).then(res =>{
        flag = res;
      })
      if(!flag){
        return false;
      }
      this.addIntoMsgList({
        msg:{content: msg, type: 'text', progress: 1},
        id: 'm'+this.id, self:1, time: '刚刚'
      }, '',false);
      this.disabled = false
      this.input = '';
    },
    tapDocumentMsg(filePath){
      this.downloadAndOpenDocument(filePath);
    },
    tapPictureMsg(msg){
      uni.previewImage({
        urls: [msg.path],
      })
    },
    tapAudioMessage(item){
      this.currentAudioMessage = item.id;
      this.innerAudioContext.src = item.msg.tempFilePath;
      this.innerAudioContext.play();
    },
    initAudioRecord(){
      const self = this;
      this.recorderManager.onStart((e)=>{
        self.onRecord = true;
      });
      this.recorderManager.onStop(fileInfo=>{
        this.recordTip = '向右划动取消发送'
        self.onRecord = false;
        if(fileInfo.duration<1000){
          uni.showToast({
            title: '语音时间过短，请重新录制',
            icon: 'none',
          })
          return;
        }
        if(this.cancelFlag) {
          return;
        }
        self.addIntoMsgList({
          msg: {...fileInfo, type: 'audio'},
          progress: 1, id: 'm'+this.id, self:1, time: '刚刚',
        }, fileInfo.tempFilePath, false);
      });
      this.innerAudioContext.obeyMuteSwitch = false;
      this.innerAudioContext.onPlay(res => {
       //console.log("onPlay 语音开始播放:");
      })
      this.innerAudioContext.onEnded(res=>{
       //console.log("onEnd 语音播放完毕")
      })
      this.innerAudioContext.onStop(res=>{
       //console.log("onStop 语音停止播放")
      })
    },
    loadInitData(name, toId, groupId){
      if (name) {
        this.title = `与${name}的沟通`
      }
      if (toId) {
        create_im_group({
          toId
        }).then(data => {
          this.groupId = data.groupId;
          this.title = `与${data.name}的沟通`
          this.initMessageData();
        })

      } else {
        this.groupId = groupId;
        this.initMessageData();
      }
    },
    recordStart(e){
     //console.log(e)
      if(e.touches.length>1){
        return;
      }
      this.initPointX = e.touches[0].clientX;
      this.recorderManager.start({format: 'mp3'});
    },
    recordEnd(e){
     //console.log(e);
      if(e.changedTouches[0].clientX-this.initPointX>100){
        this.cancelFlag = true;
      }else {
        this.cancelFlag = false;
      }
      const self = this;
      setTimeout(self.recorderManager.stop, 100);
    },
    recordMove(e){
      if(e.touches[0].clientX - this.initPointX>100){
        this.recordTip = '松开手指取消发送';
      }else {
        this.recordTip = '向右划动取消发送';
      }
    },
    showMoreContent(){
      this.showMore = !this.showMore;
    },
    initMessageData() {
      const that = this;
      list_im_group_user(this.groupId).then(data => {
        this.userInfos = data.items;
        this.loadMessages();
      });
      this.loadNewMessage();
      this.timer = setInterval(() => {
        that.loadNewMessage();
      }, 10000);
    },
    initQiniu(){
      const option = {
        region: 'ECN',
        domain: 'https://qiniu.chinardr.net',
        //从指定 url 通过 HTTP GET 获取 uptoken，返回的格式必须是 json 且包含 uptoken 字段，例如： {"uptoken": "0MLvWPnyy..."}
        uptokenURL: baseURL + 'applet/upload/getQiniuUploadToken',
        shouldUseQiniuFileName: false,
      }
      qiniuUploader.init(option);
    },
    loadMessages() {
      const that = this;
     //console.log(this.messages);
      list_im_group_content(this.groupId, {
        startId: this.messages.length > 0 ? this.messages[0].id : ''
      }).then(data => {
		if(data && data.items && data.items.length){
			try{
				data.items.reverse().forEach(item=>{
				  this.pushIntoMsgList(item, true);
				})
				this.toView = (data.items.reverse())[data.items.length - 1].id
			}
			catch(ex){}
		}
      });
    },
    click(e) {
      const id = e.target.dataset.id;
      const event = this.event[id];
      this.input = event;
    },
    loadNewMessage() {
      const that = this;
      list_im_group_new_content(that.groupId).then(data => {
        const message = data.items;
        if (message.length > 0) {
          message.forEach(item=>{
            this.pushIntoMsgList(item);
          })
        }
      }).catch(error => console.log(error));
    },
    sendResume() {
      let realName = this.getMyCardInfo().realName;
      let traditionalList = this.myResumeList.traditionalList.length;
      let videoList = this.myResumeList.videoList.length;
      if(!realName){
        uni.showToast({
          icon: "none",
          title:"无法发送简历,请先完善你的职业信息"
        })
        return;
      }
      if(!traditionalList && !videoList){
        uni.showToast({
          icon: "none",
          title:"无法发送简历,请先上传您的简历"
        })
        return;
      }
      this.showSendListBox()
    },
    back() {
      if(this.isSending){
        uni.showToast({
          title: '消息发送中,请稍等',
          icon: 'none',
        })
        return;
      }
    	let pages = getCurrentPages();
    	let currPage = pages[pages.length - 1];   //当前页面
    	let prevPage = pages[pages.length - 2];  //上一个页面
    	if(prevPage && prevPage.route && prevPage.route.indexOf("/jump") != -1){
    		uni.switchTab({
    			url:'/tabBar/home/index'
    		});
    		return;
    	}

    	uni.navigateBack({
    		success:() => {
    			//console.log('success')
    		},
    		fail:() => {
    			//console.log('fail')
    			uni.switchTab({
    				url:'/tabBar/home/index'
    			})
    		}
    	})
    }
  }
}
</script>

<style lang="scss">
.positionTag {
  width: 100vw;
  background-color: #F9F9F9;
}
.nav-bar-top{
  position: relative;
}

.picture-hover{
  background-color: #8a6de9 !important;
}
.contains{
  position: relative;
  width: 100%;
  height: 100vh;
  background-color: rgb(242, 242, 242);
}
.mask {
  z-index: 10001;
  position: absolute;
  width: 100%;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5)
}
.messages {
  height: 76vh;
  overflow: hidden;
  // padding-top: 40rpx;
  box-sizing: border-box;
}
.messages-show-more{

}
.msg-item {
  display: flex;
  flex-direction: row;
  margin-bottom: 15rpx;
  .avater-wapper {
    width: 68.84rpx;
    height: 68.84rpx;
    margin-left: 54.34rpx;
    .avater {
      width: 68.84rpx;
      height: 68.84rpx;
      border-radius: 68.84rpx;
    }
  }
  .avater-wapper-right {
    width: 68.84rpx;
    height: 68.84rpx;
    margin-right: 54.34rpx;
    margin-left: 38.04rpx;
    .avater {
      width: 68.84rpx;
      height: 68.84rpx;
      border-radius: 68.84rpx;
    }
  }
  :not(:first-of-type) {
    //margin-top: 40rpx;
  }
  .self {
    margin-left: 100rpx;
    text-align: right;
  }
}
.other {
  .message-wapper{
    margin-right: 100rpx;
    text-align: left;
    .document{
      justify-content: flex-start;
    }
    .video{
      .msg-video{
        width: 100%;
        height: 300rpx;
      }
    }
    .audio{
      justify-content: flex-start;
    }
    .picture{
      justify-content: flex-start;
    }
  }
}


.message-wapper {
  flex: 3;
  overflow: hidden;
  margin-left: 38.04rpx;
  float: right;
  .nickname {
    font-size: 14px;
    color: #333333;
    font-weight: normal;
  }
  .time {
    font-family: PingFangSC;
    font-size: 11px;
    color: #9b9b9b;
    margin-top: 8rpx;
  }
  .audio{
    display: flex;
    justify-content: flex-end;
    margin-top: 10rpx;
    align-items: center;
    .audio-message{
      color: black;
      border-radius: 10rpx;
      height: 64rpx;
      display: flex;
      align-items: center;
      min-width: 150rpx;
      background-color: white;
      .iconfont{
        margin-left: 20rpx;
      }
    }
    .audio-message-hover{
      background-color: grey;
    }
    .voice-time{
      color: grey;
      margin-left: 6rpx;
    }
  }
  .picture{
    margin-top: 10rpx;
    display: flex;
    align-items: center;
    justify-content: flex-end;

    .msg-picture{
      width: 400rpx;
      height: 260rpx;
    }
  }
  .video{
    margin-top: 10rpx;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    .msg-video{
      width: 400rpx;
      height: 260rpx;
    }
  }
  .document{
    margin-top: 10rpx;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    .document-msg{
      padding: 20rpx;
      width: 360rpx;
      border-radius: 20rpx;
      background-color: #FFFFFF;
      justify-content: space-between;
      .document-title{
        word-break: break-all;
        width: 230rpx;
        font-size: 30rpx;
        text-align: left;
      }
      .iconfont{
        color: #8a6de9;
        font-size: 120rpx;
      }
    }
  }
  .text{
    margin-top: 10rpx;
    background-color: #f2f2f2;
    display: inline-block;
    font-size: 30px;
    word-break: break-all;
  }
  .msg-loading{
    border: none;
    line-height: 80rpx;
    height: 80rpx;
    margin: 0rpx;
    color: #5a5a5a;
    font-size: 26rpx;
  }
}
.image-border {
  border-radius: 10rpx;
  padding: 16rpx 22rpx 16rpx 22rpx;
  background-color: #FFFFFF;
  color: #000000;
  text-align: left;
  font-size: 26rpx;
  font-display: normal;
  max-width: 390rpx;
}

.image-border .right {
  background-color: #4a90e2;
  color: #FFFFFF;
  word-break: break-all;
}

.doctpye-icon {
  float: right;
  margin-right: 10rpx;
  width: 100rpx;
  height: 100rpx;
  font-size: 100rpx;
}

.send-container {
  min-height: 172.1rpx;
  width: 100%;
  position: fixed;
  bottom: 0px;
  z-index: 10500;
  background-color: #f9f9f9;
  .sendResumeBox {
    border-radius: 20px;
    z-index: 20000;
    position: absolute;
    height: 0;
    width: 100%;
    bottom: 0;
    background-color: #fff;
    > view {
      box-sizing: border-box;
      padding: 0 60rpx;
      height: 100%;
      .sendResumeBoxScroll {
        height: 100%;
        .listItem {
          margin: 10rpx 0;
        }
        .resumeType {
          margin-top: 30rpx;
          text-align: center;
          font-size: 16px;
          font-weight: bold;
          color: #5D879A;
          padding: 20 0rpx;
        }
        text {
          font-size: 14px;
        }
      }
    }
  }
}
.show-more{
  min-height: 518.11rpx;
}

.tag-container {
  margin-left: 47.1rpx;
  margin-bottom: 18rpx;
  margin-top: 6.5px;

}

.tag-container view {
  height: 35rpx;
  line-height: 35rpx;
  border-radius: 15px;
  padding: 6rpx 27rpx;
  background-color: #ffffff;
  display: inline-block;
  color: #4492e8;
  font-size: 10px;
  margin-right: 30rpx;
  font-weight: normal;
}

.input-container {
  box-sizing: border-box;
  padding-left: 45rpx;
  padding-right: 20rpx;
  display: flex;
  flex-direction: row;
  width: 100%;
  margin-top: 3.5px;
  min-height: 58rpx;
  .input_text {
    padding: 15.28rpx 0;
    background-color: #FFFFFF;
    flex: 1;
    color: #333333;
    font-size: 14px;
  }
  .send {
    width: 130rpx;
    height: 58rpx;
    line-height: 56rpx;
    background-color: #4a90e2;
    color: #FFFFFF;
    text-align: center;
    font-weight: 600;
    font-size: 12px;
    margin-right: 10rpx;
  }
  .paperplane {
    width: 68rpx;
    height: 58rpx;
    line-height: 58rpx;
    margin-right: 10rpx;
    .iconfont{
      font-size: 50rpx;
      color: dimgrey;
    }
  }
  .send-hover{
    background-color: salmon;
  }
}
.input-box-root{
  padding: 30rpx 40rpx 20rpx 30rpx;
  .input-box{
    width: 100%;
    display: grid;
    justify-content: space-around;
    grid-template-columns: repeat(4, 140rpx);
    grid-template-rows: repeat(2, 160rpx);
    .box-item{
      border-radius: 10rpx;
      .iconfont{
        border-radius: 10rpx;
        color: 	#696969;
        text-align: center;
        font-size: 60rpx;
        line-height: 120rpx;
        background-color: #FFFFFF;
      }
      .item-title{
        text-align: center;
        height: 40rpx;
        font-size: 26rpx;
        color: #9b9b9b;
        line-height: 40rpx;
      }
      .item-hover{
        background-color: 	#A9A9A9;
      }
    }
  }
}
.rdricon- {
  width: 50rpx;
  height: 50rpx;
  margin-top: 5rpx;
  margin-left: 8rpx;
  font-size: 45rpx;
  color: #555555;
  /* 		transform: rotate(120deg); */
}

.icon {
  width: 1em;
  height: 1em;
  vertical-align: -0.15em;
  fill: currentColor;
  overflow: hidden;
}
.record-show{
  position: fixed;
  top: 40%;
  height: 20%;
  width: 40%;
  left: 30%;
  background-color: rgba(169, 169, 169, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 30rpx;
  flex-direction: column;
  .iconfont{
    line-height: 100rpx;
    font-size: 100rpx;
  }
  .record-tip{
    margin-top: 20rpx;
  }
}




</style>
