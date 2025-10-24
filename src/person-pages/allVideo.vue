/*
 * @Description: 	个人主页全部视频列表
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="page-content">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="视频列表"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="middle-box" v-if="dataList.length !== 0">
			<scroll-view scroll-y @scrolltolower="scrolltolower">
				<view class="video-card" @tap.stop="toggleMenu(item)" v-for="(item,index) in dataList" :key="index">
					<view v-if="!item.noPerm && item.videoUrl.length">
            <view class="tubiao flex between">
            	<view class="left">
            		<view class="sj" v-if="item.isToped == 1">
            			<view class="info iconfont icon-shipinzhidingbiaoji" style="font-size:40px;"></view>
            		</view>
            		<view class="date-info">
            			<view v-if="item.year == new Date().getFullYear()">
            				<text class="day">{{item.cTime | formatTime('YYYY')}}</text>
            				<text class="month">{{item.cTime | formatTime('MM')}}月</text>
            				<text class="month locked" v-if="isLoginUser" >仅自己可见</text>
            			</view>
            			<view v-else>
            				<text class="date">{{item.cTime | formatTime('YYYY/MM/DD')}}</text>
            			</view>

            		</view>
            	</view>

            	<view class="right" v-if="isLoginUser" @tap.stop="showMenu(item,index)">
            		<view class="befor-click" v-if="!item.menu">…</view>
            		<view class="after-click flex" v-else>
            			<view @tap="top(item)" :class="[item.isToped ? 'iconfont icon-quxiaozhiding12' : 'iconfont icon-zhiding12' , 'menu']"></view>
<!--            			<view @tap="lock(item)" :class="[item.isLocked ? 'iconfont icon-yisuozhuangtai2' : 'iconfont icon-jiesuozhuangtai2' , 'menu']"></view> -->
            			<view @tap="del(item)" class="iconfont icon-shanchushipin menu"></view>
            		</view>
            	</view>
            </view>
            <view class="video-box">
            	<image v-if="showVideo !== index" :src="item.videoCover | qiniuUrlDecrypt" class="cover" mode="aspectFit" @tap.stop="play(index)"></image>
            	<image v-if="showVideo !== index" src="https://qiniu.chinardr.net/static/components/video/play.png" class="play" mode="aspectFit" @tap.stop="play(index)"></image>
            	<video v-if="showVideo === index"  autoplay :src="item.videoUrl | qiniuUrlDecrypt" controls></video>
            </view>
            <view class="desc">
            	{{item.videoDesc}}
            </view>
            <view class="circle-info">
            	<view class="left-box flex center">
            		<i class="rdr rdrweizhi"></i>
            		<text class="location">{{item.location}}</text>
            	</view>
            	<view class="right-box flex">
            		<i @tap="handleLike(item)" :class="[item.isFonded ? 'active':'', item.isFonded ? 'iconfont icon-xindong-dianjihou':'iconfont icon-xindong-dianjiqian',  'rdr']" style="font-size: 45.28rpx;"></i>
            		<text class="like" @tap="handleLike(item)">{{item.fondedCount}}</text>
            		<!-- <i class="iconfont icon-zhuanfa-dianjiqian" @tap="handleRepost" style="font-size: 45.28rpx;"></i> -->
            		<button class="share-icon"  type="default" @tap.stop="handleRepost(item,index)">
            			<!-- <i class="rdr rdrzhuanfa"></i> -->
            			<i class="iconfont icon-zhuanfa-dianjiqian" style="font-size: 45.28rpx;"></i>
            		</button>
            		<text class="repost" @tap="handleRepost(item,index)">{{item.transpondCount}}</text>
            		<i class="iconfont icon-pinglun-dianjiqian" @tap="openTalkFunc(item)" style="font-size: 45.28rpx;"></i>
            		<text class="comment" @tap="openTalkFunc(item)">{{getCommentCountById(item.videoId)}}</text>
            	</view>
            </view>
          </view>
          <view class="video-box flex center" v-if="item.noPerm || !item.videoUrl.length">
            <view class="deleted flex center" style="height: 100%;width: 100%; background-color: rgba(255,255,255,0.6);" v-if="item.noPerm">该视频已设置权限</view>
            <view class="deleted flex center" style="height: 100%;width: 100%; background-color: rgba(255,255,255,0.6);" v-else-if="!item.videoUrl.length">该视频已被删除</view>
          </view>
					<wyb-loading ref="loading" type="rectangle" animation="zoom-lessen" />
				</view>
			</scroll-view>
		</view>
		<loading v-model="loading" v-if="loading === 'loading'"></loading>
		<view  v-if="dataList.length == 0 && loading == 'noMore'" class="no-data-page flex center">
			<no-data title="没有数据"></no-data>
		</view>
		<slider-bottom-pannal catch:touchmove="stopMove" ref="sliderBottomPannal">
		<talk-list ref="talkList" />
		</slider-bottom-pannal>
		<share-bottom-pannal usedPlace="person_page" ref="shareBottomPannal"></share-bottom-pannal>
		<canvas canvas-id="shareImage" style="width:400px;height: 320px; position: fixed;right: -1000px;"></canvas>
	</view>
</template>

<script>
	import {
		modelList
	} from '@/utils/const.js'
	import {
		mapState
	} from 'vuex';
	import {
    drawShareImg
  } from '@/utils/canvas'
	import {
		get_fond_click,
		applet_share_add,
		applet_video_top,
		applet_video_lock,
		applet_video_delete
	} from "@/api/video/index.js";
	import {
		get_my_videoList,
		get_person_videoList
	}
	from '@/api/user'
	export default {
		data() {
			return {
				avatar:"",
				personid:'',
				dataList: [],
				idx:'', // 分享item的下标用来更新分享数
				// videoId: '',
				loading: "more", // 控制loading
				// isshow: 1,
				showVideo: null,
				currentPage: 1,
				pageSize: 6
			}
		},

		onShareAppMessage(res) { // 分享当前视频
			const personid = this.personid;
			let obj
			if (res.from == "menu") {
				let path = this.makeSharePath({
					jumpUrl: `/person-pages/user?personid=${personid}`,
					upchannel: "weixin_share"
				});
				obj = {
					title: "公益招聘平台",
					path: path,
					type: 1,
				}
        return new Promise((resolve) => {
          drawShareImg('shareImage',this.personInfo).then(res => {
           //console.log(res)
            obj.imageUrl = res.tempFilePath
            resolve(obj)
          })
        })
			} else {
				let shareItem = uni.getStorageSync('listSharItem')
				let {
					videoId, // 视频id
					realName, // 真实姓名
					nickName, // 昵称
					videoUrl //图片地址
				} = this.modelName == "list" ? shareItem : this.playingVideoData;
				let fileName = videoUrl.replace(".mp4", ".jpg").replace(".MOV", ".jpg").replace(".pm4", ".jpg");
				if (fileName.indexOf(".jpg") == -1) {
					fileName += ".jpg";
				}
				let imageUrl = fileName + '?imageView2/1/w/235/h/235';
				let upid = uni.getStorageSync('userid')
				obj = {
					title: '公益招聘平台-' + (realName ? realName : nickName),
					path: `/tabBar/home/index?topVideoId=${videoId ? videoId : '' }&upid=${upid}&upchannel=weixin_share`,
					imageUrl,
					type: 1,
				}
			}
			return obj
		},
		computed: {
			...mapState({
				personInfo: state => state.user.personInfo, // 当前查看的个人信息
				playingVideoData: state => state.video.playingVideoData,  // 正在播放的视频数据
				modelName: state => state.common.model.model, // 当前模式
				systemInfo: state => state.common.systemInfo,
				role: (state) => state.user.role,  // 用户的角色
				userid: state => state.user.userid, // 用户id
				// 视频分享数据的增加
				add:(state) => state.components.shareBottomPannal.add,
				// 被分享的视频id用来定位当前页面视频位置更新分享数
				refVideoId:(state) => state.components.shareBottomPannal.videoId,
				statusBarHeight(state) { // 状态栏高度
					return state.common.systemInfo.statusBarHeight || 0;
				},
				shareBottomPannalShow: state => state.components.shareBottomPannal.show, //评论弹窗状态
				sliderBottomPannalShow: state => state.components.sliderBottomPannal.show, //分享弹窗状态
				videoList(){
					const personid = this.personid;
					const id = personid;
					const arr = this.$store.getters['video/get_videoList_by_id'](id)
					return arr
				}
			}),
			isLoginUser(){
				const personid = this.personid;
				const userid = uni.getStorageSync('userid');
				return personid == userid;
			},
		},
		watch: {
			add:{ // 监听add动态更改分享数据的更新
				handler(n, o) {
					// console.log(this.dataList[this.idx])
					if(this.refVideoId == this.dataList[this.idx].videoId){
						++this.dataList[this.idx].transpondCount
					}
				},
			},
			videoList : {
				handler(n) {
				},
				deep:true,
				immediate: true
			}
		},
		onUnload(){
			if(this.shareBottomPannalShow) {  //如果手势返回的时候存在分享弹窗则关闭掉
				this.$refs.shareBottomPannal.closeshow()
			}
			if(this.sliderBottomPannalShow){ //如果手势返回的时候存在评论弹窗则关闭掉
				this.$refs.sliderBottomPannal.close()
			}
		},
		methods: {
			getCommentCountById(videoId){
				let commentCount = 0
				this.videoList.forEach( item => {
					if(videoId == item.videoId) {
						commentCount = item.commentCount
					}
				})
				return commentCount
			},
			openTalkFunc(item){
				const obj = {videoId: item.videoId, id: this.personid }
				this.$store.commit('video/setCurrentClickVideo',obj) //每次点击评论的时候存入视频信息
				this.openTalk(item)
			},
			//返回并更新视频简历
			backAndUpdate(){
				// uni.$emit('updateVideoResume')
				this.back()
			},
			// 更改showVideo渲染指定video播放视频
			play(idx) {
				this.showVideo = idx
				//console.log(this.showVideo)
			},
			// 关闭视频操作菜单
			toggleMenu({videoId}){
				const i = this.getIdx(videoId)
				this.dataList[i].menu = false
				this.$forceUpdate()
			},
			getIdx(videoId) {
				let i = null
				this.dataList.forEach((item, idx) => {
					if (item.videoId === videoId) {
						i = idx
					}
				})
				return i
			},
			// 视频置顶
			top({
				videoId
			}) {
				uni.showLoading({
					title: '加载中'
				})
				return applet_video_top({
					videoId
				}).then(res => {
					//置顶逻辑
					const i = this.getIdx(videoId)
					const topVideo = this.dataList[i] //找到这个视频
					if(topVideo.isToped == 1) { //置顶取消置顶
						topVideo.isToped = 0 //设置状态
						const arr = [...this.dataList]
						const firstIdx = arr
							.reverse()
							.findIndex( item => item.isToped == 1)
						if(firstIdx < 0) {
							return
						}
						const lastIdx = arr.length - firstIdx - 1
						if(i-1 == lastIdx) {
							return
						}
						this.dataList.splice(i,1) //裁切出去这个视频
						this.dataList.splice(lastIdx,0,topVideo)
					}else { //非置顶去置顶
						this.dataList.splice(i,1) //裁切出去这个视频
						topVideo.isToped = 1
						this.dataList.unshift(topVideo) //向头部添加这个置定视频
					}
					this.$forceUpdate()
					//置定逻辑结束
				}).finally(() => uni.hideLoading())
			},
			// 锁定视频
			lock({
				videoId
			}) {
				// uni.showLoading({
				// 	title: '加载中'
				// })
				// return applet_video_lock({
				// 	videoId
				// }).then(res =>{
				// 	const i = this.getIdx(videoId)
				// 	const video = this.dataList[i]
				// 	if(!video.isLocked){
				// 		video.isLocked = 1  //接口改完，把这个改成video.isLocked = 1
				// 	}else {
				// 		video.isLocked = 0
				// 	}
				// 	this.$forceUpdate()
				// }).finally(() => uni.hideLoading())
			},
			// 删除视频操作
			del({
				videoId
			}) {
				uni.showLoading({
					title: '加载中'
				})
				return applet_video_delete({
					videoId
				}).then(res => {
					let i = this.getIdx(videoId)
					const userid = uni.getStorageSync('userid')
					this.dataList = []
					this.currentPage = 1
					this.getUserDataList()
					this.$store.commit('video/delete_videolist',{videoId,userid})
					uni.setStorageSync('updataVideo',true)
					this.$forceUpdate()
				}).finally(() => uni.hideLoading())
			},
			// 获取视频列表数据
			getUserDataList() {
				this.loading = "loading";
				const personid = this.personid;
				if(this.isLoginUser) {
					return get_my_videoList({
						personid,
						currentPage: this.currentPage,
						pageSize: this.pageSize,
					}).then(res => {
						if (res.list && res.list.length) {
							res.list.forEach(item => {
								item.menu = false
								item.year = new Date(item.cTime).getFullYear()
							})
							this.dataList.push(...res.list);
							this.currentPage = res.page.currentPage + 1;
							this.totalPage = res.page.totalPage;
						}
					}).finally(() => {
						this.loading = "noMore";
					});
				}else {
					return get_person_videoList({
						personid,
						currentPage: this.currentPage,
						pageSize: this.pageSize,
					}).then(res => {
						if (res.list && res.list.length) {
							res.list.forEach(item => {
								item.menu = false
								item.year = new Date(item.cTime).getFullYear()
							})
							this.dataList.push(...res.list);
							this.currentPage = res.page.currentPage + 1;
							this.totalPage = res.page.totalPage;
						}
					}).finally(() => {
						this.loading = "noMore";
					});
				}

			},
			// 视频操作菜单展示控制
			showMenu(item, idx) {
				!this.dataList[idx].menu ? this.dataList[idx].menu = true : ''
				this.$forceUpdate()
			},
			scrolltolower(){
				this.getUserDataList()
			},
			// 视频点赞
			handleLike(item) {
				const {
					videoId
				} = item;
				uni.showLoading({
					title: '加载中'
				})
				return get_fond_click({
					videoId
				}).then(res => {
					const {
						isFonded
					} = item;
					item.isFonded = !isFonded;
					if (isFonded) {
						// --
						--item.fondedCount
					} else {
						// ++
						++item.fondedCount
					}
					this.$store.commit('video/update_list_like_byId', {id: this.personid, videoId, isFonded: item.isFonded , fondedCount: item.fondedCount});
					uni.hideLoading()
				})

			},
			// 视频分享
			handleRepost(item,index) {
				this.idx= index;
				let personid = this.personid
				uni.setStorageSync('modeltype','list')
				uni.setStorageSync('listSharItem',{
					...item,
					userid: personid,
					avatar: this.avatar
					})
				this.$store.commit('video/setListShareItem',{
					...item,
					userid: personid,
					avatar: this.avatar
					})
				this.openShare()
			},
		},
		onLoad(options) {
			this.avatar = options.avatar
			this.personid = options.personid;
			this.getUserDataList()
		},
		onPullDownRefresh: function() {
			// 下拉刷新页面数据
			this.currentPage = 1;
			this.dataList = [];
			this.getUserDataList().then(() => {
				uni.stopPullDownRefresh();
			});
		}
	}
</script>

<style lang="scss" scoped>
	.page-content {
		min-height: 100vh;
		position: relative;
		background-color: #f1f1f1;
		.no-data-page {
			min-height:80vh;
		}
		.middle-box {
			height: 100vh;
			width: 688.4rpx;
			margin: 0 auto;
			scroll-view {
				height: 100vh;
			}

			::-webkit-scrollbar{
			width: 0;
			height: 0;
			color: transparent;
			}
			.video-card {
				margin: 27.17rpx auto;
				padding: 27.17rpx;
				border-radius: 18.11rpx;
				box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
				background-color: #ffffff;
				overflow: hidden;

				.tubiao {
					.left {
						.sj {
							position: relative;
							.info {
								position: absolute;
								top: -30rpx;
								left:-30rpx;
								color: #034462;
								font-size: 20px;
							}
						}

						.date-info {
							padding-bottom: 10.86rpx;
							margin-top: 9.05rpx;

							.day {
								font-size: 50.72rpx;
								font-weight: 600;
								color: #000000;
							}

							.month {
								font-size: 21.73rpx;
								font-weight: 600;
								color: #8a8a8a;
								padding: 0 9.05rpx;
							}

							.date {
								font-size: 25.36rpx;
								font-weight: 600;
								color: #8a8a8a;
							}
						}

						.locked {
							display: inline-block;
							transform: translate(50%,0);
							margin-left: 21.73rpx;
						}

					}

					.right {
						.menu {
							font-size: 50rpx;
							color: #979797;
							margin: auto 6rpx;
						}
					}
				}

				.video-box {
					width: 634.05rpx;
					min-height: 355.07rpx;
          height: 480rpx;
					background: black;
					margin-bottom: 14.49rpx;
					position: relative;
					video {
						width: 100%;
						height: 100%;
					}
					.cover {
            margin: auto;
            display: block;
            height: 100%;
            width: 100%;
					}
					.play {
						width:110rpx;
						height: 110rpx;
						position: absolute;
						left: 50%;
						top: 50%;
						margin-left: -55rpx;
						margin-top: -55rpx;
					}
				}
				.desc {
					margin: 25.36rpx 0;
					font-size: 13px;
					color: #5A5A5A;
				}
				.circle-info {
					display: flex;
					flex-flow: row nowrap;
					justify-content: space-between;

					.rdr {
						font-size: 28.98rpx;
						width: 28.98rpx;
						display: inline-block;
						padding: 0 9.05rpx;
						padding: 0 9.05rpx 0 18.11rpx;
						color: #8a8a8a;

						&.active {
							color: #d24630;
						}
					}

					.flex {
						align-items: center;
					}

					.rdrweizhi {
						padding: 0 9.05rpx 0 0;
					}

					.location {
						font-size: 23.55rpx;
						font-weight: 500;
						color: #8a8a8a;
					}

					.like,
					.repost,
					.comment {
						font-size: 15px;
						padding: 0 14.49rpx;
						color: #8a8a8a;
					}

					button {
						// color: #fff;
						// height: 36.23rpx;
						text-align: start;
						background-color: transparent;
						border: none;
						margin: 0;
						padding: 0;

						&:after {
							display: none;
						}
					}
				}
			}
		}

		.defaultjl {
			position: absolute;
			right: 20px;
			color: #fff;
			text-shadow: 0px 2rpx 3rpx #000000;
			font-size: 13px;
		}

	}
</style>
