/*
* @Description: 活动详情，落地页
* @Version: 1.0.0
* LYW
*/
<template>
  <view class="app">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" @clickLeft="back()" color="#ffffff"
      :border="false" :status-bar="true" />
    <view class="body" v-if="!activityId">
      <view class="top">
        <image :src="'https://qiniu.chinardr.net/static/poster/tgfxhb1.png?t='+picFlag"
          mode="widthFix"></image>
        <view class="jiaoyu" @tap="toRDR"></view>
      </view>
      <view class="content">
        <image :src="'https://qiniu.chinardr.net/static/poster/tgfxhb2.png?t='+picFlag" class="bg"
          mode="widthFix"></image>
      </view>
      <view class="bottom1">
        <image class="bg" :src="'https://qiniu.chinardr.net/static/poster/tgfxhb3.png?t='+picFlag"
          mode="widthFix"></image>
        <view class="video-flag" @tap="tohome">
          <tki-qrcode :val="appletUrl" class="code" onval="true"
            :system='{platform:systemInfo.platform,devicePixelRatio:systemInfo.devicePixelRatio}' size="168"
            loadMake=ture background="#ffffff"></tki-qrcode>
        </view>
      </view>
    </view>
    <view class="Posters" v-else>
      <view class="posterPic">
        <image :src="ActInfo.posterPicPath" show-menu-by-longpress mode="widthFix"></image>
        <!-- <image src="https://qiniu.chinardr.net/602fa314f08eca5187c8efd8_20210820202820.jpg"
				  mode="widthFix"></image> -->
      </view>
      <view class="PosterBottom">
        <image :src="ActInfo.bottomTemplatePicPath" show-menu-by-longpress mode="widthFix"></image>
        <!-- <image src="https://qiniu.chinardr.net/activity_tpl_b_1.png" mode="widthFix" ></image> -->
        <view :class="[codePostion == 'up' ? 'QRcodeUp': 'QRcodeDown' ,'flex between']">
          <!-- 小程序码 -->
          <tki-qrcode :val="appletUrl" @tap="tohome" class="code" onval="true"
            :system='{platform:systemInfo.platform,devicePixelRatio:systemInfo.devicePixelRatio}' size="160"
            loadMake=ture background="#ffffff"></tki-qrcode>
          <tki-qrcode @tap="toActivity" :val="actCode" class="code" onval="true"
            :system='{platform:systemInfo.platform,devicePixelRatio:systemInfo.devicePixelRatio}' size="160"
            loadMake=ture background="#ffffff"></tki-qrcode>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  import {
    get_activity,
    get_actDetail
  } from '../api/common/index.js'
  import {
    mapState
  } from 'vuex';
  export default {
    data() {
      return {
        // 分享的链接体
        actCode: '', //活动生成二维码的地址
        appletUrl: 'https://wxapp.chinardr.net/qr1?upid=',
        //appletUrl:'https://wxapp.chinardr.net/public/qrcode001/?upid=',
        // 活动id
        activityId: '',
        codePostion: 'up', // 二维码位置
        picFlag: "20210525", //页面图片资源更新标识
        ActInfo: null
      };
    },
    computed: {
      ...mapState({
        ActInformation: state => state.common.ActInformation,
        systemInfo: state => state.common.systemInfo, // 获取当前系统信息
      })
    },
    methods: {
      // 点击生成的分享二维码返回首页
      tohome() {
        uni.switchTab({
          url: '/tabBar/home/index'
        })
      },
      // 跳转到活动页
      toActivity() {
        uni.navigateTo({
          url: '../me-pages/about?actId=' + this.ActInfo._id
          //url: '../util_pages/activity-detail?actId=' + this.ActInfo._id
        })
      },
      // 点击bottom的二维码跳转人大人官网
      toRDR() {
        uni.navigateTo({
          url: '../me-pages/about?url=' + 'https://www.chinardr.net'
        })
      },
      getActDetail() {
        let userid = uni.getStorageSync('userid');
        let params = {
          id: this.activityId
        }
        return get_actDetail(params).then(res => {
          this.ActInfo = res
          console.log('res',res);
          this.actCode = this.ActInfo.link + "?upid=" + userid + '&upchannel=weixin_qrcode';
          this.codePostion = res.bottomTemplatePicPath.indexOf("_b_") >= 0 ? 'up' : 'down'
          this.$store.commit("common/setAct", res)
        })
      }
    },
    onLoad(options) {
      //判断是否是活动页面进入
      this.activityId = options.id || options.shareActid || options.actId ||''
      // 获取用户id
      // this.getActDetail()
      let userid = uni.getStorageSync('userid');
      if (this.activityId) {
        this.getActDetail()
        // console.log(this.codePostion)
      }
      // 拼接分享地址
      this.appletUrl = this.appletUrl + userid + '&upchannel=weixin_qrcode'
    },
    //分享到朋友
    onShareAppMessage(res) {
      let activityId = this.activityId;
      let path, imageUrl;
      if (activityId) {
        path = this.makeSharePath({
          jumpUrl: `/util_pages/marketing?id=${activityId}`,
          upchannel: "weixin_share"
        });
        imageUrl = this.ActInfo?.posterPicPath + '?imageView2/1/w/235/h/235'
      } else {
        path = this.makeSharePath({
          jumpUrl:`/tabBar/home/index`,
          upchannel: "weixin_share" ,
        });
        imageUrl = 'https://qiniu.chinardr.net/60347c5ad754736721e4c691_202203241049242.png'
      }
      // 跳转到jump页面避免未授权用户无法查看数据
      return {
        title: this.ActInfo?.theme || '公益招聘平台',
        imageUrl,
        path: path,
        type: 1,
      }
    }
  }
</script>

<style lang="scss">
  ::-webkit-scrollbar {
    display: none
  }

  .app {
    .body {
      image {
        display: block;
      }

      .top {
        position: relative;
        image {
          width: 100%;
          height: 100%;
        }
        .jiaoyu {
          position: absolute;
          bottom: 41%;
          left: 30.5%;
          width: 126.81rpx;
          height: 126.81rpx;
        }
      }

      .content {
        position: relative;

        .bg {
          width: 100%;
          height: 100%;
        }
      }

      .bottom1 {
        position: relative;

        .bg {
          width: 100%;
          height: 100%;
        }

        .video-flag {
          position: absolute;
          background: #FFFFFF;
          left: 74%;
          bottom: 6%;
        }

      }

    }

    .Posters {
      min-height: 88vh;
      background-color: #F2F2F2;

      .posterPic,
      .PosterBottom {
        image {
          display: block;
          width: 100%;
        }
      }

      .PosterBottom {
        position: relative;

        .QRcodeUp {
          width: 90%;
          position: absolute;
          bottom: 45.57rpx;
          right: 37.39rpx;
          left: 37.39rpx;
        }

        .QRcodeDown {
          position: absolute;
          bottom: 0;
          right: 15.39rpx;
        }
      }
    }
  }
</style>
