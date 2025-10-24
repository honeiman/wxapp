/*
* @Description: 桃园对接页面
* @Version: 1.0.0
* LYW
*/
<template>
  <view>
    <uni-nav-bar class="nav-bar-top" :fixed="true" color="#000" :border="false"
      :status-bar="true" />
    <view class="content">
      <view class="logo flex between">
        <view class="peach-logo">
          <image src="https://qiniu.chinardr.net/60347c5ad754736721e4c691_20220826141134.mp3" mode="aspectFill"></image>
        </view>
        <view class="rdr-logo">
          <image src="https://qiniu.chinardr.net/60347c5ad754736721e4c691_20220826140732.mp3" mode="aspectFill"></image>
        </view>
      </view>
      <view class="form">
        <view class="label">
          <view class="key-box">
            姓名
          </view>
          <view class="value-box">
            <input type="text" value="" v-model.trim="userInfo.realName" placeholder="请输入真实姓名" />
          </view>
        </view>
        <view class="label">
          <view class="key-box">
            手机
          </view>
          <view class="value-box">
            <input v-model="phoneNumber" placeholder="授权手机号" placeholder-class="placeholder" disabled="disabled" />
            <button class="phone" open-type="getPhoneNumber" :loading="loadingPhone"
              @getphonenumber="getPhoneNumber">授权</button>
          </view>
        </view>
        <view class="label">
          <view class="key-box">
            邮箱
          </view>
          <view class="value-box">
            <input type="text" value="" v-model.trim="userInfo.email" placeholder="请输入邮箱地址" />
          </view>
        </view>
        <view class="label">
          <view class="key-box">
            性别
          </view>
          <view class="value-box">
            <radio-group @change="radioChange" class="flex between" style="font-size: 16px;">
              <label class="radio flex">
                <radio style="zoom: 0.8;" value="1" :checked="userInfo.sex == '1'" />男
              </label>
              <label class="radio flex" style="margin-left: 15%;">
                <radio style="zoom: 0.8;" value="2" :checked="userInfo.sex == '2'" />女
              </label>
            </radio-group>
            <!-- <input type="text" value="" placeholder="请选择性别" v-model="userInfo.sex"/> -->
          </view>
        </view>
        <view class="label">
          <view class="key-box">
            视频描述
          </view>
          <view class="value-box flex center" style="height: auto;">
            <textarea type="text" value="" auto-height v-model="videoDesc" placeholder="请输入视频描述" />
          </view>
        </view>
      </view>
      <!-- 上传 -->
      <progress :percent="progress" v-if="progress" style="margin-bottom: 36.23rpx;" />
      <auth-button @success="chooseVideo">
        <view class="upload-btn">
          <uni-icons :type="videoUrl ? 'checkmarkempty' : 'plusempty'" color="#FFF" size="50"></uni-icons>
        </view>
      </auth-button>

      <!-- submit -->
      <view class="submit" @tap="submit">
        SUBMIT
      </view>
    </view>
    <auth-popup></auth-popup>
  </view>
</template>

