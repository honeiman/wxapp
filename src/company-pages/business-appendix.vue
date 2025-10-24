<template>
  <view class="appendix">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="企业附件管理" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <view class="resume-detail">
      <view class="title"> 轻松上传附件 </view>
      <view class="resume">
        <view class="detail-title">
          第一步，将文件发送至微信(文件传输助手，自己或好友)<br />
          第二步，点击“上传附件”进入文件选择界面<br />
          第三步，选择文件并上传<br />
          提示：文件大小不能大于10Mb，最多上传十个文件，支持doc、docx，ppt、pptx，pdf、xls，xlsx格式的上传。<br />
          附件将公开显示在企业主页中。
        </view>
        <view class="upload-preview">
          <bg-view>
            <button @tap="upload" class="upload-btn">上传附件</button>
          </bg-view>
          <view class="appendix_list" v-if="fileList.length">
            <view class="file_item flex" v-for="n in fileList" :key='n._id'>
              <i class='file_icon iconfont' 
              :class="n.iconInfo.tag"
              :style="{color:n.iconInfo.color}"
              @tap="previewFile(n)"
              ></i>
              <view class="file_detail text-ellipsis" @tap="previewFile(n)">
                <view class="file_name">{{n.albumName}}</view>
                <text>{{n.albumSize}} 上传于{{n.cTime | getDateDiff}}</text>
              </view>
              <i class='del_icon iconfont icon-danchuhou-copy' @tap.stop="delFile(n)"></i>
            </view>
          </view>
          <view style="height: 543.47rpx;" v-else>
            <no-data title="您还未上传附件"></no-data>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  import {
    baseURL
  } from '@/utils/const.js';
  import dayjs from 'dayjs';
  import qiniuUploader from '@/utils/qiniuUploader.js'
  import {
    enterprise_appendixCreate,
    enterprise_appendixDelete,
    enterprise_getAppendixList
  } from '@/api/enterprise'
  export default {
    data() {
      return {
        // icon图标的map数据
        fileIcons: [
          ['pdf',{tag:'icon-a-pdf',color:'rgb(255,112,69)'}],
          ['ppt',{tag:'icon-a-ppt',color:'rgb(253,70,59)'}],
          ['pptx',{tag:'icon-a-pptx',color:'rgb(253,70,59)'}],
          ['doc',{tag:'icon-a-doc',color:'rgb(69,142,243)'}],
          ['docx',{tag:'icon-a-docx',color:'rgb(69,142,243)'}],
          ['xls',{tag:'icon-a-xls',color:'rgb(21,190,122)'}],
          ['xlsx',{tag:'icon-a-xlsx',color:'rgb(21,190,122)'}]
        ],
        list:[],
        // 企业附件列表
        fileList:[]
      };
    },
    onLoad(opt) {
      this.enterpriseId = opt.enterpriseId || ''
      // this.mockfileGet()
      qiniuUploader.initQiniu(baseURL);
      this.getAppendixList()
    },
    methods: {
      getFileIocn(file) {
        let list = file.split('.')
        let fileFormat = list[list.length-1]
        const iconMap = new Map(this.fileIcons)
        return iconMap.get(fileFormat)
      },
      // 获取企业附件列表
      getAppendixList() {
        uni.showLoading({
          mask:true,
          title:'数据获取中...'
        })
        return enterprise_getAppendixList({
          albumEnterpriseId:this.enterpriseId
        })
        .then(res => {
          if(res.length) {
            this.fileList = res.map((item,index)=> {
              item.iconInfo = this.getFileIocn(item.albumName)
              return item
            })
          }else {
            this.fileList = []
          }
        })
        .catch(err => {
          console.log(err);
        })
        .finally(() => {
          uni.hideLoading()
        })
      },
      upload() {
        if(this.fileList.length >= 10) {
          return uni.showModal({
            title:'提示',
            content:'最多只能上传10个文件！',
            showCancel:false
          })
        }
        uni.chooseMessageFile({
          count: 1, // 文件总数
          type: 'file', // 文件类型
          extension: ['doc', 'docx', 'pdf', 'pptx', 'ppt', 'xls', 'xlsx'], // 指定后缀名
          success: (e) => {
           console.log('选择成功', e.tempFiles)
            // this.loadingUpload = true;
            this.uploadDocument(e.tempFiles[0])
          },
          fail: (err) => {
            // 取消上传
           console.log(err);
          }
        });
      },
      // 上传文档
      uploadDocument(file) {
        let {
          path,
          size,
          name
        } = file
        // 文档不能大于10MB
        if (size > 1024 * 1024 * 10) {
          this.toast('文件过大，请重试！')
          return
        }
        uni.showLoading({
          title: '上传中...',
          mask: true
        })
        let suffix = path.split('.')[1]
        let enterpriseId = this.enterpriseId;
        //简历加前缀
        let _uploadFileNameKey = "appendix_" + enterpriseId + "_" + dayjs().format('YYYYMMDDHHmmss')+'.'+suffix
        // console.log(path);
        qiniuUploader.upload(path, res => {
          enterprise_appendixCreate({
            albumEnterpriseId:enterpriseId,
            albumName:name,
            albumUrl:res.fileURL,
            albumSize:size
          }).then(addRes => {
            console.log(addRes);
            this.getAppendixList()
            // 同步更新主页数据
            this.postRefreshEvent()
            uni.hideLoading()
          })
        },
          err => {
            uni.hideLoading()
            this.toast('上传失败，请重试！')
            uni.$emit('uploadResumeStatus', false)
            getApp().logTrack.track('error', {
              errorType: 'appenixDocumentUpload',
              errorDesc: '对象存储fileURL异常',
              errorMsg: JSON.stringify(err)
            });
          },
          {
            key: _uploadFileNameKey
          })
      },
      // 预览附件
      previewFile(item) {
        try{
          this.downloadAndOpenDocument(item.albumUrl)
        }catch(err) {
          this.toast('打开失败，请重试！')
        }
      },
      // 删除附件
      delFile(item) {
        uni.showModal({
          title:'提示',
          content:`确认删除附件-${item.albumName}?`,
          confirmColor:"#ff3542",
          success: (res) => {
            if(res.confirm) {
              return enterprise_appendixDelete({
                albumEnterpriseId:item.albumEnterpriseId,
                fileAlbumId:item._id
              })
              .then(res => {
                this.getAppendixList()
                // 同步更新主页数据
                this.postRefreshEvent()
              })
              .catch(err => {
                this.toast('删除失败，请重试！')
              })
            }
          }
        })
      },
      // 数据改动过后更新企业主页数据
      postRefreshEvent() {
        uni.$emit('refreshAppendix');
      }
    }
  }
