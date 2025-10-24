<template>
	<!-- 职位展示卡片 -->
	<view class="job-info" v-if="status">
		<view class="job-card">
			<p style="margin: 0 0 4px 0;">投递的职位</p>
			<view class="info-card">
				<view style="width: 100%;height: 30px;">
					<text style="float:left;font-size: 14px;">{{jobInfo.title}}</text>
					<text style="float:right;color:rgb(81, 219, 234);font-size: 13px;">薪资范围:{{jobInfo.salary}}</text>
				</view>
				<view style="width: 100%;height: 30px;">
					<text class="info-item" style="float:left;font-size: 13px;">{{jobInfo.education}}</text>
					<text class="info-item" style="float:left;font-size: 13px;">{{jobInfo.city}}</text>
					<text class="info-item" style="float:left;font-size: 13px;">{{jobInfo.year}}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		watch
	} from "vue";
	export default {
		name: "jobMessage",
		data() {
			return {
				status: false,
				jobInfo: {}
			};
		},
		props: {
			job: {
				type: Object,
				default: () => {}
			}
		},
		watch: {
			job: {
				handler: function(newVal) {
					if (newVal.type === "TIMTextElem")
					{
						console.log("文本消息");
						if (newVal.payload.text.indexOf("//职位信息:") != -1) {
							this.status = true;
							this.analysisJobJsonString(newVal.payload.text.slice(7));
						}
					}
						
				},
				immediate: true,
				deep: true
			},
		},
		methods: {
			analysisJobJsonString(string) {
				this.jobInfo = JSON.parse(string);
				console.log("职位信息:", this.jobInfo)
			}
		}
	}
</script>

<style lang="scss">
	/* 职位展示 */
	.job-info {
		box-sizing: border-box;
		width: 100%;
		height: 150px;
		padding: 16px;
	}

	.job-card {
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		width: 100%;
		height: 100%;
		padding: 8px 16px;
		border-radius: 12px;
		background-color: rgb(242, 242, 242);
	}

	.info-card {
		box-sizing: border-box;
		width: 100%;
		flex: 1;
		padding: 8px;
		border-radius: 12px;
		background-color: rgb(255, 255, 255);
	}

	.info-item {
		padding: 4px 8px;
		margin: 0 16px 0 0;
		border-radius: 12px;
		background-color: rgb(242, 242, 242);
	}
</style>
