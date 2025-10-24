/*
* @Description: 页面迁移
* @Version: 1.0.0
* wy
*/
<template>
  <view>
    <view class="top">
      <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" :leftText="bacKTitle"
        @clickLeft="aBack(doBack,extra)" color="#ffffff" :border="false" :status-bar="true" />
      <image :src="actInfo.bannerPicPath" show-menu-by-longpress style="width:100%" mode="widthFix"></image>
      <view class="content-padded ">
        <view class="event_title" v-if="actInfo.title">
          {{actInfo.title}}
        </view>
        <view class="date flex" v-if="actInfo.startDate">
          <text class="weizhi iconfont icon-shichang" style="display: block;"></text>
          {{actInfo.startDate | formatTime('YYYY年MM月DD日 HH:mm')}}-
          {{actInfo.endDate | formatTime('YYYY年MM月DD日 HH:mm')}}
        </view>
        <view class="event_location" v-if="actInfo.address">
          <view class="location flex">
            <text class="weizhi rdr rdrweizhi" style="display: block;"></text>
            {{actInfo.address}}
          </view>
        </view>
        <view class="event_location" v-if="actInfo.leader||actInfo.phone">
          <view class="location flex">
            <text class="weizhi rdr" style="display: block;"></text>
            <text v-if="actInfo.leader" style="margin-right:20rpx">负责人：{{actInfo.leader||''}}</text> <text
              v-if="actInfo.phone">联系电话：{{actInfo.phone||''}}</text>
          </view>
        </view>
        <view class="event_location" v-if="actInfo.enclosure.length>0">
          <view class="location">
            附件：
            <view v-for="(item,index) in actInfo.enclosure" :key="item" @tap="navigate(item.url,item.name)">
              <text style="line-height: 36rpx; color:#007AFF">{{item.name}}</text>
            </view>
          </view>
        </view>

        <div class="ql-snow" ref="articleEl" id="articleEl">
          <view class="content-padded rich-text ql-editor" style="white-space:pre-wrap;">
            <u-parse :content="actInfo.content" @navigate="navigate"></u-parse>
          </view>
        </div>
      </view>
    </view>
    <view class="bar bar-tab flex">
      <view class="part3" @tap.stop="doShare">
        生成海报
      </view>
      <view class="part1" v-if="signUpStatus==1">
        {{signUpMsg}}
      </view>
      <view v-else class="part1 signing" @tap.stop="doSign">
        点击报名
      </view>
      <view class="part2" @tap.stop="doShowShareBox">
        活动分享
      </view>
    </view>
    <canvas id="myCanvas" type="2d"
      style="margin: auto;margin-bottom: 36.23rpx;position: fixed;right: -5000px;width: 720px;height: 720px;" />
    <view class="dialog" v-if="isShareShow">
      <view class="picBox">
        <view :style="{position: 'relative', width:'100%', height: '100%', background:'#000'}">
          <div class="picArea">
            <image :style="{width:`${iamgeWidth}px`,height:`${imageHeight}px`}" :src="tempImage"></image>
            <!--    <image :src="actInfo.posterPicPath" mode="widthFix" style="display:block; height: 100%;   position: absolute; right: 0; bottom: 0; z-index: 1;"></image> -->
            <!-- <image v-if="wxCodeUrl" :src="wxCodeUrl" mode="widthFix"
              style="display:block; width: 15%; position: absolute;  z-index: 10;"
              :style="{right: isVertical?'50rpx':'50rpx',bottom: isVertical?'40rpx':`calc(50% - ${imagehh}rpx + 20rpx)`}">
            </image> -->
          </div>
        </view>
      </view>
      <view class="bottom-box flex center">
        <view class="saveBtn" @tap.stop='savePoster'>
          <view class="menuIcon flex center">
            <uni-icons type="download" color="#000" size="36.23rpx" style="display: block;"></uni-icons>
          </view>
          保存到相册
        </view>
        <view class="shareBtn" @tap.stop="sharePoster">
          <view class="menuIcon flex center">
            <uni-icons type="redo-filled" size="36.23rpx" color="rgb(7,193,96)" style="display: block;"></uni-icons>
          </view>
          分享给朋友
        </view>
        <view class="saveBtn" @tap.stop='cancelShare'>
          <view class="menuIcon flex center">
            <uni-icons type="closeempty" color="#000" size="36.23rpx" style="display: block;"></uni-icons>
          </view>
          取消
        </view>
      </view>
    </view>
    <view class="shareDialog" v-if="isShareBtn">
      <view class="mask"></view>
      <view class="bottomBox">
        <view class="bottom-box-title">分享到</view>
        <view class="flex center bottom-share-box">
          <view class="saveBtn2" @tap.stop='postFriendCircle()'>
            <view class="menuIcon2 flex center">
              <image mode="aspectFit" src="/static/tabbar/kanban.svg" role="img"></image>
            </view>
            校友圈
          </view>
          <view class="shareBtn2">
            <button open-type="share" class="iconfont" :data-item="currentItem" @tap.stop type="default">
              <view class="menuIcon2 flex center">

                <uni-icons type="weixin" size="100rpx" color="rgb(7,193,96)" style="display: block;"></uni-icons>

              </view>
            </button>
            分享给朋友
          </view>
        </view>
        <view class="cancelBtn" @tap.stop='isShareBtn=false'>
          取消
        </view>
      </view>
    </view>
    <!-- <register-pop></register-pop> -->
  </view>
