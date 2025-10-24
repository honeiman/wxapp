/*
 * @Description: 	消息
 * @Version: 2.0.0
 * LYC
 */
<template>
  <view class="search-message">
    <uni-nav-bar
      class="nav-bar-top"
      color="#ffffff"
      :fixed="true"
      :border="false"
      :status-bar="true"
      titleAlign="left"
      title="搜素"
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
    <view class="message-content">
      <scroll-view scroll-y>
      <view class="search-ipt flex between">
        <view class="search-out flex center-v">
          <color-view class="icon flex center" @tap="confirm">
            <i class="iconfont icon-sousuodianjihou" size="16"></i>
          </color-view>
          <input
            class="flex-1"
            type="text"
            confirm-type="search"
            :adjust-position="false"
            v-model="params.keyWord"
            @confirm="confirm"
            placeholder="搜索聊天内容"
            :focus="focus"
          />
          <i
            class="iconfont icon-danchuhou"
            v-if="params.keyWord"
            @tap="clear"
          ></i>
        </view>
        <text class="cancel flex center-v" @tap="tapSearch">搜索</text>
      </view>
      <view v-if="isToSearch && loading == 'more'">
        <!-- 历史搜索 start -->
        <view
          class="history-search"
          v-if="historyList.length"
        >
          <view class="title flex between">
          	<text>历史搜索</text>
            <uni-icons
              type="close"
              color="#9b9b9b"
              size="30"
              @tap="emptyhistory"
            ></uni-icons>
          </view>
          <view class="list">
            <view
              class="historyTag flex center"
              v-for="(item, idx) in historyList"
              :key="idx"
            >
              <text @tap="tapSearch(item.keyword)" class="text-ellipsis">{{
                item.keyword
              }}</text>
              <icon
                type="clear"
                size="15"
                color="#9b9b9b"
                @tap="deletehistory(item._id)"
              />
              <!-- <uni-icons type="closeempty" color="#9b9b9b" size="20" @tap="deletehistory(item._id)"></uni-icons> -->
            </view>
          </view>
        </view>
      </view>
      <view v-if="list.length" class="search-list">
        <template v-if="listUser.length">
          <view class="list-title">用户</view>
          <view class="list-user">
            <view v-for="(item, index) of listUser" :key="index" class="chat-card user-card flex" :style="{ borderRadius : listUser.length == 1 ? '20rpx 20rpx 20rpx 20rpx' :''}">
              <view class="card-left">
                <view class="card-avatar">
                  <image
                    src="https://qiniu.chinardr.net/1feb17d8b17f84ba95064aaad29cecd4.jpg"
                    mode="scaleToFill"
                  />
                </view>
              </view>
              <view class="card-center flex-1">
                <view class="card-name">杨幂-简历小达人</view>
                <view class="card-position">HRD | 5年以上 | 本科</view>
              </view>
              <view class="card-right">
                <button>关注</button>
              </view>
            </view>
          </view>
        </template>
        <view class="list-title">聊天记录</view>
        <view class="list-chat">
          <view v-for="(item, index) of list" :key="index" class="chat-card flex" :style="{ borderRadius : list.length == 1 ? '20rpx 20rpx 20rpx 20rpx' :''}">
            <view class="card-left">
              <view class="card-avatar">
                <image
                  src="https://qiniu.chinardr.net/1feb17d8b17f84ba95064aaad29cecd4.jpg"
                  mode="scaleToFill"
                />
              </view>
            </view>
            <view class="card-center flex-1">
              <view class="card-name">杨幂-简历小达人</view>
              <view class="card-position">HRD | 5年以上 | 本科</view>
              <view class="card-content text-ellipsis">您好我看了您的简历想约您谈一谈</view>
            </view>
            <view class="card-right">09-10</view>
          </view>
        </view>
      </view>
      <view v-if="isNoData && !list.length" class="no-data text-center">
        没有搜索到“{{params.keyWord}}”的相关内容
      </view>
    </scroll-view>  
    </view>
    <uni-popup ref="popup" type="dialog">
      <uni-popup-dialog type="input" title="⚠️ 注意" content="是否清空历史搜索 ？" :duration="0" :before-close="true" @close="no" @confirm="yes">
      </uni-popup-dialog>
    </uni-popup>
  </view>
</template>

