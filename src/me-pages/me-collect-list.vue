/*
* @Description: 收藏列表
* todo：1、与后端的数据交互。 2、直播、链接等等
* @Version: 1.0.0
* 李亚威
*/
<template>
  <view class="userCollect">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="我的收藏" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true"/>
    <view class="list-tabs flex">
      <view class="tabs-item" :class="{active:index==currentIdx}" v-for="(item,index) in collectionType" :key="index"
        @tap="changeTab(index)">
        {{item.name}}
      </view>
    </view>
    <view class="collectList">
      <swiper :duration="300" circular="true" :current="currentIdx" @change="swiperChange"
       style="min-height:85vh">
        <swiper-item v-for="(item,index) in collectionType" :key="item.id" style="min-height: 70%;">
          <scroll-view scroll-y="true" style="height: 100%;" @scrolltolower="loadMore">
            <collectionList :ref="`collectList-item-${index}`" :current="currentIdx" :ownerUserInfo="ownerUserInfo" :list="all_collectList[item.listTag]"
            @radioChange="radioChange" @multiChange="multiChange" @updateList="updateList" @search="search"></collectionList>
          </scroll-view>
        </swiper-item>
      </swiper>
    </view>
    <view class="multiple-menu flex center" v-show="cMultiStatus" @tap="cancelCollect">
      取消收藏
    </view>
  </view>
</template>

