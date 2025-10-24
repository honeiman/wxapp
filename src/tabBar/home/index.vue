/*
* @Description: 小程序首页
* @Version: 1.0.0
* LYW
*/
<template>
  <view :class="[modelName,'home']">
    <uni-nav-bar class="nav-bar-top" :fixed="true" color="#ffffff"
      :backgroundColor="model === 'swiper' ? 'rgba(255,255,255,0)' : ''" :border="false" :status-bar="true">
      <view slot="left" class="left-nav-bar flex">
        <i class="iconfont icon-sousuodianjihou" style="font-size: 36px;" @tap="toSearch"></i>
        <view class="kanban iconfont icon-a-zhibo1 flex center" @tap="navigateToLive"></view>
        <navigator url="/util_pages/activity">
          <view class="kanban iconfont icon-huodongicon flex center" style="width: 81.15rpx;font-size: 37px;">
          </view>
        </navigator>
        <view class="kanban kanban-AI flex center" @tap="navigateToChat">AI</view>
      </view>
    </uni-nav-bar>
    <!-- 角色 tabs 选项卡 -->
    <view class="home-top-tab-list flex center-v" :style="{top: statusBarHeight + 43 + 'px'}">
      <tabs :activeTab="currentOutIndex" :tabs="tabList" @tabClick="tabClick" @doubleClick='doubleClick'></tabs>
      <!-- 提示框 -->
      <!-- <view class="guidance-box flex center" @tap="isShowTips = !isShowTips">
				<view>i</view>
				<view class="tipsModal" v-show="isShowTips">
					<view class="triangle"></view>
					<view class="title">
						频道说明
						<button class="closeGuidance" @tap.stop="isShowTips = false">
							x
						</button>
					</view>
					<view class="content-tips">
						<view class="item">人才: 个人介绍、个人作品、知识分享等视频</view>
						<view class="item">雇主: 企业介绍、职位介绍、企业作品等视频</view>
						<view class="item">合伙人: 路演项目介绍、招募合伙人等视频</view>
						<view class="item">推荐: 人才、雇主、合伙人三个频道的推荐视频</view>
						<view class="item">关注: 您关注的人发布的视频</view>
					</view>
				</view>
			</view> -->
      <!-- 转换按钮 -->
      <view class="switch-box flex center">
        <more-video-info @change="changeModel"></more-video-info>
      </view>
    </view>
    <!-- <auth-popup></auth-popup> -->
    <bg-view class="list-bg-view" v-if="modelName === 'list'" :style="{height:46 + 'px',top:statusBarHeight+43 + 'px'}">
      <view></view>
    </bg-view>
    <view class="content-list" v-if="modelName === 'list'">
      <view class="swiper-item-out jobs-page flex center" v-if="currentOutIndex === 0"
        :style="{paddingTop:statusBarHeight+90+'px'}">
        <long-list v-if=" all_talentsList.length" :loading="loading1" :list="all_talentsList"></long-list>
        <no-data v-if="loadingbar1 === false && !all_talentsList.length"></no-data>
        <loading v-model="loadingList1" v-if="loadingList1 === 'loading'"></loading>
      </view>
      <view class="swiper-item-out jobs-page flex center" v-if="currentOutIndex === 1"
        :style="{paddingTop:statusBarHeight+90+'px'}">
        <long-list v-if="all_recruiterList.length" :loading="loading2" :list="all_recruiterList"></long-list>
        <no-data v-if="loadingbar2 === false && !all_recruiterList.length"></no-data>
        <loading v-model="loadingList2" v-if="loadingList2 === 'loading'"></loading>
      </view>
      <view class="swiper-item-out jobs-page flex center" v-if="currentOutIndex === 2"
        :style="{paddingTop:statusBarHeight+90+'px'}">
        <view>
          <view class="heading" v-if="all_partnerList.length">*所有合伙人职位均由认证企业合伙人及以上高管直接发布</view>
          <long-list v-if="all_partnerList.length" :loading="loading3" :list="all_partnerList"></long-list>
        </view>
        <no-data v-if="loadingbar3 === false && !all_partnerList.length"></no-data>
        <loading v-model="loadingList3" v-if="loadingList3 === 'loading'"></loading>
      </view>
      <view class="swiper-item-out jobs-page flex center" v-if="currentOutIndex === 3"
        :style="{paddingTop:statusBarHeight+90+'px'}">
        <long-list v-if=" all_resumeList.length" :loading="loading4" :list="all_resumeList"></long-list>
        <no-data v-if="loadingbar4 === false && !all_resumeList.length"></no-data>
        <loading v-model="loadingList4" v-if="loadingList4 === 'loading'"></loading>
      </view>
      <view class="swiper-item-out jobs-page flex center-h" v-if="currentOutIndex === 4"
        :style="{paddingTop:statusBarHeight+90+'px'}">
        <long-list v-if="modelName === 'list' && all_attentionList.length" :loading="loading5"
          :list="all_attentionList"></long-list>
        <no-data v-if="loadingbar5 === false && !all_attentionList.length"></no-data>
        <loading v-model="loadingList5" v-if="loadingList5 === 'loading'"></loading>
      </view>
    </view>
    <view class="content" v-if="modelName === 'swiper'"
      :style="{paddingBottom: systemInfo.platform == 'windows' ? 55+'px' : 55 + iostabbarHeight +'px'  }">
      <!-- 横向滑动 -->
      <swiper class="swiper-v" :duration="300" :current="currentOutIndex" @change="changeOut" circular="true">
        <swiper-item>
          <view class="swiper-item-out jobs-page">
            <video-list ref="video_list0" channel="0" v-if="all_talentsList.length" :video-list="all_talentsList"
              @update="update" :currentOutIndex="0" @change="changeSwiper" @onPlay="onPlay">
            </video-list>
            <loading v-model="loading1" v-if="loading1 === 'loading'"></loading>
            <no-data v-if="loadingbar1 === false && !all_talentsList.length"
              background="linear-gradient(#034462 30% ,#1c414f)"></no-data>
          </view>
        </swiper-item>
        <swiper-item>
          <view class="swiper-item-out jobs-page">
            <video-list ref="video_list1" channel="1" v-if="all_recruiterList.length" :video-list="all_recruiterList"
              @update="update" @change="changeSwiper" @onPlay="onPlay">
            </video-list>
            <loading v-model="loading2" v-if="loading2 === 'loading'"></loading>
            <no-data v-if="loadingbar2 === false && !all_recruiterList.length"
              background="linear-gradient(#034462 30% ,#1c414f)"></no-data>
          </view>
        </swiper-item>
        <swiper-item>
          <view class="swiper-item-out jobs-page">
            <video-list ref="video_list2" channel="2" v-if="all_partnerList.length" :video-list="all_partnerList"
              @update="update" @change="changeSwiper" @onPlay="onPlay">
            </video-list>
            <loading v-model="loading3" v-if="loading3 === 'loading'"></loading>
            <no-data v-if="loadingbar3 === false && !all_partnerList.length"
              background="linear-gradient(#034462 30% ,#1c414f)"></no-data>
          </view>
        </swiper-item>
        <swiper-item>
          <view class="swiper-item-out jobs-page">
            <video-list ref="video_list3" channel="3" v-if="all_resumeList.length" :video-list="all_resumeList"
              @update="update" @change="changeSwiper" @onPlay="onPlay">
            </video-list>
            <loading v-model="loading4" v-if="loading4 === 'loading'"></loading>
            <no-data v-if="loadingbar4 === false && !all_resumeList.length"
              background="linear-gradient(#034462 30% ,#1c414f)"></no-data>
          </view>
        </swiper-item>
        <swiper-item>
          <view class="swiper-item-out jobs-page">
            <video-list ref="video_list4" channel="4" v-if="all_attentionList.length" :video-list="all_attentionList"
              @update="update" @change="changeSwiper" @onPlay="onPlay">
            </video-list>
            <loading v-model="loading5" v-if="loading5 === 'loading'"></loading>
            <no-data v-if="loadingbar5 === false && !all_attentionList.length"
              background="linear-gradient(#034462 30% ,#1c414f)"></no-data>
          </view>
        </swiper-item>
      </swiper>
    </view>
    <register-pop></register-pop>
    <!-- <view class="phonepop flex between center-v" ref="phone" v-if="showPhoneAuth">
			<view class="flex center-v">
				<uni-icons type="closeempty" color=" #FFFFFF" size="32" class="flex center" @tap="close"></uni-icons>
				授权手机号，为您精准匹配
			</view>
			<button class="flex center" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber" >去授权</button>
		</view> -->

    <slider-bottom-pannal catch:touchmove="stopMove">
      <talk-list ref="talkList" />
    </slider-bottom-pannal>
    <share-bottom-pannal usedPlace="home_page" catch:touchmove="stopMove"></share-bottom-pannal>
    <canvas canvas-id="shareImage" style="width:400px;height: 320px; position: fixed;right: -1000px;"></canvas>
  </view>
