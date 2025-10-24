/*
* @Description: 分享下弹窗口
* @Version: 1.0.0
* BUG 在首页视频模式和自己主页来回跳转 会因为页面不刷新而无法获取到当前是哪一个页面 会导致数据错乱 从vuex 中获取的playingVideoData数据是数据错乱的原因
同样使用此数据的右上角分享功能也有此BUG
*/
<template>
  <view>
    <view v-if="shareShow === true" class="popup" @tap.stop="closeShow">
      <view :class="[ isMyVideo ? 'share-show share-show-h2' : 'share-show share-show-h1']">
        <view class="butCon">

          <template v-if="!shareType">
            <button open-type="share" v-if="!hideSetShare" class="button" @tap="videoShare">
              <view class="iconfont icon-zhuanfa-dianjiqian"
                style="font-size: 54px; color: #034462; margin: -35px 0 -48px 0"></view>
              <view class="btnText">分享</view>
            </button>
          </template>

          <template v-else>
            <button v-if="!hideSetShare" class="button" @tap="videoShare">
              <view class="iconfont icon-zhuanfa-dianjiqian"
                style="font-size: 54px; color: #034462; margin: -35px 0 -48px 0"></view>
              <view class="btnText">分享</view>
            </button>
          </template>

          <button class="button" v-if="!hideSetDownload && isMyVideo" @tap="videoDownload">
            <view class="iconfont icon-xiazaishipin" style="font-size: 50px; color: #034462; margin: -31px 0 -41px 0">
            </view>
            <view class="btnText">下载</view>
          </button>
          <button class="button" v-if="!hideSetEdit && isMyVideo" @tap="videoEdit">
            <view class="iconfont icon-bianji" style="font-size: 33px; color: #034462; margin: -10px 0 -19px 0"></view>
            <view class="btnText">编辑</view>
          </button>
          <button class="button" v-if="!hideSetDelete && isMyVideo" @tap.stop="deleteVideo">
            <view class="iconfont icon-shanchushipin" style="font-size: 42px; color: #034462; margin: -23px 0 -29px 0">
            </view>
            <view class="btnText">删除</view>
          </button>
          <button class="button" v-if="!hideSetTop && isMyVideo" @tap.stop="videoSetTop">
            <view class="iconfont" :class="[ !videoIsToped ? 'icon-zhiding' : 'icon-quxiaozhiding']"
              style="font-size: 30px; color: #034462; margin: -5px 0 -17px 0"></view>
            <view class="btnText" v-if="videoIsToped">取消置顶</view>
            <view class="btnText" v-else>置顶</view>
          </button>
          <button class="button" v-if="!hideSetReport && !isMyVideo" @tap="videoReport">
            <view class="iconfont icon-jubao" style="font-size: 50px; color: #034462; margin: -30px 0 -42px 0"></view>
            <view class="btnText">举报</view>
          </button>
          <button class="button" v-if="!hideSetPrivacy && isMyVideo" @tap.stop="videoPrivacySet">
            <view class="iconfont icon-yinsi" style="font-size: 30px; color: #034462; margin: -5px 0 -16px 0"></view>
            <view class="btnText">隐私设置</view>
          </button>
          <button class="button" v-if="!hideSetQRCode" @tap.stop="videoDrawQRcode">
            <view class="iconfont icon-shengchengerweima"
              style="font-size: 50px; color: #034462; margin: -30px 0 -41px 0"></view>
            <view class="btnText">生成二维码</view>
          </button>
          <!-- 3个占位button -->
          <!-- <button v-if="!isMyVideo" class="button">
         </button> -->
          <!-- <button v-if="isMyVideo" class="button">
          </button> -->
          <button v-if="isMyVideo" class="button">
          </button>
        </view>
        <view class="quxiao" @tap="closeShow">
          <view class="cancel" @tap.stop="closeShow">取消</view>
        </view>
      </view>
    </view>


    <view class="dialog" v-if="shareSwitch">
          <view class="mask"></view>
          <view class="bottom-box">
            <view class="bottom-box-title">分享到</view>
            <view class="flex center bottom-share-box">
              <view class="saveBtn">
                <view class="menuIcon flex center">
                  <image mode="aspectFit" src="/static/tabbar/kanban.svg" role="img" @tap.stop='goCompile'></image>
                </view>
                校友圈
              </view>
              <view class="shareBtn">
                <button open-type="share" class="iconfont" type="default" @click="closeShare">
                  <view class="menuIcon flex center">
                    <uni-icons type="weixin" size="100rpx" color="rgb(7,193,96)" style="display: block;"></uni-icons>
                  </view>
                </button>
                分享给朋友
              </view>
             <view class="sendBtn">
                      <view class="menuIcon flex center" @tap.stop='sendHomePage'>
                        <view class="iconfont icon-zhuanfa" style="font-size: 46px; color: #034462; margin: -46px 0 -48px 0"></view>
                      </view>
                      <view>分享到聊天</view>
              </view>
            </view>
            <view class="cancelBtn" @tap.stop='shareSwitch=false'>
              取消
            </view>
          </view>
        </view>


    <privacy-set :privacy="showPrivacyPannel" @handlePermSetShow="handlePermSetShow" @setPerm="handleSelectPrivacy"
      :blackList="videoBlackList" :permTypeNum="videoPermSet" :objId="videoId" objType="video" />
  </view>
