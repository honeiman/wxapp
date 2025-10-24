/*
 * @Description: 	公益招聘搜索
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
        <input class="flex-1" type="text" confirm-type="search" :adjust-position="false" v-model="params.searchWord" @confirm="confirm"
               placeholder="搜公司、搜职位" :focus="focus" @focus="showRecommend" maxlength="15"/>
        <i class="iconfont icon-danchuhou" v-if="params.searchWord" @tap="clear"></i>
      </view>
      <text class="cancel flex center-v" @tap="tapSearch()">搜索</text>
    </view>
    <view class="search-content" v-if="showSearchWord == false">
      <view class="result-content">
        <!-- 推荐职位投递 -->
        <view class="form-con" >
          <view class="title flex between center-v">
            <view class="">推荐职位</view>
            <view class="multiple-check">
              <view class="pop-box" v-if="modalPopOut">
                <view class="box1">请使用"多选"进行一键快投</view>
                <view class="arrow"></view>
              </view>
              <checkbox-group @change="multiCheck" v-if="changeCheckBox">
                <label class="checkbox">
                  <checkbox value="Y" />多选{{ jdSelectCount }}/15
                </label>
              </checkbox-group>
              <checkbox-group @change="multiCheck" v-else>
                <label class="checkbox">
                  <checkbox value="Y" />多选{{ jdSelectCount }}/15
                </label>
              </checkbox-group>
            </view>
            <view class="flex">
              <view class="onebutton">
                <button type="default" @tap="setJdOneKeyPost">
                  一键快投
                </button>
              </view>
            </view>
          </view>

          <view class="job-card" v-for="(item, index) in jdInfoList" :key="item.id"
            @tap="navigateToJobDetail(item, index)">
            <view class="job-label flex between">
              <view :class="[
                  'detail-box',
                  'flex',
                  postedJdModalList[index] ? 'tip' : '',
                ]">
                <view class="position flex">
                  <view class="position-detail flex">
                    <view class="companyAvatar" @tap.stop="selectJd(index)">
                      <image v-if="item.avatar" :src="item.avatar"></image>
                      <image v-else src="https://qiniu.chinardr.net/static/jdLogo.jpg"></image>
                      <view class="selected" v-if="jdSelectList[index]">
                        <view class="iconfont icon-gouxuan"></view>
                      </view>
                      <view class="un-selected"/>
                    </view>
                    <view>
                      <view class="job-name">{{ item.position }}
                        <text v-if="item.postedTime" class="post-time">
                          {{parsePostedTime(item.postedTime)+(parseInt(item.postedType,10)===1?'投递':'自动投递')}}
                        </text>
                      </view>
                      <view class="company-name">{{ item.companyName }}</view>
                      <view class="location">
                        <text v-if="item.workplace">{{ item.workplace }}</text>
                        <text v-if="item.trainee">{{ item.trainee }}</text>
                        <text v-if="item.degree">{{ item.degree }}</text>
                      </view>
                    </view>
                  </view>
                </view>
                <view class="post-button flex center-v">
                  <button v-if="item.isPosted === 1" class="flex center posted" @tap.stop="togglePostedJd(item, index)">
                    <text>已投递</text>
                  </button>
                  <button v-else class="flex center post" @tap.stop="togglePostJd(item, index)">
                    <text v-if="item.isPosted === 0">直接投递</text>
                    <text v-if="item.isPosted === 1">已投递</text>
                    <text v-if="item.isPosted === 2">重复投递</text>
                  </button>
                </view>
              </view>
              <view class="tip-box" v-if="postedJdModalList[index]" @tap.stop="togglePostedJd(item, index)">
                已投递，48小时内不能重复投递
              </view>
            </view>
          </view>
        </view>
        <view v-if="!jdInfoList.length">
          <no-data></no-data>
        </view>
        <!-- <long-list v-if="showNoData==false" :list="showList" :loading="loading2"></long-list> -->
        <!-- <view v-else>
          <no-data></no-data>
        </view> -->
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
      <!-- <view class="tag-search search-card" v-if="searchTags.keywordList.length">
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

      </view> -->
    </view>

    <uni-popup ref="popup" type="dialog">
      <uni-popup-dialog type="input" title="⚠️ 注意" content="是否清空历史搜索 ？" :duration="0" :before-close="true" @close="no" @confirm="yes">

      </uni-popup-dialog>
    </uni-popup>

  </view>
</template>
<script>
import {
  mapState
} from "vuex";
import dayjs from "dayjs";
  import store from "@/store";
  const {
    commit,
    state
  } = store;

import {
  get_elsearch_index,
  applet_elsearch_list,
  empty_search_history,
  delete_search_history
} from '@/api/search/index.js'
  import {
    get_my_cardInfo,
  } from "@/api/user";
  import {
    applet_jdboard_getCompanyInfoList,
    applet_jdBoard_positionList,
    applet_jdBoard_postPosition,
    applet_jdBoard_subscribeInfo,
    applet_jdBoard_getPostedCount
  } from "@/api/jdboard";
import {
  drawShareImg
} from '@/utils/canvas';
var customParseFormat = require('dayjs/plugin/customParseFormat')
  dayjs.extend(customParseFormat)
// 公益招聘历史搜索页
export default {
  name: "publicsearch",
  // components: {NoData},
  data() {
    return {
      screenJobStatus: true,
      changeCheckBox: false,
      typeButtonText: ["所有", "已投递", "未投递"],
      currentTypeindex: 0, //职位状态（所有、已投递、未投递）
      searchWord: "", //筛选关键词
      haveCareer: false, //是否有求职数据
      haveResume: false, //是否上传个人简历
      popupTitle: "", //提示语
      jdSelectList: [], // 职位选中列表
      jdListFlag: false, //true代表非筛选职位数据（公司或全部职位数据），false代表筛选职位数据（非公司或全部）

      jdSelectCount: 0, //选中职位的数量
      searchInputWords: "", //搜索框字符
      modalPopOut: false, //一键投递提示多选弹框
      postedJdModalList: [], //已投递职位点击提示的标记数组
      haveAutoSet: false, //是否有自动投递
      selectedList: {},
      showSearchBar: false,
      searchfocus: false,
      loadingJdInfoList:false,
      filterCurrentPage: 1, //当前分页下标
      filterPageSize: 10, //分页大小
      filterTotalPage: 1, //请求总页数
      params: {
        currentPage: 1,
        degree: "",
        pageSize: 10,
        famousType: 0,
        industry: [],
        postedStatus: 0,
        publishDate: [],
        salary: [],
        searchWord: "",
        workplace: "",

      },
      // 历史搜索 / 推荐搜索
      searchTags: {
        historyList: [],
        keywordList: []
      },
      more: 'more',
      showSearchWord: true, //是否展示历史搜索框
    }
  },
  watch: {
    jdSelectList: {
      //职位选中改变后，已选择职位总量变化
      handler(n, o) {
        let count = 0;
        n.forEach((item) => {
          if (item) count++;
        });
        this.jdSelectCount = count;
        if (!count) {
          this.clearCheckBox()
        }
      },
    },
  },
  mounted(){
  },
  computed: {
    ...mapState({
      jdInfoList: (state) => state.user.jdInfoList, //职位数据列表
    })
  },
  //下拉重新请求数据 该页面未设置下拉刷新
  onPullDownRefresh: function() {
    if (this.jdInfoList.length === 0) {
      return;
    }
    this.clearFilterJdInfoList();
    //请求时不重置已选中数组
    this.getFilterJdInfoList();
    uni.stopPullDownRefresh();
  },
  //到页面底部请求分页数据
  onReachBottom: function() {
    if (this.jdInfoList.length === 0) {
      return;
    }
    //请求时不重置已选中数组
    this.getFilterJdInfoList(true);
  },
  // 进入页面时获取历史记录，推荐关键词
  onShow() {
    this.get_tags()
    //检查用户信息和自动投递信息，设置tabBar高亮
    this.get_my_cardInfo();
    this.showAutoSetButton();
    // this.setTabBarIndex(2);
    const page = this.$mp.page
    if (typeof page.getTabBar === 'function' && page.getTabBar()) {
      page.getTabBar().setData({
        selected: 2
      })
    }
  },
  methods: {
    // 点击输入框弹出推荐搜索
    showRecommend(e){
      if(e.type==="focus" && this.showSearchWord===false){
        this.showSearchWord = true;
      }else if(e.type==="tap"){
        this.showSearchWord = false;
      }
    },
		// 清除搜索关键词置空结果列表
    clear(){
      this.params.searchWord = ''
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
      key ? this.params.searchWord = key : '';
      this.showSearchWord = false; //隐藏推荐搜索对话框
      this.confirm();
    },
    confirm() {
      this.searchWord = this.params.searchWord;
      this.filterCurrentPage = 1;
      this.famousType = 0;
      this.dateRange = [];
      this.salaryRange = []
      this.degreeRequire = '';
      this.jdYear = '';
      if(!this.searchWord.trim()) {
        this.toast('请输入搜索关键词')
        this.jdInfoList.length=0
        return
      }
      uni.showLoading({
        title: '加载中'
      })
      this.getFilterJdInfoList();
      this.showSearchWord = false; //隐藏推荐搜索对话框

    },

		// 获取推荐关键词以及历史记录
    get_tags() {
      return get_elsearch_index({}).then(res => {
        this.searchTags = res
        this.searchTags.historyList = this.searchTags.historyList.slice(0,8)
        this.data = res
      })
    },
    refreshBoardJdList() {
      this.clearFilterJdInfoList();
      this.getFilterJdInfoList();
    },
    parsePostedTime(postTime) {
      const time = dayjs(postTime).locale('zh-cn').format('MM月DD日 HH:mm');
      return time;
    },
    //原生的checkBox无法控制选中状态，重新请求列表后依然显示选中无法重置。
    //切换dom来重置checkBox的选中状态。
    clearCheckBox() {
      this.changeCheckBox = !this.changeCheckBox;
    },
    //获取用户求职信息
    async get_my_cardInfo() {
    	//获取信息
      var _that = this
    	await get_my_cardInfo().then((res1) => {
    		if(res1 && res1.myCardInfo){
    			this.haveCareer = !!res1.myCardInfo.haveCareer;
    			this.haveResume = !!res1.myCardInfo.haveResume;
    		}
    	});
    },
    //已设置自动投递显示‘修改投递’，未设置显示‘自动投递’
    showAutoSetButton() {
      applet_jdBoard_subscribeInfo({
        subscribeType: 1,
      }).then((res) => {
        this.haveAutoSet = !!res.id;
      });
    },
    //已投递职位点击提示记录列表修改
    togglePostedJd(item, index) {
      this.postedJdModalList.splice(index, 1, !this.postedJdModalList[index]);
      // 提示信息一秒后关闭
      setTimeout(() => {
        if (this.postedJdModalList[index]) {
          this.postedJdModalList.splice(index, 1, !this.postedJdModalList[index]);
        }
      }, 1000)
    },
    //重置职位筛选列表
    clearFilterJdInfoList() {
      this.filterCurrentPage = 1;
      this.famousType = 0;
      commit("user/setJdInfoList", []);
      //重置多选按钮的显示状态
      this.clearCheckBox();
    },
    //多选的选中
    multiCheck(e) {
      //判断是否选中
      if (e.detail.value[0] === "Y") {
        let count = 0;
        this.jdSelectList = this.jdSelectList.map((item, index) => {
          //判断是否已投递
          return this.jdInfoList[index].isPosted !== 1 && ++count <= 15;
        });
      } else {
        this.jdSelectList = this.jdSelectList.map((item) => false);
      }
    },
    //职位列表选中
    selectJd(index) {
      //如果职位已投递，则提示已投递后返回
      if (this.jdInfoList[index].isPosted === 1) {
        uni.showToast({
          title: "该职位已投递，请选择其他职位",
          icon: "none",
        });
        return;
      }
      //
      //改变职位选中数组，使用splice触发视图更新
      if (this.jdSelectCount < 30 || this.jdSelectList[index]) {
        this.jdSelectList.splice(index, 1, !this.jdSelectList[index]);
      } else if (this.jdSelectCount >= 30) {
        uni.showToast({
          title: '最多选中30个职位',
          icon: "none",
        })
      }
    },
    //跳转到职位详情页面
    navigateToJobDetail(item, index) {
      const {
        hasAuth
      } = store.state.user;
      if (!hasAuth) {
        this.$store.commit('user/setTapPop',true)
        return false;
      }

      const self = this;
      let isPersonPostJd = 0
      if((item.createFrom == 1 || item.createFrom == 2) && item.id && item.hrUserId) {  // createFrom1 并且企业id存在 即true 企业发布的职位 ，id不存在就是个人发布的
        uni.navigateTo({
          url: `/pages/enterprise/jd?enterpriseJdId=${item.id}&index=${index}`
        })
      }
      else {
        isPersonPostJd = 0
        uni.navigateTo({
          //给职位详情页传入职位ID，职位投递状态，职位列表的下标
          url: `../../me-pages/jobDetail?id=${item.id}&isPosted=${item.isPosted}&index=${index}&isPersonPostJd=${isPersonPostJd}`,
        });
      }
    },
    //完善职位信息弹窗
    popConfirm() {
      const url = this.haveResume ? '/me-pages/job-seek-info' : '/me-pages/upload-resume'
      uni.navigateTo({
        url,
        success: () => {
          this.closeConfirm();
        },
      });
    },
    closeConfirm() {
      // 弹窗关闭
      this.$refs.popup.close();
    },
    //设置自动投递
    autoPostSet() {
      const {
        hasAuth
      } = store.state.user;
      if (!hasAuth) {
        this.$store.commit('user/setTapPop',true)
        return false;
      }
      const role = uni.getStorageSync("role");
      if (role == "recruiter") {
        uni.showToast({
          icon: "none",
          title: "招聘者身份无法投递",
        });
        return false;
      }
      uni.navigateTo({
        url: "../../me-pages/set-auto-post",
      });
    },
    //直接投递的事件
    togglePostJd(item, index) {
      const {
        hasAuth
      } = store.state.user;
      if (!hasAuth) {
        this.$store.commit('user/setTapPop',true)
        return false;
      }
      const self = this;
      const role = uni.getStorageSync("role");
      //投递的合法性检查
      if (role == "recruiter") {
        uni.showToast({
          icon: "none",
          title: "招聘者身份无法投递",
        });
        return false;
      }
      //投递的合法性检查
      if (!this.checkCareer()) {
        return false;
      }
      //投递的合法性检查
      if (item.isPosted === 1) {
        uni.showToast({
          title: "该职位已投递，48小时内不能重复投递",
          icon: "none",
        });
        return false;
      }
      uni.showModal({
        title: "提示",
        content: "确定要投递?",
        success: (res) => {
          if (res.confirm) {
            applet_jdBoard_getPostedCount()
              .then(count => {
                if (count <= 0) {
                  uni.showToast({
                    icon: 'none',
                    title: '您今日已到达投递职位上限，请明日再来投递'
                  })
                  return;
                }
                applet_jdBoard_postPosition({
                  jdidArr: [item.id],
                }).then((res) => {

                  if (res == 0)
                    uni.showToast({
                      icon: 'none',
                      title: "职位不存在或已关闭",
                    });
                  else {
                    item.isPosted = 1;
                    item.postedTime = dayjs();
                    //投递完成后取消选中
                    if (self.jdSelectList[index]) {
                      self.jdSelectList[index] = false;
                    }
                    uni.showToast({
                      title: "投递成功",
                    });
                    self.$set(self.jdInfoList[index], 'postedType', res)
                  };
                });
              })
          }
        },
      });
    },
    //获取公司信息列表
    getCompanyInfoList() {
      return applet_jdboard_getCompanyInfoList({})
        .then((res) => {
          if (res.list && res.list.length) {
            var k =0;
            res.list.forEach(item => {
               k++
    					 this.companyInfoList.push({
                  id: 'item'+k,
                  avatar: item.avatar,
                  companyName: item.companyName
               })
    				})

          }
        })
        .finally(() => {});
    },
    //获取职位信息列表
    getFilterJdInfoList(isPullDown) {
      if (this.loadingJdInfoList) {
        return;
      }
      if (this.filterCurrentPage > this.filterTotalPage) {
        return;
      }
      uni.showLoading({
        title: '加载中'
      })
      this.loadingJdInfoList = true;
      //向后台请求职位信息，参数见接口文档
      return applet_jdBoard_positionList({
          currentPage: this.filterCurrentPage,
          // currentPage: 1,
          degree: "",
          pageSize: this.filterPageSize,
          famousType: 0,
          industry: [],
          postedStatus: 0,
          publishDate: [],
          salary: [],
          searchWord: this.params.searchWord,
          workplace: "",
        })
        .then((res) => {
          if(res.list.length===0){
            this.jdInfoList.length=0
          }
          // debugger
          if (res.list && res.list.length) {
            //若当前页是第一页，则设置职位列表为后台返回数组， 若非第一页则加入到当前职位数组
            //新加入职位数据要相应增加职位选中和已选中提示数组的数据，使其保持一致
            if (res.page.currentPage === 1) {
              this.jdSelectList = res.list.map(() => false);
              this.postedJdModalList = res.list.map(() => false);
              this.$store.commit("user/setJdInfoList", res.list);
            } else {
              this.$store.commit(
                "user/setJdInfoList",
                this.jdInfoList.concat(res.list)
              );
              //为选中列表开辟相应的空间
              this.jdSelectList = this.jdSelectList.concat(
                res.list.map((item) => false)
              );
              //提示列表开辟相应的空间
              this.postedJdModalList = this.postedJdModalList.concat(
                res.list.map((item) => false)
              );
            }
            this.filterCurrentPage = res.page.currentPage + 1;
            this.filterTotalPage = res.page.totalPage;
          }
          //如果是数据刷新，则取消职位选中。
          if (!isPullDown) {
            this.jdSelectList = this.jdSelectList.map((item) => false);
          }
          uni.hideLoading()
          this.loadingJdInfoList = false;
        })
        .catch((error) => {
         //console.log(error)
          uni.hideLoading();
          this.loadingJdInfoList = false;
        });
    },
    //取消勾选
    clearJdCheck() {
      this.jdSelectList = this.jdSelectList.map((item) => false);
    },
    //一键投递
    setJdOneKeyPost() {
      const {
        hasAuth
      } = store.state.user;
      if (!hasAuth) {
        this.$store.commit('user/setTapPop',true)
        return false;
      }
      const self = this;
      const role = uni.getStorageSync("role");
      if (role == "recruiter") {
        uni.showToast({
          icon: "none",
          title: "招聘者身份无法投递",
        });
        return false;
      }
      //检查用户的求职信息
      if (!this.checkCareer()) {
        return false;
      }
      if (self.jdInfoList && self.jdInfoList.length) {
        //jdPostList是所有已选中的未投递职位
        let jdPostList = self.jdInfoList
          .filter(function(item, index) {
            return !(item.isPosted === "1") && self.jdSelectList[index];
          }, self)
          .map(function(item) {
            return item.id;
          });
        //若jdPostList为空则提示多选
        if (!(jdPostList && jdPostList.length)) {
          self.modalPopOut = true;
          setTimeout(() => {
            self.modalPopOut = false;
          }, 3000);
          return;
        }
        uni.showModal({
          title: "提示",
          content: "确定要一键快投?",
          success: (res) => {
            if (res.confirm) {
              uni.showLoading({
                title: "处理中...",
              });
              applet_jdBoard_getPostedCount()
                .then(res => {
                  if (res <= 0) {
                    uni.showToast({
                      icon: 'none',
                      title: '您今日到达投递职位上限，请明日再来投递'
                    })
                    return;
                  }
                  const availableCount = res;
                  const len = jdPostList.length;
                  jdPostList.splice(availableCount, len - availableCount > 0 ? len - availableCount : 0);
                  applet_jdBoard_postPosition({
                      jdidArr: jdPostList,
                    })
                    .then((res) => {
                      if (res) {
                        //投递完职位类型转换为所有
                        if (res == 0)
                          uni.showToast({
                            title: "职位不存在或已关闭",
                            icon: "none",
                            success: () => {
                              //投递成功后取消选中
                              self.clearJdCheck();
                            },
                          });
                        else {
                          if (self.currentTypeindex == 2) {
                            self.currentTypeindex = 1;
                          }
                          //重新请求职位数据
                          self.clearFilterJdInfoList();
                          self.getFilterJdInfoList();
                          uni.showToast({
                            title: "批量投递操作成功",
                            icon: "none",
                            success: () => {
                              //投递成功后取消选中
                              self.clearJdCheck();
                            },
                          });
                        }
                      }
                    })
                    .finally(() => {
                      uni.hideLoading();
                    });
                })
            }
          },
        });
      } else {
        uni.showToast({
          title: "职位列表为空",
          icon: "none",
        });
      }
    },
    //检查用户求职数据
    checkCareer() {
      if (!this.haveResume) {
        this.popupTitle = '您的简历还未上传，是否去上传简历';
        this.$refs.popup.open();
        return false;
      }
      if (!this.haveCareer) {
        this.popupTitle = '您的求职信息还未完善，是否去完善求职信息';
        this.$refs.popup.open();
        return false;
      }
      return true;
    },
    async loadAllData(){
      await this.get_my_cardInfo();
      this.getCompanyInfoList();
      this.getFilterJdInfoList();
      //为了与企业发布和修改职位同步
      uni.$on('refreshBoardJdList', this.refreshBoardJdList)
    }
  }
}
</script>
<style lang="scss">
.search-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #F9F9F9 0%, #F1F1F1 100%);
  box-sizing: border-box;
  .form-con {
    width: 693.84rpx;
    margin: 0 30.79rpx 30px;
    box-sizing: border-box;
    padding: 16.3rpx 27.17rpx 30rpx 27.17rpx;
    border-radius: 9.05rpx;
    background-color: #ffffff;
    margin-top: 38.04rpx;

    .card {
      .img {
        margin-top: 14.49rpx;
      }
    }

    .label {
      display: flex;
      width: 100%;
      font-size: 14px;
      font-weight: bold;
      color: #4a4a4a;
      padding: 3.62rpx 0;
      flex-direction: row;
      justify-content: space-between;

      view {
        padding: 10rpx;
      }

      .all-company-button {
        font-weight: initial;
        color: grey;
      }
    }

    .title {
      position: relative;
      font-size: 14px;
      font-weight: bold;
      color: #4a4a4a;
      margin-bottom: 14rpx;

      .pop-box {
        position: absolute;
        top: -136rpx;
        left: 80rpx;

        .box1 {
          font-size: 26rpx;
          color: #ffffff;
          height: 120rpx;
          line-height: 120rpx;
          background-color: rgba(90, 90, 90, 0.8);
          border-radius: 5px;
          padding: 0rpx 60rpx;
          font-weight: initial;
        }

        .arrow {
          width: 0rpx;
          height: 0rpx;
          margin-left: 64rpx;
          border-left: 10rpx solid transparent;
          border-right: 10rpx solid transparent;
          border-top: 20rpx solid rgba(90, 90, 90, 0.8);
        }
      }

      .r-btn {
        padding: 0rpx 12.68rpx;
        font-size: 12px;
        border-radius: 5px;
        color: #ffffff;
        background-color: #034462;
        margin-right: 10rpx;
        line-height: 60rpx;
      }

      button {
        line-height: 60rpx;
        color: #ffffff;
        border-radius: 5px;
        font-size: 12px;
        width: 160.11rpx;
        height: 60rpx;
        background-color: #034462;
      }

      .searchbtnhistory {
          position: relative;
          line-height: 56rpx;
          margin-left: 18.11rpx;
          font-size: 12px;
          border-radius: 5px;
          color: #034462;
          border: #034462 2rpx solid;
          overflow: inherit;

            background-color: #ffffff;

      }
    }

    .job-card {
      .job-label {
        min-height: 180rpx;
        overflow: hidden;
        align-items: center;
        position: relative;

        .detail-box {
          width: -webkit-fill-available;
          justify-content: space-between;

          .Avatar {
            width: 59.78rpx;
            height: 68.84rpx;
          }

          .position-detail {
            padding: 20rpx 0rpx;

            .companyAvatar {
              position: relative;
              margin: 10rpx;
              flex-shrink: 0;
              width: 68.84rpx;
              height: 68.84rpx;
              border-radius: 50%;
              overflow: hidden;
              background: #cccccc no-repeat;
              background-size: 100% 100%;
              image {
                position: absolute;
                width: 100%;
                height: 100%;
              }
              .selected {
                position: absolute;
                height: 68.84rpx;
                width: 68.84rpx;
                border-radius: 50%;
                background-color: rgba(3, 68, 98, 0.7);
                .iconfont {
                  height: 68.84rpx;
                  width: 68.84rpx;
                  line-height: 68.84rpx;
                  font-size: 68.84rpx;
                  color: #f1f1f1;
                }
              }

              .un-selected {
                height: 68.84rpx;
                width: 68.84rpx;
              }
            }

            .job-name {
              font-size: 15px;
              font-weight: bold;

              .post-time {
                font-size: 12px;
                color: #37A2EB;
                background-color: #FFFFFF;
              }
            }

            .company-name {
              margin: 3.62rpx auto 14.49rpx;
              font-size: 13px;
            }

            text {
              background-color: #e9e9e9;
              margin-right: 18.11rpx;
              padding: 1.81rpx 14.49rpx;
              font-size: 12px;
              color: #5a5a5a;
              border-radius: 5.43rpx;
            }
          }

          .post-button {
            button {
              margin-left: 20rpx;
              padding: 7.24rpx 12.68rpx;
              width: 124rpx;
              height: 56rpx;
              padding: 0;
              border-radius: 9.05rpx;
              font-size: 12px;
              color: #ffffff;
              font-weight: bold;
            }

            .posted {
              background-color: #e9e9e9;
              color: #5a5a5a;
            }

            .post {
              background-color: #37a2eb;
            }

            .qrcode {
              background-color: #034462;
            }
          }
        }

        .tip {
          position: relative;
          left: -210rpx;
        }

        .tip-box {
          display: flex;
          align-items: center;
          position: absolute;
          right: 0rpx;
          height: 180rpx;
          width: 190rpx;
          background-color: rgb(249, 157, 36);
          color: azure;
          padding: 0rpx 6rpx;
        }
      }

      border-bottom: 1px solid #ececec;
    }

    .checkbox {
      line-height: 60rpx;
      font-size: 24rpx;
      color: #5a5a5a;
    }
  }

  .form-con:last-child {
    margin-bottom: 20px;
  }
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
      margin: 0rpx 80rpx 20rpx 80rpx;
      justify-content: space-around;
      .type-item {
        font-size: 34rpx;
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