</template>

<script>
  import {
    mapState
  } from "vuex";
  import {
    get_topbar_list,
    applet_wxAuth_checkLoginUserAuthInfo
  } from '@/api/common'
  import {
    applet_share_add
  } from "@/api/video";
  import {
    get_my_centre,
    get_my_cardInfo,
    get_wxAuth_getPhoneNumber
  } from '@/api/user'
  import {
    drawShareImg
  } from '@/utils/canvas'
  import wxauth from '@/utils/wxauth.js'
  export default {
    data() {
      return {
        isShowTips: false,
        // phoneNumber:'',   // 接收获取到的授权手机号
        // showPhoneAuth:false, // 展示授权手机号
        title: "Home",
        //需要置顶的视频id
        topVideoId: "",
        // 外层横向 swiper 当前页下标
        currentOutIndex: 3,
        curentInIndex: 0,
        // 推荐
        loadingbar1: null,
        // 关注
        loadingbar2: null,
        loadingbar3: null,
        loadingbar4: null,
        loadingbar5: null,
        // 5个tab的loading控制
        loading1: 'more',
        loading2: 'more',
        loading3: 'more',
        loading4: 'more',
        loading5: 'more',
        // 列表模式下控制nodata组件
        loadingList1: 'more',
        loadingList2: 'more',
        loadingList3: 'more',
        loadingList4: 'more',
        loadingList5: 'more',
        toggleRender: false
      };
    },
    computed: {
      ...mapState({
        // 授权信息情况
        authInfo: state => state.user.authInfo,
        navToVideoId: state => state.video.navToVideoId,
        isChangeModel: state => state.common.isChangeModel,
        tabList: state => state.video.tabList, // tab列表
        statusBarHeight(state) { // 状态栏高度
          return state.common.systemInfo.statusBarHeight || 0;
        }, // ios 的tabbar高度
        iostabbarHeight: state => state.common.iostabbarHeight,
        // 五个tab下的数据
        all_resumeList: state => state.video.all_resumeList,

        all_attentionList: state => state.video.all_attentionList,

        all_talentsList: state => state.video.all_talentsList,


        all_recruiterList: state => state.video.all_recruiterList,


        all_partnerList: state => state.video.all_partnerList,
        modelName: state => state.common.model.model, // 当前模式
        talkList: state => state.video.talkList, // 评论列表
        playingVideoData: state => state.video.playingVideoData, //正在播放的视频数据
        model: state => state.common.model.model, // 当前模式
        roleColor: state => state.user.roleColor, // 当前角色颜色
        systemInfo: state => state.common.systemInfo, // 获取当前系统信息
        followUserList: state => state.user.followUserList, // 获取关注列表用于更新关注视频列表
        sliderBottomPannalStatus: state => state.components.sliderBottomPannal.show
      }),
      conHeight() { // 计算显示区域
        return 44 + this.statusBarHeight - 55
      }
    },
    // 上拉加载更多
    onReachBottom(e) {
      // if(this.stopGet && this.currentOutIndex == 4) {
      // 	return
      // }
      this.loadmore(this.currentOutIndex + 1)
    },
    // 分享给好友
    onShareAppMessage(res) {
      let upid = uni.getStorageSync('userid');
      let item = null
      if (this.modelName == 'list') { // 根据不同模式获取分享数据
        item = uni.getStorageSync('listSharItem') ? uni.getStorageSync('listSharItem') : {
          realName: '公益招聘平台'
        }
      } else {
        item = this.playingVideoData
      }
      let {
        videoId, // 视频id
        userid, // 用户id
        realName, // 真实姓名
        nickName, // 昵称
        videoCover, // 视频封面
        videoUrl //图片地址
      } = item;
      if (!videoId) {
        if (res && res.target && res.target.dataset) {
          videoId = res.target.dataset.videoId;
        }
      }
      let path
      if (item?.hrInfo?.isEnterpriseAdmin) {
        let enterpriseId = item.hrInfo.activeEnterpriseId
        path = this.makeSharePath({
          jumpUrl: `/company-pages/business-mainpage?enterpriseId=${enterpriseId}&mainTopVideoId=${videoId ? videoId : '' }`,
          upchannel: "weixin_share"
        });
      } else {
        path = this.makeSharePath({
          jumpUrl: `/person-pages/user?personid=${userid}&mainTopVideoId=${videoId ? videoId : '' }`,
          upchannel: "weixin_share"
        });
      }
      // 设置分享封面，封面图显示区域优化
      let imageUrl = this.qiniuUrlDecrypt(videoCover) + '&imageView2/1/w/235/h/235';
      let obj = {
        title: '公益招聘平台-' + (realName || nickName || '让好工作来找我'),
        path: path,
        imageUrl: imageUrl,
        type: 1
      }
      if (item.shareCover) {
        obj.imageUrl = item.shareCover
        return obj
      }
      return new Promise((resolve) => {
        if (!item.avatar.length) {
          resolve(obj)
          return
        }
        drawShareImg('shareImage', item).then(res => {
            obj.imageUrl = res.tempFilePath
            resolve(obj)
          })
          .catch(err => {
            resolve(obj)
          })
      })
    },
    onShow() {

      if (this.isChangeModel) {
        this.refreshPage()
        this.$store.commit('common/setChangeModelStatus', false)
      }
      if (this.model == 'list') {
        // 列表模式下隐藏右上角分享
        uni.hideShareMenu()
      }
      // 设置当前tabbar位置，选中时高亮
      // this.setTabBarIndex(0);
      const page = this.$mp.page
      if (typeof page.getTabBar === 'function' && page.getTabBar()) {
        page.getTabBar().setData({
          selected: 0
        })
      }
      // 设置点击用户icon可跳转
      uni.setStorageSync('current', 0)
      this.$store.commit('components/update_toUserFlag', true)
      uni.setStorageSync('personid', uni.getStorageSync('userid'))
      const refName_videoList = 'video_list' + this.currentOutIndex
      const vm_videolist = this.$refs[refName_videoList]
      const idx = vm_videolist?.currentVideoIndex
      vm_videolist?.updateVideo(idx);
    },
    onLoad(options) {
      this.$store.commit('user/setFromApp', false)
      let topVideoId = options.topVideoId || "";
      let upid = options.upid || "";
      let upchannel = options.upchannel || options.channel || "";
      //有q二维码进入
      if (options.q) {
        let queryAll = decodeURIComponent(options.q);
        if (!upid) {
          upid = this.getQueryString('upid', queryAll);
          upchannel = "weixin_qrcode";
        }
        if (!topVideoId) {
          topVideoId = this.getQueryString('topVideoId', queryAll);
        }
      }
      if (upid) {
        uni.setStorageSync("upid", upid); // 分享人id
      }
      if (upchannel) {
        uni.setStorageSync("upchannel", upchannel); // 进入渠道
      }
      if (topVideoId) {
        this.topVideoId = topVideoId; // 置顶视频id
      }
      uni.showShareMenu({
        menus: ['shareAppMessage']
      });
      if (wx.canIUse('reportPerformance')) {
        wx.reportPerformance(2001);
        wx.reportPerformance(1002);
      }

      const {
        dispatch,
        commit
      } = this.$store
      const {
        currentOutIndex
      } = this
      this.$store.dispatch('user/checkToken').then(res => {
        // 获取顶部tabs
        dispatch('video/get_tabList').then(res => {
          const userid = uni.getStorageSync('userid')
          dispatch('user/get_userCardInfo').then((cardInfoResult) => {
            let myCardInfo = cardInfoResult.myCardInfo;
            let authInfo = myCardInfo.authInfo;
            //  // 检查授权手机号信息弹出授权手机号
            // if(authInfo.baseAuth && !authInfo.phoneAuth) {
            // 	this.showPhoneAuth = true
            // }
            commit('user/setAuthInfo', authInfo)
            uni.setStorageSync('privacyAuth', authInfo.privacyAuth)

          });
          dispatch('user/get_followUserList');
          this.getList(currentOutIndex, true).then(() => {});
        })

      });
      this.$forceUpdate();
    },
    methods: {
      refreshPage() {
        const {
          // 人才
          all_talentsList,
          // 雇主
          all_recruiterList,
          // 合伙人
          all_partnerList,
          // 推荐
          all_resumeList,
          // 关注
          all_attentionList,
        } = this;
        const allList = [all_talentsList, all_recruiterList, all_partnerList, all_resumeList, all_attentionList]
        if (allList[this.currentOutIndex].length == 0) {
          this.getList(this.currentOutIndex, true) //当从主页切换列表的时候重新请求
        }
      },
      //
      navigateToLive() {
        uni.navigateTo({
          url: '../../alumnus/liveRoom-list',
        })
      },
      onPlay(e) {
        // console.log(e)
        let playVideo = e.currentTarget.id.split("_")
        let app = getApp();
        // console.log(app.globalData.videoContextChannel)
        if (playVideo[1] != this.currentOutIndex) {
          app.globalData.videoContextChannel[playVideo[1]] && app.globalData.videoContextChannel[playVideo[1]]
            .pause();
        }
      },
      // 下拉刷新当前页
      update(direction) {

      },
      // 获取列表数据
      getList(current, regain = false) {

        if (this[`loading${current+1}`] === 'loading') {
          return new Promise((resolve, reject) => {
            resolve()
          })
        }
        const {
          // 人才
          all_talentsList,
          // 雇主
          all_recruiterList,
          // 合伙人
          all_partnerList,
          // 推荐
          all_resumeList,
          // 关注
          all_attentionList,
          modelName
        } = this;
        const allList = [all_talentsList, all_recruiterList, all_partnerList, all_resumeList, all_attentionList]
        let currentList = null
        allList.forEach((item, idx) => {
          if (current === idx) {
            currentList = item
          }
        })
        // 如果当前列表有数据则不加载
        if (currentList.length && !regain) {
          return new Promise((resolve, reject) => {
            resolve()
          })
        }
        // 根据当前模式加载对应loading
        if (modelName === 'swiper') {
          this[`loading${current+1}`] = 'loading'
        } else {
          this[`loadingList${current+1}`] = 'loading'
        }
        this[`loadingbar${current+1}`] = true
        const {
          topBarId,
          topbarName
        } = this.tabList[current];
        let topVideoId = this.topVideoId || "";
        this.topVideoId = "";
        let postParam = {
          regain: regain || true,
          topBarId,
          topbarName,
          topVideoId
        }
        //首次进入添加启动标记
        let app = getApp();
        if (app.globalData.onLaunchFlag) {
          postParam.onLaunchFlag = true;
          app.globalData.onLaunchFlag = false;
        }
        return this.$store.dispatch('video/get_videoList', postParam).finally(() => {
          //视频列表模式
          if (modelName === 'swiper') {
            this[`loading${current+1}`] = 'more'
          } else {
            this[`loadingList${current+1}`] = 'more'
          }
          this[`loadingbar${current+1}`] = false
        });
      },
      // 外层swiper change 横向滑动切换tab触发
      async changeOut(e) {
        let {
          current
        } = e.detail;
        current = Number(current);
        this.currentOutIndex = current;
        this.$store.commit('video/update_currentOutIndex', current);

        const {
          topBarId,
          topbarName
        } = this.tabList[current];

        this.getList(current).then(() => {
          this.playVideo(current);
          if (this.currentOutIndex == 4 && this.all_attentionList.length < 5) {
            this.stopGet = true
            console.log(this.stopGet)
          }
        });
        let refName = "video_list" + current;
        if (this.currentOutIndex == 4 && !this.all_attentionList.length) {
          let app = getApp();
          for (let key in app.globalData.videoContextChannel) {
            app.globalData.videoContextChannel[key] && app.globalData.videoContextChannel[key].pause();
          }
        }
        this.$refs[refName] && this.$refs[refName].channelChange(current);
      },
      // 双击返回顶部
      doubleClick() {
        //图文列表模式下
        if (this.modelName == 'list') {
          console.log('触发双击返回事件')
          uni.pageScrollTo({
            scrollTop: 0
          })
        }
      },
      // 播放swiper下面的第一条视频
      playVideo(current) {
        // if (this.model === 'swiper') {
        // 	let time = setInterval(() => {
        // 		const {
        // 			// 关注
        // 			videoContext_attention,
        // 			// 推荐
        // 			videoContext_resume,
        // 			// 人才
        // 			videoContext_talents,
        // 			// 雇主
        // 			videoContext_recruiter,
        // 			// 合伙人
        // 			videoContext_partner
        // 		} = this;
        // 		// 根据current 控制播放停止
        // 		const playList = [videoContext_talents, videoContext_recruiter, videoContext_partner, videoContext_resume,
        // 			videoContext_attention
        // 		];
        // 		if(!videoContext_resume){
        // 			return;
        // 		}

        // 		if(videoContext_resume){
        // 			try{
        // 				clearInterval(time);
        // 			}
        // 			catch(ex){
        // 			}
        // 		}
        // 		playList.forEach((item, idx) => {
        // 			if (item) {
        // 				try{
        // 					item.stop();
        // 					//item.seek(0)
        // 					if (current === idx) {
        // 						item.play();
        // 					}
        // 				}
        // 				catch(ex){
        // 				}
        // 			}
        // 		});
        // 	}, 200)
        // }
      },
      // tabs 切换 事件
      tabClick(idx) {
        this.currentOutIndex = idx
        this.changeOut({
          detail: {
            current: Number(idx)
          }
        })
      },
      // 跳转到搜索页面
      toSearch() {
        uni.navigateTo({
          url: '/pages/search/index'
        })
      },
      // 跳转到职位
      toJob() {
        uni.navigateTo({
          url: '/pages/jobIntention/index'
        })
      },
      // 视频模式下更改视频时触发
      changeSwiper(e) {
        let {
          current,
          len
        } = e.detail;
        //目前每页5条数据
        if (this.currentOutIndex == 4 && len < 5) {
          return
        }
        //刷到最后一个视频时加载更多视频
        if (len - current < 3) {
          const {
            topBarId,
            topbarName
          } = this.tabList[this.currentOutIndex]
          // 加载下一页
          this.$store.dispatch('video/get_videoList', {
            topBarId,
            topbarName
          })
        }
      },
      // 根据current当前加载tag下更多数据
      loadmore(current) {
        if (this[`loading${current}`] === 'loading') return false
        this[`loading${current}`] = 'loading'
        this.$store.dispatch('video/get_videoList', this.tabList[current - 1]).then(res => {
          this[`loading${current}`] = 'more'
        })
      },
      // 切换model列表模式/视频模式切换
      changeModel(e) {
        this.$store.commit('video/clear_listData')
        this.changeOut({
          detail: {
            current: this.currentOutIndex
          }
        })

        // 列表模式/视频模式切换时修改对应的主题色
        if (e.model === 'swiper') {
          this.setTabBarBackGround('#034462')
        } else {
          this.setTabBarBackGround('#034462')
        }
      },
      // 跳转到ChatGPT聊天页
      navigateToChat() {
        let url = `/message/ChatGPT/ChatGPT?conversationID=C2C633678018a37d20bcd415110&upgrade=true`;
        uni.navigateTo({
          url
        });
      },
      // // 关闭授权手机号横幅
      // close() {
      // 	this.showPhoneAuth = !this.showPhoneAuth
      // },
      // // 获取用户授权手机号
      // getPhoneNumber(e) {
      // 	const {
      // 		code,
      // 		errMsg
      // 	} = e.detail
      // 	//console.log('获取手机号', e);
      // 	//授权获取手机号码ok
      // 	if (errMsg === 'getPhoneNumber:ok') {
      // 		wxauth.checkToken().then(() => {
      // 			get_wxAuth_getPhoneNumber({
      // 				code
      // 			}).then(res => {
      // 				const {
      // 					phoneNumber
      // 				} = res
      // 				uni.setStorageSync('phoneNumber', phoneNumber)
      // 				this.phoneNumber = phoneNumber
      // 			}).finally(() => {
      // 				this.showPhoneAuth = false
      // 			})
      // 		})
      // 	}
      // }
    },
    watch: {
      //观察当前跳转的视频id
      navToVideoId(topVideoId) {
        if (topVideoId) { //如果置顶视频存在
          this.currentOutIndex = 4 //swiper  idx切换到关注
          if (this.model == 'list') { //列表模式则切换到沉浸模式下
            this.$store.dispatch('common/toggleListModel').then(res => {
              this.changeModel(res)
            })
          } else {
            //沉浸模式则删除关注的所有视频
            this.$store.commit('video/clear_listData', 4)
          }
          this.topVideoId = topVideoId //设置topId
          this.getList(4, true).then(() => { //重新获取列表
            this.$store.commit('video/setNavToVideoId', '') //清除store视频id
          })
        }
      },
      sliderBottomPannalStatus(n) {
        if (n) {
          this.$refs.talkList.clear_that_relay() //每次打开评论框清除
        }
      },
      currentOutIndex(newIdx) {
        const refName_videoList = 'video_list' + newIdx
        const vm_videolist = this.$refs[refName_videoList]
        const idx = vm_videolist?.currentVideoIndex
        vm_videolist?.updateVideo(idx)
      },
      followUserList(n, o) {
        // console.log(n)
        if (this.currentOutIndex == 4) {
          if (o.length > n.length) {
            this.getList(4, true);
          }
        } else {
          this.$store.commit('video/clear_listData', 4)
        }
      },
      model: {
        handler(n, o) {
          let pages = getCurrentPages()
          let url = pages[pages.length - 1].route //获取当前页面的对象
          if (url.indexOf('home/index') != -1) {
            if (n == 'list') { // 根据不同的模式显示/隐藏分享菜单
              wx.hideShareMenu()
            } else {
              wx.showShareMenu({
                menus: ['shareAppMessage']
              })
            }
          }
        },
        immediate: true
      }
    }
  };