</template>

<script>
  import {
    mapState
  } from "vuex";
  import {
    applet_share_add,
    applet_video_top,
    applet_video_delete
  } from "@/api/video";
  import {
    applet_video_setPerm
  } from '@/api/user'
  import store from '@/store';
  import {
  	drawShareImg
  } from '@/utils/canvas';
	import {
		baseURL
	} from '@/utils/const.js';
	import qiniuUploader from "@/utils/qiniuUploader";
  const {
    commit,
    state
  } = store
  export default {
    name: "share-bottom-pannal",
    data() {
      return {
        isMyVideo: false,
        videoUrl: '', //视频地址
        videoId: '', //视频ID
        Path: '', //头像本地地址
        hideSetShare: false,
        hideSetDownload: false,
        hideSetEdit: false,
        hideSetReport: false,
        hideSetTop: false,
        hideSetDelete: false,
        hideSetQRCode: false,
        hideSetPrivacy: false,
        showPrivacyPannel: false,
        videoIsToped: false,
        videoBlackList: [],
        videoPermSet: 0,
        shareSwitch: false, //打开分享弹窗开关
        hideText: false
      };
    },
    props: {
      videoItem: {},
      usedPlace: {
        type: String,
        default: "home_page"
      },
      isEnterpriseAdmin: {
        type: Boolean,
        default: false
      },
      //判断从个人主页点击的分享弹窗还是主页
      shareType: {
        type: String,
        default: ''
      }
    },
    computed: {
      ...mapState({
        listShareItem: (state) => state.video.listShareItem,
        playingVideoData: function(state) { //视频模式下视频数据
          return state.video.playingVideoData;
        },
        shareShow: (state) => state.components.shareBottomPannal.show, //下弹窗口的开关
        userCardInfo: state => state.user.userCardInfo,
      })

    },
    watch: {
      listShareItem(n) {
        if (n) {
          if (this.usedPlace == "enterprise_page") {
            this.isMyVideo = this.isEnterpriseAdmin;
          } else if (this.usedPlace == "my_page") {
            const myId = uni.getStorageSync('userid')
            if (myId == n.userid) {
              this.isMyVideo = true
            } else {
              this.isMyVideo = false
            }
          } else {
            this.isMyVideo = false;
          }
        }
      },
      playingVideoData(n) {
        if (n) {
          if (this.usedPlace == "enterprise_page") {
            this.isMyVideo = this.isEnterpriseAdmin;
          } else if (this.usedPlace == "my_page") {
            const myId = uni.getStorageSync('userid')
            if (myId == n.userid) {
              this.isMyVideo = true
            } else {
              this.isMyVideo = false
            }
          } else {
            this.isMyVideo = false;
          }
        }
      },
      //监听下弹窗口的开关
      shareShow(n, o) {
        if (n) {
          this.getData()
        }
      }
    },
    mounted() {
      //菜单项显示控制
      uni.$on('sharePannelItemMenuControl', info => {
        this.hideText = !!info.hideText;
        this.hideSetShare = !!info.hideSetShare;
        this.hideSetDownload = !!info.hideSetDownload;
        this.hideSetReport = !!info.hideSetReport;
        this.hideSetTop = !!info.hideSetTop;
        this.hideSetDelete = !!info.hideSetDelete;
        this.hideSetQRCode = !!info.hideSetQRCode;
        this.hideSetPrivacy = !!info.hideSetPrivacy;
      });
    },
    beforeDestroy() {
      uni.$off('sharePannelItemMenuControl');
      this.closeShow();
    },
    methods: {
      //关闭弹窗
      closeShow() {
        //恢复默认值
        this.hideSetShare = false;
        this.hideSetDownload = false;
        this.hideSetReport = false;
        this.hideSetTop = false;
        this.hideSetDelete = false;
        this.hideSetQRCode = false;
        this.hideSetPrivacy = false;
        this.$store.dispatch("components/closeShare");
      },
      // 生成二维码
      videoDrawQRcode() {
        //判断是否授权
        const hasAuth = uni.getStorageSync('hasAuth') ? uni.getStorageSync('hasAuth') : uni.getStorageSync('userInfo')
        if (!hasAuth) {
          commit('user/setTapPop', true)
          this.closeShow()
          return false
        }
        this.closeShow();
        this.$emit('optedCallback', {
          optName: "videoDrawQRcode"
        });
        uni.navigateTo({
          url: '/me-pages/erweima'
        });
      },
      // 视频置顶
      videoSetTop() {
        this.getData();
        uni.showLoading({
          title: '加载中'
        })
        return applet_video_top({
          videoId: this.videoId
        }).then(() => {
          const userid = uni.getStorageSync('userid')
          if (this.usedPlace != "enterprise_page") {
            this.$store.commit('video/topVideo', {
              userid,
              videoId: this.videoId
            })
            this.$forceUpdate();
          }
          this.closeShow();
          this.$emit('optedCallback', {
            optName: "videoSetTop"
          });
          //置定逻辑结束
        }).finally(() => uni.hideLoading())
      },
      //分享
      videoShare() {
        // console.log(this.shareType, 'this.shareType');
        this.getData()
        if (this.shareType) {
          qiniuUploader.initQiniu(baseURL);
          this.shareSwitch = true;
          this.closeShow();
          return;
        }
        const {
          videoId
        } = this;
        this.closeShow()
        //向后端传输分享的视频ID
        applet_share_add({
          videoId
        }).then(res => {
          this.$store.dispatch("components/transpondVideoId", videoId); //增加分享的视频的分享次数
          let item = null
          const modelName = uni.getStorageSync('modeltype')
          //判断当前视频模式  列表模式与视频模式获取数据方式不同
          if (modelName == 'list') {
            item = uni.getStorageSync('listSharItem')
          } else if (modelName === 'swiper') {
            item = this.playingVideoData
          }
          // 同步分享数据，点赞导致的分享数异常
          this.$store.commit('video/update_share_num_byId', {
            id: item.userid,
            videoId: item.videoId
          })
          this.$emit('optedCallback', {
            optName: "videoShare"
          });
        })
      },
      //关闭分享弹窗
      closeShare(){
        this.shareSwitch=false
      },
      //去校友圈视频发布页
      goCompile(){
        let video='video'
        uni.navigateTo({
          url:`/alumnus/release-news2?videoId=${this.videoId}&&type=${video}&&hideText=${this.hideText}`
        })
        this.shareSwitch=false
      },
      sendHomePage(){
        // uni.showToast({
        // 	title: '暂不支持',
        // 	icon: 'none'
        // });
        // return;
        //todo
        let this1 = this;
        let videoInfo = this.getData();
        this.shareSwitch= false;
        //提前绘图
        drawShareImg('shareImage', videoInfo).then(res1 => {
          videoInfo.tempFilePath = res1.tempFilePath;

          //打开选择人员窗口
          const url = "/message/TUI-Conversation/create-conversation/create?enableChooseOpenC2C=0";
          uni.navigateTo({
          	url,
          	//  为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
          	events: {
          		closeCreateConversationCallBack: (resIm) => {
          			//_call? _call([res.data]):''
                let toUserId = "";
                if(resIm && resIm.data.toUserId){
                  toUserId = resIm.data.toUserId;
                }
                else{
                  return;
                }

                uni.showModal({
                 	title: '提示',
                 	content: '确定要分享到内部聊天吗?',
                 	success: function (res) {
                    uni.navigateBack({
                    	delta: 1
                    });
                 		if (res.cancel) {
                 			return;
                 		}

                    //点击确定后图片上传七牛,然后跳转到C2C聊天窗口
                    let userid = videoInfo.userid;
                    let uploadFileNameKey = "userpage_shareImage_"+ userid + "_" + (new Date().getTime()) + ".jpg";

                    qiniuUploader.upload(videoInfo.tempFilePath, (res2) => {
                       if(!res2 || !res2.fileURL || res2.fileURL.indexOf("undefined") > -1){
                          res2.fileURL = videoInfo.gbImageUrl ||  videoInfo.shareCover || this1.qiniuUrlDecrypt(videoInfo.videoCover);
                       }
                      videoInfo.gbImageUrl = res2.fileURL;
                    
                    //page类型需要的参数
                    const info = {
                      imid:"",
                      type: "page",
                      fromId:this1.userCardInfo.userid,
                      toId:toUserId,
                      nickName:this1.userCardInfo.nickName,
                      userid:videoInfo.userid,
                      pageType:"userPage",
                      userRole:videoInfo.userRole,
                      videoId:videoInfo.videoId,
                    	userName: videoInfo.realName || videoInfo.nickName,
                    	avatarUrl: videoInfo.avatar,
                      gbImageUrl: videoInfo.gbImageUrl,
                    };
                    if(videoInfo.enterpriseInfo && videoInfo.enterpriseInfo.isEnterpriseFounder){
                      info.pageType = "enterprisePage";
                      info.enterpriseId = videoInfo.enterpriseInfo.enterpriseId;
                      info.isEnterpriseFounder = videoInfo.enterpriseInfo.isEnterpriseFounder;
                      info.enterpriseFounderUserId = videoInfo.enterpriseInfo.enterpriseFounderUserId;
                    }

                    const pageInfo = JSON.stringify(info)
                    const url = `/message/TUI-Chat/chat?conversationID=C2C${toUserId}&pageInfo=${pageInfo}`;
                    uni.navigateTo({
                    	url
                    });


                     },
                     (error) => {},
                     {
                       key: uploadFileNameKey
                     },
                     (progress) => {}
                    );



                 	}
                 });

          		},
          	},
          	fail(err) {
          		console.log(err)
          	}
          });

        });
      },
      //删除视频
      deleteVideo() {
        uni.showModal({
          content: '视频删除后无法找回，是否删除？',
          confirmColor: '#ff3542',
          confirmText: '确认删除',
          success: (res) => {
            if (res.confirm) {
              uni.showLoading({
                title: '加载中'
              })
              this.closeShow();
              this.getData();
              const {
                videoId
              } = this;
              return applet_video_delete({
                videoId
              }).then(() => {
                const userid = uni.getStorageSync('userid')
                if (this.usedPlace != "enterprise_page") {
                  this.$store.commit('video/delete_videolist', {
                    videoId: this.videoId,
                    userid
                  });
                }
                this.$emit('optedCallback', {
                  optName: "deleteVideo"
                });
              }).finally(() => uni.hideLoading())
            } else {
              this.closeShow();
            }
          },
          fail: (err) => {
            //console.log(err);
          }
        })
      },
      //下载视频
      videoDownload() {
        //判断是否授权
        const hasAuth = uni.getStorageSync('hasAuth') ? uni.getStorageSync('hasAuth') : uni.getStorageSync('userInfo')
        if (!hasAuth) {
          commit('user/setTapPop', true)
          this.closeShow()
          return false
        }
        this.getData()
        uni.downloadFile({
          url: this.videoUrl,

          success: (res) => {
            this.Path = res.tempFilePath, //临时路径
              //console.log(this.Path),
              uni.saveVideoToPhotosAlbum({ //保存到相册
                filePath: res.tempFilePath,
                success: (data) => {
                  uni.hideLoading()
                  uni.showModal({
                    title: '提示',
                    content: '视频下载成功',
                    showCancel: false,
                  })
                  this.$emit('optedCallback', {
                    optName: "videoDownload"
                  });
                },
                fail: function(err) {
                  if (err.errMsg === "saveImageToPhotosAlbum:fail:auth denied" || err.errMsg ===
                    "saveImageToPhotosAlbum:fail auth deny" || err.errMsg ===
                    "saveImageToPhotosAlbum:fail authorize no response") {
                    uni.showModal({
                      title: '提示',
                      content: '需要您授权保存相册',
                      showCancel: false,
                      success: modalSuccess => {
                        uni.openSetting({
                          success(settingdata) {

                            if (settingdata.authSetting['scope.writePhotosAlbum']) {
                              uni.showModal({
                                title: '提示',
                                content: '获取权限成功,再次点击下载视频即可保存',
                                showCancel: false,
                              })
                            } else {
                              uni.showModal({
                                title: '提示',
                                content: '获取权限失败，将无法保存到相册哦~',
                                showCancel: false,
                              })
                            }
                          },
                          fail(failData) {

                          },
                          complete(finishData) {

                          }
                        })
                      }
                    })
                  }
                },
                complete(res) {
                  uni.hideLoading()
                }
              })
          }
        })
      },
      // 视频编辑
      videoEdit() {
        const item = this.getData()
        let {
          videoId,
          videoUrl
        } = this
        const params = {
          videoId,
          videoUrl
        }
        uni.navigateTo({
          url: `/me-pages/uploadVideo?openType=edit`,
          success: (res) => {
            res.eventChannel.emit('acceptDataFromOpenerPage', item)
          },
          events: {
            updateForEnterprise: (e) => {
              // console.log(e);
              if (e && e.updated) {
                // 借用删除视频标记达到重置企业视频列表目的
                this.$emit('optedCallback', {
                  optName: "deleteVideo"
                });
              }
            }
          }
        })
      },
      //弹出隐私设置
      videoPrivacySet() {
        this.closeShow()
        this.getData();
        this.showPrivacyPannel = true;
      },
      //控制隐私设置弹窗显示
      handlePermSetShow(status) {
        this.showPrivacyPannel = status;
      },
      //保存隐私设置
      handleSelectPrivacy(e) {
        let userid = uni.getStorageSync('userid');
        let params = {
          videoId: e.objId,
          permSet: e.currentPerm.value,
          blackList: e.blackList
        }
        applet_video_setPerm(params)
          .then(res => {
              if (this.usedPlace != "enterprise_page") {
                this.$store.commit('video/setVideoPrivacy', {
                  userid,
                  videoId: e.objId,
                  privacyType: e.currentPerm.value,
                  blackList: e.blackList
                });
              }
              this.$emit('optedCallback', {
                optName: "videoPrivacySet"
              });
              // 发送权限设置通知(视频简历同步)
              uni.$emit('setVideoPrivacy', params)
            },
            err => {
              //console.log(err);
            })
      },
      // 获取数据
      getData() {
        const modelName = uni.getStorageSync('modeltype')
        const myId = uni.getStorageSync('userid')
        let item = null
        //判断当前视频模式  列表模式与视频模式获取数据方式不同
        if (modelName == 'list') {
          item = uni.getStorageSync('listSharItem')
        } else if (modelName === 'swiper') {
          item = this.playingVideoData
        }
        this.videoUrl = this.$options.filters['qiniuUrlDecrypt'](item.videoUrl);
        this.videoId = item.videoId;
        this.videoIsToped = item.isToped || false;
        this.videoPermSet = item.permSet || 0;
        this.videoBlackList = item.blackList || [];
        return item
      },
      //举报视频
      videoReport() {
        //判断是否授权
        const hasAuth = uni.getStorageSync('hasAuth') ? uni.getStorageSync('hasAuth') : uni.getStorageSync('userInfo')
        if (!hasAuth) {
          commit('user/setTapPop', true)
          this.closeShow()
          return false
        }
        this.getData()
        const videoId = this.videoId
        this.closeShow();
        this.$emit('optedCallback', {
          optName: "videoReport"
        });
        uni.navigateTo({
          url: '/me-pages/report-video?videoId=' + videoId
        })
      }
    },
  }
