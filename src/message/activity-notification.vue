/*
* @Description: 消息
* @Version: 2.0.0
* LYC
*/
<template>
  <view class="received-likes">
    <uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :status-bar="true" title="活动通知">
      <view slot="left">
        <uni-icons type="arrowleft" @tap="back" color="#ffffff" size="24"></uni-icons>
      </view>
    </uni-nav-bar>
    <loading v-model="loading" v-if="loading === 'loading'"></loading>
    <view class="activity-content" v-if="lists.length" :style="{top: statusBarHeight}">
      <scroll-view scroll-y @scrolltolower="loadMore">
        <view class="activity-item" @tap="toLearnDetail(item)" v-for="(item, index) in lists" :key="index">
          <view class="activity-title flex between">
            <view>{{item.msg.title}}</view>
            <view>
              <uni-icons type="arrowright" @tap="back" color="#CECFCF" size="20"></uni-icons>
            </view>
          </view>
          <view class="activity-time">{{item.msg.content}}</view>
        </view>
      </scroll-view>
    </view>
    <no-message v-else :tips="tips" />
  </view>
</template>

<script>
  var statusBarHeight = 44 + uni.getSystemInfoSync().statusBarHeight + 'px'
  import noMessage from './components/no-message/no-message.vue'
  import {
    applet_notify_get
  } from '@/api/message/index.js'
  import {
   get_actDetail
  } from '../api/common/index.js'
  export default {
    data() {
      return {
        statusBarHeight: statusBarHeight,
        loading: 'loading',
        lists: [],
        page: 0,
        haveNext: true,
        tips: "还没有收到新的活动通知~",
        unreadCount: 0,
        openIndex:0
      }
    },
    components: {
      noMessage
    },
    methods: {
      getData() {
        if (this.haveNext) {
          applet_notify_get({
            type: 6,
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
           //console.log(this.lists)
            this.haveNext = res.haveNext
            this.loading = 'more'
          })
        }
      },
      async toLearnDetail(item) {
       //console.log(item);
        if(item.additional.jump || !item.additional.id) {
          // console.log("tiaozhuan ");
          uni.navigateTo({
            url: `../me-pages/about?url=${encodeURIComponent(item.additional.url)}`
          })
        }else {

          this.actInfo= await get_actDetail({id:item.additional.id});

          if(this.actInfo.isFromNew){
            uni.navigateTo({
            	url: `/util_pages/activity-detail?actId=${item.additional.id}`,
              fail: (err) => {
               //console.log(err);
              }
            })
          }
          else{
            uni.navigateTo({
            	url: `/util_pages/marketing?id=${item.additional.id}`,
              fail: (err) => {
               //console.log(err);
              }
            })
          }

        }
        // console.log('detail')
      },
      loadMore() {
        this.getData()
      }
    },
    mounted() {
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
        _id:6,
        count:this.unreadCount,
        index:this.openIndex
      })
    }
  }
</script>

<style lang="scss">
  .received-likes {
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
        padding-bottom: 40rpx;
        background-color: #fff;

        .activity-item {
          padding: 20rpx 10rpx 20rpx 64rpx;
          border-bottom: 2rpx solid #efefef;

          .activity-title {
            color: #231815;
            font-size: 15px;

            view {
              &:first-child {
                width: 540rpx;
              }

              &:last-child {
                width: 50rpx;
              }
            }
          }

          .activity-time {
            margin-top: 16rpx;
            font-size: 13px;
            color: #999799;
          }
        }
      }
    }
  }
</style>
