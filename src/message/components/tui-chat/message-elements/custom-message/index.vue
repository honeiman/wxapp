<template>
	<view>
    <view class="tip-message"  v-if="renderDom[0].type === 'gccreater'">
    	<view class="text-message">{{ renderDom[0].title }}</view>
    </view>
		<view v-if="renderDom[0].type === 'videoresume'">
      <view class="video">
        <video class="msg-video" :src="renderDom[0].videoUrl" show-center-play-btn="true"/>
      </view>

		</view>

    <view v-if="renderDom[0].type === 'resume'">
    	<view class="TUI-fileMessage">
    		<view class="fileMessage">
    			<view class="fileMessage-box">
    				<image class="file-icon" src="https://qiniu.chinardr.net/static/im/images/file.png"></image>
    				<label @tap="downloadresumeConfirm" class="file-title">{{ renderDom[0].title }}</label>
    			</view>
    		</view>
    	</view>

    </view>

		<view v-if="renderDom[0].type === 'consultion'" :class="'custom-message ' + (isMine ? 'my-custom' : '')">
			<view class="custom-content">
				<view class="custom-content-title">{{ renderDom[0].title }}</view>
				<view v-for="(item, index) in renderDom[0].item" :key="index" class="custom-content-description" :id="item.key">{{ item.key }}</view>
				<view class="custom-content-description">{{ renderDom[0].description }}</view>
			</view>
		</view>
		<view v-if="renderDom[0].type === 'evaluation'" :class="'custom-message ' + (isMine ? 'my-custom' : '')">
			<view class="custom-content">
				<view class="custom-content-title">{{ renderDom[0].title }}</view>
				<view class="custom-content-score">
					<image v-for="(item, index) in renderDom[0].score" :key="index" class="score-star" src="https://qiniu.chinardr.net/static/im/images/star.png"></image>
				</view>
				<view class="custom-content-description">{{ renderDom[0].description }}</view>
			</view>
		</view>

    <view v-if="renderDom[0].type === 'file'">
    	<view class="TUI-fileMessage">
    		<view class="fileMessage">
    			<view class="fileMessage-box">
    				<image class="file-icon" src="https://qiniu.chinardr.net/static/im/images/file.png"></image>
    				<label @tap="downloadConfirm" class="file-title">{{ renderDom[0].title }}</label>
    			</view>
    		</view>
    	</view>
    </view>

    <view v-if="renderDom[0].type === 'page'">
      <view class="TUI-pageMessage" v-if="renderDom[0].extension && renderDom[0].extension.gbImageUrl" @click="gotoPage(renderDom[0].extension)">
        <view class="box-logo">
        <image class="img-logo" src="/static/tabbar/kanban.svg"></image>RDR视聘</view>
        <view class="box-head">公益招聘平台 - {{ renderDom[0].extension.userName || ""}}</view>
        <view class="box-img"><image class="img-page" :src="renderDom[0].extension.gbImageUrl"></image></view>
        <view class="box-bottom">小程序</view>
      </view>
    </view>

    <view v-if="renderDom[0].type === 'image'">
        <view class="TUI-ImageMessage" @tap="previewImage">
          <image :class="'image-message ' + (isMine ? 'my-image' : '')" mode="widthFix" :src="renderDom[0].fileUrl"></image>
        </view>
     </view>

     <view v-if="renderDom[0].type === 'mp4'">

         <video class="msg-video" :src="renderDom[0].fileUrl" show-center-play-btn="true"/>

     	<!--image class="video-icon" src="https://qiniu.chinardr.net/static/im/images/video-play.png"></image-->
     </view>

    <view v-if="renderDom[0].type === 'aac'">
    <view :class="'audio-message ' + (isMine ? 'my-audio' : '')">
      <image class="audio-icon" src="https://qiniu.chinardr.net/static/im/images/audio-msg.png"></image>
      <view class="audio " @click="handlePlayAudioMessage" :style="'width: ' + 120 + 'rpx'">{{ '" ' + Math.floor(renderDom[0].file.duration/1000) }}</view>
    </view>
   </view>

		<view v-if="renderDom[0].type === 'group_create'" :class="'custom-message ' + (isMine ? 'my-custom' : '')">
			<view class="custom-content-text">{{ renderDom[0].text }}</view>
		</view>
		<view v-if="renderDom[0].type === 'c2cCalling' || renderDom[0].type === 'groupCalling'" :class="'custom-message ' + (isMine ? 'my-custom' : '')">
			<view class="custom-content-text">{{ renderDom[0].text }}</view>
		</view>
		<view v-if="renderDom[0].type === 'notSupport'" class="message-body-span text-message">
			<view class="message-body-span-text">{{ renderDom[0].text }}</view>
		</view>


  <!--view class="pop" v-if="Show">
  	<view class="text-box"><text class="download-confirm" @tap.stop="downloadConfirm">下载</text></view>
  	<view class="text-box"><text class="abandon" @tap="cancel">取消</text></view>
  </view-->

	</view>