<script>
  import wxauth from '@/utils/wxauth.js';
  import {
    get_wxAuth_getPhoneNumber
  } from "@/api/user";
  import {
    applet_qqMap_getMapGeocoder,
    create_talent_fast,
  } from "@/api/common";
  import {
    applet_video_publish2,
    applet_video_upload2
  } from "@/api/video";
  import dayjs from 'dayjs';
  import qiniuUploader from "@/utils/qiniuUploader";
  import {
    baseURL
  } from '@/utils/const.js';
  import {
    mapState
  } from "vuex";
  export default {
    data() {
      return {
        // 用户信息
        userInfo: {
          realName: '',
          email: '',
          sex: 0
        },
        // 位置信息
        location: '',
        // 手机号
        phoneNumber: '',
        loadingPhone: false,
        // 视频描述
        videoDesc: '',
        videoCover: '',
        videoUrl: '',
        videoId: '',
        progress: 0,
        // 推广信息
        upThirdPlatformInfo: null
      };
    },
    computed: {
      ...mapState({
      })
    },
    onLoad() {
      console.log('页面load！');
      let obj = wx.getEnterOptionsSync()
      console.log('9999', obj);
      if(obj.scene == 1037 && obj?.referrerInfo) {
        uni.setStorageSync('upchannel', 'up_third_taoyuan')
        uni.setStorageSync('upid',obj.referrerInfo.extraData.upUser || '')
        uni.setStorageSync('upthird',{
          userInfo:obj.referrerInfo.extraData.userInfo,
          platformName:"taoyuan"
        })
        this.upThirdPlatformInfo = {
          userInfo:obj.referrerInfo.extraData.userInfo,
          platformName:"taoyuan"
        }
      }

      this.$store.dispatch('user/checkToken').then(res => {
        //判断是否授权
        const hasAuth = uni.getStorageSync('hasAuth') ? uni.getStorageSync('hasAuth') : uni.getStorageSync(
          'userInfo')
        if (!hasAuth) {
          this.$store.commit('user/setTapPop', true)
        }
      })
      .catch(err => {
        console.log(err);
      })
      .finally(() => {
        //获取地址位置
        uni.getSetting({
          success: (res) => {
            if (!res.authSetting['scope.userLocation']) {
              wx.authorize({
                scope: 'scope.userLocation',
                success: () => {
                  this.getLocation()
                }
              })
            } else {
              this.getLocation()
            }
          },
          fail: () => {}
        })
        qiniuUploader.initQiniu(baseURL);
      })
    },
    onShow() {

    },
    onHide() {
      // let obj = wx.getEnterOptionsSync()
      // if(obj.scene == 1037) {
      //   uni.removeStorageSync("upid");
      //   uni.removeStorageSync("upchannel");
      //   uni.removeStorageSync("upthird");
      // }
    },
    methods: {
      // 更改性别
      radioChange(evt) {
        this.userInfo.sex = evt.detail.value;
      },
      // 获取定位
      getLocation(call) {
        uni.getLocation({
          success: (result) => {
            const {
              latitude,
              longitude
            } = result;
            //坐标反解析
            applet_qqMap_getMapGeocoder({
                lat: latitude,
                lng: longitude
              })
              .then(res => {
                  this.location = res.geoInfo.city
                  uni.setStorageSync('location', res.geoInfo)
                },
                err => {
                  //console.log(err);
                  this.toast('拒绝授权获取位置信息可能导致无法发布视频')
                  this.auth = false
                })
          },
          fail: err => {
            // 开启自定义授权
            this.auth = false
          }
        })
      },
      // 获取手机号码
      getPhoneNumber(e) {
        const {
          code,
          errMsg
        } = e.detail
        // console.log('获取手机号', e)
        if (errMsg === 'getPhoneNumber:ok') {
          wxauth.checkToken().then(() => {
            this.loadingPhone = true
            get_wxAuth_getPhoneNumber({
               code
              })
              .then(res => {
                const {
                  phoneNumber
                } = res
                uni.setStorageSync('phoneNumber', phoneNumber)
                this.phoneNumber = phoneNumber
              })
              .catch(err => {
                uni.setStorageSync('token', null)
                wxauth.checkToken().then(() => {
                  get_wxAuth_getPhoneNumber({
                      code
                    })
                    .then(res => {
                      const {
                        phoneNumber
                      } = res
                      uni.setStorageSync('phoneNumber', phoneNumber)
                      this.phoneNumber = phoneNumber
                    })
                })
              })
              .finally(() => {
                this.loadingPhone = false
              })
          })
        }
      },
      // 新用户快速注册
      regFast() {
        let params = {
          ...this.userInfo
        }
        return create_talent_fast(params).then(res => {
            return res
          })
          .catch(err => {
            return err
          })
      },
      // 视频上传的前置处理
      chooseVideo() {
        for(let item of Object.values(this.userInfo)) {
          if(!String(item).length) {
            return this.toast('请完善基础信息')
          }
        }
        if(!this.phoneNumber) {
          return this.toast('请授权手机号码')
        }
        uni.showLoading({
          title: '请稍后!',
          mask: true
        });
        //选择视频
        uni.chooseVideo({
          // 不压缩
          compressed: false,
          success: (e) => {
            let self = this;
            let _event = {
              tempFilePath: e.tempFilePath,
              width: e.width,
              height: e.height,
              duration: e.duration,
              size: e.size
            };
            let {
              duration,
              tempFilePath,
              size
            } = e;
            if (size > 1024 * 1024 * 100) {
              return uni.showModal({
                showCancel:false,
                title:'视频过大！',
                content:'请控制视频大小在100M以内！'
              })
            }
            //视频大于10m压缩上传
            if (size > 1024 * 1024 * 10) {
              this.compress(tempFilePath,
                (compressResult) => {
                  //size为kb,压缩后大小大于100M,拦截
                  if (compressResult.size > 1024 * 100) {
                    this.toast('上传失败,视频压缩后仍然大于100M,请重试')
                    getApp().logTrack.track('error', {
                      errorType: 'videoUpload',
                      errorDesc: '视频过大,达到上传阈值',
                      errorMsg: compressResult.size
                    });
                  }
                  this.loadingUpload = true;
                  this.upload(_event, compressResult);
                },
                () => {
                  if (size > 1024 * 1024 * 100) {
                    return this.toast('上传失败,视频大于100M,请重试')
                  }
                  this.upload(_event);
                }
              );
            } else {
              //视频小于20m直接上传
              this.loadingUpload = true;
              this.upload(_event);
            }
          },
          fail: (e) => {
            uni.hideLoading()
          },
          complete: () => {
            uni.hideLoading()
          }
        });
      },
      //微信sdk压缩视频
      compress(url, okCallBack, errCallBack) {
        uni.showLoading({
          title: '视频压缩中...',
          mask: true
        });
        //前端压缩视频
        uni.compressVideo({
          src: url,
          quality: 'high',
          success: (res) => {
            console.log('压缩成功', res)
            okCallBack && okCallBack(res);
          },
          fail: (err) => {
            console.log('压缩失败', err);
            errCallBack && errCallBack(err);
            getApp().logTrack.track('error', {
              errorType: 'videoUpload',
              errorDesc: '视频压缩错误',
              errorMsg: JSON.stringify(err)
            });
          },
          complete: ({
            errMsg
          }) => {
            console.log('压缩结束');
            if (errMsg.indexOf('ok') > -1) {
              uni.hideLoading()
            }
          }
        })
      },
      //前端直传视频到七牛云
      upload(event, compressResult) {
        let videoWidth = event.width;
        let videoHeight = event.height;
        let videoDuration = event.duration;
        let videoSize = event.size;
        let uploadFileName = event.tempFilePath;
        if (compressResult && compressResult.size && compressResult.tempFilePath) {
          videoSize = compressResult.size * 1024;
          uploadFileName = compressResult.tempFilePath;
        }
        if (!uploadFileName) {
          this.toast('上传失败,文件名无效,请重试');
          this.progress = 0;
          this.videoUrl = "";
          getApp().logTrack.track('error', {
            errorType: 'videoUpload',
            errorDesc: '文件名无效',
            errorMsg: ''
          });
          return;
        }
        let userid = uni.getStorageSync('userid');
        let _uploadFileNameKey = "video_" + userid + "_" + dayjs().format('YYYYMMDDHHmmss');
        let uploadFileNameKey = _uploadFileNameKey + ".mp4";
        //上传
        qiniuUploader.upload(uploadFileName, (res) => {
            if (!res || !res.fileURL || res.fileURL.indexOf("undefined") > -1) {
              this.toast('上传失败,对象存储fileURL异常,请重试');
              this.progress = 0;
              this.videoUrl = "";
              getApp().logTrack.track('error', {
                errorType: 'videoUpload',
                errorDesc: '对象存储fileURL异常',
                errorMsg: JSON.stringify(res)
              });
              return;
            }
            let uploadUrl = res.fileURL;
            let videoName = uploadFileNameKey;
            let videoUrl = uploadUrl;
            let videoCover = uploadUrl + "?vframe/jpg/offset/0";
            //上传七牛云后在插入上传记录
            let appletVideoUpload2 = () => {
              applet_video_upload2({
                videoName,
                videoUrl,
                videoCover,
                videoWidth,
                videoHeight,
                videoDuration,
                videoSize
              }).then(res => {
                this.videoUrl = res.videoUrl;
                this.videoId = res._id;
                this.videoCover = res.videoCover;
                this.progress = 0;
                this.toast('上传成功');
              });
            };
            appletVideoUpload2();
          },
          (error) => {
            this.toast('上传失败,网络连接异常,请重试');
            this.videoUrl = "";
            console.error('error: ' + JSON.stringify(error));
            getApp().logTrack.track('error', {
              errorType: 'videoUpload',
              errorDesc: '上传失败,网络连接异常',
              errorMsg: JSON.stringify(error)
            });
          }, {
            key: uploadFileNameKey
          },
          (progress) => {
            this.progress = progress.progress;
          },
        );
      },
      // 提交信息
      async submit() {
        for(let item of Object.values(this.userInfo)) {
          if(!item.length) {
            return this.toast('请检查基本信息')
          }
        }
        //let emailReg = new RegExp('^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$')
        if(!this.validateEmail(this.userInfo.email)) {
          return this.toast('邮箱地址填写有误！')
        }
        if(!this.videoId) {
          return this.toast('请先上传视频！')
        }
        if(!this.videoDesc) {
          return this.toast('视频描述不能为空！')
        }
        // 先对注册信息进行提交
        let subRegRes = await this.regFast()
        if (!subRegRes) {
          return this.toast('提交失败，请检查基本信息')
        }
        const {
          videoId,
          videoCover,
          videoDesc,
          location,
          upThirdPlatformInfo
        } = this
        const params = {
          videoId,
          videoCover,
          type: '5fbf82ab06399a225d37ea41',
          permSet: 0,
          videoDesc,
          location,
          isThirdUp:true,
          upThirdPlatformInfo
        };
        // 注册完成后发布视频
        applet_video_publish2(params).then(res => {
          const userid = uni.getStorageSync('userid')
          uni.showModal({
            showCancel: false,
            content: '提交成功',
            success() {
              uni.navigateBackMiniProgram()
            }
          })
        })
        .catch(err => {
          this.toast('提交失败，请重试！')
          console.log(err);
        })
      }
    }
  }
