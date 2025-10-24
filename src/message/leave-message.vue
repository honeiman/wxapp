/*
 * @Description: 	消息
 * @Version: 2.0.0
 * LYC
 */
<template>
	<view class="leave-message">
		<uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :status-bar="true" title="新的留言">
      <view slot="left">
        <uni-icons type="arrowleft" @tap="back" color="#ffffff" size="24"></uni-icons>
      </view>
		</uni-nav-bar>
		<view class="message-content" v-if="list.length">
			<scroll-view scroll-y>
				<message-card :messageType="3"  v-for="(item,index) of list" :key="index"/>
			</scroll-view>
		</view>
		<no-message v-else :tips="tips"/>
	</view>
</template>

<script>
  import messageCard from './components/message-card/message-card.vue'
  import noMessage from './components/no-message/no-message.vue'
	export default {
		data() {
			return {
				list: [
					{
						avatar: 'https://qiniu.chinardr.net/1feb17d8b17f84ba95064aaad29cecd4.jpg',
						userid: '123131412sad12',
						time: '昨天',
						realName: 'sa',
						myComment: '66666666',
					},
					{
						avatar: 'https://qiniu.chinardr.net/1feb17d8b17f84ba95064aaad29cecd4.jpg',
						userid: '123131412sad12',
						time: '昨天',
						realName: 'sa',
						myComment: '66666666',
					},
					{
						avatar: 'https://qiniu.chinardr.net/1feb17d8b17f84ba95064aaad29cecd4.jpg',
						userid: '123131412sad12',
						time: '昨天',
						realName: 'sa',
						myComment: '66666666',
					},
					{
						avatar: 'https://qiniu.chinardr.net/1feb17d8b17f84ba95064aaad29cecd4.jpg',
						userid: '123131412sad12',
						time: '昨天',
						realName: 'sa',
						myComment: '66666666',
					},
					{
						avatar: 'https://qiniu.chinardr.net/1feb17d8b17f84ba95064aaad29cecd4.jpg',
						userid: '123131412sad12',
						time: '昨天',
						realName: 'sa',
						myComment: '66666666',
					},
					{
						avatar: 'https://qiniu.chinardr.net/1feb17d8b17f84ba95064aaad29cecd4.jpg',
						userid: '123131412sad12',
						time: '昨天',
						realName: 'sa',
						myComment: '66666666',
					},
					{
						avatar: 'https://qiniu.chinardr.net/1feb17d8b17f84ba95064aaad29cecd4.jpg',
						userid: '123131412sad12',
						time: '昨天',
						realName: 'sa',
						myComment: '66666666',
					},
					{
						avatar: 'https://qiniu.chinardr.net/1feb17d8b17f84ba95064aaad29cecd4.jpg',
						userid: '123131412sad12',
						time: '昨天',
						realName: 'sa',
						myComment: '66666666',
					},
					{
						avatar: 'https://qiniu.chinardr.net/1feb17d8b17f84ba95064aaad29cecd4.jpg',
						userid: '123131412sad12',
						time: '昨天',
						realName: 'sa',
						myComment: '66666666',
					},
					{
						avatar: 'https://qiniu.chinardr.net/1feb17d8b17f84ba95064aaad29cecd4.jpg',
						userid: '123131412sad12',
						time: '昨天',
						realName: 'sa',
						myComment: '很强啊',
					},
					{
						avatar: 'https://qiniu.chinardr.net/1feb17d8b17f84ba95064aaad29cecd4.jpg',
						userid: '123131412sad12',
						time: '昨天',
						realName: 'sa',
						myComment: 'NB',
					}
				],
				tips: "暂时没有人给你留言哦~"
			}
		},
    components: {
      messageCard,
      noMessage
    },
		methods: {
			
		}
	}
</script>

<style lang="scss">
	.leave-message {
    position: fixed;
    bottom: 0;
    top: 0;
		background-color: #EFEFEF;
		.message-content {
			height: 100%;
			scroll-view {
				position: absolute;
				bottom: 0;
				top: 128rpx;
				width: 100%;
			}
		}
	}
</style>