</template>

<script>
  import "./quilljs.css"
  import uParse from './components/u-parse/u-parse.vue'
  import {
    formatTimeS
  } from '@/utils/filtters'
  import {
    get_userSignUp,
    post_userSignUp,
    get_actDetail,
    shareToFriendCircle
  } from '../api/common/index.js'
  import {
    applet_wxAuth_getWxaCodeByLongLink
  } from '@/api/user/index.js'
  import {
    mapState
  } from 'vuex';
  export default {
    components: {
      uParse
    },
    data() {
      return {
        actInfo: {
          content: ''
        }, // 接收传入的链接,
        userId: "",
        id: "",
        signUpStatus: 0, //0：可以报名 1：不可以报名
        signUpMsg: "", //按钮信息
        form: { //表单
        },
        isShareShow: false,
        wxCodeUrl: "",
        isVertical: false,
        upUser: '', //推广人id
        bacKTitle: '活动推广', //返回标题
        tempImage: '',
        iamgeWidth: '',
        imageHeight: '',
        isShareBtn: '', //活动分享按钮
        currentItem: {},
      };
    },
    computed: {
      ...mapState({
        ActInformation: state => state.common.ActInformation
      }),
      picW() {
        return this.isVertical ? "100%" : "100%"
      },

      picH() {
        return this.isVertical ? "100%" : "100%"
      }
    },

    onLoad(e) {
      if (e.actId) { // 根据传入的活动id判断是否是活动页跳转
        this.id = e.actId
        this.upUser = e.ID
        this.init();
      }else{
        this.init();
      }
      this.drawPoster()
      //    else { // 普通链接
      // 	this.url = e.url ? decodeURIComponent(e.url) :
      // 		'https://mp.weixin.qq.com/mp/homepage?__biz=MzI5NzY0Nzc1NQ==&hid=3&sn=2b99f177100d3c501cba92755933a882&scene=18&uin=&key=&devicetype=Windows+10+x64&version=6302019a&lang=zh_CN&ascene=1&fontgear=2'
      // }
    },
    onShareAppMessage(res) {
      let upid = uni.getStorageSync('userid');
      return {
        title: this.actInfo.theme || '鱼子小程序',
        path: this.makeSharePath({
          jumpUrl: `/util_pages/activity-detail?actId=${this.actInfo._id}&isShare=1&ID=${upid}`,
          channel: "weixin_share"
        }),
        imageUrl: this.actInfo.bannerPicPath,
        type: 1
      }
    },
    methods: {
      postFriendCircle() {

        shareToFriendCircle({
          content: this.currentItem.theme,
          images: this.currentItem.bannerPicPath,
          activityId: this.currentItem._id,
          msgType: 2,
          extData: {
            activitySignUpLink: 'https://baidu.com',
            activityDate: "2022-11-13 12:00:00",
            activityPromotionPage: "推广页",
            activityAddress: "地址"
          }
        }).then(res => {
          this.isShareBtn = false;
          this.toast('已分享！');
        })
      },
      doShowShareBox(item) {
        // console.log('item', this.actInfo);
        this.currentItem = this.actInfo
        this.isShareBtn = true;
      },
      aBack(fn, extra) {
        this.bacKTitle = "活动推广"
        if (extra && extra()) {
          return
        }
        let pages = getCurrentPages();
        let currPage = pages[pages.length - 1]; //当前页面
        let prevPage = pages[pages.length - 2]; //上一个页面
        if (!prevPage) {
          if (fn) {
            return fn()
          } else {
            uni.switchTab({
              url: '/tabBar/home/index'
            });
          }
          return;
        }

        uni.navigateBack({
          success: () => {
            //console.log('success')
          },
          fail: () => {
            //console.log('fail')

            uni.switchTab({
              url: '/tabBar/home/index'
            })
          }
        })
      },

      cancelShare() {
        this.isShareShow = false
        this.bacKTitle = "活动推广"
      },
      async init() {
        this.userId = uni.getStorageSync('userid')
        this.actInfo = await get_actDetail({
          id: this.id
        });
        console.log(this.actInfo.content)
        this.actInfo.content = this.actInfo.content.replace(/\<img/gi,
          '<img class="rich-img" style="max-width:100%;height:auto;display:block;margin:10px 0;"')
        this.getUserSignUp({
          userId: this.userId,
          activityId: this.actInfo._id
        })
        this.getWXcode()
      },
      // 删除本地文件
      deletContract() {
        try {
          let file = wx.getFileSystemManager();
          file.readdir({
            dirPath: `${wx.env.USER_DATA_PATH}`,
            success: res => {
              // console.log(res);
              if (res.files.length > 2) {
                file.unlink({
                  filePath: `${wx.env.USER_DATA_PATH}/${res.files[0]}`,
                  complete: res => {

                  }
                })
              }
            }
          })
        } catch (error) {

        }
      },
      navigate(href, a) {
        uni.showLoading({
          mask: true,
          title: '加载中'
        })
        let that = this;
        let newPath = undefined
        if(typeof a != 'string') {
          newPath = `${wx.env.USER_DATA_PATH}/${href.split('/')[3]}`;
        }else {
          newPath = `${wx.env.USER_DATA_PATH}/${a}`;
        }
        that.deletContract();
        uni.downloadFile({
          url: href,
          filePath: newPath,
        })
        .then(res => {
          if(res.length <= 1) {
            return uni.showToast({
              title: '暂不支持此类型',
              duration: 2000
            });
          }
          uni.openDocument({
            filePath: res[1].filePath,
            showMenu: true,
            success: function() {},
            fail() {
              uni.showToast({
                title: '暂不支持此类型',
                duration: 2000
              });
            },
            complete: () => {
              uni.hideLoading();
            }
          })
        })
        .catch(err => {
          uni.hideLoading();
        })
      },
      //判断是否有报名资格
      getUserSignUp(params) {
        // uni.showLoading({
        //   mask: true,
        //   title: '加载中'
        // })
        get_userSignUp(params).then(res => {
          this.signUpStatus = res.signUpStatus;
          this.signUpMsg = res.signUpMsg;
          this.$store.commit("common/setUserSignUp", res);
          // uni.hideLoading();
        })
      },

      //执行签到
      doSign() {
        // 未注册弹出注册弹窗
        // if(!this.$store.state.user.authInfo.careerAuth) {
        //   return this.$store.state.user.showRegPop = true
        // }
        //如果需要填写信息
        uni.navigateTo({
          url: `/util_pages/activity-sign-up?actId=${this.id}&upUser=${this.upUser}`
        })
      },
      // 保存海报
      savePoster() {
        uni.showLoading({
          title: '生成中...'
        })
        this.drawPoster().then(res => {
          this.tempImage = res.tempFilePath
          uni.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            success: () => {
              uni.showModal({
                content: '保存成功',
                showCancel: false
              })
            }
          })
        }).finally(() => {
          uni.hideLoading()
        })
      },

      // 分享海报
      sharePoster() {
        wx.showShareImageMenu({
          path: this.tempImage
        })
      },

      // 绘制图片
      imgLoad(image) {
        return new Promise((resolve, reject) => {
            image.onload = () => {
              resolve()
            }
          })
          .catch(err => {
            console.log(err);
          })
      },

      // 绘制分享海报

      async drawPoster() {
        const query = await new Promise((resolve, reject) => {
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
        const scrH = wx.getSystemInfoSync().screenHeight
        const scrW = wx.getSystemInfoSync().screenWidth
        // 绘制背景图
        const image = canvas.createImage()
        image.src = this.actInfo.posterPicPath
        await this.imgLoad(image)
        this.isVertical = image.height > image.width
        if (query[0].width * dpr > 4096) {
          canvas.width = 4096
          canvas.height = 4096
          let maxDpr = (canvas.width / query[0].width).toFixed(2)
          ctx.scale(maxDpr, maxDpr);
          console.log(maxDpr)
          // console.log(canvas.width,canvas.height,'canvas.width','query[0].height')
        } else {
          canvas.width = query[0].width * dpr;
          canvas.height = query[0].height * dpr;
          ctx.scale(dpr, dpr);
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        if (this.isVertical) {
          this.iamgeWidth = (scrH - ((152 / 896) * scrH)) / image.height * image.width
          this.imageHeight = scrH - ((152 / 896) * scrH)
          if (this.iamgeWidth > scrW) {
            this.iamgeWidth = scrW
            this.imageHeight = scrW / image.width * image.height
          }
          let imgScale = 1
          // 获取图片比例默认1
          if (image.height > query[0].height) {
            imgScale = image.height / image.width
          }
          ctx.drawImage(image, 0, 0, query[0].width / imgScale, query[0].height)
          ctx.save();
          // 绘制小程序菊花码
          const wxCodeImg = canvas.createImage()
          wxCodeImg.src = this.wxCodeUrl
          await this.imgLoad(wxCodeImg)
          // 竖屏取20%高度作为小程序码宽度
          let codeWidth = query[0].width / imgScale * 0.2
          ctx.drawImage(wxCodeImg, query[0].width / imgScale - codeWidth - 60, query[0].height - codeWidth - 20,
            codeWidth, codeWidth)
          // 取绘制区域导出
          return wx.canvasToTempFilePath({
            x: 0,
            y: 0,
            width: query[0].width / imgScale,
            height: query[0].height,
            quality: 1,
            canvas: canvas,
          })
        } else {
          this.iamgeWidth = scrW
          this.imageHeight = scrW / image.width * image.height
          let imgScale = 1
          if (image.width > query[0].width) {
            imgScale = image.height / image.width
          }
          ctx.drawImage(image, 0, 0, query[0].width, query[0].height * imgScale)
          ctx.save();
          // 绘制小程序菊花码
          const wxCodeImg = canvas.createImage()
          wxCodeImg.src = this.wxCodeUrl
          await this.imgLoad(wxCodeImg)
          // 横屏取20%高度作为小程序码宽度
          let codeWidth = query[0].height * 0.2
          ctx.drawImage(wxCodeImg, query[0].width - codeWidth - 20, query[0].height * imgScale - codeWidth - 20,
            codeWidth, codeWidth)
          // 取绘制区域导出
          return wx.canvasToTempFilePath({
            x: 0,
            y: 0,
            width: query[0].width,
            height: query[0].height * imgScale,
            quality: 1,
            canvas: canvas,
          })
        }
      },
      doShare() {
        this.isShareShow = true
        this.bacKTitle = "活动海报"
        this.$nextTick(() => {
          uni.showLoading({
            title: '生成中...'
          })
          this.drawPoster()
            .then(res => {
              this.tempImage = res.tempFilePath
            })
            .catch(err => {
              console.log(err);
            })
            .finally(() => {
              uni.hideLoading()
            })
        })
      },

      doBack() {
        uni.redirectTo({
          url: `/util_pages/activity`
        })
      },
      extra() {
        if (this.isShareShow) {
          this.isShareShow = false
          return true
        }
      },

      async getWXcode() {
        let userid = uni.getStorageSync('userid')
        let longLink = `/util_pages/activity-detail?actId=${this.id}&ID=${userid}`

        let codeResult = await applet_wxAuth_getWxaCodeByLongLink({
          longLink
        })
        this.wxCodeUrl = codeResult.wxaCodeUrl
        console.log('微信小程序码', this.wxCodeUrl);
      },

      // 绘制文字
      drawText(ctx, text, x, y, fontStyle, textProc = null) {
        ctx.font = fontStyle
        if (textProc) {
          let procText
          let {
            maxWidth
          } = textProc
          const textwidth = ctx.measureText(text).width
          if (textwidth < maxWidth) {
            procText = text
            return ctx.fillText(procText, x, y)
          }
          for (let i = 0; i < text.length; i++) {
            if (ctx.measureText(text.slice(0, i)).width > maxWidth) {
              if (textProc.line == 1) {
                procText = text.slice(0, i - 3) + '...'
                return ctx.fillText(procText, x, y)
              } else {
                procText = text.slice(0, i - 1)
                ctx.fillText(procText, x, y)
                procText = 2 * i - 4 > text.length ? text.slice(i - 1, 2 * i - 4) : text.slice(i - 1, 2 * i - 4) + '...'
                return ctx.fillText(procText, x, y + 18)
              }
            }
          }
        }
        ctx.fillText(text, x, y)
      },

    }
  }
</script>

<style lang="scss" scoped>
  .top {
    .date {
      font-size: 28rpx;
      color: #999;
      border-bottom: 1px solid #ccc;
      padding: 16rpx;
    }

    .event_location {
      font-size: 28rpx;
      color: #999;
      border-bottom: 1px solid #ccc;
      padding: 16rpx;
    }
  }

  .rich-text {
    font-size: 28rpx;
  }

  .content-padded {
    margin: 20rpx;
    padding-bottom: 100rpx;

  }

  .event_title {
	font-size: 34rpx;
    height: auto;
    overflow: hidden;
    color: #666
  }

  .event_func {
    line-height: 80rpx;
    height: auto;
    overflow: hidden;
    border-bottom: 1px solid #ccc
  }

  .event_func i {
    margin-right: 8rpx
  }

  .event_views {
    display: inline-block;
    padding: 0 24rpx 0 0;
    font-size: 24rpx;
    color: #999;
    float: left
  }

  .event_fav {
    display: inline-block;
    padding: 0 24rpx 0 0;
    font-size: 24rpx;
    color: #999;
    float: left
  }

  .event_chat {
    display: inline-block;
    padding: 0 24rpx 0 0;
    font-size: 24rpx;
    color: #999;
    float: right
  }

  #page-swiper {
    background: #fff
  }

  .event_clendar {
    font-size: 28rpx;
    color: #999;
    padding: 16rpx;
    border-bottom: 1px solid #ccc
  }

  .bar {
    position: fixed;
    right: 0;
    left: 0;
    z-index: 10;
    height: 88rpx;
    padding-right: 20rpx;
    padding-left: 20rpx;
    background-color: #f7f7f8;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
  }

  .bar-tab {
    bottom: 0;
    width: 100%;
    text-align: center;
    line-height: 100rpx;
    height: 100rpx;
    padding: 0;
    table-layout: fixed;

  }

  .signing {
    background-color: #4fcdff;
    color: #fff !important;
  }

  .part1 {
    flex: 1;
  }

  .part2 {
    flex: 1;
    background-color: #f7f70b;
    color: #333;
  }

  .part3 {
    flex: 1;
    background-color: #EFEFEF;
  }

  .dialog {
    position: fixed;
    top: 0;
    padding-top: 64px;
    left: 0;
    z-index: 11;
    width: 100%;
    height: calc(100% - 64px);
    display: flex;
    flex-direction: column;

    .picBox {
      flex: 1;
      width: 100%;
      height: 100%;

      .picArea {
        display: flex;
        align-items: center;
        justify-content: center;
        position: absolute;
        left: 0;
        top: 0;
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center center;
        width: 100%;
        height: 100%;
      }
    }

  }

  .shareDialog {
    position: fixed;
    top: 0;
    padding-top: 64px;
    left: 0;
    z-index: 11;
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
    flex: 0 0 158.69rpx;
    width: 100%;
    position: relative;
    z-index: 16;
    height: 158.69rpx;
    background-color: rgb(55, 58, 77);

    .shareBtn,
    .saveBtn {
      flex: 1;
      text-align: center;
      color: #FFF;
      font-size: 25.36rpx;

      .menuIcon {
        width: 75.15rpx;
        height: 75.15rpx;
        margin: auto;
        margin-bottom: 14.49rpx;
        background-color: #FFF;
        border-radius: 14.49rpx;
      }
    }
  }

  .bottomBox {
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

    .shareBtn2,
    .saveBtn2 {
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

      .menuIcon2 {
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
<style>
  @import url("./components/u-parse/u-parse.css");
</style>
