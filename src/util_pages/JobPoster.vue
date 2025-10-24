/*
 * @Description: 职位海报生成
 * @Version: 1.0.0
 * LYW
 */
<template>
  <view class="posterBg">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="职位分享" @clickLeft="back()"
      color="#ffffff" backgroundColor="transparent" :border="false" :status-bar="true" />
    <view class="flex center" style="width: 100%;min-height: 80vh;padding-bottom: 20vh;" v-if="1">
      <view class="posterInfo">
        <image :src="list[selectIdx]" style="width: 90vw;height: calc(90vw*1.5);"
          mode="aspectFill"></image>
        <view class="top-Box">
          <view class="cDay">
            <text>{{timeArr[2]}}</text> {{timeArr[0]}}
          </view>
          <view class="cYear">
            {{timeArr[1]}} / {{timeArr[3]}}
          </view>
        </view>
        <view class="top-right">
          RDR SHIPIN
        </view>
        <view class="bottomInfo-box">
          <view class="salary">
            {{canvasInfo.salary}}
          </view>
          <view class="position">
            <view class="job-title text-ellipsis">
              {{canvasInfo.jobTitle}}
            </view>
            <view class="job-require">
              {{canvasInfo.jobrequire}}
            </view>
          </view>
          <view class="hr-Info flex between">
            <image :src="canvasInfo.hrInfo.avatar" mode="aspectFill"></image>
            <view class="hr-detail">
              <text class="text-ellipsis">{{canvasInfo.hrInfo.name}}</text>
              <text class="text-ellipsis-2">{{canvasInfo.hrInfo.enterprise}}</text>
            </view>
            <image :src="wxCodeUrl" mode="aspectFill"></image>
          </view>
        </view>
        <view class="switchTag" @tap="switchBg()">换一张</view>
      </view>
    </view>
    <!-- <image :src="tempImage" mode="widthFix" style="width: 100%;" v-if="tempImage"></image> -->
    <canvas id="myCanvas" type="2d" style="width: 347px; height: 520px;margin: auto;margin-bottom: 36.23rpx;position: fixed;right: -5000px;"/>
    <view class="bottom-box flex center">
      <view class="saveBtn" @tap='savePoster'>
        <view class="menuIcon flex center">
          <uni-icons type="download" color="#000" size="36.23rpx" style="display: block;"></uni-icons>
        </view>
        保存到相册
      </view>
      <view class="shareBtn" @tap="sharePoster">
        <view class="menuIcon flex center">
          <uni-icons type="redo-filled" size="36.23rpx" color="rgb(7,193,96)" style="display: block;"></uni-icons>
        </view>
        分享给朋友
      </view>
    </view>
  </view>
</template>

