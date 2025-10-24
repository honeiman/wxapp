/*
* @Description: 公益招聘认证企业列表
* @Version: 1.0.0
* LYW
*/
<template>
  <view class="certified-enterprise">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="认证企业" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <template>
      <view class="search-ipt flex between" :style="{top: statusBarHeight+44+'px'}">
        <view class="search-out flex center-v">
          <color-view class="icon flex center" @tap="confirm">
            <i class="iconfont icon-sousuodianjihou" size="16"></i>
          </color-view>
          <input class="flex-1" type="text" confirm-type="search" :adjust-position="false" v-model="params.keyWord"
            @confirm="confirm" placeholder="搜索认证企业" maxlength="15" />
          <i class="iconfont icon-danchuhou" v-if="params.keyWord" @tap="clear"></i>
        </view>
        <text class="cancel flex center-v" @tap="tapSearch()">搜索</text>
      </view>
      <view class="enterprise-list" v-if="computedList.length">
        <view class="enterprise-card flex center-v between" v-for="item in computedList" :key="item._id">
          <view class="enter-info flex">
            <view class="enter-avatar" @tap.stop="toMainPage(item)">
              <image :src="item.avatar" mode="aspectFill"></image>
            </view>
            <view class="enter-name text-ellipsis" @tap.stop="toMainPage(item)">
              {{item.enterpriseName}}
              <text class="text-ellipsis">
                {{item.industry}} | {{item.scale}} | {{item.addressArea}}
              </text>
            </view>
          </view>
          <view class="follow-btn" @tap="follow(item)">
            <button
              :class="[followUserList.includes(item.applicantUserId)? 'button-bg-grey' :'button-bg-red', 'button-follow flex right']">
              {{followUserList.includes(item.applicantUserId) ? '已关注' : '关注'}}
            </button>
          </view>
        </view>
      </view>
      <no-data style="height: 90vh;" v-else></no-data>
    </template>
  </view>
</template>

<script>
  import {
    getCertEnterpriseDetailList
  } from "@/api/jdboard"
  import {
    mapState
  } from "vuex"
  export default {
    data() {
      return {
        enterpriseList: [],
        params:{
          currentPage:1,
          pageSize:20,
          keyWord:''
        },
        model:'list',
        searchList:[]
      };
    },
    computed: {
      ...mapState({
        followUserList: state => state.user.followUserList, // 关注用户列表，判断是否已经关注
        statusBarHeight(state) {
          // 状态栏高度
        	return state.common.systemInfo.statusBarHeight
        },
      }),
      computedList() {
        if(this.model == 'list') {
          return this.enterpriseList
        }else {
          return this.searchList
        }
      }
    },
    onLoad() {
      this.getCompanyInfoList()
    },
    onReachBottom() {
      this.getCompanyInfoList()
    },
    methods: {
      //获取公司信息列表
      getCompanyInfoList() {
        uni.showLoading({
          mask:true,
          title:'加载中...'
        })
        if(this.stopLoad) {
          return uni.hideLoading()
        }
        return getCertEnterpriseDetailList(this.params)
          .then((res) => {
            if(this.params.currentPage == 1) {
              this.model == 'list' ? this.enterpriseList=[...res.list]: this.searchList=[...res.list]
            }else {
              this.model == 'list' ? this.enterpriseList.push(...res.list): this.searchList.push(...res.list)
            }
            this.params.currentPage++
            if(!res.list.length) {
              this.stopLoad = true
            }
          })
          .finally(() => {
            uni.hideLoading()
          })
      },
      //关注取消关注
      follow(item) {
        uni.showLoading({
          mask:true,
          title:'加载中...'
        })
      	let {
      		isFollowed
      	} = item
        item.type = 12
        this.toggleFollow(item)
        .then(() => {
          this.$forceUpdate()
        })
        .finally(() => {
          uni.hideLoading()
        })
      },
      //跳转到个人主页
      toMainPage(e) {
      	uni.navigateTo({
      	  url:`/company-pages/business-mainpage?enterpriseId=${e._id}`
      	})
      },
      tapSearch() {
        this.model = 'search'
        this.stopLoad = false
        this.params.currentPage = 1
        this.getCompanyInfoList()
      },
      clear() {
        this.model = 'list'
        this.stopLoad = false
        this.params.currentPage = 1
        this.params.keyWord = ''
        this.getCompanyInfoList()
      },
      confirm() {
        this.tapSearch()
      }
    }
  }
</script>

<style lang="scss">
  .certified-enterprise {
    background-color: #F1F1F1;
    padding-bottom: 36.23rpx;
    min-height: 100vh;
    .search-ipt {
      padding: 17px 18.11rpx 20px 30.79rpx;
      box-sizing: border-box;
      background-color: #F1F1F1;
      position: sticky;
      top: 181.15rpx;
      z-index: 99;
      .search-out {
        width: 600.31rpx;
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
        font-weight: bold;
        line-height: 60rpx;
        padding: 0 20.98rpx;
        flex-wrap: nowrap;
      }
    }

    .enterprise-card {
      width: 90vw;
      height: 125.15rpx;
      margin: auto;
      margin-bottom: 27.17rpx;
      box-sizing: border-box;
      border-radius: 15.05rpx;
      background-color: #FFF;
      padding: 9.05rpx 30.23rpx;
      .enter-info {
        width: 62vw;
        overflow: hidden;
      }
      .enter-avatar {
        width: 68.84rpx;
        height: 68.84rpx;
        border-radius: 50%;
        background-color: #CCCCCC;
        font-size: 22px;
        margin-right: 27.17rpx;
        overflow: hidden;

        image {
          display: block;
          width: 100%;
          height: 100%;
        }
      }
      .enter-name text {
        display: block;
        font-size: 12px;
        color: #5c5c5c;
        margin-top: 9.05rpx;
      }
    }

    .button-follow {
      // background-color: #d24630;
      border-radius: 30px;
      /* width: 100rpx; */
      // height: 50rpx;
      font-size: 13px;
      text-align: center;
      line-height: 50rpx;
      color: white;
    }

    .button-follow:after {
      border: none;
    }

    .button-bg-red {
      background-color: #d24630;
    }

    .button-bg-grey {
      background-color: #E9E9E9;
    }
  }
</style>
