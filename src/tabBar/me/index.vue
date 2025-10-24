/*
 * @Description: 	我的页面
 * @Version: 1.0.0
 * LYW
 */
<template>
  <view class="me">
    <uni-nav-bar class="nav-bar-top" :fixed="true" color="#ffffff" title="个人中心"
     :border="false" :status-bar="true">
    	<view slot="left" class="left-nav-bar flex" style="position: fixed;left: 15.17rpx;">
    		<i class="iconfont icon-qiehuan1" style="font-size: 20px;" @tap="transitionIdentity"></i>
        <view class="flex" @tap="transitionIdentity">{{role === 'talents' ? '人才' : '雇主/合伙人'}}</view>
    	</view>
    </uni-nav-bar>
    <auth-popup></auth-popup>
    <bg-view>
      <view class="profile flex between" v-if="userInfo">
        <view class="">
          <view class="name flex center-v">
            <text>{{ info.myCardInfo.realName || userInfo.nickName }}</text>
          </view>
          <template v-if="!info.myCardInfo.isEnterpriseFounder">
          <view class="detail flex">
            <view class="detail-item" v-if="info.myCardInfo.jobTitle">{{ info.myCardInfo.jobTitle }} | {{ info.myCardInfo.jobYear }} | {{ info.myCardInfo.degree }}</view>
          <!-- <view class="location flex right center-v" v-if="info.myCardInfo.jobTitle">
              <i class="rdr rdrweizhi"></i>
              {{ info.myCardInfo.intentionWorkPlace || "" }}
            </view> -->
          </view>

          <view class="detail flex" v-if="role != 'talents'" @tap="toEnterprise" style="color: #f8e71c;">
            {{info.myCardInfo.activeEnterpriseName || ""}} >
          </view>

          <view class="history flex" v-if="info.myCardInfo.jobEnterprise">
            <view class="list flex" @tap="tojobList">
              <view class="zw">{{ showJob() }}</view>
              <view class="edit"><i class="iconfont icon-bianji"></i></view>
            </view>
          </view>

          <view class="history flex" v-else-if="info.myCardInfo.university">
            <view class="list flex" @tap="tojobList">
              <view class="zw">{{ showUniversity() }}</view>
              <view class="edit"><i class="iconfont icon-bianji"></i></view>
            </view>
          </view>
          </template>
        </view>

        <view class="text-center" v-if="userInfo">
          <view class="profile-picture" @tap="uploadHeadImage">
            <image
              :src="info.myCardInfo.avatar"
              mode="aspectFill"
              id="profile-picture"
            ></image>
          </view>
         <!-- <navigator url="/pages/qrcode-page/qrcode-page">
            <i class="iconfont icon-shengchengerweima" style="font-size: 28px; color: #9b9b9b;"></i>
          </navigator> -->
        </view>
      </view>
      <view class="profile-title flex between">
        <view class="profile-title-item" @tap="toMsg">
          <view class="number">{{
            userInfo ? info.talkApplyJobLook.talk : ""
          }}</view>
          <view class="text">{{ userInfo ? "沟通" : "" }}</view>
        </view>
        <view class="profile-title-item">
          <view class="number">{{
            userInfo ? info.talkApplyJobLook.applyJob : ""
          }}</view>
          <view class="text">{{ userInfo ? "应聘" : "" }}</view>
        </view>
        <view class="profile-title-item" @tap="toVisitMe">
          <view class="number">{{
            userInfo ? info.talkApplyJobLook.look : ""
          }}</view>
          <view class="text">{{ userInfo ? "看过我" : "" }}</view>
        </view>
        <view class="profile-title-item" @tap="toCollect">
          <view class="number">{{
            userInfo ? info.talkApplyJobLook.favoriteCount : ""
          }}</view>
          <view class="text">{{ userInfo ? "收藏" : "" }}</view>
        </view>
      </view>
    </bg-view>

    <view class="flex center loading-container" v-if="loading === 'loading'">
      <loading v-model="loading"></loading>
    </view>

    <view class="info-box" v-else>
      <!-- 基本个人信息 -->
      <!-- <view class="login-box-con" v-if="!userInfo">
				<button class="login-btn" type="default" @tap="topopup">去授权</button>
				<view class="txt">
					授权微信昵称等信息，方可进入个人中心。
				</view>
			</view> -->
      <!-- 表单 -->
      <view class="form-con" v-if="userInfo">
        <view class="flex card between" @tap="toJobSeekInfo" v-if="!info.myCardInfo.isEnterpriseFounder">
          <view class="label">
            职业信息
          </view>
          <view class="info flex center-v">
            <text
              >已填写{{
                info.myCardInfo.userRole === 1
                  ? info.myOptions.lookJobInfoProgress
                  : info.myOptions.lookBasicsInfoProgress}}
						</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="flex card between" @tap="toUpload" v-if="info.myCardInfo.userRole === 1">
          <view class="label"> 上传简历 </view>
          <view class="info flex center-v right">
            <text>{{ info.myCardInfo.resumeUrl ? "已上传" : "未上传" }}</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="flex card between" @tap="toUploadVideo" v-if="info.myCardInfo.userRole === 1">
          <view class="label"> 上传视频 </view>
          <view class="info flex center-v right">
             <text>{{ info.myCardInfo.videoCount ? "您已发布" + info.myCardInfo.videoCount + "个视频" : "发布视频作品" }}</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
		<view class="flex card between" @tap="navigateToChat">
		  <view class="label"> RDR AI 鱼子曰 </view>
		  <view class="info flex center-v right">
		     <text>ChatGPT</text>
		    <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
		  </view>
		</view>
        <view class="flex card between" @click="transitionIdentity">
          <view class="label tips"> 转换身份 </view>
          <view class="info flex center-v">
            <text v-if="info.myCardInfo.userRole == 1">人才</text>
            <text v-else-if="info.myCardInfo.isEnterpriseFounder && info.myCardInfo.isEnterpriseCerted">企业账号(已认证)</text>
            <text v-else-if="info.myCardInfo.isEnterpriseFounder && !info.myCardInfo.isEnterpriseCerted">企业账号(未认证)</text>
            <text v-else-if="info.myCardInfo.userRole == 2">雇主</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="flex card between" @tap="toRealAuth">
          <view class="label"> 实名认证 </view>
          <view class="info flex center-v">
            <text>{{!info.myCardInfo.realAuth.idCard&&!info.myCardInfo.realAuth.pay ? '未实名':'已实名'}}</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="flex card between" @tap="toJoin" v-if="info.myCardInfo.userRole == 2 && !info.myCardInfo.isEnterpriseFounder">
          <view class="label"> 创建/加入企业 </view>
          <view class="info flex center-v right">
            <text class="text-ellipsis">{{ info.myCardInfo.enterpriseName }}</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>

        <view class="flex card between" @tap="toSetprivacy()" v-if="!info.myCardInfo.isEnterpriseFounder">
          <view class="label">隐私设置 </view>
          <view class="info flex center-v">
             <text>{{info.myCardInfo.userRole === 1 ? info.myCardInfo.blockEnterpriseCount ? "您已屏蔽" + info.myCardInfo.blockEnterpriseCount + "家企业" : "屏蔽企业":'视频隐私设置' }}</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>

        <view class="flex card between" @tap="toPostJob" v-if="info.myCardInfo.userRole === 2">
          <view class="label">发布职位 </view>
          <view class="info flex center-v">
            <text>您已发布{{ info.myOptions.hrEnterpriseJdAllCount || 0 }}个职位</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="flex card between" @tap="toUploadVideo" v-if="info.myCardInfo.userRole === 2">
          <view class="label"> 上传视频 </view>
          <view class="info flex center-v right">
            <text>{{ info.myCardInfo.videoCount ? "您已发布" + info.myCardInfo.videoCount + "个视频" : "发布视频作品" }}</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>

        <view class="flex card between" @tap="toSubscribeTalents" v-if="info.myCardInfo.userRole === 2">
          <view class="label">人才订阅</view>
          <view class="info flex center-v">
            <text>人才简历订阅</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>

        <view class="flex card between" @tap="toPostJob" v-if="info.myCardInfo.userRole === 1">
          <view class="label">职位推荐 </view>
          <view class="info flex center-v">
            <text>不是企业也可分享招聘信息</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
	<!-- 校友圈临时入口 -->
				<view class="flex card between" @tap="toMonent">
				  <view class="label">校友圈</view>
				  <view class="info flex center-v">
				    <text>查看校友圈</text>
				    <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
				  </view>
				</view>
        <view class="flex card between" @click="navToGallery" v-if="!info.myCardInfo.isEnterpriseFounder">
         <view class="label">我的相册</view>
          <view class="info flex center-v">
            <text>管理相册</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="flex card between" @click="navToQRCode">
         <view class="label">我的二维码</view>
          <view class="info flex center-v">
            <text>主页二维码</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="flex card between" @tap="toactivity">
          <view class="label">推广</view>
          <view class="info flex center-v">
            <text>小程序与活动推广</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <!-- <view class="flex card between">
          <view class="label"> 新手引导 </view>
          <view class="info flex center-v" @tap="toGuidance">
            <text>重新查看新手引导</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view> -->
        <view class="flex card between" @tap="clearStorage">
          <view class="label"> 清除缓存 </view>
          <view class="info flex center-v">
            <text>清除小程序缓存</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="flex card between" v-if="info.myCardInfo.userRole === 1 || (info.myCardInfo.userRole === 2 &&
          !info.myCardInfo.isEnterpriseAdmin)">
         <navigator :url="userPrivacyAgreemUrl">
            <view class="label"> 用户协议 </view>
            <view class="info flex center-v">
              <text>用户协议</text>
              <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
            </view>
          </navigator>
        </view>
        <view class="flex card between" v-if="info.myCardInfo.userRole === 1 || (info.myCardInfo.userRole === 2 &&
          !info.myCardInfo.isEnterpriseAdmin)" @tap="toService">
          <view class="label"> 客服中心 </view>
          <view class="info flex center-v">
            <text>联系与反馈</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view
          class="flex card between"
          @tap="toabout"
          v-if="
            info.myCardInfo.userRole === 1 ||
            (info.myCardInfo.userRole === 2 &&
              !info.myCardInfo.isEnterpriseAdmin)
          "
        >
          <view class="label"> 关于我们 </view>
          <view class="info flex center-v">
            <text>关于RDR视聘</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>

      </view>

      <!-- 管理员菜单 -->
      <view class="form-con" v-if="info.myCardInfo.isEnterpriseAdmin && info.myCardInfo.userRole === 2" style="margin-top: 41.66rpx">
        <!-- 企业用户 管理者 -->
       <!-- <view class="flex card between" v-if="info.myCardInfo.isEnterpriseFounder && info.myCardInfo.userRole === 2"> -->
        <view class="flex card between" @tap="tobusinesssettings" v-if="info.myCardInfo.isEnterpriseAdmin && info.myCardInfo.userRole === 2">
          <view :class="[{ gz: !info.myCardInfo.userRole }, 'label']">企业管理</view>
          <view class="info flex center-v right">
            <text class="text-ellipsis">{{ info.myCardInfo.enterpriseName }}</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <!-- <view class="flex card between" v-if="info.myCardInfo.isEnterpriseFounder && info.myCardInfo.userRole === 2">
          <view :class="[{ gz: !info.myCardInfo.userRole }, 'label']">权限管理</view>
          <view class="info flex center-v right" @tap="toAddManage">
            <text>{{ info.myOptions.activeEnterpriseAdminCount }}名管理员</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view> -->
        <!-- <view class="flex card between">
          <view :class="[{ gz: !info.myCardInfo.userRole }, 'label']">企业招聘者审核</view>
          <view class="info flex center-v right" @tap="toManageRecruiter">
            <text v-if="info.myOptions.activeEnterpriseApproveHrCount">
              <text class="round">
                {{ info.myOptions.activeEnterpriseApproveHrCount }}
              </text>
            </text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="flex card between">
          <view :class="[{ gz: !info.myCardInfo.userRole }, 'label']">企业视频审核</view>
          <view class="info flex center-v right" @tap="toManageVideo">
            <text>
              <text
                class="round"
                v-if="info.myOptions.activeEnterpriseApproveVideoCount"
              >
                {{ info.myOptions.activeEnterpriseApproveVideoCount }}</text
              >
            </text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view> -->

        <view class="flex card between" @tap="toSeekcopartner()">
          <view class="label red">招募合伙人 </view>
          <view class="info flex center-v">
            <text
              :class="[
                info.myOptions.partnerApproveStatus === 2 ||
                info.myOptions.partnerApproveStatus === 3
                  ? 'red'
                  : '',
              ]"
              >{{
                info.myOptions.partnerApproveStatus === 2 ||
                info.myOptions.partnerApproveStatus === 3
                  ? "合伙人身份认证中"
                  : "合伙人以上职级特殊权限"
              }}</text
            >
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="flex card between">
          <navigator :url="userPrivacyAgreemUrl">
            <view class="label"> 用户协议 </view>
            <view class="info flex center-v">
              <text>用户协议</text>
              <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
            </view>
          </navigator>
        </view>
        <view class="flex card between" @tap="toService">
          <view class="label"> 客服中心 </view>
          <view class="info flex center-v">
            <text>联系与反馈</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="flex card between" @tap="toabout">
          <view class="label"> 关于我们 </view>
          <view class="info flex center-v">
            <text>关于RDR视聘</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
      </view>
    </view>
    <register-pop></register-pop>
    <okingtz-cropper ref="cropper" @uploadSuccess="uploadSuccess"></okingtz-cropper>
  </view>
