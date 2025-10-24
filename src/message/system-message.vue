/*
* @Description: 消息
* @Version: 2.0.0
* LYC
*/
<template>
  <view class="system-message">
    <uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :status-bar="true" title="系统通知">
      <view slot="left">
        <uni-icons type="arrowleft" @tap="back" color="#ffffff" size="24"></uni-icons>
      </view>
    </uni-nav-bar>
    <view class="activity-content" :style="{top: statusBarHeight}">
      <scroll-view scroll-y @scrolltolower="loadMore">
        <!-- <message-card :messageType="5" v-for="(item,index) of SystemList" :key="index" :message="item"
          @tap="navToRelativeMessage({path: item.path, urlName: item.realName})" /> -->
        <view class="activity-item flex" @longpress="delMessage({notifyId: item._id})" v-for="(item, index) in lists"
          :key="index">
          <view class="activity-item-left flex" @tap="togoMainPage(item,0)">
            <view class="item-avatar">
              <image :src="item.user.avatar ? item.user.avatar : '/static/tabbar/kanban.svg'" mode="scaleToFill" />
            </view>
          </view>
          <view class="activity-item-center">
            <view class="activity-title flex between">
              <view style="max-width: 50vw;">{{item.msg.title}}</view>
              <view>{{item.ctime | getDateDiff}}</view>
            </view>
            <view class="activity-title enterprise" v-if="item.additional.fromUserInfo.isHr && !item.additional.fromUserInfo.isEnterprise" @tap="togoMainPage(item,1)">
              {{item.additional.fromUserInfo.enterpriseName}}
            </view>
            <view class="activity-time">{{item.msg.content}}</view>
            <view class="viewUser" v-if="item.additional.userid" @tap="navToUser({userid:item.additional.userid})">前往查看></view>
            <view class="viewUser" v-if="item.jumpUrl.length" @tap="navToUrl(item.jumpUrl[0])">前往查看></view>
          </view>
        </view>
      </scroll-view>
    </view>
	<uni-popup ref="popup" type="dialog">
		<uni-popup-dialog type="" title="AI版本已更新 是否升级?" content="升级将删除上一版本的记录，请注意保存" ContentColor="red" :duration="0" :before-close="true"
			@close="cancel" @confirm="confirm">
		</uni-popup-dialog>
	</uni-popup>
  </view>
</template>

