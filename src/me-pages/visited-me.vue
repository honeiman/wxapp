/*
* @Description:  看过我页面
* @Version: 1.0.0  #F3F3F3
* @author liangchen
*/
<template>
  <view class="page">
    <uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="看过我"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
    <view class="search-content">
      <view class="flex result-title">
        <view :class="['type-item', index===visitorIndex?'current':'' ,item.check ? 'active' : '', 'tab']" v-for="(item,index) in visitorTypeList"
              :key="index" @tap="changeVisitorType(item.type, index)">{{item.title}}</view>
      </view>
    </view>
    <view style="margin-top: 15px" class="search-content">
      <view class="flex result-name">
        <view :class="['type-item', index===typeIndex?'current':'' ,item.check ? 'active' : '', 'tab']" v-for="(item,index) in typeList"
              :key="index" @tap="changeType(item, index)">{{item.name}}</view>
      </view>
      <!--
      <view class="result-content">
        <long-list v-if="showNoData==false" :list="showList" :loading="loading2"></long-list>
        <view v-else>
          <no-data></no-data>
        </view>
      </view> -->
    </view>


    <view style="margin-top: 20px" class="result-content">
        <view class="long-list scroll-view_H">
            <uni-list :border="false">
              <uni-list-item class="list-item" clickable v-for="(item,idx) in resultList" :key="item.id" >
              <view slot="body">
              <view class="list-card">
                <view class="user-info"  >
                <view class="info flex">
                 <view class="flex-9 flex">
                   <view class="icon" @tap.stop="toMainPage(item)">
                     <image :src="item.avatar" mode="scaleToFill"></image>
                   </view>
                   <view class="icon-r">
                     <view class="name text-ellipsis" @tap.stop="toMainPage(item)">
                        {{item.visitorType==1? (item.userId == item.applicantUserId? item.enterpriseName: item.realName || item.nickName) : item.realName || item.nickName}}
                     </view>
                     <view class="job-info  text-ellipsis" v-if="item.position">
                       {{item.position}}
                     </view>
                     <view class="job-info  text-ellipsis" v-if="item.visitorType==1 && item.userId != item.applicantUserId">
                       {{item.enterpriseName}}
                     </view>
                     <view class="user-totals">
                       最近访问日期 {{item.visitDate}}
                     </view>
                   </view>
                 </view>
            		</view>
                </view>
                </view>
              </view>
              </uni-list-item>
            </uni-list>
            <view class="loading-box"  v-if="loading === 'loading'">
              <loading v-model="loading"></loading>
            </view>

        </view>

    </view>
  </view>
</template>

<script>
import {
  mapState
} from 'vuex';
import { getVisitedMyList } from '@/api/common/index.js'

export default {
  data() {
    return {
      visitorTypeList:[{title:'雇主看过我',type:1,check:true},{title:'个人看过我',check:false,type:0}]  ,// 展示的tab
      typeList: [{name: '全部', check:true, type:0}, {name:'今天',check:false, type: 1}, {name: '一周内',check:false, type: 2}, {name: '一个月内',check:false, type: 3},{name: '一个月前',check:false, type: 4}],
      typeIndex: 0,
      visitorIndex: 0,
      resultList: [], //对应选择列数据
      params: {  // 请求分页参数
        currentPage: 1,
        pageSize: 10,
        keyWord: "",
        duringType: 0, //
        visitorType: 0, // 0 个人  1 雇主
      },
      loading:'noMore',
      more: 'more',
      showNoData:false, //是否展示无数据
    };
  },
  computed: {
    ...mapState({
      statusBarHeight(state) {
        return state.common.systemInfo.statusBarHeight || 0; //状态栏高度
      },
    })
  },
  onLoad() {//获取页面数据
    this.loadPage();
  },
  // 上拉加载更多数据
  onReachBottom() {
    if(!this.resultList.length || this.loading2 === 'loading')return false
    this.loading2 = 'loading'
    ++this.params.currentPage
    this.getList().then(({retData: {list} }) => {
      if ( list.length < 1 )
        --this.params.currentPage;
      this.resultList.push(...list)
    }).finally(() => this.loading2 = 'noMore')
  },
  methods: {
    // 跳转到个人主页
    toMainPage(item) {
        if( item.visitorType == 1 && item.enterpriseId && item.userId == item.applicantUserId ){
          this.navToEnterprise({enterpriseId:item.enterpriseId, applicantUserId:item.userId});
        }
        else{
          this.navToUser({userRole:1,userid:item.userId, avatar:item.avatar})
        }
    },
    // 更改 雇主看过我 和 人才看过我
    changeVisitorType(e, idx) {  //tab点击事件，点击切换指定tab
      const personid = this.personid;
      this.visitorIndex = idx;
      if(!this.visitorTypeList[idx].check) {
        this.visitorTypeList.forEach(item => item.check = false)
        this.visitorTypeList[idx].check = true
        //this.$emit('tabClick', e)
      }
      try{
        this.params.currentPage = 1;
        this.params.visitorType = this.visitorTypeList[this.visitorIndex].type;
        this.params.duringType = this.typeList[this.typeIndex].type;
        this.more = 'loading'
        uni.showLoading({
          title: '加载中'
        })
        this.getList().then(({retData: {list} }) => {
          if ( list.length > 0)
            list[0].type = 6;
          this.resultList = list;
          if (!list.length) {
            this.more = 'noMore'
            this.showNoData = true;
          } else {
            this.more = 'more'
            this.showNoData = false;
          }
          uni.hideLoading()
        })
      }
      catch(ex){}
    },
    //更改过滤条件
    changeType(e, index) {
     //console.log('=============更换选项 '+index)
      this.typeIndex = index;
      const personid = this.personid;
      if(!this.typeList[index].check) {
        this.typeList.forEach(item => item.check = false)
        this.typeList[index].check = true
        this.$emit('tabClick', e)
      }
      try{
        this.params.currentPage = 1;
        this.params.visitorType = this.visitorTypeList[this.visitorIndex].type;
        this.params.duringType = this.typeList[this.typeIndex].type;
        this.more = 'loading'
        uni.showLoading({
          title: '加载中'
        })
        this.getList().then(({retData: {list} }) => {
         //console.log(list)
          this.resultList = list;
          if (!list.length) {
            this.more = 'noMore'
            this.showNoData = true;
          } else {
            this.more = 'more'
            this.showNoData = false;
          }
          uni.hideLoading()
        })
      }
      catch(ex){}
    },
    //读取页面数据
    loadPage(){
        this.params.currentPage = 1;
        this.params.visitorType = this.visitorTypeList[this.visitorIndex].type;
        this.params.duringType = this.typeList[this.typeIndex].type;
        this.more = 'loading'
        uni.showLoading({
          title: '加载中'
        })
        this.getList().then(({retData: {list} }) => {
         //console.log(list)
          if ( list.length > 0)
            list[0].type = 6;
          this.resultList = list;
          if (!list.length) {
            this.more = 'noMore'
            this.showNoData = true;
          } else {
            this.more = 'more'
            this.showNoData = false;
          }
          uni.hideLoading()
        })
    },
    // 请求搜索结果数据
    getList(){
      const {
        params
      } = this;
      this.more = 'loading'
      return getVisitedMyList(params).finally(() => {
        this.more = 'more'
      })
    },
  }
};
</script>

