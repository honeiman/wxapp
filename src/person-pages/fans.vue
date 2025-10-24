 /*
  * @Description: 粉丝列表
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view class="page-content">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="粉丝列表"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="middle-box">
			<loading class="loading-box" v-model="loading" v-if="loading === 'loading'"></loading>
			<fansList :personid="personid" :fansList="dataList" :loading="loading"></fansList>
		</view>
	</view>
</template>

<script>
	import {mapState} from 'vuex';
	import {person_get_fansList} from "@/api/person";
	import fansList from "./components/fans-list/fans-list.vue"
	export default {
		data() {
			return {
				personid:"",
				loading:"more",
				dataList:[],     //粉丝数据列表
				pageSize: 10,    //获取&更新所传值
				currentPage: 1,
				totalPage:1
			}
		},
		computed:{
			...mapState({
				userid: state => state.user.userid
			})
		},
    components:{
      fansList
    },
		methods: {
			//获取粉丝数据列表
			getDataList() {
				this.loading = "loading";
				let personid = this.personid;
				 return person_get_fansList({
					userid: personid,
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
			// 每次进入页面重新拉取userBottomBar组件的数据
			this.getDataList();
		},
		onShow(){
			this.$store.commit('components/update_toUserFlag', true)  //解开跳转次数限制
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
