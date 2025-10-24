<template>
  <view class="collect-list">
    <view class="search-ipt flex between">
      <view class="search-out flex center-v">
        <color-view class="icon flex center" @tap="tapSearch">
          <i class="iconfont icon-sousuodianjihou" size="16"></i>
        </color-view>
        <input class="flex-1" type="text" :focus="focus" confirm-type="search" :adjust-position="false" @confirm="tapSearch"
          placeholder="请输入搜索内容" maxlength="15" v-model="searchKey" />
        <i class="iconfont icon-danchuhou" @tap="clearSearch" v-if="searchKey"></i>
      </view>
      <!-- <text class="cancel flex center-v" @tap="searchForList">搜索</text> -->
    </view>
    <view class="multiple-tag text-right" v-show="selectType=='multiple'" @tap="changeSelectType(0)">取消多选</view>
    <template v-for="(n,idx) in list" v-if="list.length">
      <view class="list-item" :key="n._id" @tap="toDetail(n)">
        <view class="multiple-cover flex" v-show="selectType== 'multiple'" @tap.stop="radioChang(idx)"
          :style="{backgroundColor: n.checked ? 'rgba(95,92,92,0.3)' : 'rgba(0,0,0,0)'}">
          <!-- 多选蒙层 -->
          <label class="radio">
            <radio color="#034462" :value="n" :checked="n.checked" style="zoom: 0.8;" />
          </label>
        </view>
        <!-- 置顶标记 -->
        <view class="topFlag iconfont icon-zhiding1" v-if="n.isToped"></view>
        <view class="card flex">
          <view class="card-left flex">
            <view class="avatar">
              <image class="avatar-image" src="https://qiniu.chinardr.net/60347c5ad754736721e4c691_20220621102147.png"
                mode="aspectFill" v-if="n.objectType=='user_resume'"></image>
              <image class="avatar-image" :class="{circle:n.objectType=='enterprise_jd'}" v-else
                :src="n.objectCover || defaultAvatar" mode="aspectFill"></image>
              <!-- <view class="enterpriseName text-ellipsis">上海人大人</view> -->
            </view>
          </view>
          <view class="card-right">
            <view class="card-right-top flex between">
              <view class="right-top-content text-ellipsis">
                <view class="title text-ellipsis">{{n.objectTitle}}</view>
                <view class="auther">{{n.extData.objectUserInfo.realName||n.extData.objectUserInfo.nickName}}</view>
              </view>
              <view class="right-pannel" v-show="selectType == 'single'" @tap.stop="showMenu(n)">
                <uni-icons :type="n.isRedMark ? 'flag-filled':'flag'" color="red" size="20"></uni-icons>
                <uni-icons type="more-filled" size="20"></uni-icons>
              </view>
            </view>
            <view class="card-right-bottom">
              <!-- <image style="width: 100%;"
                src="https://qiniu.chinardr.net/60347c5ad754736721e4c691_20220718143804.jpg" mode="widthFix"></image> -->
              <view class="item-date">
                收藏时间：{{n.cTime| formatTime('YYYY-MM-DD')}}
              </view>
            </view>
          </view>
        </view>
      </view>
    </template>
    <view class="noData" v-if="!list.length" style="height: 70vh;">
      <no-data></no-data>
    </view>
  </view>
</template>