<script>
import {
  get_elsearch_index,
  applet_elsearch_list,
  empty_search_history,
  delete_search_history
} from '@/api/search/index.js'
export default {
  data() {
    return {
			loading: 'more',
      params: {  // 请求分页参数
        currentPage: 1,
        pageSize: 10,
        keyWord: ""
      },
      isNoData: false, //是否没信息
      isToSearch: true, //是否正在搜索
      listUser: [],
			list:[], //搜索的列表
			historyList: [] //搜索的历史列表
    }
  },
  methods: {
    tapSearch(keyword){
      if(this.params.keyWord == "") {
        return
      }
      this.isToSearch = false
      this.loading = 'loading'
      setTimeout(()=>{
        this.list = [
          {a: 1},
          {a: 1},
          {a: 1}
        ],
        this.listUser = [
          {a: 1}
        ],
        this.loading = 'more'
      },1500)
      //this.isNoData = true
    },
    //清除搜索关键字
    clear(){
      this.isToSearch = true
      this.isNoData = false
      this.params.keyWord = ''
      this.list = []
    },
		// 取消删除
    no() {
      this.$refs.popup.close()
    },
		// 确认删除
    yes() {
      this.searchTags.historyList = [],
				this.$refs.popup.close(),
				empty_search_history({}).then()
    },
		//清空搜索历史记录
    emptyhistory() {
      this.$refs.popup.open('center')
    },
		//获取搜索理似记录
    get_search_history() {
      return get_elsearch_index({}).then(res => {
        this.historyList = res.historyList.slice(0,8)
      })
    },
		// 根据_id删除历史搜索数据
    deletehistory(_id) {
      delete_search_history({ _id }).then(
				get_elsearch_index({}).then(res => {
					this.historyList = res.historyList
					this.historyList = this.historyList.slice(0,8)
				})
      )
    },
  },
	mounted(){
		this.get_search_history()
	},
}
</script>

<style lang="scss">
.search-message {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
	background-color: #EFEFEF;
  scroll-view {
    position: absolute;
    bottom: 0;
    top: 128rpx;
    width: 100%;
  }
  .message-content {
    height: 100%;
    .no-data {
      height: 100%;
      color: #9B9B9B;
    }
    .search-list {
      padding: 0 30rpx 34rpx;
      .list-title {
        padding: 24rpx 6rpx;
        font-size: 16px;
        color: #5A5A5A;
      }
      .list-user, .list-chat{
        .chat-card {
          &:first-child {
            border-radius: 20rpx 20rpx 0 0;
          }
          &:last-child{
            border-radius: 0 0 20rpx 20rpx;
          }
        }
      }
      .chat-card {
        padding: 36rpx 26rpx;
        background-color: #fff;
        height: 140rpx;
        &:nth-child(n+2) {
          border-top: 2rpx solid #ECECEC;
        }
        .card-left {
          width: 100rpx;
          .card-avatar {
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
        .card-center {
          padding-right: 30rpx;
          font-size: 12px;
          .card-name {
            color: #5A5A5A;
          }
          .card-position {
            padding: 6rpx 0;
            color: #000000;
          }
          .card-content {
            color: #666666;
            width: 374rpx;
          }
        }
        .card-right {
          color: #666666;
          width: 100rpx;
          font-size: 12px;
          button {
            border: 0;
            width: 108rpx;
            height: 46rpx;
            background-color: #034462;
            color: #fff;
            font-size: 12px;
            line-height: 46rpx;
          }
        }
      }
      .user-card {
        height: 100rpx;
      }
    }
    .search-ipt {
      padding: 17px 0 6rpx 30.79rpx;
      box-sizing: border-box;
      .search-out {
        width: 612.31rpx;
        box-sizing: border-box;
        height: 40px;
        border-radius: 18px;
        border: solid 1px #f1f1f1;
        background-color: #ffffff;
        padding: 0 12.68rpx;
        i {
          font-size: 24px !important;
        }
        .icon {
          height: 30px;

          i {
            line-height: 30px;
            font-size: 20px;
          }
        }
        input {
          line-height: 54.34rpx;
          font-size: 14px;
          color: #9b9b9b;
          margin-left: 18.11rpx;
        }
      }
      .cancel {
        color: #5a5a5a;
        font-size: 13px;
        line-height: 54.34rpx;
        padding: 0 28.98rpx;
      }
    }
    .history-search {
      padding: 0 30.79rpx 30px;
      .title {
        font-size: 18px;
        font-weight: 600;
        line-height: 45.28rpx;
        color: #000000;
        // margin-bottom: 32.6rpx;

        text {
          line-height: 25px;
          font-weight: 600;
        }
      }

      .tag-tit {
        text {
          font-size: 13px;
          line-height: 30.79rpx;
          color: #666666;
        }
      }

      .list {
        display: flex;
        padding-top: 40rpx;
        -webkit-flex-wrap: wrap;
        flex-wrap: wrap;
        height: 155rpx;
        overflow: hidden;
        .historyTag {
          margin-right: 9.05rpx;
          // align-items: center;
          height: 88rpx;
          max-width: 80%;
          overflow: hidden;
          icon {
            font-size: 50rpx;
            position: relative;
            top: -35rpx;
            right: 16rpx;
            line-height: 50rpx;
          }
        }
        text {
          height: 50rpx;
          padding: 0 32.6rpx;
          border-radius: 9.05rpx;
          line-height: 50rpx;
          background-color: #bbbabb;
          font-size: 13px;
          color: #ffffff;
          display: inline-block;
        }
      }
    }
  }
}
</style>