</template>

<script>
import { formateTime } from '../../../../components/base/common';
export default {
	data() {
		return {
      Show: false,
     // filePayload: {}
    };
	},
	components: {},
	props: {
		message: {
			type: Object,
			default: () => {}
		},
		isMine: {
			type: Boolean,
			default: true
		}
	},
	watch: {
		message: {
			handler: function(newVal) {
				this.setData({
					message: newVal,
					renderDom: this.parseCustom(newVal)
				});
			},
			immediate: true,
			deep: true
		}
	},
	methods: {
    download() {
      let self = this
       uni.showModal({
         title: '提示',
         content: '确定要下载文档吗?',
         success: function (res) {
           if (res.confirm) {
             self.downloadConfirm()
           }else {

           }
         }
       })
    },
    previewImage() {
    	uni.previewImage({
    		current: this.renderDom[0].fileUrl,
    		// 当前显示图片的http链接
    		urls: [this.renderDom[0].fileUrl]
    	});
    },
    downloadresume(){
      let self = this
       uni.showModal({
         title: '提示',
         content: '确定要下载文档吗?',
         success: function (res) {
           if (res.confirm) {
             self.downloadresumeConfirm()
           }else {

           }
         }
       })
    },
    downloadresumeConfirm() {

      //console.log(this.renderDom)
      let fileUrl = this.renderDom[0].resumeUrl
      //console.log(fileUrl)
      this.downloadAndOpenDocument(fileUrl);
    	// uni.downloadFile({
    	// 	url: fileUrl,

    	// 	success(res) {
    	// 		const filePath = res.tempFilePath;
    	// 		uni.openDocument({
    	// 			filePath,

    	// 			success() {
    	// 				console.log('打开文档成功');
    	// 			}
    	// 		});
    	// 	}
    	// });
    },
	handlePlayAudioMessage() {
		this.$emit("setAudioPlay",this.renderDom[0].file.tempFilePath);
	},
    downloadConfirm() {

      //console.log(this.renderDom)
      let fileUrl = this.renderDom[0].fileUrl
       this.downloadAndOpenDocument(fileUrl);
      //console.log(fileUrl)
    	// uni.downloadFile({
    	// 	url: fileUrl,

    	// 	success(res) {
    	// 		const filePath = res.tempFilePath;
    	// 		uni.openDocument({
    	// 			filePath,

    	// 			success() {
    	// 				console.log('打开文档成功');
    	// 			}
    	// 		});
    	// 	}
    	// });
    },

    cancel() {
    	this.setData({
    		Show: false
    	});
    },
		// 解析音视频通话消息
		extractCallingInfoFromMessage(message) {
			const callingmessage = JSON.parse(message.payload.data);
			if (callingmessage.businessID !== 1) {
				return '';
			}
			const objectData = JSON.parse(callingmessage.data);
			switch (callingmessage.actionType) {
				case 1: {
					if (objectData.call_end >= 0 && !callingmessage.groupID) {
						return `通话时长：${formateTime(objectData.call_end)}`;
					}
					if (callingmessage.groupID) {
						return '结束群聊';
					}
					if (objectData.data && objectData.data.cmd === 'switchToAudio') {
						return '切换语音通话';
					}
					if (objectData.data && objectData.data.cmd === 'switchToVideo') {
						return '切换视频通话';
					}
					return '发起通话';
				}
				case 2:
					return '取消通话';
				case 3:
					if (objectData.data && objectData.data.cmd === 'switchToAudio') {
						return '切换语音通话';
					}
					if (objectData.data && objectData.data.cmd === 'switchToVideo') {
						return '切换视频通话';
					}
					return '已接听';
				case 4:
					return '拒绝通话';
				case 5:
					if (objectData.data && objectData.data.cmd === 'switchToAudio') {
						return '切换语音通话';
					}
					if (objectData.data && objectData.data.cmd === 'switchToVideo') {
						return '切换视频通话';
					}
					return '无应答';
				default:
					return '';
			}
		},

	 parseCustom(message) {
			//console.log(message)
			//console.log(message.payload.extension)
      if (message.payload.data === 'aac') {
        const extension = JSON.parse(message.payload.extension);
        const renderDom = [
          {
            type: 'aac',
            name: 'custom',
            title: extension.title || '',
            file: extension.file || ''
          }
        ];
        return renderDom;
      }
      if (message.payload.extension.indexOf('创建群组')!=-1)
			{
				const extension = message.payload.extension.replace('创建群组','')
				let tmp ={}
				const renderDom = [
					{
						type: 'gccreater',
						name: 'custom',
						title: message.nick+'创建群组' || ''
					}
				];


				return renderDom;
			}
			// 约定自定义消息的 data 字段作为区分，不解析的不进行展示
			if (message.payload.data === 'resume') {
				const extension = JSON.parse(message.payload.extension);
				const renderDom = [
					{
						type: 'resume',
						name: 'custom',
						title: extension.title || '',
						resumeUrl: extension.resumeUrl || ''
						//price: extension.price || 0,
						//description: message.payload.description
					}
				];
				return renderDom;
			}
      if (message.payload.data === 'videoresume') {
      	const extension = JSON.parse(message.payload.extension);
      	const renderDom = [
      		{
      			type: 'videoresume',
      			name: 'custom',
      			title: extension.title || '',
      			videoUrl: extension.videoUrl || ''
      			//price: extension.price || 0,
      			//description: message.payload.description
      		}
      	];
      	return renderDom;
      }
      // 文件消息
			if (message.payload.data === 'file') {
				const extension = JSON.parse(message.payload.extension);
				const renderDom = [
					{
						type: 'file',
						name: 'custom',
						title: extension.title || '',
						fileUrl: extension.fileUrl || ''
					}
				];
				return renderDom;
			}
      // 文件消息
      if (message.payload.data === 'image') {
      	const extension = JSON.parse(message.payload.extension);
      	const renderDom = [
      		{
      			type: 'image',
      			name: 'custom',
      			title: extension.title || '',
      			fileUrl: extension.fileUrl || ''
      		}
      	];
      	return renderDom;
      }
      // 文件消息
      if (message.payload.data === 'mp4') {
      	const extension = JSON.parse(message.payload.extension);
      	const renderDom = [
      		{
      			type: 'mp4',
      			name: 'custom',
      			title: extension.title || '',
      			fileUrl: extension.fileUrl || ''
      		}
      	];
      	return renderDom;
      }
      // 客服咨询
			if (message.payload.data === 'consultion') {
				const extension = JSON.parse(message.payload.extension);
				const renderDom = [
					{
						type: 'consultion',
						title: extension.title || '',
						item: extension.item || 0,
						description: extension.description
					}
				];
				return renderDom;
			} // 服务评价

			if (message.payload.data === 'evaluation') {
				const extension = JSON.parse(message.payload.extension);
				const renderDom = [
					{
						type: 'evaluation',
						title: message.payload.description,
						score: extension.score,
						description: extension.comment
					}
				];
				return renderDom;
			} // 群消息解析
			// 群消息解析
			if (message.payload.data === 'group_create') {
				const renderDom = [
					{
						type: 'group_create',
						text: message.payload.extension
					}
				];
				return renderDom;
			}


      // 主页消息
      if (message.payload.data === 'page') {
      	const extension = JSON.parse(message.payload.extension) || {};
      	const renderDom = [
      		{
      			type: 'page',
      			name: 'custom',
      			title: '',
      			fileUrl: '',
            extension:extension
      		}
      	];
      	return renderDom;
      }

     

			// 音视频通话消息解析
      if(message.payload.data && message.payload.data.indexOf("businessID") > -1){
        const callingmessage = JSON.parse(message.payload.data);

        if (callingmessage.businessID === 1) {
          if (message.conversationType === 'GROUP') {
            if (message.payload.data.actionType === 5) {
              message.nick = message.payload.data.inviteeList ? message.payload.data.inviteeList.join(',') : message.from;
            }
            const _text = this.extractCallingInfoFromMessage(message);
            const groupText = `${_text}`;
            const renderDom = [
              {
                type: 'groupCalling',
                text: groupText,
                userIDList: []
              }
            ];
            return renderDom;
          }
          if (message.conversationType === 'C2C') {
            const c2cText = this.extractCallingInfoFromMessage(message);
            const renderDom = [
              {
                type: 'c2cCalling',
                text: c2cText
              }
            ];
            return renderDom;
          }
        }
      }
      
      
			if (message.payload.data === 'group_create') {
				const renderDom = [
					{
						type: 'group_create',
						text: message.payload.extension
					}
				];
				return renderDom;
			}

			return [
				{
					type: 'notSupport',
					text: '[自定义消息]'
				}
			];
		},
    gotoPage(extension){
        let item = extension || {};
        if(!item.userid){
          return
        }

        if(item.isEnterpriseFounder && item.enterpriseId){
          this.navToEnterprise(item);
        }
        else{
          this.navToUser(item)

        }
    }
	}
};
</script>
<style>
@import './index.css';
</style>
