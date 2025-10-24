<!-- 课程列表页面 -->
<template>
  <view class="active">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="课程列表" @clickLeft="goBack()"
      color="#ffffff" :border="false" :status-bar="true" />

    <!-- 活动推广 -->
    <view class="content">
      <view class="" style="margin-top: 36.23rpx;background-color: #FFFFFF; border-radius: 9.05rpx;">
        <view class="list-title flex center-v" style="padding-left: 23.55rpx;padding-top: 16.23rpx;">
          <view class=""
            style="width: 7.24rpx;height: 36.23rpx; border-radius: 5.43rpx;background-color: #62A1D7;margin-right: 18.11rpx;">
          </view>
          课程推荐
        </view>

        <view class="activity-box" v-for="(item,index) in activity">
          <view class="activity-title flex between center-v">
            <view class="title text-ellipsis">
              {{item.courseName}}
            </view>
            <button type="default" :data-item='item' @tap.stop="doShowShareBox(item)">
              <!-- <image :src="getStaticIconPath('icon-zhuanfa1.png')" mode="" class="_inco"></image> -->
              <text class="iconfont icon-zhuanfa" style="display: block;"></text>
            </button>
          </view>

          <view class="activity-detail" @tap.stop="toactivity(item)">
            <view class="detail flex between">
              <view class="location flex">
                <text class="weizhi rdr rdrweizhi" style="display: block;"></text>
                <!-- <image :src="getStaticIconPath('icon-weizhi.png')" mode="" class="_inco weizhi"></image> -->
                {{item.classAddress}}
              </view>
              <view class="date flex">
                <text class="weizhi iconfont icon-shichang"></text>
                <!-- <image :src="getStaticIconPath('icon-shichang1.png')" mode="" class="shichang weizhi"></image> -->
                {{item.beginDate | formatTime('YYYY年MM月DD日 HH:mm')}}-{{item.endDate | formatTime('YYYY年MM月DD日 HH:mm')}}
              </view>
            </view>
            <view class="desc flex">
              <view class="text">
                {{item.courseDesc}}
              </view>
            </view>
          </view>
        </view>
      </view>



      <view class="dialog" v-if="isShareShow">
        <view class="mask"></view>
        <view class="bottom-box">
          <view class="bottom-box-title">分享到</view>
          <view class="flex center bottom-share-box">
            <view class="saveBtn" @tap.stop='postFriendCircle(currentItem)'>
              <view class="menuIcon flex center">
                <image mode="aspectFit" src="/static/tabbar/kanban.svg" role="img"></image>
              </view>
              校友圈
            </view>
            <view class="shareBtn">
              <button open-type="share" class="iconfont" :data-item="currentItem" type="default">
                <view class="menuIcon flex center">
                  <uni-icons type="weixin" size="100rpx" color="rgb(7,193,96)" style="display: block;"></uni-icons>
                </view>
              </button>
              分享给朋友
            </view>
          </view>
          <view class="cancelBtn" @tap.stop='isShareShow=false'>
            取消
          </view>
        </view>
      </view>

    </view>
  </view>
</template>

<script>
  import {
    get_curriculum,
    createMessage
  } from '../api/common/index.js'
  export default {


    data() {
      return {
        activity: [], // 接收活动列表数据
        currentPage: 1, // 列表当前页
        isShareShow: false,
        currentItem: {}
      }
    },
    //分享函数
    onShareAppMessage(res) {
      let path, imageUrl, title;
      console.log(res, '我是分享');
      let item = res.target.dataset.item
      let userInfo = uni.getStorageSync('userInfo')
      let userID = userInfo.userid
      // console.log(userID);
      // console.log(item,'我是item');
      if (item.linkUrl) {
        imageUrl = item.posterCover
        title = item.courseName
        path = this.makeSharePath({
          jumpUrl: `/me-pages/about?url=${encodeURIComponent(item.linkUrl)}`,
          upchannel: "weixin_share",
        });

      } else {
        imageUrl = item.posterCover
        title = item.courseName
        path = this.makeSharePath({
          jumpUrl: '/util_pages/apply-page?id=' + item._id + '&ID=' + userID,
          upchannel: "weixin_share",
        });

      }
      this.isShareShow = false;
      return {
        title,
        path,
        imageUrl,
        type: 1,
      }

    },

    onLoad(options) {
      if (options.type) {
        this.curriculum_activity(options.type)
      } else {
        this.curriculum_activity()
      }
    },
    methods: {
      //返回
      goBack() {
        uni.navigateBack({
          fail: () => {
            uni.redirectTo({
              url: './activity'
            })
          }
        })
      },
      // 获取课程数据列表
      curriculum_activity(type) {
        uni.showLoading({
          mask: true,
          title: '加载中'
        })
        if (type) {
          get_curriculum({
            page: this.currentPage,
            type: type
          }).then(res => {
            this.activity.push(...res)
            this.currentPage += 1
          }).finally(() => {
            uni.hideLoading()
          });
        } else {
          get_curriculum({
            page: this.currentPage
          }).then(res => {
            this.activity.push(...res)
            this.currentPage += 1
          }).finally(() => {
            uni.hideLoading()
          });
        }
      },
      toactivity(item) {
        this.$store.commit("common/setAct", item);
        let inApplet = item.linkUrl && item.linkUrl.indexOf('http') >= 0 ? true : false
        console.log(inApplet);
        if (inApplet) {
          uni.navigateTo({
            url: `../me-pages/about?actId=${item._id}`
          })
          console.log('跳转linkUrl第三方链接');
        } else {
          uni.navigateTo({
            url: '/util_pages/apply-page?id=' + item._id
          })
        }

      },
      doShowShareBox(item) {
        this.currentItem = item
        this.isShareShow = true;
      },

      //分享校友圈
      postFriendCircle(item) {
        createMessage({
          content: this.currentItem.courseName,
          images: this.currentItem.posterCover,
          lessonId: this.currentItem._id,
          msgType: 2,
          extData: {
            activitySignUpLink: item,
            activityDate: this.currentItem.beginDate,
            activityPromotionPage: "推广页",
            activityAddress: this.currentItem.classAddress
          }
        }).then(res => {
          console.log(res);
          this.isShareShow = false;
          this.toast('已分享！');
        })
      }

    },
    onReachBottom() {
      this.curriculum_activity()
    }
  }
