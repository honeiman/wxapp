/*
 * @Description: 	个人主页bottom
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="user-bottom-bar flex between" :style="{background:backgroundColor?backgroundColor :roleColor,bottom:isLoginUser && isTabBarUser?'55px':'0px',borderBottom:isLoginUser?'1rpx solid rgba(255,255,255,0.33)':'none'}">
		<view class="flex left-box" v-show="personInfo">
			<view class="video card  flex-1">
				<view :class="[current == 0 ? 'active' : '', 'top']" @tap="toAllVideo">
					{{personInfo.videoCount | formatDiggNumber}}
				</view>
				<view class="bottom">
					视频
				</view>
			</view>
			<view class="video card  flex-1" v-if="personInfo.isEnterpriseHr" @tap='toPost'>
				<view :class="[current == 0 ? 'active' : '', 'top']">
					{{personInfo.jdCount | formatDiggNumber}}
				</view>
				<view class="bottom">
					职位
				</view>
			</view>
      <view class="video card  flex-1" v-if="personInfo && !personInfo.isEnterpriseHr && isLoginUser" @tap="toCollect">
      	<view :class="[current == 0 ? 'active' : '', 'top']">
      		{{personInfo.favoriteCount | formatDiggNumber}}
      	</view>
      	<view class="bottom">
      		收藏
      	</view>
      </view>
			<view class="fensi card flex-1" @tap="fans">
				<view :class="[current ==1 ? 'active' : '', 'top']">
					{{personInfo.fansCount | formatDiggNumber}}
				</view>
				<view class="bottom">
					粉丝
				</view>
			</view>
			<view class="guanzhu card flex-1" @tap="follow">
				<view :class="[current == 2 ? 'active' : '', 'top']">
					{{personInfo.followCount | formatDiggNumber}}
				</view>
				<view class="bottom">
					关注
				</view>
			</view>
      <view class="guanzhu card flex-1" @tap="gallery" v-if="!isEnterpriseFounder">
      	<view :class="[current == 2 ? 'active' : '', 'top']">
          <uni-icons type="image" color="#FFF" size="18"></uni-icons>
      	</view>
      	<view class="bottom">
      		相册
      	</view>
      </view>
		</view>


		<view class="upload flex center-v" @tap="toPublish">
			<view class="icon">
				<i class="iconfont icon-danchuqian-copy" style="font-size: 54.34rpx;"></i>
			</view>
		</view>
    <view class="talk flex center-v" @tap="talk" v-if="personInfo && !isLoginUser">
    	<view class="icon">
    		<i class="rdr iconfont icon-a-10xiaoxi"></i>
    	</view>
    	<view class="txt">
    		和TA<br />聊聊
    	</view>
    </view>
		<!-- <view class="upload flex center-v" @tap="toUpload" v-else-if="isLoginUser">
			<view class="icon">
				<i class="iconfont icon-shangchuanshipin" style="font-size: 45px;"></i>
			</view>
			<view class="txt">
				上传<br />视频
			</view>
		</view> -->
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex'
	import {
		EventBus
	} from '@/utils/event-bus.js';

	export default {
		data(){
			return {
				personInfo: {},  // 接收获取到的页面数据
			}
		},
		props: {
			avatar: {
				type: String,
			},
			personid: {   //被查看人
				type: String,
				default: uni.getStorageSync('personid')
			},
			current: {  // 当前所在页面下标  用于控制选中页面样式
				type: String || Number,
				default: null
			},
			backgroundColor: {   // 背景色
				type: String,
				default: ''
			},
		},
		computed: {
			...mapState({
				roleColor: (state) => state.user.roleColor, // 用户角色主题色
				userid: state =>state.user.userid,  // 用户信息
				isEnterpriseFounder:  (state) => state.user.isEnterpriseFounder,
			}),
			isLoginUser(){
				const personid = this.personid;
				const userid = uni.getStorageSync('userid');
				return personid == userid;
			},
			isTabBarUser() {
				// 根据当前路由判断bottom高度，修复分享自己主页进入时bottom高度错误
				let page = getCurrentPages()
				return page[page.length-1].route == 'tabBar/upload/index'
			}
		},
		mounted() {
			this.updateUserInfo()
			// 切换上传视频和他聊聊
		},
		methods: {
			// 更新用户信息
			updateUserInfo() {
				let personid = this.personid
				return this.$store.dispatch('user/get_personInfo', {
					personid
				}).then(res => {
					this.personInfo = res;
				})
			},
			// 跳转到聊一聊页面
			talk() {
				if (!this.isLoginUser) {
					const personid = this.personid;
					this.$emit('changeNavBack')
					// uni.navigateTo({
					// 	url: `/pages/to-message/index?toId=${personid}`
					// })
          const url = `/message/TUI-Chat/chat?conversationID=C2C${personid}`;
         //console.log(url)
          uni.navigateTo({
          	url
          });
				}
			},
			// 跳转关注列表页面
			follow() {
				const personid = this.personid;
				// 如果当前在关注页面点击不跳转
				if(this.current == 2) return false
				this.$emit('changeNavBack')
				uni.navigateTo({
					url: "/person-pages/follow?personid=".concat(personid)
				})
			},
			// 粉丝列表页面
			fans() {
				const personid = this.personid;
				// 如果当前在粉丝页面点击不跳转
				if(this.current == 1) return false
				this.$emit('changeNavBack')
				uni.navigateTo({
					url: "/person-pages/fans?personid=".concat(personid)
				})
			},
      // 跳转收藏
      toCollect() {
        uni.navigateTo({
          url:'/me-pages/me-collect-list'
        })
      },
			// 跳转全部视频列表
			toAllVideo() {
				this.$emit('changeCurrentNum',{value:1})
			},
      toPost() {
        this.$emit('changeCurrentNum',{value:3})
      },
			// 跳转到上传视频界面
			toUpload() {
				this.$emit('changeNavBack')
				if (this.isLoginUser) {
					uni.navigateTo({
						url: '/me-pages/uploadVideo'
					})
				} else {
					uni.redirectTo({
						url: '/me-pages/uploadVideo'
					})
				}

			},
			// 跳转到上传视频界面
			toPublish() {
				this.$store.commit('components/setGotoEnterprisePublishPannel',{show: true})
			},
      // 跳转进入相册
      gallery() {
        if(!this.isLoginUser) {
          uni.navigateTo({
            url:`/person-pages/person-gallery/picture-timeLine?personid=${this.personid}`
          })
        }else {
          uni.navigateTo({
            url:`/person-pages/person-gallery/picture-timeLine`
          })
        }
      }
		}
	}
</script>

<style lang="scss">
	.user-bottom-bar {
		position: fixed;
		padding-right: 20px;
		bottom: 0;
		left: 0;
		right: 0;
		height: 55px;
		// 底部安全距离
		// padding-bottom: env(safe-area-inset-bottom);
		view,
		text {
			color: #fff;
		}

		i {
			font-size: 58.34rpx;
		}

		.left-box {
			width: 65%;
		}

		.top {
			font-size: 18px;
			line-height: 30px;
			height: 30px;
			margin-top: 3px;
			text-align: center;
			&.active {
				font-weight: bold;
				font-size: 25px;
			}
		}

		.bottom {
			line-height: 17px;
			height: 17px;
			text-align: center;
		}

		.card {
			font-size: 12px;
		}

		.txt {
			font-size: 11px;
			margin-left: 14.49rpx;
			font-weight: 600;
		}
	}
</style>