<script>
  import {
    set_favorite_cancelRedMark,
    set_favorite_redMark,
    set_favorite_cancelToped,
    set_favorite_toped,
    set_favorite_cancelCollect,
    check_favorite_available
  } from '@/api/common/index.js'
  export default {
    name: 'collectionList',
    data() {
      return {
        // 选择模式 multiple/single
        selectType: 'single',
        // 搜索关键词
        searchKey: '',
        // 焦点设置
        focus: false,
        // 默认头像
        defaultAvatar: 'https://qiniu.chinardr.net/60347c5ad754736721e4c691_20220629190610.jpg'
      };
    },
    props: {
      list: {
        type: Array,
        default: []
      },
      current: {
        type: Number,
        default: 0
      },
      ownerUserInfo: {
        type: Object,
        default: {}
      }
    },
    computed: {
      // noDataTitle() {
      //   if(this.searchKey && !this.focus) {
      //     return `暂无与${this.searchKey}相关的内容哦〜`
      //   }
      //   return '暂无数据'
      // }
    },
    watch: {
      current(value, old) {
        this.changeSelectType(0)
      }
    },
    methods: {
      // 展示操作菜单
      showMenu(data) {
        let itemArr = [data.isRedMark ? '取消标记' : '标记', data.isToped ? '取消置顶' : '置顶', '取消收藏', '多选']
        uni.showActionSheet({
          itemList: itemArr,
          success: (e) => {
           //console.log(e.tapIndex);
            if (e.tapIndex == 0) {
              this.setMark(data)
            } else if (e.tapIndex == 1) {
              this.setTop(data)
            } else if (e.tapIndex == 2) {
              this.setCollection(data)
            } else {
              this.changeSelectType(1)
            }
          }
        })
      },
      // 设置标记
      setMark(data) {
        if (data.isRedMark) {
          return set_favorite_cancelRedMark({
            favoriteId: data._id
          }).then(res => {
            data.isRedMark = false
            this.$emit('updateList', {
              updateItem: data,
              type: 'update'
            })
          })
        } else {
          return set_favorite_redMark({
            favoriteId: data._id
          }).then(res => {
            data.isRedMark = true
            this.$emit('updateList', {
              updateItem: data,
              type: 'update'
            })
          })
        }
        // console.log("标记");
      },
      // 设置置顶
      setTop(data) {
        if (data.isToped) {
          return set_favorite_cancelToped({
            favoriteId: data._id
          }).then(res => {
            data.isToped = false
            this.$emit('updateList', {
              updateItem: data,
              type: 'update'
            })
          })
        } else {
          return set_favorite_toped({
            favoriteId: data._id
          }).then(res => {
            data.isToped = true
            this.$emit('updateList', {
              updateItem: data,
              type: 'update'
            })
          })
        }
       //console.log('置顶');
      },
      // 设置收藏
      setCollection(data) {
        return set_favorite_cancelCollect({
          favoriteId: data._id
        }).then(res => {
          if (data.objectType == 'video_short') {
            this.$store.commit('video/update_list_collect_byId', {
              id: this.ownerUserInfo.userid,
              videoId: data.objectUrl,
              isFavorited: false
            });
          }
          // 简历数据同步
          if (data.objectType == 'user_resume') {
            this.$store.commit('common/setCollectForResume', data)
          }
          // 取消留言板收藏刷新留言板数据
          if (data.objectType == 'bbs_message') {
            this.$store.state.common.bbsUpdateFlag = {
              isChanged:true,
              bbsOwner:data.userid,
              type:''
            }
          }
          this.$emit('updateList', {
            updateItem: data,
            type: 'del'
          })
        })
        // console.log("收藏");
      },
      // 选中项更改
      radioChang(idx) {
        this.$emit('radioChange', {
          idx
        })
      },
      // 跳转详情
      toDetail(item) {
        switch (item.objectType) {
          case 'video_short':
            this.checkAvailable(item).then(res => {
              if(res.isEnterpriseFounder) {
                uni.navigateTo({
                  url: `/company-pages/business-mainpage?enterpriseId=${res.enterpriseId}&mainTopVideoId=${res.videoId}`
                })
              }else {
                uni.navigateTo({
                  url: `/person-pages/user?personid=${res.userid}&mainTopVideoId=${res.videoid ? res.videoid : '' }`
                })
              }

            }).catch(err => {
              return
            })
            break;
          case 'enterprise_jd':
            this.checkAvailable(item).then(res => {
              if (item.extData && item.extData.source == "reptile") {
                uni.navigateTo({
                  url: `/me-pages/jobDetail?id=${res._id}`
                })
              } else {
                uni.navigateTo({
                  url: `/pages/enterprise/jd?enterpriseJdId=${res._id}`
                })
              }

            }).catch(err => {
              return
            })
            break;
          case 'user_resume':
            this.checkAvailable(item).then(res => {
              this.downloadAndOpenDocument(res.resumeUrl)
            }).catch(err => {
              return
            })
            break;
          case 'bbs_message':
            this.checkAvailable(item).then(res => {
              uni.navigateTo({
                url: `/pages/user-bbs/post-details?msgId=${res._id}`,
                fail: (err) => {
                 //console.log(err);
                }
              })
            }).catch(err => {
              return
            })
            break;
          case 'circle_message':
            this.checkAvailable(item).then(res => {
              uni.navigateTo({
              	url:`/alumnus/monents-item?msgId=${res.messageId}`,
              })
            }).catch(err => {
              return
            })
            break;
          default:
           //console.log('err');
        }
      },
      // 检验是否可以打开详情
      checkAvailable(data) {
        return new Promise((resolve, reject) => {
          check_favorite_available({
            favoriteId: data._id
          }).then((res) => {
              resolve(res)
            },
            (err) => {
              reject(err)
            })
        })
      },
      // 更改当前模式 type：多选1 其他0
      changeSelectType(type) {
        if (!type) {
          this.selectType = 'single'
          this.$emit('multiChange', {
            id: 0
          })
        } else {
          this.selectType = 'multiple'
          this.$emit('multiChange', {
            id: 1
          })
        }
      },
      // 搜索列表
      tapSearch() {
       //console.log(this.searchKey);
        this.$emit('search', {
          key: this.searchKey
        })
      },
      // 取消搜索
      clearSearch() {
        this.focus = false
        uni.hideKeyboard();
        this.searchKey = ''
        this.$emit('search', {
          key: '',
          type: 'cancel'
        })
      }
    }
  }