</script>

<style lang="scss">
  .appendix {
    background-color: #F1F1F1;
    min-height: 100vh;
  }
  .resume-detail {
    padding: 0 28.98rpx;

    .title {
      line-height: 45.28rpx;
      font-size: 18px;
      font-weight: 600;
      margin: 0 0 30.79rpx;
      padding-top: 41.66rpx;
    }

    .resume {
      margin-bottom: 36.23rpx;

      .detail-title {
        font-size: 14px;
        color: #5a5a5a;
        line-height: 45.23rpx;
      }

      .upload-preview {
        background-color: #FFF;
        min-height: 543.47rpx;
        border-radius: 15.05rpx;
        padding-bottom: 18.11rpx;
        box-sizing: border-box;
        overflow:hidden;
        margin-top: 27.17rpx;
        box-shadow: 2px 2px 8px 3px #eaeaea;
        .upload-btn {
          margin: auto;
          width: 90%;
          margin-top: 27.17rpx;
        }
        .appendix_list {
          width: 90%;
          margin: auto;
          .file_item {
            position: relative;
            border-bottom: 1.81rpx solid #F1F1F1;
            box-sizing: border-box;
            padding: 26.23rpx 9.05rpx;
          }
          .file_detail {
            width: 72%;
            text {
              font-size: 14px;
              color: #5a5a5a;
              display: block;
              margin-top: 9.05rpx;
            }
          }
          .file_icon {
            font-size: 86.46rpx;
            color: #006FFF;
            margin-right: 18.11rpx;
          }
          .file_name {
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .del_icon {
            position: absolute;
            top: 50%;
            bottom: 50%;
            right: 18.11rpx;
            font-size: 20px;
            transform: translateY(-10px);
          }
        }
      }
    }

    .submit-box {
      width: 181.15rpx;
      height: 54.34rpx;
      margin: 48.91rpx auto 0;
      border-radius: 9.05rpx;
      overflow: hidden;

      button {
        line-height: 54.34rpx;
        font-size: 13px;
        font-weight: 500;
      }
    }
  }
</style>