</template>

<script>
import store from "@/store";
	const {
		commit,
		state
	} = store
import { baseURL } from "@/utils/const.js";
import { mapState } from "vuex";
import wxauth from '@/utils/wxauth.js'
import {
  applet_user_addbaseinfo,
  applet_my_changeUserRole,
  applet_wxAuth_clearUserCache,
  applet_wxAuth_updateUserAvatar
} from "@/api/user";
export default {
  data() {
    return {
      imgurl: "",
      url: "",
      scaling_ratio: 1, //头像宽高比
      scaling_ratio_str: "", //头像宽高比字符串
      imgfile: "", // 更换的头像路径
      title: "Me", //
      isadmin: false, // 是否是管理员
      info: {
        myCardInfo: {
          jobTitle: "", // 工作名
          jobYear: "", // 工作年限
          degree: "", // 学历水平
          intentionWorkPlace: "", // 意向工作地
          isEnterpriseAdmin: false, // 是否是企业管理员
        },
        myOptions: {
          privacySettings: 0, // 已屏蔽数量
          lookJobInfoProgress: "0%", // 基础信息填写完整度
          uploadResume: false, // 是否上传简历
          activeEnterpriseId: "", // 当前企业id
          activeEnterpriseName: "", // 当前企业名
        },
        talkApplyJobLook: {
          talk: 0, // 聊过
          applyJob: 0, //应聘过
          look: 0, // 看过我
        },
      },
      userPrivacyAgreemUrl:"../../me-pages/about?url=" + encodeURIComponent("https://qiniu.chinardr.net/userPrivacyAgreement.html"),
      loading: "more", // loading控制
    };
  },
  computed: {
    ...mapState({
      hasAuth: (state) => state.user.hasAuth, // 是否授权
      userInfo: (state) => state.user.userInfo, // 用户信息
      role: (state) => state.user.role, // 用户角色信息
    }),
  },
  created() {
    // 控制loading按钮
    this.loading = "loading";
  },
  async onShow() {
    this.check(); // 进入时检测是否授权
    // this.setTabBarIndex(4); // 设置当前tabbar
		const page = this.$mp.page
		if(typeof page.getTabBar === 'function'&& page.getTabBar()) {
      page.getTabBar().setData({
        selected: 4
      })
    }
    this.$forceUpdate();
    uni.setStorageSync("personid", this.userInfo.userid);
    //检查token,是否快要到期,提前更新
    this.$store.dispatch('user/checkToken')
    .then(res => {
      this.getPageData(); // 获取数据
    });
  },
  methods: {
    uploadSuccess(tempFilePath){
    uni.showLoading({
        title: '上传中',
    });
    uni.$emit('changeAvatar',tempFilePath)
      // 4.根据自己的业务场景处理tempFilePath ;接口保存，或者上传至云空间
    this.info.myCardInfo.avatar=tempFilePath
      const token = uni.getStorageSync("token");
      const uploadTask = uni.uploadFile({
        url: `${baseURL}applet/upload/upload`,
        filePath: tempFilePath,
        name: "file",
        formData: {
          type: "userAvatar",
        },
        header: {
          token,
        },
        success: (e) => {
          const { fileUrl } = JSON.parse(e.data).result;
          this.imgfile = fileUrl;
          this.updateHeadImage(() => {
			  this.getPageData();
			  this.toast("修改成功");
        const userid = uni.getStorageSync('userid')
        this.$store.commit('video/delete_userVideoList',userid)
		  });

        },
        fail: (e) => {
          this.toast("修改失败");
        },
        complete: () => {
          this.loadingUpload = false;
          this.progress = 0;
        },
      });
    },
    // 前往实名认证
    toRealAuth() {
      uni.navigateTo({
        url:'../../me-pages/identification'
      })
    },
    toSubscribeTalents(){
      let isEnterpriseEnabled = this.info.myOptions.isEnterpriseEnabled;
      if(!isEnterpriseEnabled){
        this.toast("企业功能已被禁用,请到客服中心联系客服处理");
        return;
      }
      uni.navigateTo({
        url: '/me-pages/subscribe-talents'
      })
    },
    // 前往企业主页
    toEnterprise() {
      uni.navigateTo({
        url:`/company-pages/business-mainpage?enterpriseId=${this.info.myCardInfo.activeEnterpriseId}`
      })
    },
    // 跳转沟通列表
    toMsg() {
      uni.switchTab({
        url:'/tabBar/message/index'
      })
    },
    // 跳转看过我页面
    toVisitMe() {
      uni.navigateTo({
        url: '/me-pages/visited-me'
      })
    },
    // 跳转收藏
    toCollect() {
      uni.navigateTo({
        url: '/me-pages/me-collect-list'
      })
    },
    // 相册入口
    navToGallery() {
      uni.navigateTo({
        url: '../../person-pages/person-gallery/picture-timeLine'
      })
    },
    // 二维码
    navToQRCode() {
      uni.navigateTo({
        url: '/pages/qrcode-page/qrcode-page'
      })
    },
		// 校友圈临时入口
		toMonent() {
			uni.navigateTo({
				url: '../../alumnus/alumni-Moments'
			})
		},
    // 检测用户是否授权，未授权弹出授权框
    check() {
      const { hasAuth } = store.state.user;
      if (!hasAuth) {
				this.$store.commit('user/setTapPop',true)
      }
    },
    // 跳转到职业信息并光标聚焦到就职经历
    tojobList() {
      if (this.role === "talents") {
        uni.navigateTo({
          url: "/me-pages/job-seek-info?focus=1",
        });
      } else {
        uni.navigateTo({
          url: "/me-pages/job-seek-info?focus=1",
        });
      }
    },
    // 进入新手引导
    toGuidance() {
      uni.showModal({
        title: '重新查看新手引导',
        content:'重启小程序，您上传的所有用户数据不会清除，仅将为您重新展示相关页面的引导。',
        success: (e) => {
          if(e.confirm) {
				    this.$store.commit('video/clear_listData')
            uni.removeStorageSync('guidanceInfo')
            uni.reLaunch({
              url:'../../init/init/index'
            })
          }else {
           //console.log('取消')
          }
        }
      })
    },
    // 清除小程序缓存
    clearStorage() {
      uni.showModal({
        content:'清除缓存将要重启小程序',
        success: (e) => {
          if(e.confirm) {
            applet_wxAuth_clearUserCache().then(res => {
              wx.clearStorageSync();
              uni.clearStorageSync();
              uni.reLaunch({
                url:'../home/index'
              })
            });
          }
          else {
           //console.log('取消')
          }
        }
      })
    },
    // 跳转到关于人大人
    toabout() {
      uni.navigateTo({
        url: "../../me-pages/about?url=" + "https://www.chinardr.net",
      });
    },
    // 跳转到服务中心
    toService() {
      uni.navigateTo({
        url: "../../me-pages/servicePage",
      });
    },
    // 跳转到落地页传入id供生成二维码
    tomarketing() {
      const userid = uni.getStorageSync("userid");
      uni.navigateTo({
        url: "../../util_pages/marketing?userid=" + userid,
      });
    },
    // 前往活动列表页
    toactivity() {
      uni.navigateTo({
        url: "../../util_pages/activity",
      });
    },
    // 前往视频管理页面
    toManageVideo() {
      let isEnterpriseEnabled = this.info.myOptions.isEnterpriseEnabled;
      if(!isEnterpriseEnabled){
        this.toast("企业功能已被禁用,请到客服中心联系客服处理");
        return;
      }
      const { activeEnterpriseId } = this.info.myCardInfo;
      uni.navigateTo({
        url:
          "/company-pages/video-review?activeEnterpriseId=" +
          activeEnterpriseId || null,
      });
    },
    // 转换身份
    async transitionIdentity() {
      let isEnterpriseFounder = this.info.myCardInfo.isEnterpriseFounder;
      let isEnterpriseCerted = this.info.myCardInfo.isEnterpriseCerted;
      let enterpriseId = this.info.myCardInfo.enterpriseId;

      if(isEnterpriseFounder){
        if(!isEnterpriseCerted) {
          return uni.navigateTo({
            url:`/me-pages/creat-company-step3?enterpriseId=${enterpriseId}`
          })
        }
        this.toast("企业账号无法切换人才角色");
        return;
      }

      const { lookBasicsInfoProgress, lookJobInfoProgress, userRole } = this.info.myOptions;
      let flag = false; //未完善求职信息提示前往完善
      if (userRole && (userRole === 1 || userRole === 2)) {
        if (lookJobInfoProgress === "0%" || lookBasicsInfoProgress === "0%") {
          userRole === 1
            ? this.toast("请完善求职信息")
            : this.toast("请完善基础信息");
          flag = true;
        }
      }
      if (flag) return false;

      uni.showLoading({
        title: "加载中...",
      });
      // 查询名下企业
      let list;
      try {
        list = await this.$store.dispatch("user/get_enterpriseList");
      } catch (e) {
       //console.log(e);
      }
      if (list && list.length) {
        // 跳转到选择企业
        uni.navigateTo({
          url: "/me-pages/change-identity",
          success: () => {
            uni.hideLoading();
          },
        });
      } else {
        // 没有绑定企业 去注册企业
        uni.navigateTo({
          url: "/me-pages/join-company",
        });
      }
      uni.hideLoading();
    },
    // 根据角色分别跳转到求职信息/基本信息填写
    toJobSeekInfo() {
      if (this.role === "talents") {
        uni.navigateTo({
          url: "/me-pages/job-seek-info",
        });
      } else {
        uni.navigateTo({
          url: "/me-pages/job-seek-info",
        });
      }
    },
    // 跳转到更新/上传简历
    toUpload() {
      uni.navigateTo({
        url: "/me-pages/upload-resume",
      });
    },
    // 跳转到更新/上传简历
    toUploadVideo() {
      uni.navigateTo({
        url: "/me-pages/uploadVideo",
      });
    },
    // 跳转到发布职位
    toPostJob() {

      let isEnterpriseEnabled = this.info.myOptions.isEnterpriseEnabled;
      if(!isEnterpriseEnabled && this.role != 'talents'){
        this.toast("企业功能已被禁用,请到客服中心联系客服处理");
        return;
      }

      const { activeEnterpriseId, hrEnterpriseJdAllCount } = this.info.myOptions;
      uni.navigateTo({
        url: "/me-pages/push-job?enterpriseId=" + activeEnterpriseId,
      });
    },
    // 前往发布招募合伙人
    toSeekcopartner() {

      let isEnterpriseEnabled = this.info.myOptions.isEnterpriseEnabled;
      if(!isEnterpriseEnabled){
        this.toast("企业功能已被禁用,请到客服中心联系客服处理");
        return;
      }
      // 判断是否有认证合伙人，如果没有先去认证
      const {
        myOptions: { partnerApproveStatus },
      } = this.info;
      const { activeEnterpriseId, hrEnterpriseJdAllCount } = this.info.myOptions;
      if (partnerApproveStatus === -1 || partnerApproveStatus === 4) {
        uni.navigateTo({
          url:
            "/company-pages/partner-attest?enterpriseId=" + activeEnterpriseId,
        });
      } else {
        uni.navigateTo({
          url: "/me-pages/push-partner?enterpriseId=" + activeEnterpriseId,
        });
      }
    },
    // 跳转到隐私设置
    toSetprivacy() {
      if(this.info.myCardInfo.userRole === 2) {
        uni.navigateTo({
          url:`/me-pages/shield-page/shield-video?userid=${uni.getStorageSync('userid')}`
        })
      }else {
        uni.navigateTo({
          url: "/me-pages/privacy-setting",
        });
      }
    },
    // 获取当前页面数据
    getPageData() {
      return this.$store
        .dispatch("user/get_userCenterInfo")
        .then((res) => {
          this.info = res;
          let myCardInfo = res.myCardInfo || {};
          // 未注册弹出注册弹窗
          if(!myCardInfo.authInfo.careerAuth) {
            this.$store.state.user.showRegPop = true
          }
          getApp().globalData.myUserInfo = getApp().globalData.myUserInfo || {};
          getApp().globalData.myUserInfo.myCardInfo = myCardInfo;
          setTimeout(function(){
            wxauth.imUpdateProfile(myCardInfo);
          },100)
        })
        .finally(() => {
          uni.stopPullDownRefresh();
          this.loading = "noMore";
        });
    },
    // 创建加入企业
    toJoin() {
      let isEnterpriseFounder = this.info.myCardInfo.isEnterpriseFounder;
      if(isEnterpriseFounder){
        this.toast("企业账号无法进行此操作");
        return;
      }

      uni.navigateTo({
        url: "/me-pages/join-company",
      });
    },
    // 跳转管理招聘者
    toManageRecruiter() {
      let isEnterpriseEnabled = this.info.myOptions.isEnterpriseEnabled;
      if(!isEnterpriseEnabled){
        this.toast("企业功能已被禁用,请到客服中心联系客服处理");
        return;
      }
      const { activeEnterpriseId } = this.info.myCardInfo;
      uni.navigateTo({
        url:
          "/company-pages/manageHR?activeEnterpriseId=" + activeEnterpriseId || null,
      });
    },
    // 跳转企业名片设置
    tobusinesssettings() {
      let isEnterpriseEnabled = this.info.myOptions.isEnterpriseEnabled;
      if(!isEnterpriseEnabled){
        this.toast("企业功能已被禁用,请到客服中心联系客服处理");
        return;
      }
      uni.navigateTo({
        url: "../../company-pages/business-card-settings",
      });
    },
    // 跳转到增加管理员传入企业id
    toAddManage() {
      let isEnterpriseEnabled = this.info.myOptions.isEnterpriseEnabled;
      if(!isEnterpriseEnabled){
        this.toast("企业功能已被禁用,请到客服中心联系客服处理");
        return;
      }
      const { activeEnterpriseId } = this.info.myCardInfo;
      uni.navigateTo({
        url:
          "/company-pages/admin-add?activeEnterpriseId=" + activeEnterpriseId ||
          null,
      });
    },
    // 选择头像上传
    uploadHeadImage() {
      this.$refs.cropper.getImage()
    },
    // 更新头像
    async updateHeadImage(callback) {
      const params = {
        avatarUrl: this.imgfile,
      };

      return applet_wxAuth_updateUserAvatar(params).then((res) => {
        this.userInfo.avatarUrl = res.avatarUrl;
        callback && callback();
      });
    },
    toConfirmIdentity() {
      uni.navigateTo({
        url: "../../me-pages/identification"
      })
    },
    showJob(){
      let showText = this.info.myCardInfo.jobEnterprise;
      if(this.info.myCardInfo.jobTitle){
        showText += " · " + this.info.myCardInfo.jobTitle;
      }
      return showText;
    },
    showUniversity(){
      let showText = this.info.myCardInfo.university;

      if(this.info.myCardInfo.major){
        showText += " · " + this.info.myCardInfo.major;
      }

      if(this.info.myCardInfo.degree){
        showText += " · " + this.info.myCardInfo.degree;
      }

      return showText;
    },
	// 跳转到ChatGPT聊天页
	navigateToChat(){
		let url = `/message/ChatGPT/ChatGPT?conversationID=C2C633678018a37d20bcd415110&upgrade=true`;
		uni.navigateTo({
			url
		});
	},
  },
  // 下拉刷新当前页面数据
  onPullDownRefresh() {
    this.getPageData();
  }
};
</script>

