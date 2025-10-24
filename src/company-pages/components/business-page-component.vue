 /*
  * @Description: 公司主页视频播放组件
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view class="user-page">
		<view class="swiper-item-out">
			<video-work-list :videoWorkList="videoList" v-if="videoList.length" :loading="loading" :isEnterpriseAdmin="isEnterpriseAdmin"></video-work-list>
			<loading v-model="loading" v-if="loading === 'loading'"></loading>
			<no-data v-if="!videoList.length"></no-data>
		</view>
	</view>
</template>

<script>
	import {get_enterprise_videoList} from '@/api/enterprise'
	import {mapState} from 'vuex';
	Component({

	});
	export default {
		data(){
			return {
				current:0,
				params: {       //公司主页列表刷新需要数据  暂未使用
					currentPage: 1,
					pageSize: 6,
					enterpriseId:''
				},
				loading:'more',
				videoList:[],
				loadstatus:'load'
			}
		},
		//获取公司ID
		props: {
			enterpriseId: {
				type: String,
			},
      enterpriseFounderUserId: {
				type: String,
			},
      businessTopVideoId: {
        type:String
      },
      isEnterpriseAdmin: {
       type:Boolean,
       default:false
      },
		},
		computed:{
			...mapState({
				iostabbarHeight:state => state.common.iostabbarHeight,
			}),
      isLoginUser(){
      	const personid = this.enterpriseFounderUserId;
      	const userid = uni.getStorageSync('userid');
      	return personid == userid;
      },
		},
		mounted(){
			//更新关注
			uni.$on('workCardFollow', ({userid, isFollowed}) => {
				this.videoList.map( item => {
					if(item.userid == userid) {
						item.isFollowed = isFollowed
					}
				})
			})
			//删除评论更新数量
			uni.$on('delCommentforSearch', info =>{
				this.videoList.map( item => {
					if(item.videoId == info.videoId) {
						item.commentCount -= info.count
						this.$store.commit('components/update_title',`${item.commentCount} 条评论`)
					}
				})
			})
			//更新评论
			uni.$on('updatacom', videoId => {
				this.videoList.map( item => {
					if(item.videoId == videoId) {
						item.commentCount++
						this.$store.commit('components/update_title',`${item.commentCount} 条评论`)
					}
				})
			})
			this.getData()
		},
		methods:{
      //获取视频数据
			getPageData(){
				const {params} = this
				params.enterpriseId = this.enterpriseId
        if(params.currentPage == 1) {
          params.mainTopVideoId = this.businessTopVideoId
        }
				if(this.loadstatus !== 'load') return
		      //调用接口传公司ID获取公司列表  但是目前无专用接口  所以还要改
					this.loading = true
          get_enterprise_videoList(params).then(res =>  {
					const {list} = res
					list.forEach(item => {
						item.type = 1
						item.lightSkill = []
					})
					if(list.length){
            if(params.currentPage == 1) {
               	this.videoList = [];
            }
						this.videoList.push(...list)
						params.currentPage++
            delete params.mainTopVideoId
					}else {
						this.loadstatus = 'stop'
					}
					this.loding = false
				})
			},
			//滑动改变视频
			// changeVideo(e){
			// 	if(e.detail.current === 2){
			// 		++this.params.currentPage;
			// 		this.getPageData()
			// 	}
			// },
			//获取视频列表
			getData(){
				this.getPageData()
			},
      reloadData(){
        this.params.currentPage = 1;
        this.loadstatus = 'load'
      	this.getPageData();
      }
		},
	}
</script>

<style lang="scss">
	.user-page {
		height: 100%;
		.swiper-item-out {
			height: 100%;
		}
	}
</style>
