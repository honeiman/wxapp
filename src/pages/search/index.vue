/*
 * @Description: 	首页搜索
 * @Version: 1.0.0
 * LYW
 */
<template>
  <view class="search-page">
    <uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="搜索"
    	@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>

    <view class="search-ipt flex between">
      <view class="search-out flex center-v">
        <color-view class="icon flex center" @tap="confirm">
          <i class="iconfont icon-sousuodianjihou" size="16"></i>
        </color-view>
        <input class="flex-1" type="text" confirm-type="search" :adjust-position="false" v-model="params.keyWord" @confirm="confirm"
               placeholder="搜职位、搜大咖视频" :focus="focus" @focus="showRecommend" maxlength="15"/>
        <i class="iconfont icon-danchuhou" v-if="params.keyWord" @tap="clear"></i>
      </view>
      <text class="cancel flex center-v" @tap="tapSearch()">搜索</text>
    </view>
    <view class="search-content" v-if="showSearchWord == false">
      <view class="flex result-title">
        <view :class="['type-item', index===typeIndex?'current':'']" v-for="(item,index) in resultType"
              :key="index" @tap="changeType(item.type, index)">{{item.name}}</view>
      </view>
      <view class="result-content">
        <long-list v-if="showNoData==false" :list="showList" :loading="loading2"></long-list>
        <view v-else>
          <no-data></no-data>
        </view>
      </view>
    </view>
    <view v-if="showSearchWord==true">
      <!-- 历史搜索 start -->
      <view class="history-search search-card" v-if="searchTags.historyList.length">
        <view class="title flex between">
          <text>历史搜索</text>
          <uni-icons type="close" color="#9b9b9b" size="30" @tap="emptyhistory"></uni-icons>
        </view>
        <view class="list">
          <view class="historyTag flex center" v-for="(item,idx) in searchTags.historyList" :key="idx"  v-if="item.keyword">
            <text @tap="tapSearch(item.keyword)" class="text-ellipsis">{{item.keyword}}</text>
            <icon type="clear" size="15" color="#9b9b9b" @tap="deletehistory(item._id)"  />
            <!-- <uni-icons type="closeempty" color="#9b9b9b" size="20" @tap="deletehistory(item._id)"></uni-icons> -->
          </view>

        </view>
      </view>
      <!-- 推荐关键词 -->
      <view class="tag-search search-card" v-if="searchTags.keywordList.length">
        <view class="title">
          <text>推荐关键词</text>
        </view>
        <view class="tag-card" v-for="(item,idx) in searchTags.keywordList" :key="idx">
          <view class="tag-tit flex">
            <text>{{tagsData[item._id]}}</text>
          </view>
          <view class="list">
            <text v-for="(child,i) in item.data" @tap="tapSearch(child.keyword)" :key="i">{{child.keyword}}</text>
          </view>
        </view>

      </view>
    </view>

    <uni-popup ref="popup" type="dialog">
      <uni-popup-dialog type="input" title="⚠️ 注意" content="是否清空历史搜索 ？" :duration="0" :before-close="true" @close="no" @confirm="yes">

      </uni-popup-dialog>
    </uni-popup>
    <!-- 搜索结果列表 -->


    <!-- 		<uni-load-more :status="more" v-if="!list.length && more !== 'more'"></uni-load-more> -->

    <!-- loading -->
    <loading v-model="loading" />
    <no-data class="error-box" v-if="!data && !list.length"/>
    <slider-bottom-pannal catch:touchmove="stopMove">
      <talk-list ref="talkList" @updatacom="toupdata" />
    </slider-bottom-pannal>
    <share-bottom-pannal usedPlace="search_page"></share-bottom-pannal>
    <canvas canvas-id="shareImage" style="width:400px;height: 320px; position: fixed;right: -1000px;"></canvas>
  </view>
</template>
<script>
import {
  mapState
} from "vuex";

