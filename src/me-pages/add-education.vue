/**
 * @author 钟洋
 * @desc 新增教育经历
 * @since 1.0迭代
 * @date 2021/7/1
 */
<template>
	<view class="add-education">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="职业信息"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<loading class="loading-box flex center" v-model="loading" v-if="loading == 'loading'"></loading>
		<view class="title">
			<text>新增教育经历</text>
		</view>
		<view class="job-form flex column between">
			<view class="list">
				<view class="card flex between">
					<view class="flex center-v">
						<text class="label">院校</text>
					</view>
					<view class="check flex center-v">
						 <input class="value checked" v-model="university" placeholder="请填写学校名称" placeholder-class="placeholder" />
						 <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
					</view>
				</view>

	      <view class="card flex between">
					<view class="flex center-v">
						<text class="label">专业</text>
					</view>
					<view class="check flex center-v">
						 <input class="value checked" v-model="major" placeholder="请填写" placeholder-class="placeholder" />
						 <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
					</view>
				</view>

        <view class="card flex between">
        	<view class="flex center-v">
        		<text class="label">学历</text>
        	</view>
        	<view class="check flex center-v">
        		<picker @change="eduDegreeChange" :value="eduDegreeIdx" :range="eduDegreeList" range-key="name">
        			<text :class="[eduDegree ? 'checked' : '', 'value']">{{eduDegree ? eduDegree.name : "请选择" }}</text>
        			<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
        		</picker>
        	</view>
        </view>

        <view class="card flex between" style="border-bottom: none;">
        	<view class="flex center-v">
        		<text class="label">时间段</text>
        	</view>
        	<view class="check flex center-v">
        		<picker mode="date" fields="month" :value="startEduDate" :start="startDate" :end="endDate"
        			@change="changeDateHandle1">
        			<text
        				:class="[startEduDate ? 'checked' : '', 'value']">{{startEduDate ? startEduDate : "入学时间"}}</text>
        			<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
        		</picker>
        	</view>
        </view>

        <view class="card flex between">
        	<view class="flex center-v">
        		<text class="label"></text>
        	</view>
        	<view class="check flex center-v">
        		<picker mode="date" fields="month" :value="endEduDate" :start="startDate" :end="endDate"
        			@change="changeDateHandle2">
        			<text
        				:class="[endEduDate ? 'checked' : '', 'value']">{{endEduDate ? endEduDate : "毕业时间"}}</text>
        			<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
        		</picker>
        	</view>
        </view>



			</view>
		</view>
		<view class="btn">
			<bg-view class="btn-box">
				<button :loading="loadingBtn" :disabled="btnDisabled" @tap="toJobSeekInfo">保存</button>
			</bg-view>
		</view>
	</view>
</template>

<script>
	import {
		get_job_degree
	} from "@/api/common";

	export default {
		data() {
			return {
				university:"",
				// 专业
				major:"",
        startDate: "1949-10",
        endDate: (new Date().getFullYear() + '-' + (new Date().getMonth() + 1)),
        startEduDate:"",
        endEduDate:"",
				// 学历
				eduDegree: null,
				eduDegreeIdx: 0,
				eduDegreeList: [],
			}
		},
		computed: {
			onLoad(e) {
				this.loadData();
			},
			onPullDownRefresh() {
				uni.stopPullDownRefresh();
				this.loadData();
			}
		},
		methods: {
      changeDateHandle1(e) {
      	this.startEduDate = e.target.value;
        this.endEduDate = "";
      },
      changeDateHandle2(e) {
      	let endDate = e.target.value || "0";
        endDate = Number(endDate.replace(/-/g, ''));

        let startDate = this.startEduDate || "0";
        startDate = Number(startDate.replace(/-/g, ''));

        if(!startDate){
          this.toast('开始时间需要选择');
          return;
        }

        if(endDate < startDate){
          this.endEduDate = "";
          this.toast('结束时间小于开始时间');
          return;
        }

        this.endEduDate = e.target.value;
      },
			eduDegreeChange(v) {
				const {
					value
				} = v.detail;
				this.eduDegree = this.eduDegreeList[Number(value)];
			},
			loadData(){
				this.loading = 'loading';
				// 获取学历
				get_job_degree().then(res => {
					if(res){
						this.eduDegreeList = res;
					}
				}).finally(() => {
							this.loading = 'noMore';
				});
			},
			// 保存返回上一页
			toJobSeekInfo() {
        if(this.university){
          uni.$emit('eduInfo',{
            university:this.university || "",
            major:this.major || "",
            startEduDate:this.startEduDate || "",
            endEduDate:this.endEduDate || "",
            degree:this.eduDegree.name || "",
            degreeId:this.eduDegree.id || "",
          });
        }
				uni.navigateBack({
					url: './job-seek-info'
				})
			}
		}
	}
</script>

<style lang="scss" >
	.add-education {
		min-height: 100vh;
		padding-bottom: 90.57rpx;
		background-image: linear-gradient(to bottom, #f9f9f9, #f1f1f1);
		.loading-box {
			height: 80vh;
			margin-bottom:20vh;
			display: block;
		}
		/deep/.placeholder{
			line-height: 32.6rpx;
			font-size: 13px;
			color: #cfcfcf;
		}
		.visibility {
			visibility:hidden;
		}
		.title {
			display: flex;
			padding: 0 30.79rpx;
			margin-top: 54.34rpx;

			text {
				font-size: 18px;
				font-weight: 600;
				color: #000000;
				line-height: 45.28rpx;
			}
		}

		.job-form {
			box-sizing: border-box;
			width: 688.4rpx;
			margin: 28.98rpx 30.79rpx 0;
			padding: 36.23rpx 23.55rpx 0rpx;
			border-radius: 9.05rpx;
			box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
			background-color: #ffffff;

			.list {
				margin-bottom: 54.34rpx;

				.card {
					height: 83.33rpx;
					border-bottom: solid 1px #ececec;

					text,input {
						line-height: 32.6rpx;
						font-size: 13px;
						text-align: left;
					}
					.label {
						color: #000000;
						margin-left: 28.98rpx;
					}
					.value {
						color: #cfcfcf;
						display: inline-block;
						width: 55vw;
						&.checked {
							color: #333333;
						}
					}
					.phone {
						width: 108.69rpx;
						margin-right: 9.05rpx;
						font-size: 23.55rpx;
						z-index: 100;
					}
				}
			}
		}

		.btn {
			width: 471.01rpx;
			border-radius: 54.34rpx;
			overflow: hidden;
			margin: 54.34rpx auto;

			.btn-box {
				button {
					line-height: 72.46rpx;
					color: #fff;
					font-size: 16px;

				}
			}
		}

		.bg-view {
			view {
				padding: 0 18.11rpx;
				height: 100%;
				line-height: 25px;
				height: 25px;
				font-size: 12px;
			}
		}
	}
</style>
