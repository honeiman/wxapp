 /*
  * @Description: 关注列表页面
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view class="page-content">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="关注列表"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="middle-box">
			<loading class="loading-box" v-model="loading" v-if="loading === 'loading'"></loading>
			<follow-list :personid="personid" :followList="dataList" :loading="loading"></follow-list>
		</view>
	</view>
</template>

<script>
	import {mapState} from 'vuex';
	import {person_get_followList} from "@/api/person";
	import followList from "./components/follow-list/follow-list.vue"
	export default {
		data() {
			return {
				personid:"",
				loading:"more",
				dataList:[],       //关注数据列表 传给子组件
				pageSize: 10,      //刷新or获取数据传值
				currentPage: 1,
				totalPage:1
			}
		},
		computed:{
			...mapState({
				userid: state => state.user.userid
			})
		},
    components: {
      followList
    },
		methods: {
				//获取关注数据列表
			getDataList() {
				this.loading = "loading";
				let personid = this.personid;
				 return person_get_followList({
					userid:  personid,
					isCardType:true,
					currentPage:this.currentPage,
					pageSize:this.pageSize,
					}).then(res => {
				    if(res.list && res.list.length){
						this.dataList = this.dataList.concat(res.list);
						this.currentPage = res.page.currentPage + 1;
						this.totalPage = res.page.totalPage;
					}
					
				}).finally(() => {
					this.loading = "noMore";
				});
			}
		},
		onLoad(options) {
			this.personid = options.personid;
			this.getDataList();
		},
		onShow(){   // 设置点击头像跳转主页
			this.$store.commit('components/update_toUserFlag', true)
		},
		//下拉刷新
		onPullDownRefresh: function() {
			this.currentPage = 1;
			this.dataList = [];
			this.getDataList().then(() => {
				//uni.stopPullDownRefresh();
			  }
			);
			uni.stopPullDownRefresh();
		},
		//上拉触底刷新
		onReachBottom: function() {
			this.getDataList();
		}
	}
</script>

<style lang="scss" scoped>
	.page-content{
		background-color: #f1f1f1;
		min-height: 100vh;
		padding-bottom: 80px;
		.middle-box{
			width: 688.4rpx;
			margin: 0 auto;
		}
		.loading-box {
			height: 80vh;
			display: block;
		}
		
	}
</style>