import {
  // get_elsearch_keywordList,
  get_elsearch_index,
  // get_search_jd,
  applet_elsearch_list,
  empty_search_history,
  delete_search_history
} from '@/api/search/index.js'
import NoData from "@/components/no-data/no-data";
import {
  drawShareImg
} from '@/utils/canvas'
// 搜索页
export default {
  name: "search",
  components: {NoData},
  data() {
    return {
      // isShow: false,
      showList:[], // 搜索结果列表
      typeIndex: 0, // 搜索结果类型下标
      resultType: [{name: '综合', type:[0]}, {name:'视频', type: [1]}, {name: '职位', type: [2]}, {name: '用户', type: [3]},{name: '企业', type: [4]},{name: '校友圈', type: [5]},{name: '留言板', type: [6]},{name: '直播', type: [7]}],
      // {name: '校友圈', type: [5]}
      params: {  // 请求分页参数 0 综合 1 视频 2 工作 3 用户  [{name: '综合', type:[0]}, {name:'视频', type: [1,3,5]}, {name: '用户', type: [2]}],
        currentPage: 1,
        pageSize: 10,
        keyWord: "",
        searchType: 0, // 搜索类型 0 综合 1 视频 2 工作 3 用户//this.resultType[this.typeIndex].type
      },
      data:null,
      // 历史搜索 / 推荐搜索
      searchTags: {
        historyList: [],
        keywordList: []
      },
      tagsData: {   //推荐关键词tag
        1: '职位',
        2: '大咖',
        3: '公司',
        4: '技能',
        5: '视频#'
      },
      // 查询标签列表 的loading
      loading: false,
      loading2:'noMore',
      showSearchWord: true, //是否展示历史搜索框
      showNoData:false, //是否展示
      list: [],  // 接受搜索结果数据列表
      more: 'more',
      // 错误
      error1:false,
      error2:false
    }
  },
  watch: {
    currentUserVideoLikeInfo: {
      handler(n) {
        this.updateFondedInfo(n)
      },
      deep: true
    },
    list(n,o){// 监听搜索结果数据的变化，将数据变化同步到数据筛选
      const type = this.resultType[this.typeIndex].type;
      this.changeResultList(type);
    }
  },
  mounted(){
    //删除评论更新数量
    uni.$on('delCommentforSearch', info =>{
      this.showList.map( item => {
        if(item.videoId == info.videoId) {
          item.commentCount -= info.count
          this.$store.commit('components/update_title',`${item.commentCount} 条评论`)
        }
      })
    })
    uni.$on('fondedChanged', this.updateFondedInfo)
    // 屏蔽搜索右上角分享
    uni.hideShareMenu()
  },
  computed: {
    ...mapState({
      currentUserVideoLikeInfo: state => state.video.currentUserVideoLikeInfo,
      statusBarHeight(state) { // 状态栏高度
        return state.common.systemInfo.statusBarHeight || 0;
      },
      systemInfo: state => state.common.systemInfo,
      role: state => state.user.role,
    })
  },
		// 分享给好友
		onShareAppMessage(res) {
			if (res.from === 'button') { // 来自页面内分享按钮
				//console.log(res.target)
			}
			const	item = uni.getStorageSync('listSharItem') ? uni.getStorageSync('listSharItem') : {realName:'公益招聘平台'}
			let {
				videoId, // 视频id
				realName, // 真实姓名
				desc,  // 描述
				nickName,  // 昵称
				videoUrl, //图片地址
				videoCover
			} = item;
			let upid = uni.getStorageSync('userid');
      let path
      if(item?.isEnterpriseFounder) {
        let enterpriseId = item.enterpriseId
        path = this.makeSharePath({
        	jumpUrl: `/company-pages/business-mainpage?enterpriseId=${enterpriseId}&mainTopVideoId=${videoId ? videoId : '' }`,
        	upchannel: "weixin_share"
        });
      } else{
        path = this.makeSharePath({
        	jumpUrl: `/person-pages/user?personid=${item.userid}&mainTopVideoId=${videoId ? videoId : '' }`,
        	upchannel: "weixin_share"
        });
      }
			// 设置分享封面，封面图显示区域优化
			let imageUrl = this.qiniuUrlDecrypt(videoCover) + '&imageView2/1/w/235/h/235';
      let obj = {
        title: '公益招聘平台-' + (realName ? realName : nickName),
        path: path,
        imageUrl: imageUrl,
        type: 1,
        summary: desc,
      }
      if(item.shareCover) {
				obj.imageUrl = item.shareCover
				return obj
			}
      return new Promise((resolve,reject) => {
        drawShareImg('shareImage',item).then(res => {
          obj.imageUrl = res.tempFilePath
          resolve(obj)
        })
        .catch(err => {
           resolve(obj)
        })
      })
		},
  // 上拉加载更多数据
  onReachBottom() {
    if(!this.list.length || this.loading2 === 'loading')return false
    this.loading2 = 'loading'
    ++this.params.currentPage
    this.getList().then(({searchList: {list} }) => {
      this.list.push(...list)
    }).finally(() => this.loading2 = 'noMore')
  },
  methods: {
    updateFondedInfo(n) { //点赞更新card点赞数量和是否点赞图标
      this.showList.forEach( item => {
        if(item.videoId == n.videoId) {
          item.isFonded = n.isFonded
          item.fondedCount = n.fondedCount
        }
      })
    },
    removeDuplicates(list) {
      for(let i =0;i< list.length;i++){
          for(let j=i+1;j<list.length; j++){
              if(list[i].userid == list[j].userid && list[j].type== 2){
                  list.splice(j,1);
                  j--;
              }
          }
      }
      return list
    },
    // 点击输入框弹出推荐搜索
    showRecommend(e){
      if(e.type==="focus" && this.showSearchWord===false){
        this.showSearchWord = true;
      }else if(e.type==="tap"){
        this.showSearchWord = false;
      }
    },
    //搜索结果类型切换
    changeType(type, index){
      this.typeIndex = index;

      //this.changeResultList(type);
      if(!this.params.keyWord.trim()) {
        return
      }
      this.params.currentPage = 1;
      this.params.searchType = this.resultType[this.typeIndex].type[0];
      this.more = 'loading'
      uni.showLoading({
        title: '加载中'
      })
      this.getList().then(({searchList: {list} }) => {
        this.list = list;
        this.get_tags();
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
    //切换显示的搜索数据类型
    changeResultList(type){
      //如果是综合，那么显示全部列表
      let spareList = []
      /*if(this.typeIndex===0 ){
        spareList = this.list.concat()
        this.showList = this.removeDuplicates(spareList)
        return
      }else if(this.typeIndex===1) {
        this.showList = this.list.concat().filter(({type})=>{
          return type!==2
        })
      }
      //从全部列表中筛选出类型符合我们选择的数据
      spareList = this.list.filter(item=> {
        return (type.find( index => item.type===index))!== undefined
      });
      this.showList = this.removeDuplicates(spareList)*/
      spareList = this.list.concat()
      this.showList = this.removeDuplicates(spareList)
      return
    },
		// 更新搜索结果页的评论数
    toupdata(videoId) {
      this.showList.map( item => {
        if(item.videoId == videoId) {
          item.commentCount++
          this.$store.commit('components/update_title',`${item.commentCount} 条评论`)
        }
      })
    },
    // 解除点击用户头像跳转用户主页限制
    updatetoUserFlag() {
      this.$store.commit('components/update_toUserFlag',true)
    },
		// 清除搜索关键词置空结果列表
    clear(){
      this.params.keyWord = ''
      this.showSearchWord = true;
      this.list = []
    },
		// 打开清空历史搜索弹窗
    emptyhistory() {
      this.$refs.popup.open('center')
    },
		// 关闭清空历史搜索弹窗
    no() {
      this.$refs.popup.close()
    },
		// 根据_id删除历史搜索数据
    yes() {
      this.searchTags.historyList = [],
          this.$refs.popup.close(),
          empty_search_history({}).then()
    },
		// 根据_id删除历史搜索数据
    deletehistory(_id) {
      delete_search_history({ _id }).then(
          get_elsearch_index({}).then(res => {
            this.searchTags = res
            this.searchTags.historyList = this.searchTags.historyList.slice(0,8)
            this.data = res
          })
      )
    },
		// 根据传入的关键词设置搜索参数
    tapSearch(key){
      this.showNoData = false;
      this.params.currentPage = 1
      key ? this.params.keyWord = key : '';
      this.showSearchWord = false; //隐藏推荐搜索对话框
      this.confirm();
    },
		// 根据关键词搜索，使用获取的list.length判断是否还有下一页
    confirm() {
      // const {
      // 	params
      // } = this;
      if(!this.params.keyWord.trim()) {
        this.toast('请输入搜索关键词')
        return
      }

      if ( this.role=='recruiter' )
      {
      this.typeIndex = 3;
      this.params.searchType = 3;
      }
      else
      {
      this.typeIndex = 2;
      this.params.searchType = 2;
      }
      this.more = 'loading'
      this.showNoData = false;
      uni.showLoading({
        title: '加载中'
      })
      this.getList().then(({searchList: {list} }) => {
        uni.hideLoading();
        this.list = list;
        this.get_tags();
        if (!list.length) {
          this.more = 'noMore'
          this.showNoData = true;
        } else {
          this.more = 'more'
        }
      })
      this.showSearchWord = false; //隐藏推荐搜索对话框

    },
		// 请求搜索结果数据
    getList(){
      const {
        params
      } = this;
      this.more = 'loading'
      return applet_elsearch_list(params).finally(() => {
        this.more = 'more'
      })
    },
		// 获取推荐关键词以及历史记录
    get_tags() {
      return get_elsearch_index({}).then(res => {
        this.searchTags = res
        this.searchTags.historyList = this.searchTags.historyList.slice(0,8)
        this.data = res
      })
    },
		// 进入页面时获取历史记录，推荐关键词
    onShow() {
      this.get_tags()
      this.updatetoUserFlag()
    }
  }
}
</script>
<style lang="scss">
.search-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #F9F9F9 0%, #F1F1F1 100%);
  box-sizing: border-box;
  .loading-component {
    height: 40px !important;
  }
  .loading-box {
    height: 40px !important;
  }
  .search-ipt {
    padding: 17px 0 10px 30.79rpx;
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
      line-height: 60rpx;
      padding: 0 20.98rpx;
      flex-wrap: nowrap;
    }
  }
  .search-content {
    .result-title {
      margin: 0rpx 24rpx 20rpx 24rpx;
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
  }
  .search-card {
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
      min-height: 155rpx;
      overflow: hidden;
      .historyTag {
        margin-right: 9.05rpx;
				// align-items: center;
        min-height: 108rpx;
				max-width: 80%;
				overflow: hidden;
        icon {
          font-size: 50rpx;
          position: relative;
          top: -32rpx;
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

  .tag-search {
    .title {
      margin-bottom: 25.36rpx;
    }

    .tag-tit {
      margin-bottom: 5px;
    }

    .list {
      height: auto;
      margin-bottom: 27.17rpx;
      text {
        margin-right: 20rpx;
      }
    }
  }

  .search-list {
    margin: 0 27.17rpx;
    box-sizing: border-box;
    width: calc(100vw - 54.34rpx);
  }
  .no-data {
    height: 400rpx;
  }
  .error-box{
    .no-data {
      height: 400rpx;
    }
  }
}
</style>
