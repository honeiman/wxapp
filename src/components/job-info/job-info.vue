/*
* @Description: 雇主列表模式职位信息
* @Version: 1.0.0
* LYC
*/
<template>
  <view class="video__info">
    <view class="info__jd flex center-v" v-if="item.jdInfo" @tap.stop="toJd">
      <view
        :class="['jd__ricon',enterpriseCertedStatus ? 'iconfont icon-guanfangzhaopin actRicon' : 'iconfont icon-zhaopinzhiwei1' ]"
        v-if="item.jdInfo.enterpriseId"></view>
      <view class="jd__ricon iconfont icon-gerentuijianzhiwei" style="color: #d24e30;" v-else></view>
      <view class="jd__name text-ellipsis">
        {{item.jdInfo.enterpriseId ? enterpriseCertedStatus ? '官方招聘' :'招聘职位' :'个人推荐'}} | {{ item.jdInfo.jdPosition}}
        <uni-icons type="arrowright" color="#fff"></uni-icons>
      </view>
    </view>
    <template v-if="item.isEnterpriseFounder">
      <view class="info__company info__uname flex center-v">
        <view
          :class="['company__ricon','uname',enterpriseCertedStatus ? 'iconfont icon-renzheng2 activeColor':'iconfont icon-weirenzheng']">
        </view>
        <view class="company__name uname text-ellipsis" :class="[enterpriseCertedStatus ? 'activeName':'']">
          {{ item.realName || item.nickName}}
        </view>
      </view>
    </template>
    <template v-else>
      <view class="info__uname flex center-v">
        <view class="uname text-ellipsis" @tap.stop="navTo(item)">{{ item.realName || item.nickName }}</view>
      </view>
      <view class="info__position flex text-ellipsis">
        <view class="position__name text-ellipsis">{{ item.jobTitle}}</view>
        <view v-if="item.jobTitle && item.jobYear" style="margin: 0 10rpx">|</view>
        <view v-if="item.jobYear" class="position__year">{{ item.jobYear }}</view>
        <view v-if="(item.jobTitle || item.jobYear) && item.degree" style="margin: 0 10rpx">|</view>
        <view v-if="item.degree" class="position__education text-ellipsis">{{ item.degree }}</view>
        <view v-if="!item.jobYear && item.university" style="margin: 0 10rpx">|</view>
        <view v-if="!item.jobYear && item.university" class="position__education text-ellipsis">{{ item.university }}
        </view>
      </view>
      <view class="info__company flex center-v" v-if="item.enterpriseInfo" @tap.stop="toEnterprise">
        <view
          :class="['company__ricon',enterpriseCertedStatus ? 'iconfont icon-renzheng2 activeColor':'iconfont icon-weirenzheng']">
        </view>
        <view class="company__name text-ellipsis" :class="[enterpriseCertedStatus ? 'activeName':'']">
          {{ item.enterpriseInfo.enterpriseName}}
        </view>
      </view>
    </template>
    <view class="info__desc flex" v-if="item.videoDesc">
      <view class="desc__icon iconfont icon-bianzu"></view>
      <view class="desc__content" :class="{'text-ellipsis-2':isDescOverflow && switchStatus}">
        {{ item.videoDesc }}
      </view>
    </view>
    <view class="desc__center flex center-v" :class="item.location ? 'between' : 'between'">
      <view class="flex">
        <view v-if="item.location" class="place__icon rdr rdrweizhi"></view>
        <view class="place__name text-ellipsis">{{ getLocation(item) }}</view>
      </view>
      <view class="desc__bottom flex right" v-show="isDescOverflow">
        <view class="desc_switch">
          <view @tap.stop="switchChange">{{switchStatus ? '展开':'收起'}}</view>
        </view>
      </view>
    </view>
  </view>
