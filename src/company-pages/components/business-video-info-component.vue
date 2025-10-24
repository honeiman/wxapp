 /*
  * @Description: 公司主页视频介绍页面组件
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view :class="[dataList.length ? '': 'flex', 'user-video-info-component']">
		<view class="middle-box">
			<!-- 列表模式播放视频 -->
			<video-work-list :videoWorkList="dataList" :loading="loading"></video-work-list>
			<loading v-model="loading" v-if="loading === 'loading'"></loading>
		</view>
	</view>
</template>

<script>
	import {mapState} from 'vuex';
	import {get_enterprise_introduce} from "@/api/enterprise";
	Component({

	});
	export default {
		data() {
			return {
				loading:"more",
				dataList:[],     //视频列表
				params: {
					pageSize: 10,    //每页数量
					currentPage: 1,  //加载第几页
					enterpriseId:''
				},
				loadStatus:'load'
			}
		},
		props: {
			//父级传值获取公司ID
			enterpriseId: {
				type: String,
			},
		},
		computed:{
			...mapState({
				//手机是否有额外高度  IOS专用
				statusBarHeight(state) {
					return state.common.systemInfo.statusBarHeight || 0;
				},
			})
		},
		mounted() {
			//更新关注
			uni.$on('workCardFollow', ({userid, isFollowed}) => {
				this.dataList.map( item => {
					if(item.userid == userid) {
						item.isFollowed = isFollowed
					}
				})
			})
			//删除评论更新数量
			uni.$on('delCommentforSearch', info =>{
				this.dataList.map( item => {
					if(item.videoId == info.videoId) {
						item.commentCount -= info.count
						this.$store.commit('components/update_title',`${item.commentCount} 条评论`)
					}
				})
			})
			uni.$on('updatacom', videoId => {
				this.dataList.map( item => {
					if(item.videoId == videoId) {
						item.commentCount++
						this.$store.commit('components/update_title',`${item.commentCount} 条评论`)
					}
				})
			})
			this.getData()
		},
		methods: {
			//获取视频列表
			getDataList() {
				let {params,enterpriseId} = this
				params.enterpriseId = enterpriseId
				if(this.loadStatus !== 'load') return
				this.loading = "loading";
				 return get_enterprise_introduce(params).then(res => {
            const {list} = res;
				    if(list && list.length){
              if(params.currentPage == 1) {
                 	this.dataList = [];
              }
              this.dataList.push(...list);
              //console.log(this.dataList)
              params.currentPage++
					}
          else {
						this.loadStatus = 'stop'
					}
				}).finally(() => {
					this.loading = "noMore";
				});
			},
			//视频格式化时间
			fixDate(list){
				list.forEach(item => {
					//let date = new Date(item.cTime);
					//fix ios bug
					let date = new Date(Date.parse(item.cTime.replace(/-/g, '/')));
					item.year = date.getFullYear();
					item.month = date.getMonth() + 1;
					item.day = date.getDate();
				});
			},
			// loadMore(){
			// 	if(this.loading === 'loading')return
			// 	this.getDataList()
			// },
			//判断是否有视频列表  然后调用获取视频列表
			getData(){
				this.getDataList();
			},
      reloadData(){
        this.params.currentPage = 1;
      	this.getDataList();
      }
		},
		// //列表加载完后停止加载
		// onPullDownRefresh: function() {
		// 	this.currentPage = 1;
		// 	this.dataList = [];
		// 	this.getDataList().then(() => {
		// 		uni.stopPullDownRefresh();
		// 	  }
		// 	);
		// },
		// //列表下拉加载
		// onReachBottom: function() {
		// 	this.getDataList();
		// }
	}
</script>

<style lang="scss">
	.user-video-info-component{
		min-height: 100%;
		position: relative;
		background-color: #f1f1f1;
		.middle-box{
			width: 100%;
		}
		.defaultjl{
			position: absolute;
			right: 20px;
			color: #fff;
			text-shadow: 0px 2rpx 3rpx #000000;
			font-size: 13px;
		}
	}
</style>