</script>

<style scoped lang="scss">
  .popup {
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.6);
    z-index: 10001;
  }

  .code {
    position: fixed;
    top: 50%;
    left: 50%;
    margin: -25%;
  }

  .share-show {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    background-color: #ffffff;
    z-index: 99999;
    border-radius: 12px 12px 0 0;
    text-align: center;
    font-size: 15px;
  }

  .share-show-h1 {
    height: 360rpx;
  }

  .share-show-h2 {
    height: 600rpx;
  }

  .butCon {
    display: flex;
    flex-wrap: wrap;
    padding: 0;
    justify-content: space-around;
  }

  .detail {
    width: 20%;
    height: 30px;
  }

  .btnText {
    font-size: 16px;
  }

  .button {
    font-size: 32px;
    background-color: #ffffff;
    width: 24%;
    padding: 10px 0px;
    margin: 0;
  }

  .button::after {
    border: none;
  }

  .quxiao {
    margin: 0 10.86rpx 0 10.86rpx;
    border-top: 1px solid #ececec;
    font-size: 36.23rpx;
    /* padding-top: 16px;
		height: 24px; */
  }

  .cancel {
    position: relative;
    top: 30.68rpx;
  }


  .dialog {
    position: fixed;
    top: 0;
    padding-top: 64px;
    left: 0;
    z-index: 11111;
    width: 100%;
    height: calc(100% - 64px);
    display: flex;
    flex-direction: column;

    .mask {
      position: absolute;
      left: 0;
      top: 0;
      background: rgba(0, 0, 0, 0.6);
      width: 100%;
      height: 100%;
    }

  }

  .bottom-box {
    position: absolute;
    z-index: 12;
    width: 100%;
    left: 0;
    bottom: 0;
    font-size: 32rpx;
    height: 450rpx;

    border-radius: 20rpx 20rpx 0 0;
    background-color: #fff;

    .bottom-box-title {
      padding-top: 20rpx;
      text-align: center;
    }

    .bottom-share-box {
      height: 280rpx;
    }

    .shareBtn,
    .saveBtn,
    .sendBtn {
      flex: 1;
      text-align: center;
      color: #333;
      font-size: 24rpx;

      button {
        background: none;

        &::after {
          border: 0px;
        }
      }

      .menuIcon {
        width: 136rpx;
        height: 136rpx;
        margin: auto;
        background-color: #f0f0f0;
        margin-bottom: 14.49rpx;
        border-radius: 50%;

        image {
          width: 60%;
        }
      }
    }

    .cancelBtn {
      color: #333;
      font-size: 32rpx;
      height: 80rpx;
      margin: 0 40rpx;
      text-align: center;
      line-height: 80rpx;
      background-color: #f0f0f0;
      border-radius: 40rpx;
    }
  }
</style>
