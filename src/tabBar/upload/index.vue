/*
* @Description: 个人主页
* @Version: 1.0.0
* LYW
*/
<template>
	<view class="user-page">
		<uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false"
		:status-bar="true" title="我的主页"  />
		<auth-popup></auth-popup>
		<view v-if="userInfo">
			<view class="tabBox flex" style="position: relative;">
				<user-tabs @tabClick="tabClick" ref="tabs" :backgroundColor="'#034462'" :current="current"
					:personRole="role" :personid="userid"></user-tabs>
			</view>
			<view :class="['user-con', 'user-content']" :style="{
          height:`calc(100vh - ${iostabbarHeight}px - ${statusBarHeight}px - ${vieWheight}px - 90.57rpx - 44px)`,
          bottom: iostabbarHeight > 0 ? `144px` : '110px',
        }">
				<!-- 招聘者角色 -->
				<view v-if="role === 'recruiter'" class="box">
					<swiper :indicator-dots="false" :current="current" :autoplay="false" :duration="300"
						@change="change">
						<swiper-item>
							<view class="swiper-item">
                <user-main-page ref="ref0" class="user-page-com" :usercurrent="current" :personid="userid"
                  :channel="32"></user-main-page>
							</view>
						</swiper-item>
						<swiper-item>
							<view class="swiper-item">
								<scroll-view
									scroll-y
									:style="{
										height: `calc(100vh - ${iostabbarHeight}px - ${statusBarHeight}px - ${vieWheight}px - 90.57rpx - 44px)`,
									}"
                  :scroll-into-view='top'
									>
									<user-skill-light-component @upScroll='upscroll' @reScroll="reScroll" :personid="userid" ref="ref3" :lightSkillInfo="lightSkillInfo"></user-skill-light-component>
                  <view id="skillBottom"></view>
                </scroll-view>
							</view>
						</swiper-item>

						<swiper-item>
							<view class="swiper-item">
								<scroll-view scroll-y :style="{
                    height: `calc(100vh - ${iostabbarHeight}px - ${statusBarHeight}px - ${vieWheight}px - 90.57rpx - 44px)`,
                  }">
									<user-nav-postJob-component ref="ref4" @monitorScrollHeight="monitorScrollHeight">
									</user-nav-postJob-component>
								</scroll-view>
							</view>
						</swiper-item>

            <swiper-item>
            	<view class="swiper-item">
            		<scroll-view scroll-y="true" @scrolltolower="loadBbs" style="height: 100%;background-color: #f1f1f1;">
            			<user-page-bbs ref="refBbs" :userid="userid"/>
            		</scroll-view>
            	</view>
            </swiper-item>
					</swiper>
				</view>
				<!-- 求职者角色 -->
				<view v-if="role === 'talents'" class="box">
					<swiper :indicator-dots="false" :current="current" :autoplay="false" :duration="300"
						@change="change">
						<swiper-item>
							<view class="swiper-item">
                <user-main-page :personid="userid" ref="ref0" :usercurrent="current" :channel="31">
                </user-main-page>
							</view>
						</swiper-item>
						<swiper-item>
							<view class="swiper-item">
								<scroll-view scroll-y="true"
									style="height: 100%;background-color: #f1f1f1;">
									<user-page-resume ref="userResume" @changeResumeTab="changeResumeTab"
									v-show="resumeDisplay" :personid="userid"></user-page-resume>
								</scroll-view>
							</view>
						</swiper-item>
						<swiper-item>
							<view class="swiper-item">
								<scroll-view
									scroll-y
									:style="{
                    height: `calc(100vh - ${iostabbarHeight}px - ${statusBarHeight}px - ${vieWheight}px - 90.57rpx - 44px)`,
                  }"
                  :scroll-into-view='top'
									>
									<user-skill-light-component  @upScroll='upscroll' @reScroll="reScroll" :personid="userid" ref="ref3" :lightSkillInfo="lightSkillInfo"></user-skill-light-component>
									<view id="skillBottom"></view>
								</scroll-view>
							</view>
						</swiper-item>

						<swiper-item>
            	<view class="swiper-item">
            		<scroll-view scroll-y="true" @scrolltolower="loadBbs" style="height: 100%;background-color: #f1f1f1;">
            			<user-page-bbs ref="refBbs" :userid="userid"/>
            		</scroll-view>
            	</view>
            </swiper-item>
					</swiper>
				</view>
			</view>
			<view></view>
			<user-resume-bottom-bar v-if="current === 1" backgroundColor="#034462"
				:personid="userid" :resumeTab="resumeTab" />
			<user-bottom-bar class="user-bottom-bar" ref="userBottomBar" backgroundColor="#034462" :personid="userid"
				v-show="resumeFlag" @changeCurrentNum="tabClick" />
			<slider-bottom-pannal>
				<talk-list ref="talkList" />
			</slider-bottom-pannal>
			<share-bottom-pannal usedPlace="my_page" shareType="userPage"/>
      <goto-enterprise-pannel/>
      <goto-enterprise-publish-pannel :userid="userid" />
		</view>
    <canvas canvas-id="shareImage" style="width:400px;height: 320px; position: fixed;right: -1000px;"></canvas>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
  import {
    drawShareImg
  } from '@/utils/canvas'
  import {
     get_my_centre
  } from '@/api/user'
	export default {
		data() {
			return {
        personage:'personage',//传到分享弹窗判断是否转发校友圈
				lightSkillInfo: null, //自己在主页点亮或取消点亮自己的技能
				skillScrollTop: 0, //点亮技能，招聘超过20高度则隐藏
				positionScrollTop: 0, //点亮技能，招聘超过20高度则隐藏
				vieWheight: 110, //如果没有user-bottom-bar则高度变化
				resumeFlag: true, //隐藏导航栏
				current: 0, // 主页默认tab
				item: {},
				number: uni.getStorageSync('current'),
				params: { // 接口请求分页参数
					currentPage: 1,
					pageSize: 6,
					personid: '',
					videoType: "tadezhuye"
				},
				loading: 'more', // 控制loading
				resumeTab: 1, //我的简历页面模式，孙传祖父
				resumeDisplay: true, //控制重新加载简历组件
				loadNum: 0, //第几次显示页面,
				//我的主页,person为userid
				userid: uni.getStorageSync('userid'),
        top:null
			}
		},
		computed: {
			...mapState({
				lightMySkill: state => state.user.lightMySkill, //自己点亮或取消自己的技能
				deletedMyVideoId: state => state.video.deletedMyVideoId,
				topbarList: state => state.user.topbarList, // topbar列表
				roleColor: state => state.common.roleColor, // 角色颜色
				iostabbarHeight(state) {
          if(state.common.systemInfo.platform !== "windows") {
            return state.common.iostabbarHeight
          }
          return 0
        },
				statusBarHeight(state) {
					return state.common.systemInfo.statusBarHeight || 0; // 状态栏高度
				},
				modelName: state => state.common.model.model, // 当前模式
				userInfo: state => state.user.userInfo, // 用户信息
				role: state => state.user.role, // 用户角色
        isEnterpriseFounder: state => state.user.isEnterpriseFounder,
				playingVideoData: state => state.video.playingVideoData, // 正在播放视频数据
				personInfo: state => state.user.personInfo, // 用户信息,
        systemInfo: state => state.common.systemInfo,
        bbsUpdateFlag: state=>state.common.bbsUpdateFlag
			})
		},
		watch: {
			//监视自我点亮自己的技能
			lightMySkill:{
				handler(n) {
					this.lightSkillInfo = n
				},
				deep: true
			},
      current(n){
        this.$refs.talkList.clear_that_relay()
      },
			deletedMyVideoId: {
				handler(n) {
					this.$refs.userBottomBar && this.$refs.userBottomBar.updateUserInfo()
				}
			},
      // 企业所有者屏蔽个人主页分享功能
      isEnterpriseFounder: {
        handler(n,o) {
          if(n) {
            uni.hideShareMenu()
          }
        },
        immediate:true
      },
      // 监听留言板数据更新
      bbsUpdateFlag: {
        handler(n,o) {
          if(n.isChanged) {
            let owerUser = n.bbsOwner
            if(this.userid != owerUser) return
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
			// videoList: {
			// 	handler(n) {
			// 		if (n.length) {
			// 			uni.showShareMenu()
			// 		} else {
			// 			uni.hideShareMenu()
			// 		}
			// 	},
			// 	deep: true,
			// 	immediate: true
			// }
		},
		methods: {
      // 输入时滚动到底部
      upscroll(e) {
        // debugger
        this.$set(this.$data,'top','skillBottom')
      },
      // 失去焦点时标记置为null
      reScroll() {
        this.$set(this.$data,'top',null)
      },
			//发布职位的栏目功能同上
			monitorScrollHeight(scrollTop) {
				this.positionScrollTop = scrollTop
				if (scrollTop >= 10) {
					this.resumeFlag = false
				} else {
					this.resumeFlag = true
				}
			},
      // 留言板加载更多
      loadBbs() {
        this.$refs.refBbs.getUserBbs()
      },

			// videoCardScroll(e) {
			// 	console.log(e)
			// },
			//技能栏高度大于20则隐藏底部导航栏
			// skillScroll({detail:{ scrollTop}}){
			//   this.skillScrollTop = scrollTop
			// 	console.log(this.skillScrollTop)
			// },
			//隐藏和显示招聘职位的上传简历的底部导航栏
			hideAndShowBottom() {
				this.resumeFlag = true
				if (this.current == 2 && this.role == 'talents' && this.skillScrollTop >= 20) { //人才端的点亮技能
					this.resumeFlag = false
				}
				if (this.current == 1 && this.role == 'recruiter' && this.skillScrollTop >= 20) { //雇主端的点亮技能
					this.resumeFlag = false
				}
				if (this.current == 2 && this.role == 'recruiter' && this.positionScrollTop >= 20) { //雇主端的招聘职位
					this.resumeFlag = false
				}
				if (this.role == 'recruiter') {
					if (this.current !== 2) {
						this.vieWheight = 110
					} else {
						this.vieWheight = 55
					}
				}
				if (this.role == 'talents') { //根据不同角色不同tab栏更改高度
					if (this.current == 1) {
						this.resumeFlag = false
					}
					if (this.current == 2) { //人才端并且是2让他高一点
						this.vieWheight = 110
					} else {
						this.vieWheight = 110 //否则就矮一点
					}
				}
			},
			changeTabs(current) {
				this.hideAndShowBottom()
			},
			navigateToCard() {
				uni.navigateTo({
					url: '../../util_pages/user-card/user-card'
				})
			},
			//修改简历模式
			changeResumeTab(current) {
				this.resumeTab = current
			},
			// 检测是否授权，跳出弹窗
			check() {
				const { hasAuth } = this.$store.state.user;
				if (!hasAuth) {
					this.$store.commit('user/setTapPop',true)
				}
			},

			// swiper横向滑动事件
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
				// 求职者 swiper change事件
				this.loading = 'loading'
				this.current = current
				this.$refs.tabs.resetTabs(this.current)
				this.hideAndShowBottom()
				//显示隐藏逻辑

				//显示隐藏逻辑-end
				// this.$refs['ref'+current] ? this.$refs['ref'+current].getData() : '';

				if (current == 0) {
					// if(getApp().globalData.currentVideoContext){
					// 	getApp().globalData.currentVideoContext.play();
					// }
				} else { // 当页面tab下标不为0时暂停视频
					if (getApp().globalData.currentVideoContext) {
						uni.$emit('changePause')
						// getApp().globalData.currentVideoContext.pause();
					}
					this.$refs.ref0.PauseVideo()
				}
			},
			// 根据传入的value切换tab
			tabClick({
				value
			}) {
				this.current = value - 1
				if (this.current == 2 && this.role == "talents") {
					this.resumeFlag = true
				}
				// this.hideAndShowBottom()
			}
		},
		// 分享给好友
		onShareAppMessage(res) {
			let personid = this.userid;
			let obj
      let shareItem
      if(this.modelName == "list") {
        shareItem = uni.getStorageSync('listSharItem')
      }else {
        shareItem = this.playingVideoData
      }
			if (res.from == "menu") {
				let {
					realName, // 真实姓名
					nickName, // 昵称
				} = this.personInfo;
        let path
        if(this.isEnterpriseFounder) {
          let enterpriseId = this.personInfo?.activeEnterpriseId
          path = this.makeSharePath({
          	jumpUrl: `/company-pages/business-mainpage?enterpriseId=${enterpriseId}&mainTopVideoId=${videoId ? videoId : '' }`,
          	upchannel: "weixin_share"
          });
        }else {
          path = this.makeSharePath({
          	jumpUrl: `/person-pages/user?personid=${personid}`,
          	upchannel: "weixin_share"
          });
        }

				obj = {
					title: "公益招聘平台",
					path: path,
					type: 1,
				}
			} else {
				let {
					videoId, // 视频id
					realName, // 真实姓名
					nickName, // 昵称
					videoUrl, //图片地址
          videoCover,
				} = shareItem
				let imageUrl = videoCover + '&imageView2/1/w/235/h/235';
        let path
        if(shareItem?.isEnterpriseFounder) {
          let enterpriseId = shareItem.hrInfo?.activeEnterpriseId || this.personInfo?.activeEnterpriseId
          path = this.makeSharePath({
          	jumpUrl: `/company-pages/business-mainpage?enterpriseId=${enterpriseId}&mainTopVideoId=${videoId ? videoId : '' }`,
          	upchannel: "weixin_share"
          });
        }else {
          path = this.makeSharePath({
          	jumpUrl: `/person-pages/user?personid=${personid}&mainTopVideoId=${videoId}`,
          	upchannel: "weixin_share"
          });
        }

				let upid = uni.getStorageSync('userid')
				obj = {
					title: '公益招聘平台-' + (realName || nickName || '让好工作来找我'),
					path,
					imageUrl,
					type: 1,
				}
				if(shareItem.shareCover) {
					obj.imageUrl = shareItem.shareCover
					return obj
				}
			}
      return new Promise((resolve) => {
        if(shareItem.shareCover) {
          obj.imageUrl = shareItem.shareCover
          resolve(obj)
        }else {
          drawShareImg('shareImage',this.personInfo).then(res => {
            obj.imageUrl = res.tempFilePath
            resolve(obj)
          })
          .catch(err => {
          	resolve(obj)
          })
        }
      })
		},
		onShow() {
      // 多次切换页面后视频无法加载问题，方法测试 出问题屏蔽
			if(this.modelName == 'swiper' && this.$refs.ref0 && this.current == 0) {
				this.$refs.ref0.refreshVideo()
			}
			this.$refs.userBottomBar && this.$refs.userBottomBar.updateUserInfo()
			uni.setStorageSync('personid', this.userid);
			this.skillScrollTop = this.positionScrollTop = 0
			uni.removeStorageSync('userAvatar')
			const page = this.$mp.page
			if(typeof page.getTabBar === 'function'&& page.getTabBar()) {
				page.getTabBar().setData({
					selected: 3
				})
			}
			if (this.loadNum <= 1) {
				return this.loadNum++
			}
			setTimeout(() => {
				this.$refs.ref0?.PauseVideo()
			}, 100)
			// 检测是否授权
			this.check(this.userInfo);
			// 设置不可点击头像跳转
			this.$store.commit('components/update_toUserFlag', false)
			// 每次进入页面重新拉取userBottomBar组件的数据
			const updataVideo = uni.getStorageSync('updataVideo')
			if (updataVideo) {
				// this.$refs.ref0.getData()
				setTimeout(() => {
					uni.$emit('changePause')
				}, 800)
			}
			let reload = new Promise((resolve, reject) => {
				this.resumeDisplay = false
				resolve()
			})
			reload.then(() => {
				this.resumeDisplay = true
			}).finally(() => {
				if (this.$refs.userResume) {
					this.$refs.userResume.whichDisPlay = this.resumeTab
					this.$refs.userResume.rtCurrent = this.resumeTab
				}
			})
			//更新视频信息
			const vm_user = this.$refs.ref0
			const vm_video_list = vm_user.$refs.video_list32 || vm_user.$refs.video_list31
			const idx = vm_video_list?.currentVideoIndex
			const currentVideoData = vm_video_list?.videoList[idx];
			this.$store.commit('video/update_playingVideoData', currentVideoData);

      if(this.isEnterpriseFounder){
        this.$store.commit('components/setGotoEnterprisePannel',{show: true})
      }
		},
		onUnload() {
			this.$store.commit('video/deleteUserListInfo')
		},
		onHide() {

		},
		onLoad() { // 设置当前的persionid
			this.loadNum++
			this.check()
			uni.setStorageSync('personid', this.userid);
			this.$store.dispatch('user/get_userCardInfo').then(res => {
			});
		}
	}
</script>

<style lang="scss">
	.model {
		position: absolute;
		width: 72.46rpx;
		height: 72.46rpx;
		top: 7.24rpx;
		// color: #FFF;
		right: 0;
		z-index: 9999;
		i {
			color: #fff;
			font-size: 24px;
		}
	}
	page {
		height: 100vh;
		background-color: #034462;
	}
	.user-page {
		.user-page-title {
			position: fixed;
			top: 70rpx;
			left: 280rpx;
			z-index: 999;
			line-height: 44px;
			height: 44px;
			color: white;
			font-size: 40rpx;

			.iconfont {
				margin-left: 10rpx;
				font-size: 40rpx;
			}
		}

		// .more-video-info {
		// 	position: fixed;
		// }

		// .swiper-item-out {
		// 	position: absolute;
		// 	top: 0;
		// 	left: 0;
		// 	right: 0;
		// }
		.user-content {
			&.user-video {
				position: absolute;
				left: 0;
				right: 0;
				top: 0;
				bottom: 110px;
			}

			&.user-con {
				box-sizing: border-box;
				margin-top: 90.57rpx;
			}
		}

		.user-con,
		.box {
			height: 100%;

			// overflow-y: scroll;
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
		}

		.user-bottom-bar {
			padding-bottom: env(safe-area-inset-bottom);
		}
	}
</style>
