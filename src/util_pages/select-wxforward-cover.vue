/*
  * @Description: 视频微信转发封面
  * @Version: 1.0.0
  * LYW
  */
<template>
  <view class="wxapp-cover">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="微信转发封面" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <view class="content">
      <view class="preView">
        <view class="logo flex center-v">
          <image src="/static/tabbar/kanban.svg" mode="aspectFill"></image>
          <text>RDR视聘</text>
        </view>
        <view class="logo_title">
          人大人公益招聘-{{userCardInfo.myCardInfo.realName || userCardInfo.myCardInfo.nickName || '微信用户'}}
        </view>
        <image class="wxCover" :src="coverImg ? coverImg : addImg" mode="aspectFill" @tap="forwardCover"></image>
      </view>
      <view class="procBtn flex">
        <button type="default" @tap="cancelSub">取消</button>
        <button type="default" @tap="affirmSub">确认</button>
      </view>
    </view>
    <okingtz-cropper ref="cropper"
    :image="beforClipSrc"
    :customCancelButton="true"
    selectButtonText="返回"
    :fixedNumber="[5,4]"
    @uploadSuccess="uploadSuccess"
    @customCancel="customCancel">
    </okingtz-cropper>
  </view>
</template>

<script>
  import {
    mapState
  } from 'vuex'
  import qiniuUploader from "@/utils/qiniuUploader";
  import {
  	baseURL
  } from '@/utils/const.js';
  import dayjs from 'dayjs'
  export default {
    data() {
      return {
        // https://qiniu.chinardr.net/62288478a951a58d0eba50b5_20220310155220.mp4?vframe/jpg/offset/0&imageView2/2/w/500/h/400
        // 裁剪后地址
        coverImg:'',
        // add图标地址
        addImg:'https://qiniu.chinardr.net/zengjiatupian.png',
        // 被裁剪图片的临时地址
        beforClipSrc:'',
        // 图片裁剪比例
        fixedNumber:[5,4],
        uploadUrl:'',
        videoDuration:0
      };
    },
    computed: {
      ...mapState({
        userCardInfo: state => state.user.userCardInfo
      })
    },
    onLoad() {
      qiniuUploader.initQiniu(baseURL)
      const eventChannel = this.getOpenerEventChannel();
      eventChannel.on('acceptDataFromOpenerPage', (data) => {
        this.videoDuration = data.videoDuration
        this.uploadUrl = data.videoUrl
      })
    },
    methods: {
      // 选择封面
      forwardCover() {
        uni.showActionSheet({
          title:'封面来源',
          itemList:['视频截取','手机相册'],
          success: res => {
            console.log(res.tapIndex);
            if(res.tapIndex == 0) {
              this.jumpToSelectVideoCover()
            }else {
              uni.chooseImage({
                count:1,
                success: (res) => {
                  // console.log(res.tempFilePaths[0]);
                  // this.beforClipSrc = res.tempFilePaths[0]
                  this.clipCover(res.tempFilePaths[0])
                }
              })
            }
          }
        })
      },
      // 后续图片裁剪处理
      clipCover(tempPath) {
        // console.log();
        this.beforClipSrc = tempPath
        this.$refs.cropper.show = true
      },
      // 裁剪后临时地址
      uploadSuccess(e) {
        // console.log(e);
        this.coverImg = e
      },
      // 关闭裁剪
      customCancel() {
        this.$refs.cropper.show = false
      },
      //跳转选择视频封面
      jumpToSelectVideoCover() {
      	let videoUrl = encodeURIComponent(this.uploadUrl);
      	let duration = parseInt(this.videoDuration) || 10;
      	const url = `/util_pages/select-video-cover?videoUrl=${videoUrl}&duration=${duration}`;
      	uni.navigateTo({
      		url,
      		//  为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
      		events: {
      			backPostData: (res) => {
      				console.log(res);
              uni.getImageInfo({
                src:res.data.coverImage
              })
              .then(res => {
                // debugger
                this.clipCover(res[1].path)
              })
      			},
      		},
      		fail(err) {
      			console.log(err)
      		}
      	});
      },
      // 确认提交并上传
      affirmSub() {
        uni.showLoading({
          mask:true,
          title:'请稍候...'
        })
        if(!this.coverImg) {
          return uni.showModal({
            content:'请选择照片后重试！',
            showCancel:false
          })
        }
        let uploadHandler = new Promise((resolve,reject) => {
          let userid = uni.getStorageSync('userid');
          let _uploadFileNameKey = "wx_forwardcover_" + userid +"_" + dayjs().format('YYYYMMDDHHmmss');
          let uploadKey = _uploadFileNameKey + ".jpg";
          qiniuUploader.upload(
            this.coverImg,
            (res) => {
              // console.log(res.fileURL);
              if(res.fileURL && res.fileURL.indexOf("undefined") == -1) {
                resolve(res.fileURL)
              }else{
                reject('上传文件异常')
                getApp().logTrack.track('error',{errorType:'wxforwardCover',errorDesc:'上传失败,文件异常',errorMsg:JSON.stringify(res)});
              }
            },
            (err) => {
              console.log(err);
              reject(err)
              getApp().logTrack.track('error',{errorType:'wxforwardCover',errorDesc:'上传失败,网络连接异常',errorMsg:JSON.stringify(err)});
            },
            {
              key:uploadKey
            }
          )
        })
        uploadHandler.then(res => {
          // 上传后返回地址给上一页
          const eventChannel = this.getOpenerEventChannel()
          eventChannel.emit('postForwardCover', {
          	url:res
          });
          uni.navigateBack();
        })
        .catch(err => {
          console.log(err);
        })
        .finally(() => {
          uni.hideLoading()
        })
      },
      // 取消上传
      cancelSub() {
        this.back()
      }
    }
  }
</script>

<style lang="scss">
  .wxapp-cover {
    background-color: #F1F1F1;
    min-height: 100vh;
    box-sizing: border-box;
    padding-bottom: 181.15rpx;
  }
  .content {
    width: 100%;
    margin: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 181.15rpx;
    .preView {
      background-color: #FFF;
      width: 90vw;
      height: calc(90vw * 0.8 + 130rpx + 36.22rpx);
      box-sizing: border-box;
      padding: 27.17rpx;
      overflow: hidden;
      border-radius: 9.05rpx;
      .logo {
        image {
          width: 55.46rpx;
          height: 55.46rpx;
        }
        text {
          font-size: 36.23rpx;
          font-weight: bold;
          margin-left: 18.11rpx;
        }
      }
      .logo_title {
        font-size: 28.98rpx;
        margin-top: 18.11rpx;
      }
      .wxCover {
        margin-top: 18.11rpx;
        width: calc(90vw - 54rpx);
        height: calc((90vw - 54rpx) * 0.8);
      }
    }

    .procBtn {
      width: 100%;
      margin-top: 230.46rpx;
      button {
        width: 35%;
        padding: 0;
      }

      button::after {
        border: none;
      }

      button:nth-child(1) {
        color: rgb(88, 190, 107);
      }

      button:nth-child(2) {
        background-color: rgb(88, 190, 107);
        color: #FFF;
      }
    }
  }
</style>