<script>
  var statusBarHeight = 44 + uni.getSystemInfoSync().statusBarHeight + 'px'
  import {
    applet_notify_getLast,
    applet_notify_get,
    applet_notify_del
  } from '@/api/message/index.js'
  import{
	chatGPTv2_getUserEdition,
	chatGPTv2_setUserEdition
  } from '@/api/im/index.js'
  export default {
    data() {
      return {
        statusBarHeight: statusBarHeight,
        loading: 'loading',
        lists: [],
        page: 0,
        haveNext: true,
        SystemList: [
          // {
          //   realName: '系统通知',
          //   path: '/message/system-notification',
          //   content:'',
          //   ctime:'',
          //   count: 0
          // },
          {
            realName: '活动通知',
            path: '/message/activity-notification',
            content: '',
            ctime: '',
            count: 0
          }
        ],
        tips: "暂时没有新通知哦~",
        unreadCount:0,
        openIndex:0
      }
    },
    methods: {
      getData() {
        if (this.haveNext) {
          applet_notify_get({
            type: 5,
            page: ++this.page
          }).then(res => {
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
      //删除收到的评论
      delMessage(params) {
        uni.showActionSheet({
          itemList: ['删除消息'],
          success: (e) => {
            applet_notify_del(params).then(res => {
              this.lists = this.lists.filter(item => item._id != params.notifyId)
            })
          },
          fail: (e) => {
           //console.log(e)
          }
        })
      },
      // 跳转主页
      togoMainPage(item,type) {
        if(!item.additional?.fromUserInfo&&!item.user?.userid) return
        if(type) {
          // 跳转企业主页
          this.navToEnterprise(item.additional.fromUserInfo)
        }else {
          // 创建者跳转企业
          if(item.additional.fromUserInfo?.isEnterprise){
            this.navToEnterprise(item.additional.fromUserInfo)
          }else {
            let userid = item.user.userid || item.additional?.fromUserInfo.userid
            this.navToUser({userid})
          }
        }
      },
      // 跳转通知链接
      navToUrl(url) {
        // 处理路径错误
        if(url && url.length) {
          url = url.replaceAll(' ','')
        }
        if(url.indexOf('/') != 0) {
          url = '/'+url
        }
        if(/^\/tabBar\//.test(url)){
        	uni.switchTab({
        		url:url
        	});
        }else {
		  // 跳转AI会话页时需要判断用户当前的AI版本
		  if(url.indexOf('ChatGPT') != -1){
			  chatGPTv2_getUserEdition().then(res=>{
				  if(!res){
					  this.$refs.popup.open()
				  }else{
					  uni.navigateTo({
					    url,
					    fail: (err) => {
					      uni.showModal({
					        title:'提示',
					        content:"跳转失败，请前往“我的-推广”页面查看活动",
					        showCancel:false
					      })
					    }
					  })
				  }
			  })
		  }else{
			  uni.navigateTo({
			    url,
			    fail: (err) => {
			      uni.showModal({
			        title:'提示',
			        content:"跳转失败，请前往“我的-推广”页面查看活动",
			        showCancel:false
			      })
			    }
			  })
		  }
        }
      },
      loadMore() {
        this.getData()
      },
	  // 确定升级AI版本
	  confirm(){
	  	chatGPTv2_setUserEdition({
	  		userEdition: true
	  	}).then(res=>{
	  		this.$refs.popup.close()
	  		let url = `/message/ChatGPT/ChatGPT?conversationID=C2C633678018a37d20bcd415110&upgrade=true`;
	  		uni.navigateTo({
	  			url
	  		});
	  	})
	  },
	  // 拒绝升级AI版本
	  cancel(){
	  	// let that = this
	  	this.$refs.popup.close()
	  	// let url = `/message/ChatGPT/ChatGPT?conversationID=C2C633678018a37d20bcd415110&upgrade=false`;
	  	// uni.navigateTo({
	  	// 	url
	  	// });
	  }
    },
    onLoad(options) {
      this.getData()
      if(options && options.unreadCount) {
        this.unreadCount = options.unreadCount
        this.openIndex = options.index
      }
    },
    onUnload() {
      uni.$emit('updataTabs',{
        _id:5,
        count:this.unreadCount,
        index:this.openIndex
      })
    }
  }
</script>

<style lang="scss">
  .system-message {
    background-color: #efefef;
    position: fixed;
    bottom: 0;
    top: 0;

    .activity-content {
      position: absolute;
      bottom: 0;
      width: 100%;
      background-color: #fff;

      scroll-view {
        height: 100%;
        box-sizing: border-box;
        margin-bottom: 20rpx;

        .activity-item {
          min-height: 172rpx;
          // max-height: 500rpx;
          padding-bottom: 10rpx;
          border-bottom: 2rpx solid #efefef;

          .activity-item-left {
            width: 110rpx;
            padding-top: 52rpx;
            padding-left: 24rpx;

            .item-avatar {
              width: 80rpx;
              height: 80rpx;
              border-radius: 50%;
              background-color: #CCCCCC;
              font-size: 22px;
              margin-right: 27.17rpx;
              overflow: hidden;

              image {
                width: 100%;
                height: 100%;
              }
            }
          }

          .activity-item-center {
            padding-top: 26px;
          }

          .activity-title {
            color: #231815;
            font-size: 14px;

            view {
              &:last-child {
                color: #999799;
                font-size: 13px;
              }
            }
            &.enterprise {
              font-size: 12px;
              color: #034462;
              margin: 9.05rpx 0 20.36rpx;
            }
          }

          .activity-time {
            width: 584rpx;
            margin-top: 8rpx;
            font-size: 13px;
            color: #999799;
          }
          .viewUser {
            font-size: 13px;
            color: #225e9c;
          }
        }
      }
    }
  }
</style>