</script>
<style lang="scss">
  .collect-list {
    padding-bottom: 36.23rpx;
  }

  .list-item {
    position: relative;
    background-color: #fff;
    padding: 18.11rpx;
    margin-top: 20.17rpx;

    .multiple-cover {
      position: absolute;
      width: 100%;
      height: 100%;
      top: 0;
      left: 0;
      bottom: 0;
      background-color: rgba(95, 92, 92, 0.3);
      flex-direction: row-reverse;
      box-sizing: border-box;
      padding: 18.11rpx;
    }
  }

  .search-ipt {
    padding: 17px 0 12.68rpx;
    box-sizing: border-box;

    .search-out {
      width: 100%;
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
      line-height: 60rpx;
      // padding: 0 20.98rpx;
      flex-wrap: nowrap;
    }
  }

  .multiple-tag {
    line-height: 50.34rpx;
    font-size: 14px;
    color: #034462;
  }

  .topFlag {
    position: absolute;
    left: 0;
    top: 0;
    color: #FFA108;
    font-size: 36.23rpx;
  }

  .card {
    height: 100%;

    .card-left {

      .avatar {
        .avatar-image {
          height: 137.68rpx;
          width: 137.68rpx;
          margin-right: 27.17rpx;
          border-radius: 14.49rpx;

          &.circle {
            border-radius: 50%;
          }
        }
      }

    }

    .card-right {
      width: 75%;
      .card-right-top {
        min-height: 100.68rpx;
        .right-top-content {
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          max-width: 80%;
          .title,
          .auther {
            display: block;
          }

          .auther {
            font-size: 13px;
            color: #999999;
            line-height: 50.57rpx;
          }

          &.resume {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }
        }
      }
      .card-right-bottom {
        overflow: hidden;
        .item-date {
          font-size: 13px;
          color: #999999;
        }
      }
    }
  }
</style>
