 /*
  * @Description: 技能列表页面（疑似废弃）
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view class="page-content">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="点亮技能"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<user-tabs :current="3"></user-tabs>
		<view class="middle-box">
			<loading class="loading-box" v-model="loading" v-if="loading === 'loading'"></loading>
			<skill-light-card :personid="personid" :skillLightList="dataList"  @toggleLight="toggleLight" :loading="loading"></skill-light-card>
			<view class="post-form" v-show="isLoginUser">
				<view class="title">添加技能</view>
				<view class="form-con">
					<view class="flex card">
						<view class="label">技能名称</view>
						<view class="info">
							<textarea v-model="skillName" placeholder="请填写技能名称" auto-height></textarea>
						</view>
					</view>
					<view class="submit-box">
						<bg-view>
							<button @tap="addSkill" :disabled="disabled">+ 添加</button>
						</bg-view>
					</view>
				</view>
			</view>


		</view>
		<user-bottom-bar />
	</view>
</template>
<script>
	import {mapState} from 'vuex';
	import {person_add_skill, person_get_skillList,person_toggleLight} from "@/api/person";
	export default {
		data() {
			return {
				loading:"more",
				personid:'',    //当前访问的用户ID
				dataList:[],        //技能列表
				disabled:false,      //控制能否点击添加按钮
				skillName:"",        //技能名称
			}
		},
		computed:{
			...mapState({
				userid: state => state.user.userid
			}),
			isLoginUser(){
				const personid = this.personid;
				const userid = uni.getStorageSync('userid');
				return personid == userid;
			}
		},
		methods: {
			//获取技能 列表
			getDataList() {
				this.loading = "loading";
				let personid = this.personid;
				return person_get_skillList({
					personid,
					}).then(res => {
				    if(res.list && res.list.length){
						this.dataList = res.list;
					}
					this.loading = "noMore";
				});
			},
			//添加技能
			addSkill(){
				let skillName = this.skillName;
				if(!skillName) {
					this.toast('技能名称不能为空');
					return false;
				}

        let skillLen = [...skillName].length;
        if(skillLen > 10){
         this.toast('技能名称过长');
         return false;
        }


				this.disabled = true;
				return person_add_skill({
					skillName
				}).then(res => {
					this.skillName = "";
					this.disabled = false;
					this.toast('添加成功');
					this.getDataList();
				});
			},
			//点了技能
			toggleLight(item){
				return person_toggleLight({
					skillid:item.skillid,
					skillName:item.skillName
				}).then(res => {
					if(res && res.lightedItem){
						item.amount = res.lightedItem.amount;
						item.lighted = res.lightedItem.lighted;
						item.userList = res.lightedItem.userList;
					}
				});
			}
		},
		onLoad(options) {
			this.personid = options.personid;
			this.getDataList();
		},
		//下拉刷新
		onPullDownRefresh: function() {
			this.dataList = [];
			this.getDataList().then(() => {
				//uni.stopPullDownRefresh();
			  }
			);
			uni.stopPullDownRefresh();
		}
	}
</script>

<style lang="scss" scoped>
	.page-content{
		min-height: 100vh;
		background-color: #f1f1f1;
		.middle-box{
		width: 688.4rpx;
		margin: 126.81rpx auto;
		.loading-box {
			height: 80vh;
			display: block;
		}
		.post-form {
			.title {
				line-height: 45.28rpx;
				font-size:23.55rpx;
				font-weight: 600;
				padding: 18.11rpx 0;
				color:#5a5a5a;
			}

			.form-con {
				width: 688.4rpx;
				height: auto;
				box-sizing: border-box;
				padding: 36.23rpx 50.72rpx 36.23rpx;
				border-radius: 9.05rpx;
				background-color: #ffffff;


				.card {
					padding: 27.17rpx 0;
					border-bottom: 1px solid #ececec;
				}

				.label {
					width: 197.46rpx;
					font-size: 23.55rpx;
					line-height: 32.6rpx;
					font-weight: 600;
					color: #000;
				}

				.info {
					width: 391.3rpx;
					textarea {
						width: 100%;
						line-height: 32.6rpx;
						font-size: 23.55rpx;
					}
				}
			}



			.submit-box {
				width: 326.08rpx;
				margin: 83.33rpx auto 0;
				border-radius: 36.23rpx;
				overflow: hidden;

				button {
					line-height: 72.46rpx;
					font-size: 28.98rpx;

				}
			}
		}

		}





	}
</style>
