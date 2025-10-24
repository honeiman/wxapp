 /*
  * @Description: 公司主页bar窗口
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view class="user-bottom-bar flex between" :style="{background:backgroundColor?backgroundColor :roleColor,bottom:'0px',borderBottom:'1rpx solid rgba(255,255,255,0.33)'}">
		<view class="flex left-box" >

			<!-- 粉丝数量显示 点击跳转粉丝列表 -->
			<view class="card flex-1 " @tap="toAllVideo">
				<view :class="[current ==1 ? 'active' : '', 'top']">
					{{companyInfo.videoCount || 0}}
				</view>
				<view class="bottom">
					视频
				</view>
			</view>
      <!-- 视频数量显示 点击跳转关注列表 -->
      <view class="video card  flex-1" @tap="toPosition">
      	<view :class="[current == 0 ? 'active' : '', 'top']">
      		{{companyInfo.jdCount || 0}}
      	</view>
      	<view class="bottom">
      		职位
      	</view>
      </view>
      <view class="fensi card flex-1" @tap="fans">
      	<view :class="[current ==1 ? 'active' : '', 'top']">
      		{{companyInfo.fansCount || 0}}
      	</view>
      	<view class="bottom">
      		粉丝
      	</view>
      </view>
      <view class="guanzhu card flex-1" @tap="follow">
      	<view :class="[current == 2 ? 'active' : '', 'top']">
      		{{companyInfo.followCount || 0}}
      	</view>
      	<view class="bottom">
      		关注
      	</view>
      </view>
			<view class="guanzhu card flex-1" v-if="cEnterpriseRole.isAdmin" @tap="toBussinessSetting">
      	<view class="top">
       	 <i class="iconfont icon-shezhi" style="font-size: 25px;"></i>
      	</view>
      	<view class="bottom">
      		设置
      	</view>
      </view>
		</view>
    <view class="upload flex center-v" @tap="toPublish">
      <view class="icon">
        <i class="iconfont icon-danchuqian-copy" style="font-size: 30px;"></i>
      </view>
    </view>
    <view class="talk flex center-v" @tap="talk" v-if="!isLoginUser">
    	<view class="icon">
    		<i class="rdr iconfont icon-a-10xiaoxi"></i>
    	</view>
    	<view class="txt">
    		和TA<br />聊聊
    	</view>
    </view>
	</view>
</template>

<script>
	Component({

	});
	import {
		mapState
	} from 'vuex'
	import {
		EventBus
	} from '@/utils/event-bus.js';
	export default {
		data(){
			return {};
		},
		//父级传值
		props: {
			enterpriseId: {   // 背景色
				type: String,
				default: ''
			},
			current: {
				type: String || Number,
				default: null
			},
			//背景颜色
			backgroundColor: {
				type: String,
				default: ''
			},
			//公司信息
			companyInfo:{
				type: Object,
				default: ''
			},
      // 当前用户企业角色
      cEnterpriseRole: {
        default: {}
      }
		},
		computed: {
			...mapState({
				roleColor: (state) => state.user.roleColor,     //根据用户角色变色 已经弃用
			}),
		},
		mounted() {
			// 更新数据
			this.updateUserInfo()
		},
    computed: {
    	isLoginUser(){
    		let personid = "";
        if(this.companyInfo && this.companyInfo.applicantUserId){
         personid = this.companyInfo.applicantUserId;
        }
    		let userid = uni.getStorageSync('userid');
    		return personid == userid;
    	},
    },
		methods: {
			//获取公司数据
			updateUserInfo() {
				this.Info = this.companyInfo
				EventBus.$on('toggleFollow', e => {
					this.debounce(this.updateUserInfo(),1000)
				})
			},
			// 跳转全部视频列表
			toAllVideo() {
				// const personid = this.applicantUserId;
				this.$emit('changeCurrentNum',{current:0})
				// uni.navigateTo({
				// 	url:'./business-follow'
				// })
			},
      // 前往职位列表
      toPosition() {
        this.$emit('changeCurrentNum',{current:2})
      },
			toBussinessSetting() {
				uni.navigateTo({
					url: "/company-pages/business-card-settings",
				});
			},
      // 跳转到聊一聊页面
      talk() {
      	if (!this.isLoginUser) {
      		const personid = this.companyInfo.applicantUserId;
      		this.$emit('changeNavBack')
         //console.log("sss")
          const url = `/message/TUI-Chat/chat?conversationID=C2C${personid}`;
          uni.navigateTo({
          	url
          });
      		// uni.navigateTo({
      		// 	url: `/pages/to-message/index?toId=${personid}`
      		// })
      	}
      },
      // 跳转关注列表页面
      follow() {
      	const personid = this.companyInfo.applicantUserId;
      	// 如果当前在关注页面点击不跳转
      	if(this.current == 2) return false
      	this.$emit('changeNavBack')
      	uni.navigateTo({
      		url: "/person-pages/follow?personid=".concat(personid)
      	})
      },
			// 点击跳转粉丝列表
			fans() {
				const personid = this.companyInfo.applicantUserId;
				// 如果当前在粉丝页面点击不跳转
				if(this.current == 1) return false
				this.$emit('changeNavBack')
				uni.navigateTo({
					url: "/person-pages/fans?personid=".concat(personid)
				})
			},
      toPublish() {
        this.$emit('changePannel',{value:true})
      }

		}
	}
</script>

<style lang="scss">
	.user-bottom-bar {
		position: fixed;
		padding-right: 40rpx;
		bottom: 0;
		left: 0;
		right: 0;
		height: 110rpx;
		// 底部安全距离
		// padding-bottom: env(safe-area-inset-bottom);
		view,
		text {
			color: #fff;
		}

		i {
			font-size: 61.59rpx;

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
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
		}
		.txt {
			font-size: 11px;
			margin-left: 14.49rpx;
			font-weight: 600;
		}
	}
</style>
