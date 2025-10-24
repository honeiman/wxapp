/*
 * @Description: 	消息
 * @Version: 2.0.0
 * LYC
 */
<template>
  <view class="received-likes">
    <uni-nav-bar
      class="nav-bar-top"
      color="#ffffff"
      :fixed="true"
      :border="false"
      :status-bar="true"
      title="系统通知"
    >
      <view slot="left">
        <uni-icons
          type="arrowleft"
          @tap="back"
          color="#ffffff"
          size="24"
        ></uni-icons>
      </view>
    </uni-nav-bar>
    <loading v-model="loading" v-if="loading === 'loading'"></loading>
    <view class="activity-content" v-if="lists.length" :style="{top: statusBarHeight}">
      <scroll-view scroll-y @scrolltolower="loadMore">
        <view
          class="activity-item"
          @tap="toLearnDetail"
          v-for="(item, index) in lists"
          :key="index"
        >
          <view class="activity-title flex between">
            <view class="text-ellipsis"
              >{{item.msg.title}}</view
            >
            <view>{{item.ctime  | getDateDiff}}</view>
          </view>
          <view class="activity-time"
            >{{item.msg.content}}</view
          >
        </view>
      </scroll-view>
    </view>
    <no-message v-else :tips="tips"/>
  </view>
</template>

<script>
var statusBarHeight = 44 + uni.getSystemInfoSync().statusBarHeight + 'px'
import noMessage from './components/no-message/no-message.vue'
import { applet_notify_get } from '@/api/message/index.js'
export default {
  data() {
    return { 
      statusBarHeight: statusBarHeight,
      loading: 'loading',
      lists: [],
      page: 0,
      haveNext: true,
      tips: "还没有收到新的系统通知~"
    }
  },
  components: {
    noMessage
  },
  methods: {
    getData() {
      if (this.haveNext) {
        applet_notify_get({ type: 5, page: ++this.page }).then(res => {
          this.lists = [...this.lists, ...res.data]
          this.haveNext = res.haveNext
          this.loading = 'more'
        })
      }
    },
		toLearnDetail(){
			//console.log('detail')
		},
    loadMore() {
      this.getData()
    }
  },
  mounted() {
    this.getData()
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
        .activity-item {
          padding: 20rpx 10rpx 20rpx 64rpx;
          border-bottom: 2rpx solid #efefef;
          .activity-title {
            color: #231815;
            font-size: 15px;
            view {
              &:last-child {
                color: #999799; 
                font-size: 13px;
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