</script>

<style lang="scss">
  .content {
    margin: auto;
    box-sizing: border-box;
    padding: 131.15rpx 95.34rpx;
    min-height: 80vh;

    .logo {
      image {
        width: 200.92rpx;
        height: 200.92rpx;
        // box-shadow: 5px 2px 8px #d2d2d2,
        // -7px -6px 10px #f7f7f7;
      }
    }

    .form {
      margin-top: 56.23rpx;
      margin-bottom: 85.34rpx;

      .label {
        display: flex;
        justify-content: space-between;
        margin-bottom: 27.17rpx;

        .key-box {
          background-color: rgb(226, 240, 249);
          text-align: center;
          color: rgb(233, 120, 138);
          font-weight: bold;
          width: 144.92rpx;
          height: 72.46rpx;
          line-height: 72.46rpx;
          border-radius: 30.49rpx;
        }

        .value-box {
          background-color: rgb(226, 240, 249);
          width: 352.89rpx;
          height: 72.46rpx;
          color: rgb(20, 88, 109);
          font-weight: bold;
          // text-align: center;
          display: flex;
          align-items: center;
          box-sizing: border-box;
          border-radius: 30.49rpx;
          padding-left: 30.05rpx;
        }

        input {
          height: 100%;
          width: 90%;
        }

        .phone {
          height: 72.46rpx;
          width: 130rpx;
          border-radius: 30.49rpx;
          line-height: 72.46rpx;
          padding: 0;
          margin: 0;
          font-size: 16px;
          background-color: rgb(233, 120, 138);
          color: #FFF;
        }

        button::after {
          border: none;
        }
      }
    }

    .upload-btn {
      background-color: rgb(233, 120, 138);
      margin: auto;
      margin-bottom: 85.69rpx;
      width: 144.92rpx;
      height: 144.92rpx;
      border-radius: 50%;
      text-align: center;
      line-height: 144.92rpx;
    }

    .submit {
      width: 289.85rpx;
      height: 85.46rpx;
      line-height: 85.46rpx;
      text-align: center;
      border-radius: 36.49rpx;
      font-weight: bold;
      margin: auto;
      background-color: rgb(226, 240, 249);
      color: rgb(104, 153, 161);
    }
  }
</style>
