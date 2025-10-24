/*
 * @Description: 	他人主页
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="user-page">
		<!-- <view class="title flex" :style="{top: statusBarHeight+'px'}" v-if="userInfo">
      <view class="title-text" v-if="isLoginUser">个人主页</view>
      <view class="title-text" v-else>TA的主页</view> -->
<!--      <view class="iconfont icon-IDentity-1-copy" @tap="navigateToCard"></view>-->
    <!-- </view> -->
		<uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :leftIcon="leftData.icon" :leftText="leftData.desc"
		 @clickLeft="back()" :status-bar="true" :title="isLoginUser ? '个人主页' : 'TA的主页'"/>
		<auth-popup></auth-popup>
		<view v-if="userInfo" class="main-page">
			<user-tabs ref="userTabs" @tabClick="tabClick" :backgroundColor="'#034462'"
			 :current="current" :personRole="role" :personid="personid"></user-tabs>
			<view :class="['user-con', 'user-content']" :style="{height:`calc(100vh  - ${statusBarHeight}px - 55px - 89.57rpx - 43px)`}">
				<!-- 招聘者角色 -->
				<view v-if="role === 'recruiter'" class="box">
					<swiper :indicator-dots="false" :current="current" :autoplay="false" :duration="300" @change="change">
						<swiper-item>
							<view class="swiper-item">
                <user-main-page :personid="personid" ref="ref0" :usercurrent ="current" :channel="31" :swiperIdx="swiperIdx"/>
							</view>
						</swiper-item>
						<swiper-item>
							<view class="swiper-item">
								<user-skill-light-component ref="ref3" :personid="personid"></user-skill-light-component>
							</view>
						</swiper-item>
						<swiper-item>
							<view class="swiper-item">
								<!-- - ${iostabbarHeight}px -->
								<scroll-view @scrolltolower="loadMore(4)" scroll-y :style="{height:current === 0 ? '' : `calc(100vh  - ${statusBarHeight}px - 55px - 90.57rpx - 44px)`}">
									<user-nav-postJob-component ref="ref4"></user-nav-postJob-component>
								</scroll-view>
							</view>
						</swiper-item>

            <swiper-item>
            	<view class="swiper-item">
            		<scroll-view scroll-y="true" @scrolltolower="loadBbs"  style="height: 100%;background-color: #f1f1f1;">
            			<view style="height: 100%;">
                    <user-page-bbs ref="refBbs" :personid="personid"/>
            			</view>
            		</scroll-view>
            	</view>
            </swiper-item>
					</swiper>
				</view>
				<!-- 求职者角色 -->
				<view v-if="role === 'talents'" class="box">
					<swiper :indicator-dots="false" :current="current" :autoplay="false" :duration="300" @change="change">
						<swiper-item>
							<view class="swiper-item">
                <user-main-page :personid="personid" ref="ref0" class="user-page-com" :usercurrent ="current" :channel="32" :swiperIdx="swiperIdx"/>
							</view>
						</swiper-item>
						<swiper-item >
							<view class="swiper-item">
									<user-page-resume :personid="personid" ref="userResume" @changeResumeTab="changeResumeTab"></user-page-resume>
							</view>
						</swiper-item>
						<swiper-item>
							<view class="swiper-item">
								<user-skill-light-component ref="ref3" :personid="personid"></user-skill-light-component>
							</view>
						</swiper-item>
            <swiper-item>
            	<view class="swiper-item">
            		<scroll-view scroll-y="true" @scrolltolower="loadBbs"  style="height: 100%;background-color: #f1f1f1;">
            			<view style="height: 100%;">
                    <user-page-bbs ref="refBbs" :personid="personid"/>
            			</view>
            		</scroll-view>
            	</view>
            </swiper-item>
					</swiper>
				</view>
			</view>
			<user-resume-bottom-bar v-if="current === 1 && isLoginUser == true && role == 'talents'" backgroundColor="#034462"
				:personid="userid" :resumeTab="resumeTab" :isTabBar="false"/>
			<user-bottom-bar v-else ref="userBottomBar" backgroundColor="#034462" :personid="personid" :avatar="avatar" @changeCurrentNum="tabClick"/>
			<!-- <view
        class="user-bottom-bar empty-bottom flex between"
        v-if="current === 3"
      /> -->
			<slider-bottom-pannal ref="sliderBottomPannal">
				<talk-list ref="talkList" />
			</slider-bottom-pannal>
			<share-bottom-pannal usedPlace="person_page" ref="shareBottomPannal"  shareType="userPage"></share-bottom-pannal>
		</view>
    <register-pop></register-pop>
    <goto-enterprise-publish-pannel :personid="personid"/>
    <canvas canvas-id="shareImage" style="width:400px;height: 320px; position: fixed;right: -1000px;"></canvas>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
	import {
		tabs,
		roles
	} from '@/utils/const.js'
  import {
    drawShareImg
  } from '@/utils/canvas'
	export default {
		data() {
			return {
				avatar:"",
				role: "",
				swiperIdx: 0,
				current: 0, //当前tabbar下标
				item: {},
				loading: 'more',  // 控制loading
				personid:'',	// 点击传过来的personid
				loadNum:0,	//第几次显示页面
				resumeTab: 1, //我的简历页面模式，孙传祖父
			}
		},
		computed: {
			...mapState({
				deletedMyVideoId: state => state.video.deletedMyVideoId,
				updateVideo: state => state.video.updateVideo, //上传视频标识
				topbarList: state => state.user.topbarList, // topbar 列表数据
				roleColor: state => state.common.roleColor, // 角色颜色
				iostabbarHeight: state => state.common.iostabbarHeight, // ios安全距离
				statusBarHeight(state) {
					return state.common.systemInfo.statusBarHeight || 0;  // 状态栏高度
				},
				modelName: state => state.common.model.model, // 当前模式
				userInfo: state => state.user.userInfo,  // 用户信息
				userid: state => state.user.userid,      // 用户id
				personInfo: state => state.user.personInfo, // 当前查看的个人信息
				playingVideoData: state => state.video.playingVideoData,  // 正在播放的视频数据
				sliderBottomPannalShow: state => state.components.sliderBottomPannal.show, //聊天窗口状态
				shareBottomPannalShow: state => state.components.shareBottomPannal.show, 	//分享窗口状态
        systemInfo: state => state.common.systemInfo,
        bbsUpdateFlag: state=>state.common.bbsUpdateFlag
			}),
			isLoginUser(){
				const personid = this.personid;
				const userid = uni.getStorageSync('userid');
				return personid == userid;
			},
			leftData() {
        let pages = getCurrentPages()
				if(pages.length == 1) {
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
		watch: {
      bbsUpdateFlag: {
        handler(n,o) {
          if(n.isChanged) {
            let owerUser = n.bbsOwner
            if(this.personid != owerUser) return
            this.$refs.refBbs.initBbsData()
            this.$store.state.common.bbsUpdateFlag = {
              type:'',
              bbsOwner:'',
              isChanged:false,
            }
          }
        },
        deep:true,
        immediate:true
      },
			deletedMyVideoId(){
				this.$refs.userBottomBar && this.$refs.userBottomBar.updateUserInfo()
			},
			updateVideo(){
				this.$refs.userBottomBar && this.$refs.userBottomBar.updateUserInfo()
			},
			personInfo: {  // 监听用户信息变化更新数据据
				handler(n, o) {
					if (n) {
						let userRole = n.userRole
						this.role = userRole == 1? 'talents' : 'recruiter' //用于判断是招聘者还是求职者
						let time = setTimeout(() =>{
							if(this.loading === 'loading') return false
							this.loading = 'loading'
							this.change({
								detail: {
									current: 0
								}
							})
							clearTimeout(time)
						})

					}
				},
				immediate: true
			}
		},
		mounted() {
			let current = uni.getStorageSync('current');
			if(current) {
				this.change({
					detail: {
						current: 0
					}
				})
			}
		},
		methods: {
			changeResumeTab(current) {
				this.resumeTab = current
			},
      navigateToCard(){
        uni.navigateTo({
          url:`../util_pages/user-card/user-card?personid=${this.personid}`
        })
      },
			// 检查用户信息，为空弹出授权窗口
			check(userInfo) {
				if (!userInfo) {
					let token = uni.getStorageSync("token");
					if(token){
						this.$store.commit('user/setTapPop', true)
					}
				}
			},
			loadNext() {
				this.$refs.ref0?this.$refs.ref0.getPageData():''
				//console.log('上拉加载')
			},
      // 加载更多留言板帖子
      loadBbs() {
        this.$refs.refBbs.getUserBbs()
      },

			// 加载当前下标的数据
			loadMore(current) {
				this.$refs['ref' + current].loadMore ? this.$refs['ref' + current].loadMore() : ''
			},
			// swiper的change时间
			change({
				detail: {
					current
				}
			}) {
				if(this.role == "talents") {
					const resumeComponents = this.$refs.userResume
					if(resumeComponents.$refs) {
						const videoResumeComponents = resumeComponents.$refs.ref2
						if(videoResumeComponents) {
							videoResumeComponents.showVideo = null
						}
					}
				}
				// // 招聘者 swiper change事件
				this.current = current;
				// this.$refs['ref' + current] ? this.$refs['ref' + current].getData() : '';
      	this.$refs.userTabs.resetTabs(this.current)
				if(current == 0){
					// if(getApp().globalData.currentVideoContext){
					// 	getApp().globalData.currentVideoContext.play();
					// }
				}
				else{ // current!=0 时暂停所有视频
					if(getApp().globalData.currentVideoContext){
						uni.$emit('changePause')
						// getApp().globalData.currentVideoContext.pause();
					}
					this.$refs.ref0.PauseVideo()
				}
			},
			// 切换当前选中的下标
			tabClick({value}) {
				this.current = value - 1
			}
		},
		onShareAppMessage(res) {
      // 分享当前视频
			// if (res.from === 'button') { // 来自页面内分享按钮
			// 	console.log(res.target)
			// }
			const personid = this.personid;
      // let ctx = uni.createCanvasContext('user')
			let obj
			if (res.from == "menu") {
				let {
					realName, // 真实姓名
					nickName, // 昵称
				} = this.personInfo;
				let path = this.makeSharePath({
					jumpUrl: `/person-pages/user?personid=${personid}`,
					upchannel: "weixin_share"
				});
				obj = {
					title: "公益招聘平台",
					path: path,
					type: 1,
				}
			} else {
				let shareItem = uni.getStorageSync('listSharItem')
				let item = this.modelName == "list" ? shareItem : this.playingVideoData
				let {
					videoId, // 视频id
					realName, // 真实姓名
					nickName, // 昵称
					videoUrl, //图片地址
          videoCover,
					userid
				} = item;
				let imageUrl = videoCover + '&imageView2/1/w/235/h/235';
				let upid = uni.getStorageSync('userid')
				let path = this.makeSharePath({
					jumpUrl: `/person-pages/user?personid=${userid}&mainTopVideoId=${videoId ? videoId : '' }&upid=${upid}`,
					upchannel: "weixin_share"
				});
				obj = {
					title: '公益招聘平台-' + (realName ? realName : nickName),
					path,
					imageUrl,
					type: 1,
				}
				if(item.shareCover) {
					obj.imageUrl = item.shareCover
					return obj
				}
			}
      return new Promise((resolve) => {
        drawShareImg('shareImage',this.personInfo).then(res => {
         //console.log(res)
          obj.imageUrl = res.tempFilePath
          resolve(obj)
        })
				.catch(err => {
					resolve(obj)
				})
      })
			// return obj
		},
		onUnload(){
			if(this.sliderBottomPannalShow){  //如果手势返回的时候存在评论弹窗则关闭掉
				this.$refs.sliderBottomPannal.close()
			}
			if(this.shareBottomPannalShow) { //如果手势返回的时候存在分享弹窗则关闭掉
				this.$refs.shareBottomPannal.closeshow()
			}
		},
		onShow() {
      // 多次切换页面后视频无法加载问题，方法测试 出问题屏蔽
			if(this.modelName == 'swiper' && this.$refs.ref0 && this.current == 0) {
				this.$refs.ref0.refreshVideo()
			}
			uni.setStorageSync('personid', this.personid)
			if(this.loadNum<=1){
				this.loadNum++
			}
			// 页面展示时检查用户信息
			this.check(this.userInfo);
			// this.setTabBarIndex(3);
			// 设置他人主页内不可点击头像再次跳转
			this.$store.commit('components/update_toUserFlag', false)
		},
		onLoad(options) {
			this.loadNum++
			// if (!this.userInfo) {
			// 	let token = uni.getStorageSync("token");
			// 	if(!token){
			// 		let tabUrl = '/tabBar/home/index';
			// 		if(topPersonVideoId){
			// 			tabUrl = tabUrl + "?topVideoId=" + topPersonVideoId;
			// 		}
			// 		uni.switchTab({
			// 		    url:tabUrl
			// 		});
			// 		return;
			// 	}
			// }
			//personid赋值从url参数传递过来
			this.avatar = options.avatar
			let personid = options.personid;
			let mainTopVideoId = options.mainTopVideoId || "";
			// 获取传入的参数 设置topPersonVideoId置顶视频
			if (personid) {
				this.personid = personid
				uni.setStorageSync('personid', this.personid)
				if(mainTopVideoId){
          this.$store.commit('video/delete_userVideoList',this.personid)
					uni.setStorageSync('mainTopVideoId', mainTopVideoId);
				}
			}
			this.current = 0;
		}
	}
</script>

<style lang="scss" scoped>
	.user-page {
		.user-page-tab{
			position: relative;
		}
    .title{
      position: fixed;
      top: 70rpx;
      left: 280rpx;
      z-index: 999;
      line-height: 44px;
      height: 44px;
      color: white;
      font-size: 40rpx;
			.title-text {
				font-size: 17px;
			}
      .iconfont{
        margin-left: 10rpx;
        font-size: 40rpx;
      }
    }
		// .more-video-info {
		// 	position: fixed;
		// }

		.user-content {
			&.user-video {
				position: absolute;
				left: 0;
				right: 0;
				top: 0;
				bottom: 55px;
			}

			&.user-con {
				box-sizing: border-box;
				margin-top: 87.57rpx;
			}
		}

		.user-con,
		.box {
			height: 100%;

			// overflow-y: scroll;
			swiper,
			swiper-item {
				overflow-y: scroll;
			}

			.swiper-item {
				height: 100%;
				overflow-y: scroll;
			}
		}

		swiper {
			height: 100%;
		}

		.nav-bar-top {
			.uni-icons,
			.uni-nav-bar-text {
				text-shadow: 0px 2rpx 3rpx #000000;
			}
		}

		.user-page-com {
			height: 100%;

			.user-page {}
		}
	  .empty-bottom{
    position: fixed;
		padding-right: 20px;
		bottom: 55px;
		left: 0;
		right: 0;
		height: 55px;
    background-color: #f1f1f1;
  }
	}
</style>
