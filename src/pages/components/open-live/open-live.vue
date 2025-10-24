<!-- 底部输入框和弹框组件   负责人：张凯 -->
<template>
  <view class="bottom-com">
    <view class="bot-in" :class="comment?'':'goRight'">
      <!-- liveDate.isMessage -->
      <view v-if="comment" class="input-box flex center-v" :class="liveUserleibie==='Owner'?'Owner-box':'Member-box'">
        <!-- :style="{width:(inputText.length!=0?'508rpx':'80%')}" -->
        <input v-if="liveUserleibie==='Owner'" :style="{width:(inputText.length!=0?'508rpx':'100%')}"
          :class="inputText.length!=0?'show':''" v-model="inputText" type="text" placeholder="打个招呼吧~"
          placeholder-style="color:#fff;" />
        <input v-else :style="{width:(inputText.length!=0?'80%':'100%')}" :class="inputText.length!=0?'Member-show':''"
          v-model="inputText" type="text" placeholder="打个招呼吧~" placeholder-style="color:#fff;" />
        <view v-if='inputText' class="live-sendMessage-btn" @click="sendTextMessage"><button class='send'
            hover-class="send-hover">发送</button></view>
      </view>

      <view class="btnbtn" @click="popupaa" :class="comment?'':'paddingRight'" v-if="liveUserleibie==='Owner'">
        <image src="https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301131751541.png" mode="">
        </image>
      </view>
      <view class="audience-btn" v-else>
        <!-- <image style="padding: 0;"
          src="https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301131749440.png" mode="">
        </image> -->
        <image @click="popupaa"
          src="https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301131751530.png" mode="">
        </image>
        <!-- <image v-if="likeBooler" style="padding: 0 20rpx 0 0;" class="heart"
          src="https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301121403145.png" mode="">
        </image> -->
      </view>
    </view>
    <uni-popup class='live-popup' ref="popup" type="bottom" background-color="#fff" style='padding: 0;' safe-area>
      <view class="popupaa" :class="liveUserleibie==='Owner'?'':'Member-popup'">
        <!-- 弹框隐藏左箭头 -->
        <view class="popup-top">
          <view class="popup-left" @click="show">
            <uni-icons type="arrowleft" color="#000" size="32"></uni-icons>
          </view>
          <view class="closeLive" @click="closeLiveRoom" v-if="liveUserleibie==='Owner'">
            关播
          </view>
          <view class="closeLive Member-live" @click='outLive' v-else>
            退出直播
          </view>
        </view>
        <!-- 弹框内容-->
        <view class="setting">
          <!-- 基本设置 -->
          <view class="basicSetting" v-if="liveUserleibie==='Owner'">
            <view class="basicTitle">
              基本设置
            </view>
            <view class="popupaa-btn">
              <!-- <view class="btn" @click="roomPopup" v-if="userleibie==='Owner'">
                <image src="https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301121403157.png"
                  mode="">
                </image>
                <text>房间设置</text>
              </view> -->
              <view class="btn" @click="muteBtn" v-if="liveUserleibie==='Owner'">
                <image :src="ismute?'https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202302241216580.png':'https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301121403140.png'"
                  mode="">
                  <text>麦克风</text>
              </view>
              <view class="btn" @click="enableCameraBtn" v-if="liveUserleibie==='Owner'">
                <image :src="isEnable?'https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202302241216581.png':'https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301121403146.png'"
                  mode="">
                  <text>视频</text>
              </view>
              <view class="btn" @click='switchCameraBtn' v-if="liveUserleibie==='Owner'">
                <image src="https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301121403141.png"
                  mode="">
                  <text>翻转摄像头</text>
              </view>
              <!-- <view class="btn" @click='voiceLink' v-if="userleibie==='Owner'">
                <image src="https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301121403144.png"
                  mode="">
                  <text>连麦设置</text>
              </view> -->
              <view class="btn" @click='jx' v-if="liveUserleibie==='Owner'">
                <image src="https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301201414060.png"
                  mode="">
                  <text>镜像</text>
              </view>
              <!-- <view class="btn" v-else>
                <image src="https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301121403144.png"
                  mode="">
                  <text>连麦设置</text>
              </view> -->
            </view>
          </view>
          <!-- liveDate.isShare -->
          <view class="shareSetting" v-if='share'>
            <view class="shareTitle">
              分享设置
            </view>
            <view class="popupaa-btn share-btn">
              <button class="btn" open-type="share" plain="true" style='border: 0; font-size:26rpx;'>
                <image src="https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301121403142.png"
                  mode="">
                  <text style='line-height: 38rpx; color:#000;'>分享到微信</text>
              </button>
              <view class="btn" @click="sharePoster">
                <!-- @click="hhhhh" -->
                <image src="https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301121403143.png"
                  mode="">
                  <text>直播二维码</text>
              </view>
            </view>
          </view>
          <!-- <view class="btn" @click="pause">暂停推流</view>
		      <view class="btn" @click="resume">resume</view>
		      <view class="btn" @click="stop">停止推流</view>
		      <view class="btn" @click="snapshot">快照</view>
		      <view class="btn" @click="startPreview">开启摄像头预览</view>
		      <view class="btn" @click="stopPreview">关闭摄像头预览</view>
		      <view class="btn" @click="switchCamera">切换摄像头</view>
		      <view class="btn" @click="mute">静音</view> -->
        </view>
      </view>
    </uni-popup>
    <!-- 直播间设置弹框 -->
    <uni-popup class='room-setting-popup' ref="roomPopup" type="bottom" background-color="#fff" safe-area>
      <view class="room-popup">
        <view class="popup-top">
          <view class="popup-left" @click="toback">
            <uni-icons type="arrowleft" color="#000" size="32"></uni-icons>
          </view>
          <view class="top-title">
            房间设置
          </view>
        </view>
        <view class="room-setting-content">
          <view class="switch flex center-v">
            <view class="">评论</view>
            <switch @change="commentSwitch" :checked='comment' color="#41f05c" style="transform:scale(0.8)" />
            <!-- style="transform:scale(0.8)" -->
          </view>
          <!-- 点赞开关 -->
          <view class="switch flex center-v">
            <view class="">点赞</view>
            <switch @change="likeSwitch" :checked='likeBooler' color="#41f05c" style="transform:scale(0.8)" />
          </view>
          <!-- 分享开关 -->
          <view class="switch flex center-v">
            <view class="">分享</view>
            <switch @change="shareSwitch" :checked='share' color="#41f05c" style="transform:scale(0.8)" />
          </view>
          <!-- 回放开关 -->
          <!-- <view class="switch flex center-v">
            <view class="">回放</view>
            <switch @change="playbackSwitch" :checked='playback' color="#41f05c" style="transform:scale(0.8)" />
          </view> -->
          <view class="alter" @click="alter">
            确认修改
          </view>
        </view>
      </view>
    </uni-popup>
    <!-- 连麦管理 -->
    <uni-popup ref="voiceLinkPopup" class='voice-link-popup' type="bottom" background-color="#fff" safe-area>
      <view class='voiceLink-popup'>
        <view class="voiceLink-popup-top">
          <view class="voiceLink-popup-left" @click="voiceLinPopupShow">
            <uni-icons type="arrowleft" color="#000" size="32"></uni-icons>
          </view>
          <view class="voiceLink-top-title flex center-v">
            <view class="voiceLink-applyFor" :style='{color:(isSwitch?"#0d9ee1":"#000")}' @click='voiceLinkApplyFor'>
              观众连麦申请
            </view>
            <view class="voiceLine">
              |
            </view>
            <view class="voiceLink-manage" :style='{color:(isSwitch?"#000":"#0d9ee1")}' @click='voiceLinkManage'>
              连麦管理
            </view>
          </view>
        </view>
        <scroll-view v-if='isSwitch' scroll-top="0" style='height:748rpx;' scroll-y="true" @scrolltoupper="upper"
          @scrolltolower="lower" @scroll="scroll">
          <view class="scroll-item" v-for="(item,index) in hh">
            <image src="" mode=""></image>
            <view class="spectatorNick">
              {{item.spectatorNick}}
            </view>
            <view class="overlookBtn">
              忽略
            </view>
            <view class="agreeBtn">
              同意
            </view>
          </view>
        </scroll-view>
        <scroll-view v-else scroll-top="0" style='height:748rpx;' scroll-y="true" @scrolltoupper="upper"
          @scrolltolower="lower" @scroll="scroll">
          <view class="scroll-item" v-for="(item,index) in hh">
            <image src="" mode=""></image>
            <view class="spectatorNick" style="width: 32%;">
              {{item.spectatorNick}}
            </view>
            <view class=" on-off flex center-v">
              <view class="image-box flex center" @click='micImage(item)'>
                <image
                  :src="item.is?'https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301191621060.png':'https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301191621062.png'"
                  mode=""></image>
              </view>
              <view class="image-box  flex center" @click="videoImage(item)">
                <image
                  :src="item.on?'https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301191621061.png':'https://qiniu.chinardr.net/live/liveImg_63395c85a80aabcc125496e2_202301191621073.png'"
                  mode=""></image>
              </view>
              <view class="on-off-btn agreeBtn">
                取消连麦
              </view>
            </view>
          </view>
        </scroll-view>
      </view>
    </uni-popup>
    <view class="popup_code" v-show="QRFlag">
      <view class="me-uqrcode">
        <uqrcode mode="view" :text="pageInfo.qrcode.url" :margin="pageInfo.qrcode.margin" :size="pageInfo.qrcode.size"
          :style="{'width': `${pageInfo.qrcode.size}px`, 'height': `${pageInfo.qrcode.size}px`}" />
      </view>
      <view class="uqrcode-btn">
        <view class="saveBox" @click="savePage">
          <uni-icons type="download" color="#fff" size="60rpx" style="display: block;">
          </uni-icons>
          <view class="saveBoxText" style="font-size: 28rpx; color: #fff;">
            保存
          </view>
        </view>
        <view class="shareBox" @click="sharePoster">
          <uni-icons type="redo-filled" color="#fff" size="60rpx" style="display: block;">
          </uni-icons>
          <view class="shareBoxText" style="font-size: 28rpx; color: #fff;">
            分享
          </view>
        </view>
      </view>
      <uni-icons @click='closeUqrcode' class='close' type="close" color="#dd0000" size="70rpx" style="display: block;">
      </uni-icons>
    </view>
    <canvas id="myCanvas" type='2d'
      :style="{'width': `${pageInfo.qrcode.size}px`, 'height': `${pageInfo.qrcode.size}px`}"
      style="margin: auto;margin-bottom: 36.23rpx;position: fixed;right: -5000px;" />
  </view>
