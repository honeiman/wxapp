/*
 * @Description: 	消息
 * @Version: 2.0.0
 * LYC
 */
<template>
	<view class="follow-message">
		<uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :status-bar="true" title="关注动态">
      <view slot="left">
        <uni-icons type="arrowleft" @tap="back" color="#ffffff" size="24"></uni-icons>
      </view>
		</uni-nav-bar>
		<loading v-model="loading" v-if="loading === 'loading'"></loading>
		<view class="message-content" v-if="lists.length" :style="{top: statusBarHeight}">
			<scroll-view scroll-y @scrolltolower="loadMore">
				<message-card @longpress="delMessage({notifyId: item._id})" :messageType="4"  v-for="(item,index) of lists" :key="index" :message="item"/>
			</scroll-view>
		</view>
		<no-message v-else :tips="tips"/>
	</view>
</template>

<script>
var statusBarHeight = 44 + uni.getSystemInfoSync().statusBarHeight + 'px'
import messageCard from './components/message-card/message-card.vue'
import noMessage from './components/no-message/no-message.vue'
import { applet_notify_get, applet_notify_del} from '@/api/message/index.js'
	export default {
		data() {
			return {
				statusBarHeight: statusBarHeight,
				loading: 'loading',
				lists: [],
				page: 0,
				haveNext: true,
				tips: "你关注的人还没有新的动态哦~",
        unreadCount:0,
        openIndex:0
			}
		},
    components: {
      messageCard,
      noMessage
    },
		methods: {
			getData(){
				if(this.haveNext) {
					applet_notify_get({type:4 ,page: ++this.page}).then(res=>{
            if(res.data.length) {
              res.data.map(item => {
                if(!item.isRead && this.unreadCount) {
                  item.isRead = true
                  this.unreadCount--
                }
              })
            }
						this.lists = [...this.lists, ...res.data]
						this.haveNext = res.haveNext
						this.loading = 'more'
					})
				}
			},
			//删除收到的消息
			delMessage(params) {
				uni.showActionSheet({
					itemList:['删除消息'],
					success: (e) => {
						applet_notify_del(params).then(res => {
							this.lists = this.lists.filter(item => item._id != params.notifyId)
						})
					},
					fail: (err) => {
						console.log(err)
					}
				})
			},
			loadMore(){
				this.getData()
			}
		},
		mounted(){
			this.getData()
		},
    onLoad(options) {
      if(options && options.unreadCount) {
        this.unreadCount = options.unreadCount
        this.openIndex = options.index
      }
    },
    onUnload() {
      uni.$emit('updataTabs',{
        _id:4,
        count:this.unreadCount,
        index:this.openIndex
      })
    }
	}
</script>

<style lang="scss">
	.follow-message {
    position: fixed;
    bottom: 0;
    top: 0;
		background-color: #EFEFEF;
		.message-content {
			position: absolute;
			bottom: 0;
			width: 100%;
			background-color: #fff;
			scroll-view {
				height: 100%;
				box-sizing: border-box;
		    padding-bottom: 20rpx;
			}
		}
	}
</style>
