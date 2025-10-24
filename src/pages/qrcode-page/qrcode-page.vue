/*
  * @Description: 个人二维码
  * @Version: 1.0.0
  * LYW
  */
<template>
	<view class="qrcode">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="二维码"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
    <view class="qr-content flex center">
      <view class="flex center-v" style="width: 100%;margin-bottom: 27.17rpx;">
        <image :src="userInfo.avatar || userInfo.avatarUrl" mode="aspectFill" style="margin-right: 18.11rpx;"></image>
        {{userCardInfo.realName || userCardInfo.nickName}}
      </view>
      <tki-qrcode
      :val="qrUrl"
      ref='qrcode'
      class="code"
      onval="true"
      usingComponents="true"
      size="428"
      loadMake=ture>
      </tki-qrcode>
      <view class="qr-tag">
        微信扫描二维码访问我的主页
      </view>
    </view>
    <view class="saveBtn flex center">
      <button type="default" :loading="shareLoading" :disabled="shareLoading" @tap='shareQrcode'>分享给朋友</button>
      <button type="default" :loading="saveLoading" :disabled="saveLoading" @tap='saveQrcode'>保存至相册</button>
    </view>
    <canvas id="myCanvas" type="2d" style="width: 521rpx; height: 740rpx;margin: auto;margin-bottom: 36.23rpx;position: fixed;right: -5000px;"/>
	</view>
</template>

<script>
  import { mapState } from "vuex";
	export default {
		data() {
			return {
        userid:uni.getStorageSync('userid'),
        qrUrl:'',
        openType:'',
        // 生成的图片临时地址避免重复绘制
        tempFile:'',
        // 分享/保存的按钮loading效果
        saveLoading:'',
        shareLoading:''
			};
		},
    computed: {
      ...mapState({
        userCardInfo: (state) => state.user.userCardInfo.myCardInfo, // 用户信息
        userInfo: (state) => state.user.userInfo, // 用户信息
      }),
    },
    onLoad() {
      if(this.userCardInfo?.isEnterpriseFounder) {
        this.openType = "enterpeise"
        this.qrUrl = `https://wxapp.chinardr.net/qr2?upid=${this.userid}&jumpUrl=/company-pages/business-mainpage?enterpriseId=${this.userCardInfo?.activeEnterpriseId || this.userCardInfo?.enterpriseId}`
      }else {
        this.qrUrl = `https://wxapp.chinardr.net/qr2?upid=${this.userid}&jumpUrl=/person-pages/user?personid=${this.userid}`
      }
      console.log(this.userCardInfo);
    },
    methods:{
      async drawQrcodeShare() {
        if(this.tempFile) {
          return this.tempFile
        }
        const query = await new Promise((resolve,reject) => {
          wx.createSelectorQuery()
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
        canvas.width = query[0].width * dpr
        canvas.height = query[0].height * dpr
        ctx.scale(dpr,dpr)
        ctx.clearRect(0,0,canvas.width,canvas.height)
        ctx.fillStyle = '#FFF'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        // 绘制头像
        const avatarImage = canvas.createImage()
        avatarImage.src = this.userInfo.avatar
        await this.imgLoad(avatarImage)
        ctx.drawImage(avatarImage,20, 20,50,50)
        ctx.fillStyle = '#000'
        ctx.font = '16px sans-serif'
        if(this.openType == 'enterprise') {
          let text = this.userCardInfo.activeEnterpriseName ||this.userCardInfo.enterpriseName || ''
          const textW = ctx.measureText(text).width
          let maxW = query[0].width - 85
          if(textW > maxW) {
            text = text.slice(0,10) + '...'
          }
          ctx.fillText(text, 80,45)
        }else {
          let text = this.userCardInfo.realName ||this.userCardInfo.nickName || '微信用户'
          const textW = ctx.measureText(text).width
          let maxW = query[0].width - 85
          if(textW > maxW) {
            text = text.slice(0,10) + '...'
          }
          ctx.fillText(text, 80,45)
        }
        // ctx.fillText(this.userCardInfo.realName ||this.userCardInfo.nickName || '微信用户', 80,45)
        // 绘制二维码
        const qrImage = canvas.createImage()
        qrImage.src = this.$refs.qrcode.result
        await this.imgLoad(qrImage)
        ctx.drawImage(qrImage,20, 95,query[0].width-40,query[0].width-40)
        ctx.textAlign = 'center'
        ctx.font = '14px sans-serif'
        if(this.openType == 'enterprise') {
          ctx.fillText('微信扫描二维码访问企业主页',query[0].width/2,query[0].height - 20)
        }else {
          ctx.fillText('微信扫描二维码访问我的主页',query[0].width/2,query[0].height - 20)
        }
        let tempResult = await wx.canvasToTempFilePath({
          canvas: canvas,
        })
        this.tempFile = tempResult
        return tempResult
      },
      // 保存到相册
      saveQrcode() {
        this.saveLoading = true
        this.drawQrcodeShare().then(res =>{
          uni.saveImageToPhotosAlbum({
            filePath:res.tempFilePath,
            success: () => {
              uni.showModal({
                content:'保存成功！',
                showCancel:false
              })
              .then(res => {
                this.back()
              })
            }
          })
        })
        .finally(() => {
          this.saveLoading = false
        })
      },
      // 分享给朋友
      shareQrcode() {
        this.shareLoading = true
        this.drawQrcodeShare().then(res =>{
          wx.showShareImageMenu({
            path: res.tempFilePath
          })
        }).finally(() => {
          this.shareLoading = false
        })
      },
      // 绘制图片
      imgLoad(image) {
        return new Promise((resolve,reject) => {
          image.onload = ()=> {
            resolve()
          }
        })
        .catch(err => {
          console.log(err);
        })
      },
    },

	}
</script>

<style lang="scss">
.qrcode {
  background-color: #F4F4F4;
  min-height: 100vh;
  .qr-content {
    flex-direction: column;
    background-color: #FFF;
    width: 434.78rpx;
    margin: auto;
    padding: 54.34rpx;
    margin-top: 10vh;
    image {
      width: 90.57rpx;
      height: 90.57rpx;
      // border-radius: 9.05rpx;
      // margin-right: 18.11rpx;
    }
    .qr-tag {
      margin-top: 27.17rpx;
      font-size: 14px;
    }
  }
  .saveBtn {
    margin-top: 181.15rpx;
    button {
      background-color: #034462;
      width: 289.85rpx;
      height: 90.57rpx;
      line-height: 90.57rpx;
      border-radius: 54.34rpx;
      color: #FFF;
    }
  }
}
</style>