</template>
<script>
  import uQRCode from "../../components/Sansnn-uQRCode/components/uqrcode/common/uqrcode.js"
  import uqrcode from "../../components/Sansnn-uQRCode/components/uqrcode/uqrcode.vue"
  import {
    applet_live_modifyLive
  } from "@/api/live/index.js"

  import {
    mapState
  } from 'vuex';
  export default {
    data() {
      return {
        comment: '',
        isEnable:false,
        likeBooler: '',
        share: '',
        playback: '',
        inputText: '',
        ismute: false,
        isSwitch: true,
        onOffMicrophone: true,
        onOffVideo: true,
        QRFlag: false, //分享二维码显隐
        openLiveDate: {},
        liveUserleibie: '',
        liveConversation: {},
        pageInfo: {
          welcomeText: '',
          memberId: '',
          qrcode: {
            // 个人主页的url，与会员ID拼接后生成二维码
            url: '',
            // 设计图中二维码大小（px）
            size: 266,
            // 二维码白边(px)
            margin: 5,
            backgroundColor: '#ffffff',
            foregroundColor: '#000000',
          },
        },
        isJx: false, //镜像切换提示
      }
    },
    props: {
      conversation: {
        type: Object,
        default: () => {}
      },
      userleibie: {
        type: String
      },
      liveDate: {
        type: Object
      }
    },
    watch: {
      liveDate: {
        handler: function(newVal) {
          if (newVal !== {}) {
            this.comment = newVal.comment
            this.playback = newVal.playback
            this.share = newVal.shared
            this.likeBooler = newVal.like
            this.openLiveDate = newVal
          }
        },
        immediate: true,
        deep: true
      },
      userleibie: {
        handler: function(newVal) {
          if (newVal != '') {
            this.liveUserleibie = newVal
          }
        }
      },
      conversation: {
        handler: function(newVal) {
          if (newVal != '') {
            this.liveConversation = newVal
          }
        }
      },
    },
    components: {
      uqrcode
    },
    mounted() {
    },
    methods: {
      outLive() {
        this.$parent.parentOutLive()
      },
      alter() {
        applet_live_modifyLive({
          liveId: this.openLiveDate._id,
          comment: this.comment,
          like: this.likeBooler,
          shared: this.share,
          playback: this.playback
        }).then(res => {
          uni.showToast({
            title: '修改成功',
            icon: 'success',
            duration: 2000
          })
        })
      },
      closeUqrcode() {
        this.QRFlag = false
      },
      makeSharePath({
        jumpUrl,
        upid,
        channel
      }) {
        let _jumpUrl = encodeURIComponent(jumpUrl);
        let _upid = upid || this.userid;
        let _channel = channel || "weixin_share";
        // 测试版普链二维码不能携带动态参数，需在发布小程序后才行
        // 他人主页还未做，所以跳转到我的个人主页
        // let _path = `https://wxapp.chinardr.net/qr2?jumpUrl=/src/live-streaming/play-live-room?id=9343242312`;
        let _path = `https://wxapp.chinardr.net/qr2?upid=${_upid}&jumpUrl=${_jumpUrl}`;
       // let _path = `https://wxapp.chinardr.net/qr2?upid=63395c85a80aabcc125496e2&jumpUrl=/pages/live-streaming/play-live-room?groupId=6411924b39e13039a062cd56GROUP1676622885`
        return _path;
      },
      // 保存二维码
      savePage(a) {
        // console.log("savePage", a);
        wx.showLoading({
          title: '保存中',
          mask: true
        })
        // 绘制要保存的页
        this.drawPageImageForShare(a).then(res => {
          // console.log(res.tempFilePath);
          // 保存到相册
          uni.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            // 保存成功回调
            success: () => {
              wx.showToast({
                title: '保存成功',
                mask: true
              })
              wx.hideLoading()
            },
            // 保存失败回调
            fail: (res) => {
              if (res.errMsg && (res.errMsg.indexOf("auth deny") !==
                  -1)) {
                wx.hideLoading()
                wx.showToast({
                  title: '小程序未取得相册权限，请到小程序设置中授权。',
                  mask: true,
                  icon: 'none',
                  duration: 5000
                })
              } else {
                wx.showToast({
                  title: '已取消',
                  mask: true,
                  icon: 'error'
                })
                wx.hideLoading()
              }
            }
          })
        })
        // this.savePageImage()
      },
      // 分享
      sharePoster() {
        uni.showLoading({
          title: "生成中"
        })
        // `,
        this.pageInfo.qrcode.url = this.makeSharePath({
          jumpUrl: `/pages/live-streaming/play-live-room?groupId=${this.liveDate._id+"GROUP"+this.conversation.groupProfile.groupID}`,
        });
        // jumpUrl=/pages/live-streaming/play-live-room?groupId=6411924b39e13039a062cd56GROUP1676622885
        this.drawPageImageForShare().then(res => {
            wx.showShareImageMenu({
              path: res.tempFilePath
            })
          })
          .catch(err => {
            console.log(err);
          })
          .finally(() => {
            uni.hideLoading()
          })
        this.$refs.popup.close()
      },
      async drawPageImageForShare() {
        const query = await new Promise((resolve, reject) => {
          this.createSelectorQuery()
            .select('#myCanvas') // 在 WXML 中填入的 id
            .fields({
              node: true,
              size: true
            })
            .exec(res => {
              resolve(res)
            })
        })
        let canvas = query[0].node
        const ctx = canvas.getContext('2d')
        const dpr = wx.getSystemInfoSync().pixelRatio
        // console.log('dpr:', dpr);
        canvas.width = query[0].width * dpr
        canvas.height = query[0].height * dpr
        ctx.scale(dpr, dpr)
        const {
          url,
          margin,
          size,
          backgroundColor,
          foregroundColor
        } = this.pageInfo.qrcode
        // let ctx = uni.createCanvasContext('myCanvas', this)
        let modules = uQRCode.getModules({
          text: url,
          errorCorrectLevel: uQRCode.errorCorrectLevel.H
        })
        let tileSize = (query[0].width - margin * 2) / modules.length

        // 二维码
        ctx.beginPath()
        // 设置填充色为白
        ctx.fillStyle = backgroundColor
        // 填充一个矩形作为背景
        ctx.fillRect(0, 0, canvas.width, canvas.width)

        for (var row = 0; row < modules.length; row++) {
          for (var col = 0; col < modules.length; col++) {
            // (width / 2 - size / 2)起居中定位作用
            var x = col * tileSize + margin
            var y = row * tileSize + margin
            var w = tileSize
            var h = tileSize
            var style = modules[row][col] ? foregroundColor : backgroundColor
            // 设置填充色（黑/白）
            ctx.fillStyle = style
            // 填充小方块
            ctx.fillRect(x, y, w, h)
          }
        }
        return wx.canvasToTempFilePath({
          canvas: canvas,
        })
        // 绘制并保存
        // ctx.draw()
      },
      //切换镜像
      jx() {
        this.isJx = !this.isJx
        this.$parent.RemoteMirror(this.isJx)
      },
      enableCameraBtn() {
        this.isEnable = !this.isEnable
        this.$parent.enableCamera()
      },
      switchCameraBtn() {
        this.$parent.switchCamera()
      },
      // 静音图标切换
      micImage(item) {
        item.is = !item.is
      },
      //视频图标切换
      videoImage(item) {
        item.on = !item.on
      },
      // 连麦列表切换按钮
      voiceLinkManage() {
        this.isSwitch = false
      },
      //连麦申请列表切换按钮
      voiceLinkApplyFor() {
        this.isSwitch = true
      },
      // 关闭直播间 解除直播群聊，退出直播间，停止推流
      closeLiveRoom() {
        this.$parent.stop()
      },
      // 直播闭麦方法
      muteBtn() {
        if (this.ismute === false) {
          this.ismute = true
          this.$parent.mute(this.ismute)
        } else {
          this.ismute = false
          this.$parent.mute(this.ismute)
        }
      },
      // 创建消息
      sendTextMessage(msg, flag){
        const to = this.openLiveDate._id
        const text = this.inputText;
        const message = uni.$TUIKit.createTextMessage({
          to, //目标群组ID
          conversationType: this.liveConversation.type,
          payload: {
            text: text
          }
        })
        this.setData({
          inputText: '',
          sendMessageBtn: false
        });
        this.$parent.sendMessage(message)
      },
      //评论开关change事件
      commentSwitch(e) {
        this.comment = e.detail.value
      },
      //点赞开关change事件
      likeSwitch(e) {
        this.likeBooler = e.detail.value
      },
      //分享开关change事件
      shareSwitch(e) {
        this.share = e.detail.value
      },
      //回放开关change事件
      playbackSwitch(e) {
        this.playback = e.detail.value
      },
      toback() {
        this.$refs.roomPopup.close()
        this.$refs.popup.open()
      },
      roomPopup() {
        this.$refs.roomPopup.open()
        this.$refs.popup.close()
      },
      voiceLink() {
        this.$refs.voiceLinkPopup.open()
        this.$refs.popup.close()
      },
      popupaa() {
        this.$refs.popup.open()
        // open 方法传入参数 等同在 uni-popup 组件上绑定 type属性
      },
      // 直播间设置弹框隐藏函数
      show() {
        this.$refs.popup.close()
      },
      voiceLinPopupShow() {
        this.$refs.voiceLinkPopup.close()
        this.$refs.popup.open()
      },
    },
  }
