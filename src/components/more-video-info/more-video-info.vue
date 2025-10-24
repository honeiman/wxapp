<!-- 李松阳 首页视频模式切换按钮 -->
<template>
	<view class="more-video-info flex center" ref="moreVideoInfo">
		<!-- <i class="i" :class="[model == 'list'? 'iconfont icon-shipin2 flex center changeicon' : 'iconfont icon-liebiao flex center changeicon'] " @tap="toggleModel"></i> -->
    <switch :checked="model == 'swiper' ? true : false" style="transform: scale(0.7,0.7);" @change="change" />
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';


	export default {
		data() {
			return {
			  //意向职位列表
				intentionjoblist: [],
			}
		},
		computed: {
			...mapState({
				videoContext_talents: state => state.video.videoContext_talents,//人才列表
				videoContext_recruiter: state => state.video.videoContext_recruiter,//雇主列表
				videoContext_partner: state => state.video.videoContext_partner,//合伙人列表
				videoContext_attention: state => state.video.videoContext_attention,//关注列表
				videoContext_resume: state => state.video.videoContext_resume,//简历列表
				model: state => state.common.model.model//首页视频模式
			})
		},

		onShow() {
		},
		methods: {
      // change
      change(e) {
        // console.log(e);
        // debugger
        this.toggleModel()
      },
			toggleModel() {
				// uni.showLoading({
				// 	title: '加载中'
				// })
				this.$store.commit('common/setChangeModelStatus',true)
				const {
					// 关注
					videoContext_attention,
					// 推荐
					videoContext_resume,
					// 人才
					videoContext_talents,
					// 雇主
					videoContext_recruiter,
					// 合伙人
					videoContext_partner
				} = this;
				const playList = [videoContext_talents, videoContext_recruiter, videoContext_partner, videoContext_resume,
					videoContext_attention
				]
				// 如果model 是 swiper的时候 ,停止播放所有的视频
				if (this.model.model === 'swiper') {
					// 根据current 控制播放停止
					playList.forEach((item, idx) => {
						if (item) {
							item.stop()
							item.seek(0)
						}
					})
				}else {
				  //如果是列表模式则清除原来的列表数据
					this.$store.commit('video/clear_listData')
				}
				//切换首页视频的播放模式
				this.$store.dispatch('common/toggleListModel').then(res => {
					this.$emit('change', res)

				}).finally()

			}
		}
	}
</script>

<style lang="scss" scoped>
	.more-video-info {
		// height: 77.89rpx;
		// width: 72.46rpx;
		// background-color: #034462;
		// box-shadow: 0px 2px 4px 0px rgba(0, 0, 0, 0.5);
		// border-radius: 9.05rpx;
		opacity: 0.65;
        // .changeicon{
			// height: 38.04rpx;
			// width: 38.04rpx;
			// line-height: 38.04rpx;
		// }
		i {
			font-size: 24px;
			color: #fff;
		}
	}
</style>
