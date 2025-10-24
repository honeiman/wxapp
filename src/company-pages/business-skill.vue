<!-- /*
 * @Description: 公司添加技能
 * @Version: 1.0.0
 * songrufeng
 */ -->

<template>
	<view class="user-skill-light-component">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="点亮技能"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="middle-box">
			<view class="title"> 编辑技能 </view>
			<loading class="loading-box" v-model="loading" v-if="loading === 'loading'"></loading>
			<skill-light-card :skillLightList="dataList" @toggleLight="toggleLight" @todelete="todelete"
				:loading="loading"></skill-light-card>
			<view :class="[isMySelf ? '' : 'hei','no-data-page flex center']"
				v-if="dataList.length == 0 && loading == 'noMore'">
				<no-data title="暂无技能"></no-data>
			</view>
			<view class="post-form" v-show="isMySelf">
				<view class="title">添加技能</view>
				<view class="form-con">
					<view class="flex card center-v">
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
    <view class="function-desc">
      <view>使用说明</view>
      <p>&nbsp您可以添加您所拥有的各项技能。添加的技能可以被其他用户点亮，被点亮的技能代表着其他人认可用户本人的该项技能，技能被越多人点亮，
      意味着更多的人认可该技能。<p/>
    </view>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
	import {
		person_add_skill,         //增加技能
		person_get_skillList,     //获取技能
		person_toggleLight,       //点亮技能
		person_delete_skill        //删除技能
	} from "@/api/person";
	export default {
		data() {
			return {
				// 敏感词检测
				stop: true,
				// 控制loading显示
				loading: "more",
				personid: uni.getStorageSync('personid'),
				// 技能列表
				dataList: [],
				disabled: false, // 控制添加技能按钮
				skillName: ""  // 技能名字
			}
		},
		computed: {
			...mapState({
				role: (state) => state.user.role, // 用户当前角色
				userid: state => state.user.userid // 用户id
			}),
			isMySelf() {
				return this.personid === this.userid; //判断是否是本人
			},
			enterpriseId() {
				let id = this.getMyCardInfo().activeEnterpriseId ? this.getMyCardInfo().activeEnterpriseId : uni.getStorageSync('enterpriseId')
				//debugger
				return id
			}
		},
		onLoad() {
			// 加载页面时获取数据进行回显
			this.getDataList()
		},
		methods: {
			// 获取技能列表
			getDataList() {
				this.loading = "loading";
				let {enterpriseId} = this
				return person_get_skillList({
					enterpriseId
				}).then(res => {
					// if (res.list && res.list.length) {
					// 	this.dataList = res.list;
					// }
					this.dataList = res.list;
					this.loading = "noMore";
				});
			},
			// 添加技能
			async addSkill() {
        let skillName = this.skillName.trim();
				if (!skillName) {        //是否为空判断
					this.toast('技能名称不能为空');
					return false;
				}
        let skillLen = [...skillName].length;
        if(skillLen > 10){
         this.toast('技能名称过长');
         return false;
        }
        
        let repeat = this.dataList.some(item => {   //是否重复判断
        	return item.skillName == skillName
        })
        if (repeat) {
        	this.toast('技能名称不能重复');
        	return false;
        }
         
				await this.sensitiveDetection(skillName).then(res => {
					this.stop = res
				})
				if (!this.stop) {  // 敏感词检测不通过中断执行
					return false;
				}
			
				this.disabled = true;
				let {enterpriseId} = this
				return person_add_skill({
					skillName,
					enterpriseId
				}).then(res => {
					this.skillName = "";
					this.disabled = false;
					this.toast('添加成功');
					this.getDataList();
				});
			},
			// 点亮技能
			toggleLight(item) {
				uni.showLoading({
					title: '请稍后'
				})
				return person_toggleLight({
					skillid: item.skillid,
					skillName: item.skillName
				}).then(res => {
					if (res && res.lightedItem) {
						item.amount = res.lightedItem.amount;
						item.lighted = res.lightedItem.lighted;
						item.userList = res.lightedItem.userList;
					}
				}).finally(() => uni.hideLoading());
			},
			// 删除技能
			todelete(item) {
				const skillid = item.skillid
				return person_delete_skill({
					skillid
				}).then(res => {
					this.toast('删除成功');
					this.getDataList();
					this.$forceUpdate()
					//console.log(this.dataList)
				});
			},
			//获取技能列表
			getData(){
				if(this.dataList.length){
					return false
				}
				return this.getDataList();
			}
		},
		// 下拉刷新页面
		onPullDownRefresh: function() {
			this.dataList = [];
			this.getDataList()
			uni.stopPullDownRefresh();
		}
	}
</script>

<style lang="scss">
	.user-skill-light-component {
		background-color: #f1f1f1;
		min-height: 100vh;

		.no-data-page.hei {
			height: 60vh;
		}

		.middle-box {
			width: 688.4rpx;
			margin: 0 auto 0;
			padding: 18.11rpx 0 36.23rpx;
			box-sizing: border-box;

			.title {
				line-height: 45.28rpx;
				font-size: 18px;

				font-weight: bold;
				margin: 0 0 30.79rpx;
				padding-top: 41.66rpx;
			}

			.loading-box {
				height: 80vh;
				display: block;
			}

			.post-form {
				.title {
					line-height: 45.28rpx;
					font-size: 23.55rpx;
					font-weight: 600;
					padding: 18.11rpx 0;
					color: #5a5a5a;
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
    .function-desc{
      width: 688.4rpx;
      margin: 0 auto 0;
      font-size: 28rpx;
      color: dimgray;
      p{
        text-indent: 56rpx;
      }
    }
	}
</style>
