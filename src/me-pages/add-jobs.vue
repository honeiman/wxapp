/**
* @author 钟洋
* @desc 新增职业经历
* @since 1.0迭代
* @date 2021/7/1
*/
<template>
  <view class="add-jobs">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="职业信息" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <loading class="loading-box flex center" v-model="loading" v-if="loading == 'loading'"></loading>
    <view class="title">
      <text>新增职业经历</text>
    </view>
    <view class="job-form flex column between">
      <view class="list">
        <view class="card flex between">
          <view class="flex center-v">
            <text class="label">单位</text>
          </view>
          <view class="check flex center-v">
            <input :focus="focus" class="value checked" v-model="companyC1" placeholder="请填写单位名称"
              placeholder-class="placeholder" />
            <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
          </view>
        </view>
        <view class="card flex between">
          <view class="flex center-v">
            <text class="label">职位</text>
          </view>
          <view class="check flex center-v" @tap="toDQPosts">
            <text :class="[checkDQPostsList[0] ? 'checked' : '', 'value text-ellipsis']">
              {{checkDQPostsList.length ? checkDQPostsList.map(item => item.name).join(',') : '请选择'}}
            </text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="card flex between">
          <view class="flex center-v">
            <text class="label">行业</text>
          </view>
          <view class="check flex center-v" @tap="toBusiness1">
            <text :class="[checkBusinessList[0] ? 'checked' : '', 'value text-ellipsis']">
              {{checkBusinessList.length ? checkBusinessList.map(item => item.value).join(',') : '请选择'}}
            </text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="card flex between" style="border-bottom: none;">
          <view class="flex center-v">
            <text class="label">时间段</text>
          </view>
          <view class="check flex center-v">
            <picker mode="date" fields="month" :value="startJobDate" :start="startDate" :end="endDate"
              @change="changeDateHandle1">
              <text :class="[startJobDate ? 'checked' : '', 'value']">{{startJobDate ? startJobDate : "开始时间"}}</text>
              <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
            </picker>
          </view>
        </view>
        <view class="card flex between">
          <view class="flex center-v">
            <text class="label"></text>
          </view>
          <view class="check flex center-v">
            <picker mode="date" fields="month" :value="endJobDate" :start="startDate" :end="endDate"
              @change="changeDateHandle2">
              <text :class="[endJobDate ? 'checked' : '', 'value']">{{endJobDate ? endJobDate : "结束时间"}}</text>
              <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
            </picker>
          </view>
        </view>
      </view>
    </view>
    <view class="btn">
      <bg-view class="btn-box">
        <button :loading="loadingBtn" :disabled="btnDisabled" @tap="toJobSeekInfo">保存</button>
      </bg-view>
    </view>
  </view>
</template>