</script>

<style lang="scss">
  .home {

    &.list {
      overflow: hidden;
    }

    .list-bg-view {
      position: fixed;
      height: 120px;
      left: 0;
      top: 0;
      right: 0;
      z-index: 999;
    }

    swiper,
    swiper-item {
      height: 100%;
      overflow: auto;
    }

    .left-nav-bar {
      padding-left: 10px;

      .rdr {
        text-shadow: 0px 2rpx 3rpx #000000;
        font-size: 22px;
      }

      .iconfont {
        text-shadow: 0px 2rpx 3rpx #000000;
        font-size: 26px;
      }

      .kanban {
        width: 140rpx;
        font-size: 35px;
        color: #FFFFFF;

      }

      .kanban-AI {
        font-weight: bold;
        animation: loading 3s linear infinite;
      }

      @keyframes loading {
        0% {
          color: #FFFFFF;
        }

        50% {
          color: #f59a23;
        }

        100% {
          color: #FFFFFF;
        }
      }
    }

    .phonepop {
      width: 88%;
      position: fixed;
      padding: 0 27.17rpx 0 0;
      top: 281.15rpx;
      left: 28.98rpx;
      right: 20.23rpx;
      font-size: 13px;
      // z-index: 9999999;
      color: #FFFFFF;
      border-radius: 14.49rpx;
      background-color: rgba($color: #000000, $alpha: 0.3);

      button {
        margin: 0;
        color: #FFFFFF;
        background: rgba($color: #000000, $alpha: 0.0);
        height: 50.11rpx;
        font-size: 13px;
        border: 1px solid #FFFFFF;
        border-radius: 9.05rpx;
      }
    }

    .content-list .swiper-item-out {
      min-height: calc(100vh - 55px);
      background: #E9E9E9;
      box-sizing: border-box;

      &.len {
        padding-bottom: 60px;
      }

      .long-list {
        margin-top: 36.23rpx;
      }

      .loading-box {
        height: 40px;
      }

      .heading {
        text-align: center;
        color: #034462;
        font-size: 14px;
      }


    }

    .content {
      box-sizing: border-box;
      height: 100vh;
      background-color: #000000;

      .swiper-item-out {
        line-height: inherit;
        height: 100%;
        box-sizing: border-box;
        position: relative;

        no-data {
          .no-data {
            padding-top: 55px;
          }
        }

        .long-list {
          // padding-top: 130px;
          // height: calc(100vh - 55px - 150px);
          margin-top: 20px;
          margin-bottom: 70px;
          box-sizing: border-box;
        }
      }
    }

    .content-list {
      min-height: calc(100vh - 55px);
      height: auto;
      margin-bottom: 55px;
    }

    .uni-navbar {
      height: 0px;
    }

    .home-top-tab-list {
      position: fixed;
      overflow: hidden;
      z-index: 1000;
    }

    .switch-box {
      position: fixed;
      right: 10rpx;

      &>view {
        box-sizing: border-box;
      }

      i {
        color: #fff;
        font-size: 24px;

        &::before {
          text-shadow: 0px 2rpx 3rpx #000000;
        }
      }
    }

    .guidance-box {
      position: fixed;
      right: 76rpx;
      width: 33rpx;
      font-size: 13px;
      height: 33rpx;
      color: #ccc;
      border: 4rpx solid rgba(255, 255, 255, .65);
      border-radius: 50%;

      .tipsModal {
        top: 85rpx;
        right: -40rpx;
        position: absolute;
        width: 650rpx;
        border-radius: 14rpx;
        background-color: rgba(0, 0, 0, .7);

        .title {
          color: #fff;
          line-height: 100rpx;
          font-size: 20px;
          font-weight: bold;
          text-align: center;
          border-bottom: 2rpx solid #ccc;

          .closeGuidance {
            font-weight: 400;
            position: absolute;
            right: 28rpx;
            top: 10rpx;
            margin-top: 22rpx;
            padding: 2rpx;
            background-color: #6b686891;
            margin-left: 55rpx;
            width: 34rpx;
            height: 34rpx;
            font-size: 14px;
            color: #ccc;
            line-height: 24rpx;
            border-radius: 50%;
          }
        }

        .content-tips {
          height: 100%;
          padding: 10rpx 0;
          box-sizing: border-box;

          .item {
            color: #fff;
            font-size: 14px;
            padding: 17rpx 20rpx;
          }
        }

        .triangle {
          position: absolute;
          top: -18rpx;
          right: 44rpx;
          width: 0;
          height: 0;
          border-left: 12rpx solid transparent;
          border-right: 12rpx solid transparent;
          border-bottom: 18rpx solid rgba(0, 0, 0, 0.7);
        }
      }
    }

    .swiper-v {
      width: 750rpx;

      .swiper-item {
        color: #fff;
      }
    }

    .resume-page {
      background-color: #f9f9f9;
    }
  }
</style>