<script>
  import {
  	applet_enterpriseJd_getEnterpriseJdInfoDetail,
  } from '@/api/video/index.js'
  import {
    applet_jdBoard_detail
  } from "@/api/jdboard";
  import {
    applet_wxAuth_getWxaCodeByLongLink
  } from '@/api/user/index.js'
  import dayjs from 'dayjs'
  export default {
    data() {
      return {
        tempImage:'',
        timeArr:[],
        list:[
          "https://qiniu.chinardr.net/photoalbum_60347c5ad754736721e4c691_202209161932000.jpg",
          "https://qiniu.chinardr.net/photoalbum_60347c5ad754736721e4c691_202209161932001.jpg",
          "https://qiniu.chinardr.net/photoalbum_60347c5ad754736721e4c691_202209161932012.jpg",
          "https://qiniu.chinardr.net/photoalbum_60347c5ad754736721e4c691_202209161932013.jpg",
          "https://qiniu.chinardr.net/photoalbum_60347c5ad754736721e4c691_202209161932014.jpg"
        ],
        selectIdx:0,
        jdId:'',
        jdInfo: undefined,
        canvasInfo: {
          salary:'',
          jobTitle:'',
          jobrequire:'',
          hrInfo: {
            avatar:'',
            name:'',
            enterprise:''
          }
        },
        wxCodeUrl:''
      };
    },
    methods: {
      // 保存海报
      savePoster() {
        uni.showLoading({
          title:'生成中...'
        })
        this.drawPoster()
        .then(res => {
          console.log(res.tempFilePath);
          this.tempImage = res.tempFilePath
          uni.saveImageToPhotosAlbum({
            filePath:res.tempFilePath,
            success: () => {
              uni.showModal({
                content:'保存成功！',
                showCancel:false
              })
            }
          })
        })
        .finally(() => {
          uni.hideLoading()
        })
      },
      // 分享海报
      sharePoster() {
        uni.showLoading({
          title:'生成中...'
        })
        this.drawPoster()
        .then(res => {
          this.tempImage = res.tempFilePath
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
      },
      // 绘制分享海报
      async drawPoster() {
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
        // 绘制背景图
        const image = canvas.createImage()
        image.src = this.list[this.selectIdx]
        await this.imgLoad(image)
        ctx.drawImage(image,0,0,query[0].width,query[0].height)
        let w = query[0].width * 0.9,
            h = query[0].height * 0.4,
            x = query[0].width * 0.05,
            y = query[0].height * 0.9 - 200,
            r = 10
        // 绘制时间
        ctx.beginPath()
        ctx.fillStyle = '#FFF'
        ctx.textAlign = 'left'
        this.drawText(ctx,this.timeArr[2],x,40,'bolder 20px sans-serif')
        this.drawText(ctx,this.timeArr[0],x+30,40,'12px sans-serif')
        this.drawText(ctx,`${this.timeArr[1]} / ${this.timeArr[3]}`,x,70,'15px sans-serif')
        ctx.textAlign = 'right'
        this.drawText(ctx,`RDR SHIPIN`,w+x,50,'bold 15px sans-serif')
        // 绘制圆角矩形
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.fillStyle = '#FFF'
        ctx.fill()
        // 绘制薪资信息
        ctx.beginPath()
        ctx.textAlign = 'left'
        ctx.fillStyle = 'rgb(57,192,184)'
        this.drawText(ctx,this.canvasInfo.salary,x+15,y+40,'20px sans-serif')
        // 绘制招聘岗位
        ctx.beginPath()
        ctx.fillStyle = '#000'
        this.drawText(ctx,this.canvasInfo.jobTitle,x+15,y+70,'16px sans-serif',{maxWidth:w,line:1})
        // 绘制岗位要求
        ctx.fillStyle = '#5c5c5c'
        this.drawText(ctx,this.canvasInfo.jobrequire,x+15,y+95,'13px sans-serif')
        ctx.save()
        // 绘制裁切头像区域
        ctx.beginPath()
        ctx.arc(x+50, y+150, 35, 0, 2 * Math.PI)
        ctx.clip()
        // 绘制头像
        const avatarImage = canvas.createImage()
        avatarImage.src = this.canvasInfo.hrInfo.avatar
        await this.imgLoad(avatarImage)
        ctx.drawImage(avatarImage,x+15, y+115,70,70)
        // 恢复剪切路径
        ctx.restore()
        // 绘制发布人信息
        ctx.fillStyle = '#000'
        this.drawText(ctx,this.canvasInfo.hrInfo.name,x+95,y+140,'16px sans-serif',{maxWidth:w-180,line:1})
        ctx.fillStyle = '#5c5c5c'
        this.drawText(ctx,this.canvasInfo.hrInfo.enterprise,x+95,y+165,'13px sans-serif',{maxWidth:w-180,line:2})
        // 绘制小程序菊花码
        const wxCodeImg = canvas.createImage()
        wxCodeImg.src = this.wxCodeUrl
        await this.imgLoad(wxCodeImg)
        ctx.drawImage(wxCodeImg,w-70,y+115,70,70)
        // 绘制小程序名称
        ctx.fillStyle = '#FFF'
        ctx.textAlign = 'center'
        this.drawText(ctx,'RDR•视聘',query[0].width/2,y+235,'bold 14px sans-serif')
        return wx.canvasToTempFilePath({
          canvas: canvas,
        })
      },
      // 获取当前日期英文
      getTime() {
        let currentTime = String(dayjs()['$d'])
        console.log(currentTime);
        this.timeArr = currentTime.split(' ')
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
      // 绘制文字
      drawText(ctx,text,x,y,fontStyle,textProc = null) {
        ctx.font = fontStyle
        if(textProc) {
          let procText
          let {maxWidth} = textProc
          const textwidth = ctx.measureText(text).width
          if(textwidth < maxWidth) {
            procText = text
            return ctx.fillText(procText,x,y)
          }
          for(let i=0;i<text.length;i++) {
            if(ctx.measureText(text.slice(0,i)).width > maxWidth) {
              if(textProc.line == 1) {
                procText = text.slice(0,i-3) + '...'
                return ctx.fillText(procText,x,y)
              }else {
                procText = text.slice(0,i-1)
                ctx.fillText(procText,x,y)
                procText = 2*i-4 > text.length ? text.slice(i-1,2*i-4) : text.slice(i-1,2*i-4) + '...'
                return ctx.fillText(procText,x,y+18)
              }
            }
          }
        }
        ctx.fillText(text,x,y)
      },
      // 获取小程序码以供绘制
      async getWXcode(type) {
        let userid = uni.getStorageSync('userid')
        let longLink
        if(type == 'WXMini') {
          longLink = `/pages/enterprise/jd?enterpriseJdId=${this.jdId}&upid=${userid}&upchannel=weixin_timeline`
        }else {
          longLink = `/me-pages/jobDetail?id=${this.jdId}&upid=${userid}&upchannel=weixin_timeline`
        }
        let codeResult = await applet_wxAuth_getWxaCodeByLongLink({longLink})
        this.wxCodeUrl = codeResult.wxaCodeUrl
        console.log('微信小程序码',this.wxCodeUrl);
      },
      // 切换随机背景
      switchBg() {
        let randomNum = Math.round(Math.random()*4)
        if(this.selectIdx == randomNum) {
          return this.switchBg()
        }
        this.selectIdx = randomNum
        console.log(randomNum);
      },
      // 获取职位信息
      getJdInfo(type) {
        // 小程序内职位处理
        if(type == 'WXMini') {
          const params = {}
          params['enterpriseJdId'] = this.jdId
          return applet_enterpriseJd_getEnterpriseJdInfoDetail(params).then(res => {
          	console.log(res);
            this.jdInfo = res
            let info = this.canvasInfo
            info.hrInfo.avatar = res.hrInfo.avatar || res.enterpriseInfo.avatar || 'https://qiniu.chinardr.net/static/jdLogo.jpg'
            info.hrInfo.name = res.hrInfo.realName || res.hrInfo.nickName
            info.hrInfo.enterprise = res.jdInfo.enterpriseName
            if(res.jdInfo.jdSalary[0].name == '面议') {
              info.salary = '薪资面议'
            }else {
              info.salary = res.jdInfo.jdSalary[0].name +"-"+ res.jdInfo.jdSalary[1].name + "/月"
            }
            info.jobrequire = res.jdInfo.jdPlace +' · '+ res.jdInfo.jdYear +' · '+ res.jdInfo.jdDegree
            info.jobTitle = res.jdInfo.jdPosition
          })
        }else {
          // 第三方职位处理
          applet_jdBoard_detail({id: this.jdId})
          .then((res)=> {
            if(res.length!==0){
              this.jdInfo = res[0];
              let info = this.canvasInfo
              info.hrInfo.avatar = res[0].avatar || res[0].avatar || 'https://qiniu.chinardr.net/static/jdLogo.jpg'
              info.hrInfo.name = res[0].enterpriseName || res[0].nickName
              info.hrInfo.enterprise = res[0].enterpriseName
              if(res[0].positionSalary == '面议') {
                info.salary = '薪资面议'
              }else {
                info.salary = res[0].positionSalary + "/月"
              }
              let tempList = [res[0].jobPlace,res[0].jobYear,res[0].positionDegree].filter((item) => {
                if(item.length) {
                  return item
                }
              })
              for(let i=0;i<tempList.length;i++) {
                if(i==0) {
                  info.jobrequire = tempList[i]
                }else {
                  info.jobrequire += ` · ${tempList[i]}`
                }
              }
              info.jobTitle = res[0].jdPosition
            }
          });
        }
      },
    },
    onLoad(opt) {
      this.jdId = opt.JdId
      this.getTime()
      this.getJdInfo(opt.type)
      this.getWXcode(opt.type)
    }
  }
</script>

<style lang="scss">
  .posterBg {
    background-color: rgb(27,35,48);
    min-height: 100vh;

    .posterInfo {
      margin: auto;
      position: relative;
      .top-Box,
      .bottomInfo-box,
      .top-right{
        position: absolute;
      }
      .top-Box {
        top:54.34rpx;
        left: 5%;
        color: #FFF;
        .cDay {
          margin-bottom: 36.23rpx;
          font-size: 25.36rpx;
          text {
            font-size: 36.23rpx;
            font-weight: bold;
            margin-right: 9.05rpx;
          }
        }
      }
      .top-right {
        top:74.34rpx;
        right: 5%;
        font-weight: bold;
        color: #FFF;
      }
      .bottomInfo-box {
        bottom: 10%;
        left: 5%;
        right: 5%;
        width: 90%;
        height: 380.43rpx;
        background-color: #FFF;
        border-radius: 36.23rpx;
        padding: 27.17rpx;
        box-sizing: border-box;
        .salary {
          font-size: 36.23rpx;
          color: rgb(57,192,184);
        }
        .position {
          .job-title {
            font-size: 32.6rpx;
            margin: 18.11rpx 0;
          }
          .job-require {
            font-size: 25.36rpx;
            color: #5c5c5c;
          }
        }
        .hr-Info {
          margin-top: 27.17rpx;
          width: 100%;
          image {
            width: 126.81rpx;
            height: 126.81rpx;
            &:nth-child(1) {
              border-radius: 50%;
              overflow: hidden;
            }
          }
          .hr-detail {
            width: calc((100% - 253.62rpx)*0.95);
            margin-left: 14.49rpx;
            text {
              width: 100%;
              // display: block;
              &:nth-child(1) {
                font-size: 28.98rpx;
                margin: 15.11rpx 0;
                display: block;
              }
              &:nth-child(2) {
                font-size: 25.36rpx;
                color: #5c5c5c;
              }
            }
          }
        }
      }
      .bottomInfo-box::after {
        content: 'RDR视聘';
        font-weight: bold;
        font-size: 36.23rpx;
        position: absolute;
        bottom: -66.23rpx;
        left: 50%;
        transform: translate(-50%,0);
        color: #FFF;
      }
      .switchTag {
        position: absolute;
        right: -27.05rpx;
        top: 25%;
        height: 60.46rpx;
        width: 217.39rpx;
        background-color: rgb(57,192,184);
        color: #FFF;
        line-height: 60.46rpx;
        text-align: center;
        border-bottom-left-radius: 28.11rpx;
        border-top-left-radius: 28.11rpx;
      }
      .switchTag::after{
        content: '';
        border-top: 14px solid rgb(41, 139, 133);
        border-left: 0px solid transparent;
        border-right: 14px solid transparent;
        float: right;
        position: absolute;
        right: 0;
        bottom: -14px;
      }
    }
    .bottom-box {
      position: fixed;
      bottom: 0;
      width: 100%;
      height: 158.69rpx;
      background-color: rgb(55,58,77);
      .shareBtn,.saveBtn {
        flex:1;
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
  }
</style>