</script>
<style lang='scss'>
  .goRight {
    justify-content: flex-end !important;
  }

  .paddingRight {
    padding-right: 30rpx;
  }

  .Member-live {
    font-size: 26rpx;
    padding: 6rpx 20rpx !important;
  }

  .Member-popup {
    height: 660rpx !important;
  }

  .Member-show {
    width: 80% !important;
  }

  .show {
    width: 508rpx !important;
  }

  .Owner-box {
    width: 80% !important;
  }

  .Member-box {
    width: 73% !important;
  }

  .Member {
    width: 480rpx !important;
  }

  .Owner {
    width: 580rpx !important;
  }

  .bottom-com {
    position: relative;

    .popup_code {
      position: absolute;
      top: -1060rpx;
      left: 140rpx;

      .uqrcode-btn {
        display: flex;
        justify-content: space-around;
        padding-top: 30rpx;
      }

      .close {
        position: absolute;
        top: -50rpx;
        right: -50rpx;
      }
    }

    .voiceLink-popup {
      width: 100%;
      height: 850rpx;
      background-color: #fff;

      .voiceLink-popup-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 30rpx 30rpx 35rpx 10rpx;
        height: 60rpx;

        .voiceLink-top-title {
          width: 75%;
          font-size: 32rpx;

          .voiceLine {
            font-size: 32rpx;
            padding: 0 30rpx;
          }
        }
      }

      .scroll-item {
        height: 90rpx;
        padding: 0 20rpx 35rpx;
        display: flex;
        align-items: center;

        image {
          width: 80rpx;
          height: 80rpx;
          background-color: #000;
          border-radius: 50%;
        }

        .spectatorNick {
          width: 44%;
          padding-left: 40rpx;
        }

        .overlookBtn {
          padding: 18rpx 30rpx;
          color: #000;
          border: 1px solid #000;
          border-radius: 15rpx;
        }

        .agreeBtn {
          padding: 18rpx 30rpx;
          background-color: #0d9ee1;
          color: #fff;
          border-radius: 15rpx;
          margin-left: 30rpx;
        }

        .on-off {
          .image-box {
            width: 80rpx;
            height: 80rpx;

            image {
              border-radius: 0 !important;
              background-color: #fff !important;
              width: 50rpx;
              height: 50rpx;
            }
          }
        }
      }
    }

    .bot-in {
      position: absolute;
      height: 80rpx;
      width: 100%;
      bottom: 70rpx;
      display: flex;
      justify-content: space-around;

      image {
        width: 80rpx;
        height: 80rpx;
      }

      .input-box {
        height: 100%;
        width: 60%;
        position: relative;
        padding-left: 10rpx;

        input {
          padding-left: 40rpx;
          color: #fff;
          width: 100%;
          height: 100%;
          box-sizing: border-box;
          background-color: rgba(0,0,0,.6);
          border-radius: 40rpx;
        }

        .live-sendMessage-btn {
          width: 90rpx;
          height: 54rpx;
          padding-left: 20rpx;

          .send {
            width: 90rpx;
            height: 54rpx;
            font-size: 24rpx;
            padding: 0;
            line-height: 54rpx;
          }
        }
      }

      .audience-btn {
        position: relative;

        image {
          padding-left: 15rpx;
        }

        .heart {
          position: absolute;
          top: -110rpx;
          right: 0rpx;
        }
      }

      .btnbtn {
        border-radius: 50%;
      }
    }


    .live-popup {
      .popupaa {
        width: 100%;
        height: 820rpx;
        background-color: #f7f7f7;
        border-top-left-radius: 20rpx;
        border-top-right-radius: 20rpx;

        .popup-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 30rpx 30rpx 0 10rpx;
          height: 60rpx;

          .closeLive {
            height: 60rpx;
            line-height: 60rpx;
            width: 120rpx;
            text-align: center;
            background-color: #0d9ee1;
            color: #fff;
            border-radius: 10rpx;
          }
        }

        .basicSetting,
        .shareSetting {
          .basicTitle {
            font-size: 32rpx;
            padding: 40rpx 0 16rpx 50rpx;
          }

          .shareTitle {
            font-size: 32rpx;
            padding: 14rpx 0 16rpx 50rpx;
          }

          .share-btn {
            justify-content: start !important;
          }

          .popupaa-btn,
          .share-btn {
            padding: 0 14rpx;
            display: flex;
            flex-wrap: wrap;
            justify-content: start;

            .btn {
              width: 24vw;
              height: 23vw;
              font-size: 26rpx;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: space-evenly;
              padding: 0 !important;
              border: none !important;
              margin: 0 !important;
              background-color: transparent !important;

              image {
                width: 104rpx;
                height: 104rpx;
              }

              text {
                padding: 10rpx 0 30rpx;
              }
            }
          }
        }
      }
    }

    .room-setting-popup {

      .room-popup {
        width: 100%;
        height: 600rpx;
        border-top-left-radius: 20rpx;
        border-top-right-radius: 20rpx;
        background-color: #f5f5f5;

        .popup-top {
          display: flex;
          align-items: center;
          padding: 30rpx 30rpx 0 10rpx;
          height: 60rpx;

          .top-title {
            width: 90%;
            text-align: center;
            line-height: 60rpx;
            font-size: 34rpx
          }
        }

        .room-setting-content {
          padding: 50rpx 30rpx 0;

          .switch {
            justify-content: space-between;
            padding-bottom: 30rpx;
          }

          .alter {
            width: 140rpx;
            height: 70rpx;
            background-color: #0d9ee1;
            border-radius: 10rpx;
            color: #fff;
            text-align: center;
            line-height: 70rpx;
            font-size: 28rpx;
            margin: 0 auto;
          }
        }
      }
    }
  }
</style>