<style lang="scss">
page {
  height: 100vh;
  background-color: #034462;
}
.me {
  position: relative;
  // z-index: 101;
  min-height: 100vh;
  background: #f1f1f1;
  padding-bottom: 110px;
  box-sizing: border-box;
  .login-box {
    height: calc(100vh - 217.39rpx);
  }
  .left-nav-bar {
  	padding-left: 10px;

  	.rdr {
  		text-shadow: 0px 2rpx 3rpx #000000;
  		font-size: 22px;
  	}
  }

  .loading-container {
    height: calc(100vh - 80px - 40px - 55px);
  }
}
#profile-picture {
  width: 144.92rpx;
  height: 144.92rpx;
}

.profile {
  padding: 36.23rpx 40rpx 36.23rpx 50.72rpx;
  .name {
    font-size: 20px;
    image {
      width: 43.55rpx;
      height: 48.98rpx;
      margin-left: 10.86rpx;
    }
  }
  .detail {
    margin-top: 20.79rpx;
    font-size: 13px;
    .location {
      margin-left: 23.55rpx;
      color: #9b9b9b;
      i {
        margin-right: 9.05rpx;
        font-size: 12px;
      }
    }
  }
  .history {
    margin-top: 45.28rpx;
    color: #9b9b9b;
    font-size: 13px;
    .edit {
      margin-left: 18.11rpx;
      i {
        padding-top: 6.23rpx;
        font-size: 14px;
      }
    }
  }
  .profile-picture {
    width: 144.92rpx;
    height: 144.92rpx;
    border: 3px solid #ffffff;
    border-radius: 100%;
    background: #ccc;
    overflow: hidden;
  }
}
.profile-title {
  padding: 36.23rpx 85rpx;
  .profile-title-item {
    .number {
      font-size: 20px;
      text-align: center;
    }
    .text {
      margin-top: 7.24rpx;
      font-size: 10px;
      color: #9b9b9b;
    }
  }
}
.form-con {
  width: 693.84rpx;
  height: auto;
  box-sizing: border-box;
  margin: 43.47rpx 28.98rpx;
  padding: 36.23rpx 36.23rpx;
  border-radius: 9.05rpx;
  background-color: #ffffff;

  .card {
    padding: 15px 0;
    border-bottom: 1px solid #ececec;
    justify-content: space-between;
  }

  .label {
    width: 210rpx;
    font-size: 13px;
    line-height: 18px;
    font-weight: bold;
    color: #4a4a4a;

    &.red {
      color: #d24630;
    }
    &.tips {
      position: relative;
    }
    &.tips::after {
      content: '人才/Hr/雇主/合伙人';
      font-size: 21.73rpx;
      position: absolute;
      width: 40vw;
      left: 80%;
      color: #9c9c9c;
    }
  }

  .gz {
    font-size: 13px;
    font-weight: bold;
    color: #d24630;
  }

  .info {
    width: 410rpx;
    text.red {
      color: #d24630;
    }
    .round {
      display: inline-block;
      width: 36.23rpx;
      height: 36.23rpx;
      line-height: 36.23rpx;
      text-align: center;
      border-radius: 50%;
      background-color: #d24630;
      color: #fff;
    }

    text {
      width: 100%;
      line-height: 18px;
      color: #4a4a4a;
      font-size: 13px;
      text-align: right;
      align-items: center;
    }
  }

  navigator {
    display: flex;
    width: 100%;
  }
}
</style>
