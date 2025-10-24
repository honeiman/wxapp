/*
 * @Description: 	消息
 * @Version: 2.0.0
 * LYC
 */
<template>
	<view class="received-comment">
		<uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :status-bar="true" title="评论回复">
      <view slot="left">
        <uni-icons type="arrowleft" @tap="back" color="#ffffff" size="24"></uni-icons>
      </view>
		</uni-nav-bar>
		<loading v-model="loading" v-if="loading === 'loading'"></loading>
		<view class="message-content" v-if="lists.length" :style="{top: statusBarHeight}">
			<scroll-view scroll-y @scrolltolower="loadMore">
				<message-card @longpress="delMessage({notifyId: item._id})" :messageType="2"  v-for="(item,index) of lists" :key="index" :message="item" @likeChange="likeChange" @handleComment="handleComment"/>
			</scroll-view>
		</view>
		<no-message v-else :tips="tips"/>
		<view v-show="inputFocus">
			<view :style = "{'width': '100%','position': 'fixed', 'top': statusBarHeight , 'bottom': keyboardHeight}"></view>
			<view
				class="to-talk flex between"
				:style = "{'bottom': keyboardHeight}">
				<input
					:disabled="disabled"
					:adjust-position="false"
					type='text'
					:focus="inputFocus"
					class="talk-input"
					@blur="closeInput"
					@keyboardheightchange="keyboardHeightChange"
					v-model="params.commentText"
					:placeholder="placeholder"
					confirm-type="send"
					@confirm="submit"
					/>
				<view class="talk-btn">
					<bg-view>
						<button @tap="submit">评论</button>
					</bg-view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import {
	applet_videoComment_createCommentReply
} from "@/api/video";
import messageCard from './components/message-card/message-card.vue'
import noMessage from './components/no-message/no-message.vue'
var statusBarHeight = 44 + uni.getSystemInfoSync().statusBarHeight + 'px'
import { applet_notify_get, applet_notify_del} from '@/api/message/index.js'
	export default {
		data() {
			return {
				inputFocus: false,
				id: '', //回复人的id
				videoId: '', //回复的视频id
				placeholder: "", //提示语
				disabled: false, //发表评论是否允许多次点击，禁用
				keyboardHeight:0, //弹出框高度
				rootCommentId:'', //回复评论的ID用于更新store
				params : {  //请求评论参数
					commentReplyFirId : "",
					commentReplySecId : "",
					commentText : "",
				},
				statusBarHeight: statusBarHeight, //顶部栏高度
				loading: 'loading', //加载状态
				lists: [], //展示的信息
				page: 0, //当前页输
				haveNext: true, //是否存在下一页
				tips: "还没有收到过评论回复哦~",
        unreadCount:0,
				openIndex:0
			}
		},
    components: {
      noMessage,
      messageCard
    },
		methods: {
			//键盘抬起事件
			keyboardHeightChange(e){
				this.keyboardHeight=e.detail.height + "px"
			},
			//关闭input框
			closeInput(){
				this.inputFocus = false
				this.keyboardHeight = 0
			},
			//提交评论回复
			submit(){
				  this.disabled = true
          applet_videoComment_createCommentReply(this.params).then(res => {
          	this.toast('回复评论成功');
          	this.params = {}
						// 更新当前评论的总条数
						this.$store.commit('video/update_talk_replayTotal', {
							videoId: this.videoId,
							id: this.id
						})
						// 追加到talklist
						this.$store.commit('video/update_child_talk', {
							rootCommentId: this.rootCommentId,
							data: res
						});
          }).finally(() => {
          	this.disabled = false
          })
			},
			//删除收到的评论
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
			//处理评论点击回复事件
			handleComment(message) {
				this.inputFocus = true   //聚焦input 触发键盘抬起事件 定位input框
				this.id = message.user.userid  //评论用户id用于更新store
				this.videoId = message.additional.topId //视频id 用于更新store
				this.placeholder = "回复 "+message.user.nick+ ":"  //回复的提示语
				if(message.additional.targetId == message.additional.topId) { //回复一级评论的状况
					this.params.commentReplyFirId = message.additional.selfId
				}else {  //回复二级评论的状况
					this.params.commentReplyFirId = message.additional.firId
					this.params.commentReplySecId = message.additional.selfId
				}
				this.rootCommentId = this.params.commentReplyFirId
			},
			//点赞事件
			likeChange(status){
				const {_id,isDigged} = status
				const replyItem = this.lists.find( item => item._id == _id)  //从回复项中找到并设置点赞状态
				replyItem.additional.lauded = isDigged
			},
			//获取页面信息
			getData(){
				if(this.haveNext) { //是否有下一页
					applet_notify_get({type:2 ,page: ++this.page}).then(res=>{
            if(res.data.length) {
              res.data.map(item => {
                if(!item.isRead && this.unreadCount) {
                  item.isRead = true
                  this.unreadCount--
                }
              })
            }
						this.lists = [...this.lists, ...res.data] //追加
						this.haveNext = res.haveNext //下一页的存在标志
						this.loading = 'more'
					})
				}
			},
			loadMore(){
				this.getData()
			},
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
        _id:2,
        count:this.unreadCount,
        index:this.openIndex
      })
    }
	}
</script>

<style lang="scss">
	.received-comment {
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
		    padding-bottom: 20rpx;
				box-sizing: border-box;
			}
		}
		.to-talk {
			position: fixed;
			bottom: 0;
			box-sizing: border-box;
			width: 100%;
			height: 55px;
			padding: 18.11rpx 47.1rpx;
			background-color: #f1f1f1;
			.talk-input {
				line-height: 30px;
				height: 30px;
				background: #fff;
				width: 100%;
				font-size: 12px;
				margin-right: 14.49rpx;
				padding: 0 30.79rpx;
			}

			.talk-btn {
				width: 108.69rpx;
				height: 30px;
				padding: 0;
				border-radius: 0;

				button {
					line-height: 30px;
					font-size: 12px;
					color: #fff;
					padding: 0;
					width: 100rpx;
				}
			}
		}
	}
</style>
