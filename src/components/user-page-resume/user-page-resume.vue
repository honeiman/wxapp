/*
* @Description: 个人主页我的简历组件
* @Version: 1.0.0
* QWJ
*/
<template>
	<view class="user-page-resume">
		<view class="resume-tabs">
			<view :class="[
          rtCurrent === 1 ? 'resume-tabs-active' : '',
          'resume-tabs-item',
        ]" @tap="changeResumeTab(1)">
				传统简历
			</view>
			<view :class="[
          rtCurrent === 2 ? 'resume-tabs-active' : '',
          'resume-tabs-item',
        ]" @tap="changeResumeTab(2)">
				视频简历
			</view>
		</view>
		<view v-show="whichDisPlay === 1 ? true : false">
			<user-page-default-resume ref="ref1" :personid="personid"></user-page-default-resume>
		</view>
		<view v-show="whichDisPlay === 2 ? true : false">
			<user-page-component :usercurrent="rtCurrent" ref="ref2" :personid="personid"></user-page-component>
		</view>
	</view>
</template>
<script>
	import {
		mapState
	} from "vuex";
	export default {
		data() {
			return {
				// 当前所在的tab页
				rtCurrent: 1,
				// 简历模式（传统简历为1，视频简历为2）
				whichDisPlay: 1,
			};
		},
		props: {
			personid: {   //被查看人
				type: String,
			},
		},
		methods: {
			// 切换简历模式
			changeResumeTab(current) {
				if (this.whichDisPlay !== current) {
					if(current == 1) {
						const videoResumeComponents = this.$refs.ref2
						if(videoResumeComponents) {
							videoResumeComponents.showVideo = null
						}
					}
					this.rtCurrent = current;
					this.whichDisPlay = current;
					this.$emit('changeResumeTab',current)
				}
			},
			// 根据当前下标加载对应数据
			loadMore(current) {
				this.$refs["ref" + current].loadMore ?
					this.$refs["ref" + current].loadMore() :
					"";
			},
		},
		computed: {
			...mapState({
				topbarList: (state) => state.user.topbarList, // topbar列表
				roleColor: (state) => state.common.roleColor, // 角色颜色
				iostabbarHeight: (state) => state.common.iostabbarHeight, // ios tabbar高度
				statusBarHeight(state) {
					return state.common.systemInfo.statusBarHeight || 0; // 状态栏高度
				},
				userInfo: (state) => state.user.userInfo, // 用户信息
				role: (state) => state.user.role, // 用户角色
				playingVideoData: (state) => state.video.playingVideoData, // 正在播放视频数据
			}),
		},
	};
</script>
<style lang='scss'>
	.user-page-resume{
		background-color:#f1f1f1;
		min-height: 100%;
	}
	.resume-tabs {
		background-color: #fff;
		z-index: 1000;
		padding-top: 1vh;
		font-size: 34rpx;
		font-weight: 600;
		width: 100vw;
		height: 58rpx;
		display: flex;
		justify-content: center;
		text-align: center;
	}

	.resume-tabs-active {
		color: #034462;
	}

	.resume-tabs-item {
		width: 30vw;
	}
</style>