</script>

<style lang="scss" scoped>
  .active {
    min-height: 100vh;
    background: #f1f1f1;

    .content {
      margin: 47.1rpx 30.79rpx 0;
      padding-bottom: 36.23rpx;

      .list-title {
        height: 31.62rpx;
      }

      .activity-box {
        margin-top: 18.11rpx;
        background-color: #ffffff;
        border-radius: 14.49rpx;
        width: 688.4rpx;
        min-height: 300.88rpx;
        border-bottom: 1px solid #ececec;

        .activity-title {
          padding-top: 25.36rpx;
          padding-right: 23.55rpx;

          .title {
            width: 380.5rpx;
            height: 52.53rpx;
            padding: 0 36.23rpx;
            text-align: center;
            line-height: 52.53rpx;
            background-color: #D99B32;
            border-bottom-right-radius: 28.11rpx;
            border-top-right-radius: 28.11rpx;
            font-size: 17px;
            color: #FFFFFF;

            &.notsign {
              background-color: #9B9B9B;
            }
          }

          button {
            margin: 0;
            padding: 0;
            line-height: 100%;
            background-color: rgba(0, 0, 0, 0);
          }

          button::after {
            border: none;
          }
        }

        .activity-detail {
          padding: 3.62rpx 23.55rpx 32.6rpx 23.55rpx;

          .detail {
            padding-bottom: 18.11rpx;
            margin-top: 16.3rpx;

            .hot,
            .date,
            .location,
            .num {
              color: #9B9B9B;
              font-size: 12px;
              line-height: 27.17rpx;

              .weizhi {
                // margin-right: 5.43rpx;
                // margin-top: 5rpx;
                font-size: 12px;
                margin-right: 5.43rpx;
                line-height: 27.17rpx;
              }
            }
          }

          .desc {
            .text {
              min-height: 108.69rpx;
              font-size: 12px;
              color: #5A5A5A;
            }
          }
        }
      }
    }

    ._inco {
      height: 3.5vw;
      width: 4.5vw;
    }

    .shichang {
      height: 3vw;
      width: 3.5vw;
    }
  }

  .dialog {
    position: fixed;
    top: 0;
    padding-top: 64px;
    left: 0;
    z-index: 11;
    width: 100%;
    height: calc(100% - 64px);
    display: flex;
    flex-direction: column;

    .mask {
      position: absolute;
      left: 0;
      top: 0;
      background: rgba(0, 0, 0, 0.6);
      width: 100%;
      height: 100%;
    }

  }

  .bottom-box {
    position: absolute;
    z-index: 12;
    width: 100%;
    left: 0;
    bottom: 0;
    font-size: 32rpx;
    height: 450rpx;

    border-radius: 20rpx 20rpx 0 0;
    background-color: #fff;

    .bottom-box-title {
      padding-top: 20rpx;
      text-align: center;
    }

    .bottom-share-box {
      height: 280rpx;
    }

    .shareBtn,
    .saveBtn {
      flex: 1;
      text-align: center;
      color: #333;
      font-size: 24rpx;

      button {
        background: none;

        &::after {
          border: 0px;
        }
      }

      .menuIcon {
        width: 136rpx;
        height: 136rpx;
        margin: auto;
        background-color: #f0f0f0;
        margin-bottom: 14.49rpx;
        border-radius: 50%;

        image {
          width: 60%;
        }
      }
    }

    .cancelBtn {
      color: #333;
      font-size: 32rpx;
      height: 80rpx;
      margin: 0 40rpx;
      text-align: center;
      line-height: 80rpx;
      background-color: #f0f0f0;
      border-radius: 40rpx;
    }
  }
</style>