<script>
  import {
    mapState
  } from 'vuex';
  import {
    get_favorite_favoriteList,
    set_favorite_cancelCollect
  } from '@/api/common/index.js'
  import collectionList from "@/me-pages/components/collection-list.vue";
  export default {
    data() {
      return {
        collectionType: [{
            name: '全部',
            type: 'all',
            currentPage: 1,
            listTag: 'all_list',
            listForSearch: false,
            id: 0
          },
          // {
          //   name: '图片',
          //   id: 1
          // },
          {
            name: '视频',
            type: 'video_short',
            currentPage: 1,
            listTag: 'all_videoList',
            listForSearch: false,
            id: 2
          },
          {
            name: '职位',
            type: 'enterprise_jd',
            currentPage: 1,
            listTag: 'all_jdList',
            listForSearch: false,
            id: 3,

          },
          {
            name: '简历',
            type: 'user_resume',
            currentPage: 1,
            listTag: 'all_resumeList',
            listForSearch: false,
            id: 4,
          },
          {
            name: '留言板',
            type: 'bbs_message',
            currentPage: 1,
            listTag: 'all_bbsMsgList',
            listForSearch: false,
            id: 5,
          },
          {
            name: '校友圈',
            type: 'circle_message',
            currentPage: 1,
            listTag: 'all_circleMsgList',
            listForSearch: false,
            id: 6,
          },
          // {
          //   name: '文件',
          //   id: 5
          // },
        ],
        currentIdx: 0,
        // 数据列表
        all_collectList: {
          all_list: [],
          all_videoList: [],
          all_jdList: [],
          all_resumeList: [],
          all_bbsMsgList: [],
          all_circleMsgList: []
        },
        // 子组件多选状态
        cMultiStatus:false,
        // 收藏列表拥有者
        ownerUserInfo:null,
        // 搜索关键词
        keyWord:null
      }
    },
    components: {
      collectionList
    },
    computed: {
      ...mapState({
        statusBarHeight(state) {
          return state.common.systemInfo.statusBarHeight || 0; // 状态栏高度
        },
      })
    },
    methods: {
      // 获取收藏列表
      getCollectList() {
        let {
          collectionType
        } = this
        if (collectionType[this.currentIdx].stop && collectionType[this.currentIdx].currentPage > 1) {
          return
        }
        uni.showLoading({
          mask:true,
          title:'加载中...'
        })
        let params = {
          currentPage: collectionType[this.currentIdx].currentPage,
          pageSize: 10,
          objectType: this.currentIdx == 0 ? '' : collectionType[this.currentIdx].type
        }
        if(collectionType[this.currentIdx].listForSearch) {
          params.keyWord = this.keyWord
        }
        return get_favorite_favoriteList(params).then(res => {
          res.favoriteList.map(item => {
            item.checked = false
          })
          if(!this.ownerUserInfo) {
            this.ownerUserInfo = res.userInfo
          }
          this.collectionType[this.currentIdx].currentPage++
          if (res.favoriteList.length) {
            this.all_collectList[collectionType[this.currentIdx].listTag].push(...res.favoriteList)
          } else {
            // 停止加载标志位
            collectionType[this.currentIdx].stop = true
          }
        })
        .catch(err=>{
          this.toast('网络错误请重试！')
        })
        .finally(()=> {
          uni.hideLoading()
        })
      },
      // 加载更多
      loadMore() {
        this.getCollectList()
      },
      // 更改tab
      changeTab(idx) {
        this.currentIdx = idx
      },
      // 更改swiper
      swiperChange(e) {
        let {
          current
        } = e.detail;
        this.currentIdx = current
        // 搜索时更改swiper重置条件
        this.initListData()
        if (!this.all_collectList[this.collectionType[current].listTag].length) {
          this.getCollectList()
        }
      },
      // 单选状态更改
      radioChange(e) {
        let {
          collectionType,
          currentIdx
        } = this
        let list = this.all_collectList[collectionType[currentIdx].listTag]
        list[e.idx].checked = !list[e.idx].checked
      },
      // 更改父组件多选状态同步 0单/1多
      multiChange(e) {
        // debugger
        if(e.id) {
          this.cMultiStatus = true
          return
        }
        this.cMultiStatus = false
        let {
          collectionType,
          currentIdx
        } = this
        // 切换单选后重置item状态
        this.initSelectStatus()
      },
      // init选中状态
      initSelectStatus() {
        let {
          collectionType,
          currentIdx
        } = this
        let list = this.all_collectList[collectionType[currentIdx].listTag]
        list.map(item => {
          item.checked = false
        })
      },
      // 初始化数据
      initListData() {
        this.collectionType.map(item => {
          item.listForSearch = false
          item.currentPage = 1
          item.stop = false
          this.keyWord = ''
        })
        for(let key in this.all_collectList) {
          this.all_collectList[key] = []
        }
      },
      // 列表数据更新
      updateList(e) {
        // console.log(e);
        let {
          all_collectList,
          collectionType
        } = this
        let outKey = collectionType[this.currentIdx].listTag
        // 初始化列表
        this.initListData()
        // 更新数据
        this.getCollectList()
      },
      // 取消收藏
      cancelCollect() {
        let {
          collectionType,
          currentIdx
        } = this
        let tag = collectionType[currentIdx].listTag
        let list = this.all_collectList[tag]
        let checkedList = list.filter(item => {return item.checked==true})
        let resultList = checkedList.map(item => {
          return set_favorite_cancelCollect({favoriteId:item._id})
          .then(res => {
            if (item.objectType == 'video_short') {
              this.$store.commit('video/update_list_collect_byId', {
                id: this.ownerUserInfo.userid,
                videoId: item.objectUrl,
                isFavorited: false
              });
            }
            // 简历数据刷新
            if(item.objectType == 'user_resume') {
              this.$store.commit('common/setCollectForResume',item)
            }
            // 取消留言板收藏刷新留言板数据
            if (item.objectType == 'bbs_message') {
              this.$store.state.common.bbsUpdateFlag = {
                isChanged:true,
                bbsOwner:this.ownerUserInfo.userid,
                type:''
              }
            }
            return {item}
          },
          err => {
            return {item,err}
          })
        })
        let successTimes=0,falseTimes = 0
        Promise.allSettled(resultList)
        .then(responses => {
          responses.forEach(response => {
            if(response.status == 'reject') {
              ++falseTimes
            }else {
              ++successTimes
            }
          })
        })
        .catch(err => {
         //console.log(err);
        })
        .finally(() => {
          this.toast(`成功${successTimes},失败${falseTimes}`)
          this.updateList({
            updateItem:{},
            type:'del'
          })
          // 更改多选状态
          this.$refs[`collectList-item-${currentIdx}`][0].changeSelectType(0)
        })
      },
      // 搜索
      search(e) {
        let {
          collectionType,
          currentIdx
        } = this
        let tag = collectionType[currentIdx].listTag
        collectionType[currentIdx].currentPage = 1
        this.all_collectList[tag] = []
        if(e.type && e.type == 'cancel') {
          // 取消搜索重置列表
          this.initListData()
          // collectionType[currentIdx].listForSearch = false
          // this.keyWord = ''
        }else {
          collectionType[currentIdx].listForSearch = true
          this.keyWord = e.key
        }
        this.getCollectList()
      }
    },
    onShareAppMessage() {		return {			title: '我的收藏',			path: this.makeSharePath({				jumpUrl: '/me-pages/me-collect-list',				channel: "weixin_share"			}),			type: 1		}	},
    onShow() {
      this.initListData()
      this.getCollectList()
    },
    onLoad() {

    },
    onReachBottom() {

    }
  }
</script>

<style lang="scss">
  ::-webkit-scrollbar {
    display: none
  }

  .userCollect {
    background-color: #F5F5F5;
    min-height: 100vh;

    .list-tabs {
      background-color: #FFF;
      padding: 18.11rpx 14.49rpx;
      overflow: scroll;
      box-sizing: border-box;
      height: 75.23rpx;
      // position: sticky;
      // z-index: 99;

      .tabs-item {
        color: #878788;
        min-width: 65.57rpx;
        position: relative;
        text-align: center;
        flex-shrink: 0;
        padding: 0 9.05rpx;

        &.active {
          color: #000;
          font-weight: bold;
        }

        &.active:after {
          content: '';
          display: block;
          width: 45.28rpx;
          height: 2.5px;
          background-color: #034462;
          position: absolute;
          bottom: -9.05rpx;
          left: 0;
          right: 0;
          margin: auto;
          animation: show 0.5s;

          @keyframes show {
            from {
              width: 0;
            }

            to {
              width: 45.28rpx;
            }
          }
        }
      }
    }

    .collectList {
      box-sizing: border-box;
      padding: 0 27.17rpx;
    }
    .multiple-menu {
      position: fixed;
      bottom: 0;
      width: 100vw;
      height: 100.46rpx;
      background-color: #fff;
      color: #D24630;
    }
  }
</style>
