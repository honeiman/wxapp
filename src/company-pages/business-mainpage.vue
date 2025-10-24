/*
 * @Description: 公司主页框架
 * @Version: 1.0.0
 * songrufeng
 */
 <template>
   <view class="business-mainpage">
     <image :src="backImage" class="backgroundimg" mode="aspectFill"></image>
     <uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :leftIcon="leftData.icon"
       :leftText="leftData.desc" @clickLeft="back()" :backgroundColor="current == 0 ? 'transparent' : 'transparent'"
       :status-bar="true" title="企业主页" />
     <view>
       <business-tabs ref="userTabs" @tabClick="tabClick" backgroundColor="rgba(255,255,255,0)" :current="current">
       </business-tabs>
       <view :class="['user-con', 'user-content']"
         :style="{height:`calc(100vh  - 330.21rpx)`,marginTop:`calc(330.21rpx - ${statusBarHeight}px - 44px)`}">
         <view class="box">
           <swiper :indicator-dots="false" :current="current" :autoplay="false" :duration="300" @change="change">
             <swiper-item>
               <view class="swiper-item">
                 <!-- 公司主页 -->
                 <scroll-view @scrolltolower="loadMore(0)" scroll-y :style="{height:`calc(100% - 110rpx)`}">
                   <business-page-component :enterpriseId="enterpriseId" :isEnterpriseAdmin="isEnterpriseAdmin"
                     :businessTopVideoId="businessTopVideoId" :enterpriseFounderUserId="enterpriseFounderUserId"
                     ref="ref0" v-if="current == 0"></business-page-component>
                 </scroll-view>
               </view>
             </swiper-item>
             <!-- 	<swiper-item>
								<view class="swiper-item">
									<scroll-view @scrolltolower="loadMore(1)" scroll-y :style="{height:`calc(100% - 110rpx)`}">
										<business-video-info-component :enterpriseId="enterpriseId" :enterpriseFounderUserId="enterpriseFounderUserId"  ref="ref1" v-if="current == 1"></business-video-info-component>
									</scroll-view>
								</view>
							</swiper-item> -->
             <swiper-item>
               <view class="swiper-item">
                 <!-- 公司图文介绍 -->
                 <scroll-view scroll-y :style="{height:`calc(100% - 110rpx)`}">
                   <business-page-default-resume :companyInfo="companyInfo" :enterpriseId="enterpriseId"
                     :userRoleForEnter="cEnterpriseRole" ref="ref2"></business-page-default-resume>
                 </scroll-view>
               </view>
             </swiper-item>
             <swiper-item>
               <view class="swiper-item">
                 <scroll-view @scrolltolower="loadMore(4)" scroll-y :style="{height:`calc(100% - 110rpx)`}">
                   <!-- 公司招聘列表 -->
                   <business-nav-postJob-component :enterpriseId="enterpriseId" :isEnterpriseAdmin="isEnterpriseAdmin"
                     :enterpriseFounderUserId="enterpriseFounderUserId" ref="ref4"></business-nav-postJob-component>
                 </scroll-view>
               </view>
             </swiper-item>
             <swiper-item>
               <view class="swiper-item">
                 <scroll-view @scrolltolower="loadBbs" scroll-y :style="{height:`calc(100% - 110rpx)`}">
                   <!-- 留言板列表 -->
                   <business-page-bbs ref="refBbs" :enterpriseId="enterpriseId" :founderUserId="enterpriseFounderUserId"
                     :cEnterpriseRole="cEnterpriseRole" />
                 </scroll-view>
               </view>
             </swiper-item>
             <swiper-item>
               <view class="swiper-item">
                 <!-- 公司技能 -->
                 <scroll-view scroll-y :style="{height:`calc(100% - 110rpx)`}">
                   <business-skill-light-component :enterpriseId="enterpriseId"
                     :enterpriseFounderUserId="enterpriseFounderUserId" ref="ref3"></business-skill-light-component>
                 </scroll-view>
               </view>
             </swiper-item>
           </swiper>
         </view>
       </view>
       <!-- 公司bar  视频&粉丝 -->
       <business-bottom-bar ref="userBottomBar" backgroundColor="#034462" :companyInfo="companyInfo"
         :enterpriseId="enterpriseId" :cEnterpriseRole="cEnterpriseRole" @changeCurrentNum="changeCurrentNum"
         @changePannel="changePannel" />
     </view>
     <register-pop></register-pop>
     <auth-popup></auth-popup>
     <canvas canvas-id="shareImage" style="width:400px;height: 320px; position: fixed;right: -1000px;"></canvas>
     <slider-bottom-pannal>
       <talk-list ref="talkList" />
     </slider-bottom-pannal>
     <share-bottom-pannal :shareType="personage" usedPlace="enterprise_page" :isEnterpriseAdmin="isEnterpriseAdmin"
       @optedCallback="shareBottomPannalOptedCallback"></share-bottom-pannal>
     <business-publish-pannel :showPannel="showPannel" :enterpriseId="enterpriseId"
       :enterpriseFounderUserId="enterpriseFounderUserId" :cEnterpriseRole="cEnterpriseRole"
       @changePannel="changePannel" @optedCallback="businessPublishPannelOptedCallback" />
   </view>
 </template>


 <script>
   import {
     mapState
   } from 'vuex';
   // 调用获取企业主页信息接口
   import {
     applet_enterprise_getEnterpriseMainPageInfo,
     get_enterprise_videoList,
     check_user_enterpriseRole
   } from '@/api/enterprise';
   import {
     drawShareImg
   } from '@/utils/canvas';
   export default {
     data() {
       return {
         personage: 'personage', //传到分享弹窗判断是否转发校友圈
         current: 0, //tabs位置
         enterpriseId: '', //公司ID
         enterpriseFounderUserId: '', //企业创建人id
         backImage: '', //公司背景图
         videoList: [], //公司主页视频列表  未与后端对接 无数据
         companyInfo: '', //公司信息
         params: { //公司主页列表刷新需要数据  暂未使用
           currentPage: 1,
           pageSize: 6,
           // personid: '',
           videoType: "tadezhuye"
         },
         loading: 'more', // loading控制
         businessTopVideoId: '',
         // 展示视频，职位发布
         showPannel: false,
         isEnterpriseAdmin: false,
         cEnterpriseRole: null
       }
     },
     computed: {
       ...mapState({
         // 是否展示注册弹窗
         showRegPop: state => state.user.showRegPop,
         iostabbarHeight: state => state.common.iostabbarHeight, //ios安全高度
         //iostabbarHeight: state => state.common.iostabbarHeight,
         statusBarHeight(state) { //手机额外高度
           return state.common.systemInfo.statusBarHeight || 0;
         }, // 关注用户列表，判断是否已经关注
         userInfo: state => state.user.userInfo, //用户数据
         userid: state => state.user.userid, //用户ID
         // 企业主页bbs更新标志
         eBbsUpdateFlag: state => state.common.eBbsUpdateFlag
       }),
       leftData() {
         let pages = getCurrentPages()
         if (pages.length == 1) {
           return {
             icon: 'home-filled',
             desc: '返回首页'
           }
         }
         return {
           icon: 'back',
           desc: ''
         }
       }
     },
     methods: {
       // 根据当前下标更新数据
       loadMore(current) {
         this.$refs['ref' + current] ? this.$refs['ref' + current].getData() : ''
       },
       reloadVideoList() {
         if (this.current == 0) {
           this.$refs['ref0'] && this.$refs['ref0'].reloadData();
         }
         // if(this.current == 1){
         //   this.$refs['ref1'] && this.$refs['ref1'].reloadData();
         // }
       },
       shareBottomPannalOptedCallback(info) {
         if (info.optName == "videoSetTop" || info.optName == "deleteVideo" || info.optName == "videoPrivacySet") {
           this.reloadVideoList();
         }
       },
       businessPublishPannelOptedCallback(info) {
         if (info.optName == "follow") {
           this.reloadVideoList();
         }
       },
       // 加载更多留言帖子
       loadBbs() {
         this.$refs.refBbs.getUserBbs()
       },
       // swiper滑动事件
       change({
         detail: {
           current
         }
       }) {
         // 求职者 swiper change事件
         this.loading = 'loading'
         this.current = current
         // this.$refs['ref' + current] ? this.$refs['ref' + current]?.getData() : ''
       },
       // 跳转主页，职位列表
       changeCurrentNum(e) {
         if (e.current != this.current) {
           //console.log(e.current);
           this.tabClick({
             value: e.current + 1
           })
         }
       },
       // tab的点击切换事件
       tabClick({
         value
       }) {
         this.current = value - 1
       },
       // 获取企业主页的数据 并将当前的主页下标置0
       getData() {
         this.current = 0
         const enterpriseId = this.enterpriseId
         const params = {
           enterpriseId
         }
         // 调用获取企业主页信息接口
         return applet_enterprise_getEnterpriseMainPageInfo(params).then(res => {
           this.backImage = res.enterpriseInfo.backImage ? res.enterpriseInfo.backImage :
             "https://qiniu.chinardr.net/kanban-lunbo.jpeg";
           this.companyInfo = res;
           this.enterpriseFounderUserId = res.enterpriseInfo.applicantUserId
           const userId = uni.getStorageSync("userid")
           this.personage = userId === this.enterpriseFounderUserId?'personage':''
           return res
         })
       },
       // 改变pannel显示状态
       changePannel(e) {
         this.showPannel = e.value
       },
       // 检查用户在当前企业角色，用于判断发帖权限
       checkRole() {
         let {
           enterpriseId
         } = this
         return check_user_enterpriseRole({
             enterpriseId
           })
           .then(res => {
             this.cEnterpriseRole = res;
             if (res && res.isAdmin) {
               this.isEnterpriseAdmin = true;
             }
             // console.log('企业主页加载');
           })
       }
     },
     // 分享给好友
     onShareAppMessage(res) {
       let obj = null
       let {
         companyInfo,
         enterpriseId
       } = this
       let path, item
       if (res.from === 'menu') { // 来自页面内分享按钮
         item = companyInfo
         path = this.makeSharePath({
           jumpUrl: `/company-pages/business-mainpage?enterpriseId=${enterpriseId}`,
           upchannel: "weixin_share"
         });
         obj = {
           title: "公益招聘平台-" + companyInfo.enterpriseInfo.enterpriseName,
           path: path,
           imageUrl: companyInfo.enterpriseInfo.avatar ||
             'https://qiniu.chinardr.net/60fe21b45f8a2bed69324a78_20220216100530.png?imageView2/1/w/470/h/470',
           type: 1,
         }
       } else {
         item = uni.getStorageSync('listSharItem') || {
           realName: '公益招聘平台'
         }
         path = this.makeSharePath({
           jumpUrl: `/company-pages/business-mainpage?enterpriseId=${enterpriseId}&mainTopVideoId=${item.videoId}`,
           upchannel: "weixin_share"
         });
         let shareCover = this.qiniuUrlDecrypt(item.videoCover) + '&imageView2/1/w/235/h/235' || companyInfo
           .enterpriseInfo.avatar
         obj = {
           title: "公益招聘平台-" + item.realName || item.nickName,
           imageUrl: shareCover || '',
           path: path,
           type: 1,
         }
         if (item.shareCover) {
           obj.imageUrl = item.shareCover
           return obj
         }
       }
       return new Promise((resolve) => {
         if (!item.avatar.length) {
           resolve(obj)
           return
         }
         item.isEnterpriseFounder = true
         drawShareImg('shareImage', item).then(res => {
             obj.imageUrl = res.tempFilePath
             resolve(obj)
           })
           .catch(err => {
             resolve(obj)
           })
       })
     },
     // 接收传入的企业id 用于获取企业数据
     onLoad(options) {
       //console.log(options);
       this.enterpriseId = options.enterpriseId;
       if (options.mainTopVideoId) {
         this.businessTopVideoId = options.mainTopVideoId
       }
       this.checkRole()
       this.getData().then(res => {
         // console.log(res,'res');
         if (!this.companyInfo.videoCount) {
           if (this.companyInfo.enterpriseInfo?.profile?.length) {
             return this.current = 1
           } else if (this.companyInfo.jdCount) {
             return this.current = 2
           }
           return 1
         }
       })
       this.$store.dispatch('user/get_followUserList');
     },
     onShow() {
       this.$refs.userBottomBar && this.$refs.userBottomBar.updateUserInfo()
       if (this.eBbsUpdateFlag) {
         this.$refs.refBbs.initBbsData()
         this.$store.state.common.eBbsUpdateFlag = false
       }
     },
     onUnload() {

     },

   }
 </script>

 <style lang="scss">
   .backgroundimg {
     width: 100%;
     height: 330.21rpx;
     z-index: -1;
     position: fixed;
   }

   // .icon-up{
   //  position: absolute;
   //  z-index: 1;
   // }
   .business-mainpage {
     .more-video-info {
       position: fixed;
     }

     .user-content {
       &.user-con {
         box-sizing: border-box;
         margin-top: 380.21rpx;
       }
     }

     .user-con,
     .box {
       height: 100%;
       background-color: #F1F1F1;

       .swiper-item {
         height: 100%;
         overflow-y: scroll;
       }
     }

     swiper {
       height: 100%;
     }

     .nav-bar-top {
       height: 724.63rpx;

       .uni-icons,
       .uni-nav-bar-text {
         text-shadow: 0px 2rpx 3rpx #000000;
       }
     }
   }
 </style>
