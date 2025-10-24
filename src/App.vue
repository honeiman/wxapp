/*
* @Description: 项目根组件,main.js内调用
* @Version: 1.0.0
* mikahuang
*/
<script>
  import {
    clearStorageVersionId,
    ImSdkAppId
  } from '@/utils/const.js'
  import TIM from 'tim-wx-sdk';
  import COS from 'cos-wx-sdk-v5';
  import api from '@/utils/wxauth.js'; // IM 用户操作API

  export default {
    //globalData全局变量,不要赋值,取不到
    globalData: {},
    //启动事件
    onLaunch: function() {
      console.log("App Launch");

      uni.setKeepScreenOn({
        keepScreenOn: true
      });

      //im个人信息
      this.globalData.imUserInfo = null;
      this.globalData.imUserProfile = null;
      this.globalData.headerHeight = 0;
      this.globalData.statusBarHeight = 0;
      this.globalData.imLoginStatus = false;
      this.globalData.currentVideoContext = null;
      this.globalData.isFonded = false;
      this.globalData.onLaunchFlag = true;
      this.globalData.onLaunchFlag_token = true;
      this.globalData.onLaunchFlag_login = true;

      //判断是否需要清除小程序缓存
      const versionFlag = wx.getStorageSync('versionFlag');
      if (versionFlag != clearStorageVersionId) {
        wx.clearStorageSync();
        wx.setStorageSync('versionFlag', clearStorageVersionId);
      }
      wx.setStorageSync("onLaunchFlag", true);

      //im启动
      this.imLaunch();
    },
    //app显示事件
    onShow: function(res) {
      console.log("App Show");
      //微信小程序常用sence场景值,从分享页面进入逻辑判断,切换首页视频模式为swiper
      //1007：单人聊天会话中的小程序消息卡片,1008：群聊会话中的小程序消息卡片
      //https://developers.weixin.qq.com/miniprogram/dev/api/base/app/life-cycle/wx.getLaunchOptionsSync.html
      if (res.scene == 1007 || res.scene == 1008) {
        if (uni.getStorageSync('model').model == 'list') {
          //console.log(res.scene)
          this.$store.commit('common/update_listModel')
        }
      }
      // wx.onMemoryWarning(function (err) {
      //  //console.log('onMemoryWarningReceive',err)
      // })
      //切换首页视频模式
      this.$store.dispatch("common/get_systemInfo");
      //小程序更新检查
      this.updateCheck_MP_WX();
    },
    //app隐藏事件
    onHide: function() {
      console.log("App Hide");
    },
    //app抛出错误事件
    onError: function(err) {
      console.log("AppOnError:", err);
    },
    methods: {
      //小程序更新检查
      updateCheck_MP_WX() {
        console.log("updateCheck_MP_WX");
        //小程序新版本更新,判断当前微信版本是否支持版本更新
        if (uni.canIUse('getUpdateManager')) {
          const updateManager = uni.getUpdateManager();

          //请求完新版本信息的回调
          updateManager.onCheckForUpdate(function(res) {
            //console.log(res);
          });

          //新版本已准备好
          updateManager.onUpdateReady(function(res) {
            uni.showModal({
              title: '更新提示',
              content: '新版本已准备好,是否重启应用?',
              success(res) {
                if (res.confirm) {
                  // 新的版本已经下载好，调用 applyUpdate 应用新版本并重启
                  updateManager.applyUpdate();
                }
              }
            });
          });
          //失败事件
        	updateManager.onUpdateFailed(function (res) {
        	  // 新的版本下载失败
        	  console.log(res);
        	});
        }
        else {
          console.log('当前微信版本过低,无法使用该功能,请升级到最新微信版本后重试');
        }
      },
      //im事件
      onTIMError() {},
      //im事件
      onNetStateChange() {},
      //im事件
      onSDKReload() {},
      //im事件
      onSDKReady() {},
      //im事件
      onSdkNotReady() {},
      //im事件
      onKickedOut() {
        uni.showModal({
          title: "下线通知",
          content: "您的账户已在其他地方登录，是否需要重新登录？",
          showCancel: true,
          success: ({confirm, cancel}) => {
            let roleInfo = uni.getStorageSync("roleInfo");
            if (confirm) {
              // 用户确定
              api.imLogin(roleInfo).then(res =>
                console.log("IM登录成功"));
            } else {
              console.log("用户取消重登");
            }
          }
        });
      },
      //im启动
      imLaunch() {
        //im 开始部分
        uni.setStorageSync('islogin', false);
        const SDKAppID = ImSdkAppId;
        uni.setStorageSync(`TIM_${SDKAppID}_isTUIKit`, true);
        // 重点注意： 为了 uni-app 更好地接入使用 tim，快速定位和解决问题，请勿修改 uni.$TUIKit 命名。
        // 如果您已经接入 tim ，请将 uni.tim 修改为 uni.$TUIKit。
        uni.$TUIKit = TIM.create({
          SDKAppID: SDKAppID
        });
        uni.$TUIKit.registerPlugin({
          'cos-wx-sdk': COS
        });

        // 如果您已创建了 tim，请将 tim 实例挂载在 wx 上，且不可以修改 wx.$TIM（修改变量可能导致 TUICalling 组件无法正常使用）, 完成 TUICalling 初始化，
        // 如果您没有创建，可以不传
        // #ifdef MP-WEIXIN
        wx.$TIM = uni.$TUIKit;
        // #endif
        uni.$TUIKitTIM = TIM;
        uni.$TUIKitEvent = TIM.EVENT;
        uni.$TUIKitVersion = TIM.VERSION;
        uni.$TUIKitTypes = TIM.TYPES; // 监听系统级事件
        // 设置日志级别，屏蔽垃圾日志
        uni.$TUIKit.setLogLevel(1)
        //重置loginim数据
        this.globalData.imUserInfo = {
          userID: '',
          userSig: '',
          token: '',
          phone: ''
        };
        //end重置loginim数据
        uni.$TUIKit.on(uni.$TUIKitEvent.SDK_NOT_READY, this.onSdkNotReady);
        uni.$TUIKit.on(uni.$TUIKitEvent.KICKED_OUT, this.onKickedOut);
        uni.$TUIKit.on(uni.$TUIKitEvent.ERROR, this.onTIMError);
        uni.$TUIKit.on(uni.$TUIKitEvent.NET_STATE_CHANGE, this.onNetStateChange);
        uni.$TUIKit.on(uni.$TUIKitEvent.SDK_RELOAD, this.onSDKReload);
        uni.$TUIKit.on(uni.$TUIKitEvent.SDK_READY, this.onSDKReady);
        // im 结束部分
      },
    }
  };
</script>

<style>
  /*每个页面公共css */
</style>
