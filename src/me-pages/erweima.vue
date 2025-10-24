 /*
  * @Description: 分享二维码页面
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view class="main">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>

		<view class="image">
			<view class="desc">{{item.desc}}</view>
			<view class="tip">请截图保存视频二维码并分享给好友</view>
			<tki-qrcode	:val="newval" :system='{platform:systemInfo.platform,devicePixelRatio:systemInfo.devicePixelRatio}' class="code" onval="true" usingComponents="true"  size="328" loadMake=ture background="#ffffff" ></tki-qrcode>
			<view class="avatar" style="background-color: #fff"></view>
			<image class="avatar" :src="item.avatar||userInfo.avatar"></image>
			<view class="userinfo flex center">
				<image class="logo" src="../static/tabbar/kanban.svg"></image>
				<view class="username">{{info.realName ?info.realName :info.nickName  }}</view>
			</view>
			<view class="workinfo"  v-if="item.jobTitle">{{item.jobTitle}} | {{item.jobYear}} {{item.degree ? '|' : ''}}  {{item.degree}}</view>
		    <view class="fanscard flex between " :style="{'top': item.jobTitle?  '780rpx': '722.52rpx	'}">
				<view class="like">
					<view class="fontweight flex center">{{item.fondedCount}}</view>
					<view class="fontweight fontcolor">点赞</view>
				</view>
				<!-- <view class="Collection">
					<view class="fontweight flex center">66</view>
					<view class=" fontweight fontcolor">收藏</view>
				</view> -->
				<view class="fans">
					<view class="fontweight flex center">{{info.fansCount}}</view>
					<view class="fontweight fontcolor">粉丝</view>
				</view>
				<view class="share">
					<view class="fontweight flex center">{{item.transpondCount}}</view>
					<view class="fontweight fontcolor">转发</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { mapState } from "vuex";
	export default {
		data() {
			return {
				item:'',      //总数据
				videoId:'',   //视频ID
				newval:'',   //二维码展示内容
				info:'',    //用户粉丝数量相关信息
			};
		},
		computed: {
			...mapState({
				  playingVideoData: function(state){        //视频模式下视频数据
					return state.video.playingVideoData;
				  },
          systemInfo: state => state.common.systemInfo  ,// 获取当前系统信息
				  userInfo: function(state){        //视频模式下视频数据
						return state.user.userInfo;
				  },
			}),
		},
		onShow(){
			this.QRcode()   //调用展示二维码
		},
		methods: {
			//二维码展示内容
			QRcode(){
				this.getData()
				const upid = uni.getStorageSync('userid')
				const videoId = this.videoId
				const upchannel = "weixin_qrcode"
				this.newval = 'https://wxapp.chinardr.net/public/qrcode001/?topVideoId=' + videoId + '&upid='+ upid + '&upchannel='+ upchannel
			},
			//获取数据
			getData(){
				const modelName =  uni.getStorageSync('modeltype')
				let item = null
				if (modelName == 'list') {
					item = uni.getStorageSync('listSharItem')
				}else {
					item = this.playingVideoData
				}
				this.videoId = item.videoId
        item.avatar = item.avatar || this.userInfo.avatar;
				this.item = item
				const personid = item.userid || uni.getStorageSync('userid')
				//获取粉丝数量
				return this.$store.dispatch('user/get_personInfo', {
					personid
				}).then(res => {
					this.info = res
				})
			},
		},
	}
</script>

<style lang="scss">

	.main{

		height: 100vh;
		width: 100%;
		background-color: #034462;
		.image{
			position: relative;
			background-image: url('https://qiniu.chinardr.net/blank_1.png');
			background-size: 606.88rpx 1077.89rpx;
			width: 606.88rpx;
			height: 1077.89rpx;
		    margin: 54.34rpx auto;
			.desc{
				position: absolute;
				top: 97.82rpx;
				margin: 0 125rpx;
				width: 400.17rpx;
				font-size: 17px;
				text-align: center;
				font-weight: bold;
				overflow:hidden;
				white-space: nowrap;
				text-overflow: ellipsis;
			}
			.tip{
				color: #888888;
				font-size: 25.36rpx;
				position: absolute;
				top: 148.55rpx;
				margin: 0 108.2rpx;
				text-align: center;
				width: 416.66rpx;
				height: 36.23rpx;
			}
			.code{
			    position: absolute;
				top: 275.36rpx;
				left: 50%;
				margin-left: -25%;
			}
			.avatar{
				position: absolute;
				top: 397.52rpx;
				left: 274.52rpx;
				width: 87.75rpx;
				height: 87.75rpx;
			    border-radius: 18.11rpx;
			}
			.userinfo{
				position: absolute;
				top: 614.52rpx;
				left: 206.52rpx;
				.logo{
					height: 34.17rpx;
					width: 32.56rpx;
					margin-left: 27.17rpx;
				}
				.icon{
					height: 50.17rpx;
					width: 53.56rpx;
					margin-left: 19.92rpx;
				}
				.username{
					font-size: 17px;
					font-weight: bold;
					margin-left: 9.05rpx;
					width: 148.34rpx;
					overflow:hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				}
			}
			.workinfo{
				position: absolute;
				top: 722.52rpx;
				font-size: 17px;
				width: 100%;
				text-align: center;
			}
			.fanscard{
				width: 362.31rpx;
				position: absolute;
				top: 780.52rpx;
				margin: 0 137.18rpx;
				font-size: 14px;
				.fontcolor{
					color: #034462;
				}
				.fontweight{
					font-weight: bold;
				}
			}
		}
	}

</style>