</template>
<script>
  export default {
    components: {},
    data() {
      return {
        isDescOverflow: false,
        switchStatus: true,
        guidanceInfo: uni.getStorageSync('guidanceInfo')
      }
    },
    computed: {
      textHeight() {
        const query = uni.createSelectorQuery().in(this);
        query.select('.desc__content').boundingClientRect(data => {
          if (data?.height && parseInt(data?.height) > 50) {
            this.isDescOverflow = true
          }
        }).exec()
        return
      },
      enterpriseCertedStatus() {
        if (this.item.isEnterpriseCerted || this.item.enterpriseInfo?.isEnterpriseCerted) {
          return true
        } else {
          return false
        }
      }
    },
    props: {
      //展示数据
      item: {
        type: Object,
        default: () => {
          return {}
        }
      },
      channel: {
        type: String,
        default: "0"
      },
    },
    methods: {
      getLocation(item) {
        if (this.channel == '31' || this.channel == '32') {
          if (item.location) {
            if (item.location.length > 4) {
              item.location = item.location.substr(0, 3) + "...";
            }
            return item.location + " " + this.getDateDiff(item.cTime);
          } else {
            return this.getDateDiff(item.cTime);
          }
        } else {
          return item.location || "";
        }
      },
      closeGuidance() { //关闭提示框
        const guidanceInfo = uni.getStorageSync("guidanceInfo")
        this.guidanceInfo.isShowJdDetailGuidance = guidanceInfo.isShowJdDetailGuidance = false
        uni.setStorageSync('guidanceInfo', guidanceInfo)
      },
      navTo(item) {
        const pages = getCurrentPages()
        const path = pages[pages.length - 1].$page.fullPath.substring(0, 18)
        if (path == '/person-pages/user') {
          return
        }
        this.navToUser(item)
      },
      switchChange() {
        this.switchStatus = !this.switchStatus
      },
      toEnterprise() {
        const enterpriseId = this.item.enterpriseId;
        uni.navigateTo({
          url: '/company-pages/business-mainpage?enterpriseId=' + enterpriseId
        })
      },
      //点击职位跳转职位详情功能
      toJd() {
        const enterpriseJdId = this.item.jdInfo.id || "";
        const videoId = this.item.videoId || "";
        uni.navigateTo({
          url: '/pages/enterprise/jd?enterpriseJdId=' + enterpriseJdId + '&videoId=' + videoId
        })
      }
    }
  }
</script>
<style lang='scss'>
  .video__info {
    box-sizing: border-box;
    width: 500rpx;
    padding-left: 20rpx;
    font-size: 14px;
    color: #f1f1f1;
    overflow: hidden;

    .publish__recruit {
      margin: 10px 0;

      .recruit__icon {
        margin-right: 14rpx;
      }
    }

    .info__uname {
      margin: 15rpx 0;

      .uname {
        font-size: 16px;
      }

      .uname__ricon {
        padding-top: 3px;
        font-size: 22px;
        color: #d24e30;
      }
    }

    .info__jd {
      position: relative;
      padding: 12rpx 0;

      .guidance {
        box-sizing: border-box;
        line-height: 74rpx;
        width: 398rpx;
        position: absolute;
        left: 0;
        bottom: 66rpx;
        font-size: 14px;
        background-color: rgba(255, 255, 255, 0.2);
        padding: 4rpx 0;
        padding-left: 69rpx;
        border-radius: 4rpx;
        color: #fff;

        .closeGuidance {
          margin-top: 22rpx;
          padding: 2rpx;
          background-color: #7d7d7d;
          margin-left: 55rpx;
          width: 32rpx;
          height: 32rpx;
          font-size: 14px;
          color: #fff;
          line-height: 24rpx;
          border-radius: 50%;
        }
      }

      .jd__ricon {
        margin-right: 13.4rpx;
        font-size: 16px;
        color: #FFF;

        &.actRicon {
          color: #F4E31C
        }
      }

      .jd__name {
        background-color: rgba(255, 255, 255, 0.2);
        padding: 3.62rpx 4.49rpx 3.62rpx 13.11rpx;
        /* box-shadow: 1px 0px 2px #fff; */
        border-radius: 3px;
        /* color: #F4E31C */
      }
    }

    .info__company {
      margin: 15rpx 0;

      .company__ricon {
        margin-right: 13.4rpx;
        font-size: 16px;

        /* color: #F4E31C */
        &.activeColor {
          color: #F4E31C
        }
      }

      .company__name {
        &.activeName {
          color: #F4E31C
        }
      }
    }

    .info__position {
      margin: 15rpx 0;
    }

    .info__desc {
      margin: 15rpx 0;

      .desc__icon {
        font-size: 14px;
        margin-top: 5.62rpx;
        margin-right: 18rpx;
      }

      .desc__content {
        box-sizing: border-box;
        line-height: 20px;
        width: 100%;
        height: auto;
        word-break: break-all;
      }
    }

    .desc__bottom {
      color: #949494;
      /* position: absolute; */
      bottom: 0;
      right: 0;

      .desc__date {
        font-size: 12px;
      }

      .desc_switch {
        font-size: 13px;
        background-color: rgba(90, 90, 84, 0.5);
        padding: 4rpx 15rpx;
        border-radius: 3px;
        color: #fff;
        width: 60rpx;
      }
    }

    .desc__center {
      margin: 15rpx 0;
      position: relative;
      width: 100%;

      .place__icon {
        margin-right: 14rpx;
      }
    }
  }
</style>