<style lang="scss">
.page{
  height: 100vh;
  min-height: 100vh;
  background: linear-gradient(180deg, #F9F9F9 0%, #F1F1F1 100%);
  box-sizing: border-box;
  .title{
    padding:30rpx 0;
    font-size: 14px;
		color: #000;
		font-weight: bold;
  }
  .search-content {
    .result-title {
      margin: 15rpx 80rpx 20rpx 80rpx;
      justify-content: space-around;
      .type-item {
        font-size: 30rpx;
        color: #969696;
      }
      .current{
        color: #034462;
        font-weight: bold;
      }
    }
    .result-name {
      margin: 15rpx 30rpx 20rpx 30rpx;
      justify-content: space-around;
      .type-item {
        font-size: 30rpx;
        color: #969696;
      }
      .current{
        color: #034462;
        font-weight: bold;
      }
    }
    .tab {
      color: #020202;
      font-size: 26rpx;
      line-height: 32.6rpx;
      font-weight: 600;
      margin-right: 36.23rpx;
      position: relative;
      transition: ease .2s;

      &.active {
        font-size: 30rpx;
        color: #020202;

        &:after {
          width: 43.47rpx;
          height: 5.43rpx;
          background: #034462;
          content: '';
          display: block;
          position: absolute;
          left: 50%;
          margin-left: -21.73rpx;
          bottom: -5px;
        }
      }
    }
  }
  .long-list {
		min-height: 30vh;
		.loading-box {
			height: 40rpx;
		}
		.scroll-box {
			width: 100vw;
			margin: 90.57rpx auto 0;
			box-sizing: border-box;
			border-radius: 18.11rpx;
		}
		.scroll-view_H{
		  white-space: nowrap;
		}
		.list-item {
			box-shadow: 0 3px 8px 0 #e9e9e9;
			background-color: #ffffff;
			border-radius: 18.11rpx;
			overflow: hidden;
			margin: 0 27.17rpx 27.17rpx;


		}
    .user-info {
      .info {
        .icon-r {
          width: 410rpx;
          display: flex;
          align-content: center;
          align-items: center;
          justify-content: flex-start;
          justify-items: flex-start;
          flex-wrap: wrap;
        }

        .name {
          font-size: 13px;
          color: #5a5a5a;
          line-height: 32.6rpx;
          height: 32.6rpx;
          width: 100%;
          font-weight: bold;
        }

        .job-info {
          display: flex;
          font-size: 13px;
          color: #9b9b9b;
          height:32.6rpx ;
          line-height: 32.6rpx;
          margin-top: 17.05rpx;
          width: 100%;
        }

        .user-totals {
          line-height: 28.98rpx;
          font-size: 12px;
          color: #9b9b9b;
          margin-top: 17.24rpx;
        }
      }

      .icon {
        width: 128.84rpx;
        height: 128.84rpx;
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

      .sc {
        color: #9b9b9b;

        i {
          font-size: 30px;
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
    }
	}

}
</style>
