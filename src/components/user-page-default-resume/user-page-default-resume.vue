/*
* @Description: 个人主页传统简历简历
* @Version: 1.0.0
* LYW
*/
<template>
	<view class="default-resume">
		<view class="resume">
			<view class="resume-info" v-if="resumeList.length">
				<!-- @touchstart="resumeSlide(item.resumeUrl,$event,index)"
					@touchend="resumeSlide(item.resumeUrl,$event,index)"  -->
				<view class="resume-info-item flex center between" v-for="(item,index) in resumeList" :key="item.resumeId"
					:style="{right:isme()&&currentIndex===index?'220rpx':'0'}" @tap="viewResume(item)">
					<view class="flex">
						<view class="iconfont icon-fasongjianli resume-info-img flex center-v">
						</view>
						<view class="resume-info-text">
							<view :class="['resume-info-text-title',item.hasPerm ? '':'resume-info-filter']">{{item.resumeName}}.{{item.suffix}}</view>
							<view :class="['resume-info-text-size',item.hasPerm ? '':'resume-info-filter']">{{item.cTime  | getDateDiff}} 上传</view>
              <view class="resume-info-noperm" v-if="!item.hasPerm">该简历已设置权限</view>
						</view>
					</view>
					<view :class="['resume-btn flex center-v between']">
            <view class='resume-btn-rename' @tap.stop="goCompile(item.resumeId)"
            	v-if="isme()">
                <span class="iconfont icon-zhuanfa" :style="{color: '#034462',fontSize:'36rpx'}"></span>
            </view>
            <view class='resume-btn-rename' @tap.stop="collectResume(item.resumeId,index)"
            	v-if="isme()">
            	<span class="iconfont icon3 icon-a-lujing218" :class="[item.isFavorited ? 'icon-a-shoucangdianji':'']"
            		:style="{fontSize:'36rpx',paddingLeft:'20rpx',color:'#034462'}"></span>
            </view>
						<view class='resume-btn-rename' @tap.stop="handleShowResumeModal(item.resumeId,index)"
							v-if="isme()">
							<span class="iconfont icon3 icon-bianji"
								:style="{fontSize:'36rpx',paddingLeft:'20rpx',color:'#034462'}"></span>
						</view>
						<view class='resume-btn-delete'
							@tap.stop="handleShowDeleteModal(item.resumeId,item.resumeName,index)" v-if="isme()">
							<span class="iconfont icon-shanchushipin icon3" :style="{fontSize:'56rpx',color:'#034462',padding:'0 0 0 6rpx'}"></span>
						</view>
					</view>
				</view>
			</view>
			<view class="no-resume flex center" v-else> {{isme() ? '您还未上传简历,请上传' : '该用户还未上传简历哦~'}} </view>
		</view>
		<!-- <view class="upload-resume" v-if="isme()">
				<bg-view>
					<button type="default" @tap="upload" :loading="loadingUpload">+ {{btnTxt}}</button>
				</bg-view>
			</view> -->
		<loading v-model="loading" v-if="loading === 'loading'"></loading>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
	// 普通简历
	import {
		baseURL
	} from '@/utils/const.js';
	import {
		applet_all_resume_List,
		applet_resume_updateName,
		applet_resume_delete,
    applet_resume_collect
	} from '@/api/user'

	export default {
		data() {
			return {
				x: 0, //简历滑动x坐标
				y: 0, //简历滑动y坐标
				loading: "more", // 页面loading
				loadingUpload: false, // 上传loading
				resumeList: [], // 简历列表信息
				// 是否上传过简历
				isUpload: false,
				resumeId: '', //当前操作的简历id
				resumeName: '', //当前操作的简历名称
				realName: '', //真实名字
				currentIndex: -1 //当前简历索引，控制重命名和删除按钮显示
			}
		},
		props: {
			personid: { // 用户id
				type: String,
				default: ''
			}
		},
		computed: {
			isLoginUser() {
				const personid = this.personid;
				const userid = uni.getStorageSync('userid');
				return personid == userid;
			},
			...mapState({
				role: (state) => state.user.role, // 用户角色
				userid: state => state.user.userid, // 用户id
				user: (state) => state.user, //用户真实名字
				resumeNumber: state => state.user.resumeNumber, //简历数量
				ResumeInfo: state => state.user.updateResumeInfo ,//简历的重命名信息
        // 取消收藏的简历，用于数据同步
        cancelCollectResume: state => state.common.cancelCollectResume
			}),
      // 同步收藏数据状态
      syncForCollect() {
        if(this.cancelCollectResume) {
          this.resumeList.map(item => {
            if(item.resumeId == this.cancelCollectResume.objectUrl) {
              item.isFavorited = false
            }
          })
        }
        return true
      }
			// 	btnTxt(){  // 根据角色以及是否上传过简历更改对应的按钮文本
			// 	const {role,isUpload} = this
			// 	if(isUpload && role === 'talents') return '更新简历'
			// 	if(isUpload && role === 'recruiter') return '更新传统简历'
			// 	if(!isUpload && role === 'talents') return '上传简历'
			// 	if(!isUpload && role === 'recruiter') return '上传传统简历'
			// }
		},
		watch: {
			resumeNumber(n) { //判断简历数量
				if (n && this.isLoginUser) { //不为0请求接口
					this.getData()
				} else { //为0清空数据
					this.resumeList = []
				}
			},
			ResumeInfo: {
				handler(n) {
					this.resumeList[n.idx].resumeName = n.resumeName //上传简历那修改简历的重命名在这里监听
				},
				deep: true
			}
		},
		mounted() {
			this.getData()
			// 页面挂载时获取简历数据
			this.isme()
		},
		methods: {
			// //简历名称过长省略
			// titleOmit(title){
			// 	if(title.length<=20){
			// 		return title
			// 	}else{
			// 		return title.slice(0,20)+'...'
			// 	}
			// },
      //去校友圈编辑发布页
      goCompile(resumeId){
        // console.log(resumeId,'resumeId');
        let resume='resume'
        uni.navigateTo({
          url:`/alumnus/release-news2?resumeId=${resumeId}&&type=${resume}`
        })
      },

      collectResume(resumeId,index) {
        let params = {
          resumeId
        }
        applet_resume_collect(params).then(res => {
          this.toast('操作成功！')
          this.resumeList[index].isFavorited = !this.resumeList[index].isFavorited
        })
        .catch(err => {
         //console.log(err);
        })
      },
			// 设置Ref名称
			setResumeRef(index) {
				return `resume${index}`
			},
			//显示简历重命名弹窗
			handleShowResumeModal(resumeId, idx) {
				// this.showRenameModal=true
				this.resumeId = resumeId
				uni.showModal({
					editable: true,
					title: '请输入新的简历名称',
					success: (res) => {
						if (res.confirm) {
							if (!res.content) {
								return uni.showToast({
									icon: 'error',
									title: '请输入简历名称',
									duration: 2000
								});
							}
							this.resumeRename(true, res.content, idx)
						} else if (res.cancel) {
							this.resumeRename(false, res.content)
						}
					}
				});
			},
			//显示简历删除弹窗
			handleShowDeleteModal(resumeId, resumeName, idx) {
				this.resumeName = resumeName
				this.resumeId = resumeId
				uni.showModal({
					title: '确认删除该简历吗？',
					success: (res) => {
						if (res.confirm) {
							this.resumeDelete(true, idx)
						} else if (res.cancel) {
							this.resumeDelete(false)
						}
					}
				});
			},
			// 简历重命名
			resumeRename(type, newResumeName, idx) {
				//点击确认
				if (type === true) {
					if (!newResumeName) {
						uni.showToast({
							icon: 'error',
							title: '请输入简历名称',
							duration: 2000
						});
					}
					let params = {
						resumeId: this.resumeId,
						resumeName: newResumeName
					}
					applet_resume_updateName(params).then(() => {
						this.resumeList[idx].resumeName = newResumeName
						this.currentIndex = -1
						uni.showToast({
							title: '修改成功',
							duration: 2000
						});
					})

					//点击取消
				} else if (type === false) {
					this.currentIndex = -1
				}
			},
			// 简历滑动
			// resumeSlide(url,event,index){
			// 	if(event.type==='touchstart'){
			// 		this.x=Math.floor(event.changedTouches[0].pageX)
			// 		this.y=Math.floor(event.changedTouches[0].pageY)
			// 	}else{
			// 		let x=Math.floor(event.changedTouches[0].pageX)
			// 		let y=Math.floor(event.changedTouches[0].pageY)
			// 	if(this.x-x>=30&&this.y-y<=15){
			// 		this.currentIndex = index;
			// 	}else if(this.x-x<10 &&this.x-x>-10&&Math.abs(this.y-y)<=10){
			// 		this.viewResume(url)
			// 	}else if(this.x-x<-30&&this.y-y<=15){
			// 		this.currentIndex = -1;
			// 	}
			// 	}
			// },
			// 简历删除
			resumeDelete(type, idx) {
				if (type === true) {
					let params = {
						resumeId: this.resumeId
					}
					applet_resume_delete(params)
          .then(res => {
            uni.showToast({
            	title: '删除成功',
            	duration: 2000
            });
            this.resumeList.splice(idx, 1)
            this.currentIndex = -1
            this.showDeleteModal = false
            this.$store.commit('user/setResumeNumber',this.resumeList.length)
            this.$store.commit('user/setMyResumeList', {
            	list: this.resumeList,
            	type: 1
            })
          })

				}
			},
			isme() { // 判断是否是当前用户本人
				const userid = uni.getStorageSync('userid')
				const personid = uni.getStorageSync('personid')
				return userid === personid
			},
			// 预览简历
			viewResume(item) {

        if(!item){
          uni.showToast({
            title: "无效简历",
            icon: "none",
          });
          return false;
        }

        if(!item.hasPerm){
          uni.showToast({
            title: "该简历已设置权限",
            icon: "none",
          });
          return false;
        }

        if(!item.resumeUrl){
          uni.showToast({
            title: "无效简历地址",
            icon: "none",
          });
          return false;
        }

        let resumeUrl = item.resumeUrl;

				// 下载至本地打开
				this.downloadAndOpenDocument(resumeUrl);

				try {
					let personid = uni.getStorageSync('personid')
					let userid = uni.getStorageSync('userid')
					let isme = personid === userid ? true : false;
					if (!isme) {
						//浏览简历事件埋点
						getApp().logTrack.track('BrowseResume', {
							resumeUserId: personid,
							resumeUserRealName: this.realName
						});
					}
				} catch (ex) {}
			},
			// 获取简历数据
			getData() {
				const myid = uni.getStorageSync('userid')
				let params = {
					personid: this.personid
				}
				// 不传personid默认获取用户自己的简历列表
				return applet_all_resume_List(params).then(res => {
					//res长度为空也要设置resumeList，因为要考虑把简历删除完的情况，但是真名和后缀名是要res有长度才获取
					this.resumeList = res
					if (res.length) {
						this.isUpload = true
						this.realName = this.getMyCardInfo().realName
						// // 获取文件后缀名
						// this.resumeList.map((item, index) => {
						// 	let minSuffix = item.resumeUrl.slice(item.resumeUrl.length - 6, item.resumeUrl
						// 		.length)
						// 	item.suffix = minSuffix.slice(minSuffix.search(/\./) + 1, minSuffix.length)
						// })
						if (myid == this.personid) {
							this.$store.commit('user/setMyResumeList', {
								list: this.resumeList,
								type: 1
							})
						}
					}
				})
			},
			// 上传简历
			upload() {
				// 标识跳转前路径
				const place = 1
				uni.redirectTo({
					url: '/me-pages/upload-resume?place=' + place
				})

			},
		}
	}
</script>

<style lang="scss">
	.resume-info {
		width: 100%;
		.resume-info-item {
			width: 100%;
			min-height: 160rpx;
			box-sizing: border-box;
			padding: 18rpx 16rpx 18rpx 16rpx;
			border-bottom: 1.81rpx solid #9B9B9B;
      position: relative;
			.resume-info-img {
				font-size: 102.46rpx;
				margin-right: 36.23rpx;
			}
			.resume-info-text {
				line-height: 100%;
				width: 50vw;
				word-break: break-all;
				padding-top: 9.05rpx;
				.resume-info-text-size {
					font-size: 12px;
					color: #5A5A5A;
					margin-top: 36.23rpx;
				}
			}
      .resume-info-noperm{
        position: absolute;
        right: 0;
        left: 0;
        top: 0;
        bottom: 0;
        background: rgba(0,0,0,0.3);
        color: #fff;
        padding-top: 60rpx;
        text-align: center;
      }

      .resume-info-filter{
         filter: blur(3px);
      }

			.resume-btn {
				width: 200.57rpx;
			}
		}
	}
	.no-resume {
		height: 60vh;
	}
</style>