<script>
  import {
    get_job_status,
    get_job_degree,
    get_salary_hope
  } from "@/api/common";
  import {
    get_wxAuth_getPhoneNumber
  } from "@/api/user";
  import {
    mapState
  } from "vuex";
  import wxauth from '@/utils/wxauth.js'
  export default {
    data() {
      return {
        checkBusinessList: [],
        checkDQPostsList: [],
        startDate: "1949-10",
        endDate: (new Date().getFullYear() + '-' + (new Date().getMonth() + 1)),
        startJobDate: "",
        endJobDate: "",
        companyC1: "",
      }
    },
    computed: {
      ...mapState({
        businessList: state => state.common.businessList,
        postList: state => state.common.postList
      })
    },
    methods: {
      toBusiness1() {
        const {
          checkBusinessList
        } = this
        this.getBusiness(checkBusinessList, (list) => {
          this.checkBusinessList = list
        })
      },
      getBusiness(list, _call) {
        // 传值给下一个页面
        uni.setStorageSync('checkBusinessList', JSON.stringify(list || []))
        const url = "/util_pages/business?single=true";
        uni.navigateTo({
          url,
          //  为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
          events: {
            postBusinessData: (res) => {
              // this.checkBusinessList = res.data;
              _call ? _call([res.data]) : ''
            },
          },
          fail(err) {
           //console.log(err)
          }
        });
      },
      toDQPosts() {
        const {
          checkDQPostsList
        } = this
        uni.setStorageSync('checkPostsList', JSON.stringify(checkDQPostsList))
        const url = "/util_pages/posts?single=true";
        uni.navigateTo({
          url,
          events: {
            postPostsData: (res) => {
              this.checkDQPostsList = [res.data];
            },
          },
          fail(err) {
           //console.log(err)
          }
        });
      },
      changeDateHandle1(e) {
        this.startJobDate = e.target.value;
        this.endJobDate = "";
      },
      changeDateHandle2(e) {
        let endDate = e.target.value || "0";
        endDate = Number(endDate.replace(/-/g, ''));

        let startDate = this.startJobDate || "0";
        startDate = Number(startDate.replace(/-/g, ''));

        if (!startDate) {
          this.toast('开始时间需要选择');
          return;
        }

        if (endDate < startDate) {
          this.endJobDate = "";
          this.toast('结束时间小于开始时间');
          return;
        }

        this.endJobDate = e.target.value;
      },
      toJobSeekInfo() {
        if (this.companyC1) {
          let jobInfo = {
            jobEnterprise: this.companyC1,
            startJobDate: this.startJobDate || "",
            endJobDate: this.endJobDate || "",
            jobTitle: "",
            jobTitleId: "",
            jobIndustry: "",
            jobIndustryId: "",
          }

          if (this.checkDQPostsList && this.checkDQPostsList.length) {
            jobInfo.jobTitle = this.checkDQPostsList[0].name;
            jobInfo.jobTitleId = this.checkDQPostsList[0].id;
          }

          if (this.checkBusinessList && this.checkBusinessList.length) {
            jobInfo.jobIndustry = this.checkBusinessList[0].name;
            jobInfo.jobIndustryId = this.checkBusinessList[0].id;
          }
          uni.$emit('jobInfo', jobInfo);
        }

        uni.navigateBack({
          url: './job-seek-info?jobIndustry'
        })
      }
    }
  }
</script>

<style lang="scss">
  .add-jobs {
    min-height: 100vh;
    padding-bottom: 90.57rpx;
    background-image: linear-gradient(to bottom, #f9f9f9, #f1f1f1);

    .loading-box {
      height: 80vh;
      margin-bottom: 20vh;
      display: block;
    }

    /deep/.placeholder {
      line-height: 32.6rpx;
      font-size: 13px;
      color: #cfcfcf;
    }

    .visibility {
      visibility: hidden;
    }

    .title {
      display: flex;
      padding: 0 30.79rpx;
      margin-top: 54.34rpx;

      text {
        font-size: 18px;
        font-weight: 600;
        color: #000000;
        line-height: 45.28rpx;
      }
    }

    .job-form {
      box-sizing: border-box;
      width: 688.4rpx;
      margin: 28.98rpx 30.79rpx 0;
      padding: 36.23rpx 23.55rpx 0rpx;
      border-radius: 9.05rpx;
      box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
      background-color: #ffffff;

      .list {
        margin-bottom: 54.34rpx;

        .card {
          height: 83.33rpx;
          border-bottom: solid 1px #ececec;

          text,
          input {
            line-height: 32.6rpx;
            font-size: 13px;
            text-align: left;
          }

          .label {
            color: #000000;
            margin-left: 28.98rpx;
          }

          .value {
            color: #cfcfcf;
            display: inline-block;
            width: 55vw;

            &.checked {
              color: #333333;
            }
          }

          .phone {
            width: 108.69rpx;
            margin-right: 9.05rpx;
            font-size: 23.55rpx;
            z-index: 100;
          }
        }
      }
    }

    .btn {
      width: 471.01rpx;
      border-radius: 54.34rpx;
      overflow: hidden;
      margin: 54.34rpx auto;

      .btn-box {
        button {
          line-height: 72.46rpx;
          color: #fff;
          font-size: 16px;

        }
      }
    }

    .bg-view {
      view {
        padding: 0 18.11rpx;
        height: 100%;
        line-height: 25px;
        height: 25px;
        font-size: 12px;
      }
    }
  }
</style>
