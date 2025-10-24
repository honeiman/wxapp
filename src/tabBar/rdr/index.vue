/*
* @Description: 公益看板页面
* @Version: 1.0.0
* 李松阳
*/
<template>
  <page-meta :page-style="isMapImage?'overflow: hidden;' : 'overflow: auto;'"></page-meta>
  <view class="box">
    <movable-area class="movableArea" v-show="exitMap">
      <movable-view id="mapImg" class="movableView" :position="mapPosition" :x="x" :y="y" :direction="direction"
        :damping="damping" @change="onChange" @touchend="onTouchend">
        <image @tap.stop="mapImage" class="mapImage"
          src="https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202305121742340.png" mode="">
        </image>
      </movable-view>
    </movable-area>
    <view :animation="animationData" class="mapIndex" v-if='fromApp'>
      <map-index class="map-index" v-if="setAncho"></map-index>
      <job-map class="job-map" :haveResume="haveResume" :haveCareer="haveCareer" v-if='goMap'></job-map>
    </view>
    <view class="rdr-center" :style="{paddingTop:paddingTop}">
      <uni-nav-bar id="unb" class="nav-bar-top" :fixed="true" color="#ffffff" :border="false" :status-bar="true"
        title="公益招聘" titleAlign="center">
        <view slot="left"> </view>
      </uni-nav-bar>
      <auth-popup></auth-popup>
      <swiper :indicator-dots="true" :autoplay="true" :interval="4000" :duration="1000" class="swiper" circular>
        <swiper-item v-for="(item, index) in swiperList" :key="index" :id="item._id">
          <navigator :url="item.linkUrl">
            <image :src="item.posterCover" mode="widthFix" style="width: 100vw;"></image>
          </navigator>
        </swiper-item>
      </swiper>

      <view class="rdr-content">
        <view class="select-button flex between">
          <view v-if="role=='recruiter'" class="left-button flex left center-v">
            <button type="default" v-for="(item, index) in typeButtonText" :key="index"
              :class="[{ active: true }, 'btn flex center']" @tap="changeIndex(index)">
              {{ item }}
            </button>
          </view>
          <view v-else class="left-button flex left center-v">
            <button type="default" v-for="(item, index) in typeButtonText" :key="index"
              :class="[{ active: index == currentTypeindex }, 'btn flex center']" @tap="changeIndex(index)">
              {{ item }}
            </button>
          </view>
          <view class="right flex">
            <view class="iconfont icon-sousuodianjihou" @tap="toSearch"></view>
            <button class="filterButton" @tap.stop="toSelectCity">
              {{jobPlace || defaultPlace || (role=='recruiter'? '地区' : '意向地')}}
              <view class="sj"></view>
              <view class="clearIcon" v-if="jobPlace" @tap.stop="clearPlace">
                <uni-icons type="clear" color="#034462" size="20"></uni-icons>
              </view>
            </button>
            <button v-if="role=='recruiter'" class="filterButton" @tap="toCareerFilter">
              筛选{{getFilterLength()}}
              <view class="sj"></view>
            </button>
            <button v-else class="filterButton" @tap="toFilter">
              筛选{{getFilterLength()}}
              <view class="sj"></view>
            </button>

          </view>
        </view>

        <view v-else class="form-con" style="padding: 16.3rpx 27.17rpx 12.17rpx 0rpx;" v-if="showSearchBar">
          <view class="entercontain flex center-v">
            <view class="middle">
              <uni-search-bar :placeholder="`${role=='recruiter' ? '可搜索工作企业名称或院校':'可搜索职位或企业'}`" v-model="searchBarVal"
                cancelButton="none" :focus="true" class="middle" bgRadius="3" @confirm="searchKey" ref="searchBar"
                style="height: 100%;"></uni-search-bar>
            </view>
            <button v-if="role=='recruiter'" class="searchbtnhistory" @tap="clickSearch">
              搜索
            </button>
            <button v-else class="searchbtnhistory" @tap="gotoSearch">
              历史搜索
            </button>
          </view>
        </view>

        <!--筛选条件框-->

        <!--企业和职位选择-->
        <view>
          <!--企业选择-->
          <view class="form-con" :style="{height: cardHeight + 'rpx'}">
            <view class="card">
              <view v-if="role=='recruiter'" class="label">
                <view>招聘岗位</view>
                <view class="all-company-button" @tap="showAllJobs()">查看全部</view>
              </view>
              <view v-else class="label">
                <view>认证企业</view>
                <view class="all-company-button" @tap="showAllCompany()">查看全部</view>
              </view>
            </view>
            <view class="entercontain">
              <uni-icons v-show="srlleft" class="flex center iconarrow" @tap.stop="changePre()" type="arrowleft"
                color="#9b9b9b" size="23"></uni-icons>
              <view v-show="!srlleft" :style="{width: '23px'}"></view>
              <view class="middle">
                <scroll-view v-if="role=='recruiter'" scroll-x="true" class="scroll-X" :scroll-into-view="scrollView"
                  @scrolltoupper="eventupper()" @scrolltolower="eventlower" @scroll="eventscroll">
                  <view class="icon-box">
                    <view v-for="(item, index) in jobTitleList" :key="index" :id="item.id"
                      @tap.stop="changeJobTab(item)">
                      <view class="job-name text-ellipsis"
                        :class="[curSelJobIndex==index ? 'focusText text-ellipsis centerText' : 'text-ellipsis centerText']">
                        {{item.abbr}}
                      </view>
                    </view>
                  </view>
                </scroll-view>
                <scroll-view v-else scroll-x="true" class="scroll-X" :scroll-into-view="scrollView"
                  @scrolltoupper="eventupper()" @scrolltolower="eventlower" @scroll="eventscroll">
                  <view class="icon-box">
                    <view class="icon" v-for="(item, index) in companyInfoList" :key="index" :id="item.id"
                      @tap.stop="changeCompany(item)">
                      <image :src="
                    item.avatar || 'https://qiniu.chinardr.net/enterprise_default_logo.png'
                  " :title="item.companyName">
                      </image>
                      <view class="company-name text-ellipsis">{{item.companyName}}</view>
                    </view>
                  </view>
                </scroll-view>
              </view>
              <uni-icons v-show="srlright" class="flex center rightarrow" type="arrowright" @tap.stop="changeLast()"
                color="#9b9b9b" size="23"></uni-icons>
              <view v-show="!srlright" :style="{width: '23px'}"></view>
            </view>
          </view>


          <!-- 推荐职位投递 -->
          <view class="form-con">
            <view v-show="role!='recruiter'" class="title flex between center-v">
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
                <button v-if="haveAutoSet" type="default" class="r-btn" @tap="autoPostSet()">
                  修改订阅
                </button>
                <button v-else type="default" class="r-btn" @tap="autoPostSet()">
                  +订阅投递
                </button>
                <view class="onebutton">
                  <button type="default" @tap="setJdOneKeyPost">
                    一键快投
                  </button>
                </view>
              </view>
            </view>
            <view class="job-card" v-show="role=='recruiter'" v-for="(item, index) in jdInfoList" :key="item.id"
              @tap="talkTo(item,index)">
              <view class="job-label flex between">
                <view :class="[
                  'detail-box',
                  'flex',
                  postedJdModalList[index] ? 'tip' : '',
                ]">
                  <view class="position flex">
                    <view class="position-detail flex">
                      <view>
                        <view class="job-name">{{ item.jobTitle? item.jobTitle:'' }}
                          <text class="post-time">
                            {{ item.workPlace? '['+item.workPlace+']':''}}
                          </text>
                        </view>
                        <view class="real-name text-ellipsis" @tap.stop="toMainPage">
                          {{ item.realName || item.nickName || ''}}
                        </view>
                        <view class="gongzistl flex">
                          <view class="xinzistl">
                            {{item.salary?item.salary:''}}
                            <text class="xinzitxt">
                              {{'期望薪资(月)'}}
                            </text>
                          </view>
                        </view>
                        <view class="user-des">
                          {{item.des?item.des:''}} | {{item.workYear? item.workYear:'-'}} | {{item.degree}}
                        </view>
                      </view>
                    </view>
                  </view>
                  <view class="position-detail">
                    <view class="userAvatar" @tap.stop="selectCareer(index)">
                      <image v-if="item.avatar" :src="item.avatar"></image>
                      <image v-else src="https://qiniu.chinardr.net/static/jdLogo.jpg">
                      </image>
                    </view>

                  </view>
                </view>
              </view>
            </view>
            <view v-show="role!='recruiter'" class="job-card" v-for="(item, index) in jdInfoList" :key="item.id"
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
                        <image v-else src="https://qiniu.chinardr.net/static/jdLogo.jpg">
                        </image>
                        <view class="selected" v-if="jdSelectList[index]">
                          <view class="iconfont icon-gouxuan"></view>
                        </view>
                        <view class="un-selected" />
                      </view>
                      <view>
                        <view class="job-name">{{ item.position?item.position:'' }}
                          <text v-if="item.postedTime" class="post-time">
                            {{parsePostedTime(item.postedTime)+(parseInt(item.postedType,10)===1?'投递':'自动投递')}}
                          </text>
                        </view>
                        <view class="company-name">{{ item.companyName?item.companyName:'' }}</view>
                        <view class="location">
                          <text v-if="item.workplace">{{ item.workplace }}</text>
                          <text v-if="item.trainee">{{ item.trainee}}</text>
                          <text v-if="item.degree">{{ item.degree }}</text>
                        </view>
                      </view>
                    </view>
                  </view>
                  <view class="post-button flex center-v">
                    <button v-if="item.isPosted === 1" class="flex center posted"
                      @tap.stop="togglePostedJd(item, index)">
                      <text>已投递</text>
                    </button>
                    <button v-else class="flex center post" @tap.stop="togglePostJd(item, index)">
                      <text v-if="item.isPosted === 0">直接投递</text>
                      <text v-if="item.isPosted === 1">已投递</text>
                      <text v-if="item.isPosted === 2">重复投递</text>
                    </button>
                    <!--                <button v-else class="flex center qrcode" @tap.stop="togglePostJd(item)"><text>关注投递</text></button>-->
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
        </view>

        <uni-popup ref="popup" type="dialog">
          <uni-popup-dialog type="input" title="提示" :content="popupTitle" :duration="2000" :before-close="true"
            @close="closeConfirm" @confirm="popConfirm"></uni-popup-dialog>
        </uni-popup>
      </view>
    </view>
  </view>
</template>

<script>
  import dayjs from "dayjs";
  import store from "@/store";
  const {
    commit,
    state
  } = store;
  import {
    mapState
  } from "vuex";
  import {
    applet_mapAncho2_getAncho,
  } from '@/api/map'
  import {
    applet_jdboard_getCompanyInfoList,
    applet_jdBoard_positionList,
    applet_jdBoard_postPosition,
    applet_jdBoard_subscribeInfo,
    applet_jdBoard_getPostedCount,
    applet_jdBoard_getSwiper
  } from "@/api/jdboard";
  import {
    get_my_cardInfo,
    get_my_companyJobs,
    get_hr_positionUsers
  } from "@/api/user";
  import {
    getEnterpriseHrEmail
  } from '@/api/common'
  var customParseFormat = require('dayjs/plugin/customParseFormat')
  dayjs.extend(customParseFormat)

  export default {
    data() {
      return {
        x: 0,
        y: 100,
        x1: 0,
        x2: 0,
        y1: 0,
        y2: 0,
        move: {
          x: 0,
          y: 0
        },
        mapWidth: '100vw',
        mapHeight: '100vh',
        swiperList: [], //轮播图数据
        screenJobStatus: true,
        changeCheckBox: false,
        title: "人大人",
        typeButtonText: ["所有", "已投递", "未投递"],
        typeHRButtonText: ["人才订阅", "发布职位"], //hr 雇主按钮
        currentTypeindex: 0, //职位状态（所有、已投递、未投递）
        searchWord: "", //筛选关键词
        searchBarVal: {}, // searchbar 当前的内容
        companyInfoList: [], //看板展示的公司职位数据
        jobTitleList: [], //看板展示的hr角色招聘职位
        haveCareer: false, //是否有求职数据
        haveResume: false, //是否上传个人简历
        popupTitle: "", //提示语
        jdSelectList: [], // 职位选中列表
        //筛选数据的标准
        position: [], //行业范围
        salaryRange: [], //薪资范围
        dateRange: [], //日期范围
        degreeRequire: "", //学历
        jdYear: '', //工作经验要求
        jobtitle: '', //当前所选职位名称
        currentSelect: 2, //筛选栏显示的下标
        isSelect: false, //是否显示筛选栏
        salaryIndex: NaN, //薪资选择项下标（初始不选择）
        dateIndex: NaN, //日期选择项下标
        degreeIndex: NaN,
        cutFlag: 0, //是否是分词结果
        cardHeight: 260,
        nowDate: "", //用户选择的职位筛选当前时间
        fromDate: "", //用户选择的职位筛选起始时间
        jdListFlag: false, //true代表非筛选职位数据（公司或全部职位数据），false代表筛选职位数据（非公司或全部）
        //筛选请求的列表的参数
        filterCurrentPage: 1, //当前分页下标
        filterPageSize: 20, //分页大小
        filterTotalPage: 1, //请求总页数
        // businessSelectTitle: "", //行业选择显示
        famousType: 0, //是否点击的是名企图标 展示其中职位(需要按照投递优先)
        jdSelectCount: 0, //选中职位的数量
        searchInputWords: "", //搜索框字符
        modalPopOut: false, //一键投递提示多选弹框
        postedJdModalList: [], //已投递职位点击提示的标记数组
        haveAutoSet: false, //是否有自动投递
        selectedList: {},
        showSearchBar: false,
        searchfocus: false,
        loadingJdInfoList: false,
        toScrollPos: "item0",
        curScrollIndex: 0,
        curSelJobIndex: 0, //如果是Hr当前选择招聘职位索引
        scrollView: '',
        srlleft: false,
        srlright: true,
        hold_Job_Place: '', //用于保存页面初始化时用户的意向地
        userRole: 1, // 1 人才 2 雇主
        isMapImage: false,
        fromApp: false,
        setAncho: false,
        paddingTop: null,
        animationData: {}, //动画样式
        animation: null, //创建的动画实例
        screenWidth: '', //设备的宽度
        enterpriseId: null, // 企业id
        email: "", // 邮箱,
        min_age: 0,
        max_age: 0,
        role_pre: '', //上次的角色
        inputKeyWord: '', //搜索框输入的内容
        goMap: false
      };
    },
    computed: {
      ...mapState({
        screenJobDetail: (state) => state.common.screenJobDetail, //从转发过来要筛选的职位详情
        jdInfoList: (state) => state.user.jdInfoList, //职位数据列表
        list: (state) => state.common.businessList, //行业选择列表
        businessCheckList: (state) => state.common.businessCheckList, //行业选中项
        jobPlace: (state) => state.components.placeFilterSelect, //位置选中项
        userInfo: (state) => state.user.userInfo,
        goJobMap: (state) => state.user.goJobMap,
        exitMap: (state) => state.user.exitMap,
        isFromApp: (state) => state.user.isFromApp,
        mapShow: (state) => state.user.mapShow,
        isEnterpriseEnabled: (state) => state.user.isEnterpriseEnabled,
        role: (state) => state.user.role
      })
    },
    watch: {
      mapShow: {
        handler(newVal) {
          if (newVal) {
            this.changeScale()
            this.animation.scale(1, 1).step()
            this.animationData = this.animation.export()
          } else {
            this.changeScale()
            this.animation.scale(0, 0).step()
            this.animationData = this.animation.export()
          }
        }
      },
      exitMap: {
        handler(newVal) {
          if (newVal) {
            this.isMapImage = false
          } else {
            this.isMapImage = true
          }
        },
        immediate: true,
        deep: true,
      },
      screenJobDetail: {
        handler(jobDetail) {
          if (jobDetail && (this.role != 'recruiter')) { //如果jobDetail存在不为null则说明从转发页过来要筛选职位
            this.screenJobStatus = false
            this.workplace = jobDetail.jobPlace
            this.searchWord = jobDetail.jdPosition
            const filterParams = {
              currentPage: 1,
              degree: "",
              famousType: 0,
              industry: [],
              pageSize: this.filterPageSize,
              postedStatus: 0,
              publishDate: [],
              salary: [],
              searchWord: this.searchWord,
              workplace: this.workplace
            }
            applet_jdBoard_positionList(filterParams).then(res => {
              if (res.list && res.list.length) {
                this.jdSelectList = res.list.map(() => false);
                this.postedJdModalList = res.list.map(() => false);
                this.$store.commit("user/setJdInfoList", res.list);
              }
            })
          }
        },
        immediate: true
      },
      jobPlace: {
        //地点更新后重新请求职位数据，筛选框隐藏
        handler(n, o) {
          this.clearFilterJdInfoList();
          if (this.role == 'recruiter') {
            this.getFilterCareerInfoList();
          } else {
            this.getFilterJdInfoList();
          }
        },
      },
      currentTypeindex: {
        //职位类型（所有、选中、未选中）改变后重新请求
        handler(n, o) {
          // this.resetFilterSet();
          this.clearFilterJdInfoList();
          this.getFilterJdInfoList();
        },
      },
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
    onLoad() {
      let outter = uni.createSelectorQuery().in(this).select('#unb');
      outter.fields({
        size: true
      }, data => {
        this.paddingTop = data.height + 'px'
        this.screenWidth = data.width
      }).exec()
      let mapImg = uni.createSelectorQuery().in(this).select('#mapImg');
      mapImg.fields({
        rect: true,
      }, data => {}).exec()
      this.loadAllData()
      this.getswiperList();
      // uni.showTabBar()
      uni.hideTabBar()
      uni.getSystemInfo({
        success: (res) => {
          this.x1 = 0;
          this.x2 = parseInt(res.windowWidth) - 50;
          this.y1 = 0;
          this.y2 = parseInt(res.windowHeight) - 20;
          setTimeout(() => {
            if (this.position == 1 || this.position == 2) this.y = parseInt(this.y2 * 0.2);
            if (this.position == 3 || this.position == 4) this.y = parseInt(this.y2 * 0.8);
            if (this.position == 1 || this.position == 3) this.x = parseInt(this.x1);
            if (this.position == 2 || this.position == 4) this.x = parseInt(this.x2);
            this.move.x = this.x;
            this.move.y = this.y;
          }, 1000)
        }
      })
      if (this.isFromApp) {
        if (this.userRole != 1) {
          console.log(this.userRole)
          return
        }
        this.fromApp = true
        // applet_mapAncho2_getAncho({
        //   type: 1,
        //   userid: uni.getStorageSync("userid")
        // }).then(res => {
        //   if (res.length == 0) {
        //     this.setAncho = true
        //   } else {
        this.goMap = true
        //   }
        // })
      } else {
        this.fromApp = false
        this.isMapImage = false
      }
    },
    onShow() {
      //检查用户信息和自动投递信息，设置tabBar高亮
      if (this.role == 'recruiter') {
        this.typeButtonText = ["人才订阅", "发布职位"]
        this.cardHeight = 210
        getEnterpriseHrEmail().then(res => {
          this.email = res.hrEmail;
          this.enterpriseId = res.enterpriseId;
        })
      } else {
        this.cardHeight = 260
        this.typeButtonText = ["所有", "已投递", "未投递"]
      }
      this.get_my_cardInfoFun();
      this.showAutoSetButton();
      // this.setTabBarIndex(2);
      const page = this.$mp.page
      if (typeof page.getTabBar === 'function' && page.getTabBar()) {
        page.getTabBar().setData({
          selected: 2,
          show: true
        })
      }
    },
    onHide() {
      this.haveResume = false;
      this.haveCareer = false;
    },
    //下拉重新请求数据
    onPullDownRefresh: function() {
      if (this.jdInfoList.length === 0) {
        return;
      }
      this.clearFilterJdInfoList();
      //请求时不重置已选中数组
      if (this.role == 'recruiter') {
        this.getFilterCareerInfoList();
      } else {
        this.getFilterJdInfoList();
      }

      uni.stopPullDownRefresh();
    },
    //到页面底部请求分页数据
    onReachBottom: function() {
      if (this.jdInfoList.length === 0) {
        return;
      }
      //请求时不重置已选中数组
      if (this.role == 'recruiter') {
        this.getFilterCareerInfoList(true);
      } else {
        this.getFilterJdInfoList(true);
      }
    },
    onShareAppMessage(e) {
      return {
        title: '公益招聘平台-让好工作来找我',
        path: this.makeSharePath({
          jumpUrl: `/tabBar/rdr/index`,
          upchannel: "weixin_share",
        }),
        imageUrl: 'https://qiniu.chinardr.net/60347c5ad754736721e4c691_202203241049242.png'
      }
    },
    props: {
      damping: {
        type: Number,
        default: 10
      },
      direction: {
        type: String,
        default: "all"
      },
      mapPosition: {
        type: Number,
        default: 4
      }
    },
    methods: {
      changeScale() {
        let scaleX = this.screenWidth - 25 + 'px'
        let scaleY = this.y + 25 + 'px'
        var animation = uni.createAnimation({
          duration: 1000,
          timingFunction: 'ease',
          transformOrigin: `${scaleX} ${scaleY}`,
        })
        this.animation = animation
      },
      input(e) {
        let value = e.value.trim()
        this.inputKeyWord = value
      },
      onChange(e) {
        if (e.detail.source === "touch") {
          this.move.x = e.detail.x;
          this.move.y = e.detail.y;
        }
      },
      getFilterLength() {
        //selectedList
        var ob = Object.keys(this.selectedList)
        var len = 0
        if (this.role == 'recruiter') {
          ob.forEach(itemkey => {
            if (itemkey != 'dateSelection')
              len++;
          })
        } else {
          ob.forEach(itemkey => {
            if (itemkey != 'range')
              len++;
          })
        }
        return len > 0 ? '·' + len : ''
      },
      //跳转到聊天
      talkTo(item, index) {
        var citem = this.jdInfoList[index]
        const url = `/message/TUI-Chat/chat?conversationID=C2C${citem.userid}`;
        uni.navigateTo({
          url
        });
      },
      onTouchend() {
        this.x = this.move.x;
        this.y = this.move.y;
        setTimeout(() => {
          if (this.move.x < this.x2 / 2) this.x = this.x1;
          else this.x = this.x2;
        }, 100)
      },
      mapImage() {
        this.isMapImage = !this.isMapImage
        this.mapWidth = this.mapWidth === 0 ? "100vw" : 0
        this.$store.commit('user/setExitMap', false)
        this.$forceUpdate()
        this.$store.commit('user/setMapShow', true)
      },
      refreshBoardJdList() {
        this.clearFilterJdInfoList();
        this.getFilterJdInfoList();
      },
      //按角色刷新指定列表
      refreshSpcialList() {
        if (this.role == 'recruiter') { //雇主
          this.get_my_cardInfoFun(true);
        } else {
          this.refreshBoardJdList();
        }
      },
      //跳转到活动页面
      navToRegister() {
        uni.navigateTo({
          url: '/person-pages/register/link-register'
        })
      },
      // // 获取位置
      // getLocation() {
      //   uni.showLoading({
      //     mask: true,
      //     title: '加载中'
      //   })
      //   return new Promise((resolve, reject) => {
      //     uni.getLocation({
      //       success: (result) => {
      //         const {
      //           latitude,
      //           longitude
      //         } = result;
      //         //坐标反解析
      //         qqmapsdk.reverseGeocoder({
      //           sig: 'IY8VQNp113ozZst93BvRzITKd9SCbibg', // 必填
      //           location: {
      //             latitude,
      //             longitude
      //           },
      //           success: ({
      //             result
      //           }) => {
      //             this.defaultPlace = result.ad_info.city.split('市')[0]
      //             uni.setStorageSync('location', result)
      //             resolve()
      //           },
      //           fail: (err) => {
      //             // this.toast('拒绝授权获取位置信息可能导致无法发布视频')
      //             reject(err)
      //           }
      //         })
      //       },
      //       fail: err => {
      //         reject(err)
      //       }
      //     })
      //   })

      // },
      //跳转到活动页面
      navToLinkRegister() {
        uni.navigateTo({
          url: '/person-pages/register/register'
        })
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
      //跳转到人大人官网页面
      toRDR() {
        uni.navigateTo({
          url: "../../me-pages/about?url=" + "https://www.chinardr.net",
        });
      },
      //获取用户求职信息
      async get_my_cardInfoFun(forcefresh) {
        //获取信息
        var _that = this
        if (_that.role == 'recruiter') { //雇主
          if (_that.role_pre != _that.role || (_that.jobTitleList.length == 1 && _that.jobTitleList[0].name ==
              "暂无") || (_that.jobTitleList.length == 0) || (forcefresh == true)) {
            _that.role_pre = _that.role
            _that.$store.commit("user/setJdInfoList", []);
            await get_my_companyJobs().then((resjob) => {
              if (resjob && resjob.data.list) {
                _that.curSelJobIndex = 0
                _that.jobTitleList = []
                var k = 0
                for (let job of resjob.data.list) {
                  job.id = 'item' + k,
                    job.index = k
                  var jobname = job.name.length > 6 ? job.name.substring(0, 6) + '...' : job.name
                  job.abbr = jobname
                  k++
                  _that.jobTitleList.push(job)
                }
              }

            });
            if (_that.jobTitleList.length == 0) {
              _that.jobTitleList.push({
                name: '暂无',
                id: 'item0',
                index: 0,
				abbr:'暂无'
              })
            }
            if (_that.jobTitleList.length > 0) {
              _that.curSelJobIndex = -1
              _that.changeJobTab(_that.jobTitleList[0])
            }

          }
        } //雇主
        else {
          this.getCompanyInfoList();
          if (_that.role_pre != _that.role) {
            _that.role_pre = _that.role
            _that.$store.commit("user/setJdInfoList", []);

          }

          this.getFilterJdInfoList();
        }
        await get_my_cardInfo().then((res1) => {
          if (res1 && res1.myCardInfo) {
            this.haveCareer = !!res1.myCardInfo.haveCareer;
            this.haveResume = !!res1.myCardInfo.haveResume;
            _that.userRole = res1.myCardInfo.userRole
            //state.components.placeFilterSelect = res1.myCardInfo.intentionWorkPlace
            if ((res1.myCardInfo.userRole == 1) && res1.myCardInfo.initialWorkPlace && (_that
                .hold_Job_Place != res1.myCardInfo.initialWorkPlace)) {
              _that.hold_Job_Place = res1.myCardInfo.initialWorkPlace
              this.$store.commit('components/confirm_place', res1.myCardInfo.initialWorkPlace)
            }
            //if ( res1.myCardInfo.userRole == 2 )
            //{
            //  _that.enterpriseId = res1.myCardInfo.activeEnterpriseId
            //}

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
      // 控制显示搜索框
      toSearch() {
        this.showSearchBar = !this.showSearchBar
        if (this.showSearchBar) {
          this.searchfocus = true

        } else {
          this.searchWord = "";
          this.searchBarVal = {
            value: ''
          }
          this.famousType = 0;
        }
      },
      //关键词搜索图标点击函数，重新请求职位数据
      searchKey(e) {
        this.searchWord = e.value;
        this.filterCurrentPage = 1;
        this.famousType = 0;
        this.dateRange = [];
        this.salaryRange = []
        this.degreeRequire = '';
        this.jdYear = '';
        this.clearFilterJdInfoList();

        if (this.role == 'recruiter') {
          this.getFilterCareerInfoList()
          this.selectedList = {}
        } else {
          this.getFilterJdInfoList();
          this.selectedList = {}
        }
        // 搜索完成清除搜索关键词，隐藏搜索框
        // this.$refs.searchBar.clear()
        // this.toSearch()
      },
      //搜索关键词change，若关键词为空则重置职位数据列表
      // searchInputChange(e) {
      //   this.searchInputWords = e.detail.value;
      //   if (e.detail.value === "") {
      //     this.searchWord = "";
      //     this.famousType = 0;
      //     this.clearFilterJdInfoList();
      //     this.getFilterJdInfoList();
      //   }
      // },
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
      //重置职位筛选列表
      clearFilterJdInfoList() {
        this.filterCurrentPage = 1;
        this.famousType = 0;
        commit("user/setJdInfoList", []);
        //重置多选按钮的显示状态
        this.clearCheckBox();
      },
      // 选择城市筛选条件
      toSelectCity() {
        const url = "/util_pages/place_list";
        uni.navigateTo({
          url,
          //为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
          events: {
            postPlaceData: (res) => {
              if (res.data.name) {
                this.$store.commit('components/confirm_place', res.data.name)
              }
              this.searchWord = "";
              this.clearFilterJdInfoList();
              if (this.role == 'recruiter') {
                this.getFilterCareerInfoList();
              } else {
                this.getFilterJdInfoList();
              }
            },
          },
        });
      },
      // 清除位置信息
      clearPlace() {
        this.$store.commit('components/confirm_place', '')
      },
      //筛选框显示控制，isSelect控制是否显示
      toFilter() {
        const {
          selectedList
        } = this
        // let params
        uni.navigateTo({
          url: `../../pages/jdBoard-filter/index?selectList=${encodeURIComponent(JSON.stringify(selectedList))}`,
          events: {
            postFilterData: (res) => {
              this.selectedList = res.params
              let {
                degree,
                salarySelection,
                dateSelection,
                experienceRequirements
              } = res.params
              if (degree) {
                this.degreeRequire = degree.desc;
              } else {
                this.degreeRequire = '';
              }
              if (salarySelection) {
                this.salaryRange = [Number(res.params.salarySelection.minSalary),
                  res.params.salarySelection.maxSalary === "以上" ? 1000000 : Number(res
                    .params.salarySelection.maxSalary)
                ];
              } else {
                this.salaryRange = []
              }
              if (dateSelection) {
                this.fromDate = new dayjs()
                  .subtract(dateSelection.value, "days")
                  .format("YYYY-MM-DD");
                this.nowDate = new dayjs().format("YYYY-MM-DD");
                if (this.fromDate === '' && this.nowDate === '') {
                  this.dateRange = [];
                } else {
                  this.dateRange = [this.fromDate, this.nowDate];
                }
              } else {
                this.dateRange = [];
              }
              if (experienceRequirements) {
                this.jdYear = experienceRequirements.desc
              } else {
                this.jdYear = "";
              }
              this.searchWord = "";
              this.clearFilterJdInfoList();
              this.getFilterJdInfoList();
            },
          }
        })
        //    this.isSelect = !this.isSelect;
        // this.clearJdCheck()
      },
      //筛选框显示控制，isSelect控制是否显示
      toCareerFilter() {
        const {
          selectedList
        } = this
        // let params
        uni.navigateTo({
          url: `../../pages/career-filter/index?selectList=${encodeURIComponent(JSON.stringify(selectedList))}`,
          events: {
            postFilterData: (res) => {
              this.selectedList = res.params
              let {
                degree,
                salarySelection,
                dateSelection,
                experienceRequirements,
                range
              } = res.params
              if (degree) {
                this.degreeRequire = degree.desc;
              } else {
                this.degreeRequire = '';
              }
              if (range) {
                this.min_age = range.min
                this.max_age = range.max
              } else {
                this.min_age = 0
                this.max_age = 0
              }
              if (salarySelection) {
                this.salaryRange = [Number(res.params.salarySelection.minSalary),
                  res.params.salarySelection.maxSalary === "以上" ? 1000000 : Number(res
                    .params.salarySelection.maxSalary)
                ];
              } else {
                this.salaryRange = []
              }
              if (dateSelection) {
                this.fromDate = new dayjs()
                  .subtract(dateSelection.value, "days")
                  .format("YYYY-MM-DD");
                this.nowDate = new dayjs().format("YYYY-MM-DD");
                if (this.fromDate === '' && this.nowDate === '') {
                  this.dateRange = [];
                } else {
                  this.dateRange = [this.fromDate, this.nowDate];
                }
              } else {
                this.dateRange = [];
              }
              if (experienceRequirements) {
                this.jdYear = experienceRequirements.desc
              } else {
                this.jdYear = "";
              }
              this.searchWord = "";
              this.clearFilterJdInfoList();
              this.getFilterCareerInfoList();
            },
          }
        })
        //    this.isSelect = !this.isSelect;
        // this.clearJdCheck()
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
      selectCareer(index) {
        var item = this.jdInfoList[index]
        this.navToUser({
          userRole: 1,
          userid: item.userid,
          avatar: item.avatar
        })
      },
      //跳转到职位详情页面
      navigateToJobDetail(item, index) {
        const {
          hasAuth
        } = store.state.user;
        if (!hasAuth) {
          this.$store.commit('user/setTapPop', true)
          return false;
        }

        const self = this;
        let isPersonPostJd = 0
        if ((item.createFrom == 1 || item.createFrom == 2) && item.id && item
          .hrUserId) { // createFrom1 并且企业id存在 即true 企业发布的职位 ，id不存在就是个人发布的
          uni.navigateTo({
            url: `/pages/enterprise/jd?enterpriseJdId=${item.id}&index=${index}`
          })
        } else { //个人和爬虫跳转这个页面
          // if(item.createFrom == 1 && !item.enterpriseId) {
          //   isPersonPostJd = 1
          // }else {
          //   isPersonPostJd = 0
          // }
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
          this.$store.commit('user/setTapPop', true)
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
      //职位类型（所有、已投递、未投递）改变
      changeIndex(index) {
        if (this.role == 'recruiter') {
          if (index == 0) {
            if (!this.isEnterpriseEnabled) {
              this.toast("企业功能已被禁用,请到客服中心联系客服处理");
              return;
            }
            uni.navigateTo({
              url: '/me-pages/subscribe-talents'
            })
          } else
          if (index == 1) {
            const {
              enterpriseId,
              email
            } = this
            uni.navigateTo({
              url: '/company-pages/post-job?enterpriseId=' + enterpriseId + '&email=' + email
            })
          }
        } else
          this.currentTypeindex = index;
      },
      //点击认证企业 改为跳转到企业主页
      changeCompany(item) {
        const enterpriseId = item.entId
        if (enterpriseId) {
          uni.navigateTo({
            url: '/company-pages/business-mainpage?enterpriseId=' + enterpriseId
          })
        }
      },
      //点击招聘职位tab
      changeJobTab(item) {
        //jobTitleList
        this.jobtitle = item.name
        this.cutFlag = 0
        if (this.curSelJobIndex != item.index) {
          this.filterCurrentPage = 1
          this.curSelJobIndex = item.index
          this.getFilterCareerInfoList()
        }
      },
      //showAll(公司查询与关键词查询使用同一请求参数searchWord)
      showAllCompany() {
        // this.searchWord = "";
        // this.famousType = 0;
        // this.searchInputWords = "";
        // this.clearFilterJdInfoList();
        // this.getFilterJdInfoList();
        uni.navigateTo({
          url: '/company-pages/certified-enterprise'
        })
      },
      showAllJobs() {
        const {
          enterpriseId
        } = this
        uni.navigateTo({
          url: '/company-pages/all-position?enterpriseId=' + enterpriseId
        })
      },
      //直接投递的事件
      togglePostJd(item, index) {
        const {
          hasAuth
        } = store.state.user;
        if (!hasAuth) {
          this.$store.commit('user/setTapPop', true)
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
              this.companyInfoList = [];
              var k = 0;
              res.list.forEach(item => {
                k++
                this.companyInfoList.push({
                  id: 'item' + k,
                  entId: item.id,
                  avatar: item.avatar,
                  companyName: item.companyName
                })
              })

            }
          })
          .finally(() => {});
      },
      //获取指定职位人才列表
      getFilterCareerInfoList(isPullDown) {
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
        return get_hr_positionUsers({
            pageNo: this.filterCurrentPage,
            pageSize: this.filterPageSize,
            searchWord: this.searchWord,
            workplace: this.jobPlace || '',
            salary: this.salaryRange,
            jdYear: this.jdYear,
            degree: this.degreeRequire,
            famousType: this.famousType,
            jobtitle: this.jobtitle,
            min_age: this.min_age,
            max_age: this.max_age,
            cutFlag: this.cutFlag
          })
          .then((res) => {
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
              if (res.cutFlag)
                this.cutFlag = res.cutFlag;
              else
                this.cutFlag = 0
            } else {
              if (res.page.currentPage === 1) {
                this.$store.commit("user/setJdInfoList", []);
              }
            }
            //如果是数据刷新，则取消职位选中。
            //if (!isPullDown) {
            //	this.jdSelectList = this.jdSelectList.map((item) => false);
            //}
            uni.hideLoading()
            this.loadingJdInfoList = false;
          })
          .catch((error) => {
            uni.hideLoading();
            this.loadingJdInfoList = false;
          });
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
            postedStatus: this.currentTypeindex,
            currentPage: this.filterCurrentPage,
            pageSize: this.filterPageSize,
            searchWord: this.searchWord,
            industry: this.position.map((item) => {
              return item.value;
            }),
            workplace: this.jobPlace || '',
            salary: this.salaryRange,
            publishDate: this.dateRange,
            degree: this.degreeRequire,
            jdYear: this.jdYear,
            famousType: this.famousType
          })
          .then((res) => {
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
          this.$store.commit('user/setTapPop', true)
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
                    jdPostList.splice(availableCount, len - availableCount > 0 ? len -
                      availableCount : 0);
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
      changeLast() {
        if (this.role == 'recruiter') {
          if ((this.curScrollIndex + 1) < this.jobTitleList.length) {
            this.curScrollIndex++;
            var tv = this.jobTitleList[this.curScrollIndex].id
            this.scrollView = tv
            if (!this.srlleft)
              this.srlleft = true
          }
        } else
        if ((this.curScrollIndex + 1) < this.companyInfoList.length) {
          this.curScrollIndex++;
          var tv = this.companyInfoList[this.curScrollIndex].id
          this.scrollView = tv
          if (!this.srlleft)
            this.srlleft = true
        }
      },
      changePre() {
        if (this.role == 'recruiter') {
          if (this.curScrollIndex > 0) {
            if ((this.curScrollIndex + 1) == this.jobTitleList.length)
              this.curScrollIndex -= 3;
            this.curScrollIndex--;
            if (this.curScrollIndex < 0)
              this.curScrollIndex = 0;
            var tv = this.jobTitleList[this.curScrollIndex].id
            this.scrollView = tv
            if (!this.srlright)
              this.srlright = true

          }
        } else
        if (this.curScrollIndex > 0) {
          if ((this.curScrollIndex + 1) == this.companyInfoList.length)
            this.curScrollIndex -= 3;
          this.curScrollIndex--;
          if (this.curScrollIndex < 0)
            this.curScrollIndex = 0;
          var tv = this.companyInfoList[this.curScrollIndex].id
          this.scrollView = tv
          if (!this.srlright)
            this.srlright = true

        }
      },
      // 滚动时会触发此事件
      eventupper(event) {
        this.srlright = true
        this.srlleft = false
      },
      // 为scroll-view绑定的事件lower实现，传入默认的event事件对象
      // 向右滚动时会触发此事件
      eventlower(event) {
        this.srlright = false
        this.srlleft = true
      },
      eventscroll(e) {
        if (this.role == 'recruiter') {
          var m_len = this.jobTitleList.length
          if (m_len <= 0) m_len = 1
          var w = e.detail.scrollWidth / m_len
          var k_index = e.detail.scrollLeft / w
          if (e.detail.scrollLeft % w > w / 2) k_index++;
          k_index = parseInt(k_index)
          this.curScrollIndex = k_index
          if (k_index > 0 && !this.srlleft)
            this.srlleft = true
          if (k_index < (m_len - 4) && !this.srlright)
            this.srlright = true
        } else {
          var m_len = this.companyInfoList.length
          if (m_len <= 0) m_len = 1
          var w = e.detail.scrollWidth / m_len
          var k_index = e.detail.scrollLeft / w
          if (e.detail.scrollLeft % w > w / 2) k_index++;
          k_index = parseInt(k_index)
          this.curScrollIndex = k_index
          if (k_index > 0 && !this.srlleft)
            this.srlleft = true
          if (k_index < (m_len - 4) && !this.srlright)
            this.srlright = true
        }

      },
      // 跳转到搜索页面
      gotoSearch() {
        uni.navigateTo({
          url: '/pages/search/publicsearch'
        })
      },
      //开始搜索
      clickSearch() {
        this.filterCurrentPage = 1
        this.searchWord = this.searchBarVal.value
        this.getFilterCareerInfoList()
      },
      getswiperList() {
        applet_jdBoard_getSwiper().then((res) => {
          this.swiperList = res
        })
      },
      async loadAllData() {
        // await this.get_my_cardInfoFun();

        //为了与企业发布和修改职位同步
        uni.$on('refreshBoardJdList', this.refreshSpcialList)
      }

    },
  };
</script>

<style lang="scss">
  .mapA {
    animation: map_A 1s linear 0s 1 reverse forwards;
  }

  .map_B {
    animation: map_B 1s linear 0s 1 reverse forwards;
  }


  @keyframes map_A {
    0% {
      scale: 1;
      opacity: 1;
    }

    100% {
      scale: .1;
      opacity: 0;
    }
  }

  @keyframes map_B {
    0% {
      scale: 1;
      opacity: 0;
    }

    100% {
      scale: .1;
      opacity: 1;
    }
  }

  page {
    height: 100vh;
    background-color: #034462;
  }

  .swiper {
    height: 344.2rpx;
  }

  .middle {
    width: 30%;
    flex: 1;
  }

  .centerText {
    width: 100% !important;
    height: 100% !important;
    display: flex !important;
    align-items: center !important;
  }

  .iconarrow {
    width: 38.11rpx;
    flex: 0;
  }

  .rightarrow {
    width: 38.11rpx;
    flex: 0;
  }

  .entercontain {
    display: -webkit-flex;
    /* Safari */
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
  }

  .searchbtnhistory {
    position: relative;
    line-height: 56rpx;
    margin-left: 18.11rpx;
    font-size: 12px;
    border-radius: 5px;
    color: #034462;
    border: #034462 2rpx solid;
    background-color: #ffffff;
  }

  .image {
    width: 100%;
    height: 100%;
  }

  .box {
    // width: 100vw;
    // height: 100vh;

    .shade {
      width: 100vw;
      height: 100vh;
      z-index: 99998;
      position: fixed;
      top: 0;
      left: 0;
    }

    .movableArea {
      position: fixed;
      top: 0px;
      right: 0px;
      width: 100%;
      height: 100%;
      pointer-events: none; //设置area元素不可点击，则事件便会下移至页面下层元素
      z-index: 999;

      .movableView {
        pointer-events: auto; //可以点击
        width: 50px;
        height: 50px;

        left: calc(100vw - 50px);

        .mapImage {
          width: 50px;
          height: 50px;
          position: absolute;
          // animation: iconImage 5s linear infinite;
        }

        @keyframes iconImage {
          0% {
            -webkit-transform: rotate(0deg);
          }

          25% {
            -webkit-transform: rotate(90deg);
          }

          50% {
            -webkit-transform: rotate(180deg);
          }

          75% {
            -webkit-transform: rotate(270deg);
          }

          100% {
            -webkit-transform: rotate(360deg);
          }
        }

      }
    }

    .rdr-center {
      height: calc(100vh - 88px);
      padding-bottom: 10px;
      font-family: PingFangSC-Regular, sans-serif;
      font-size: 26rpx;
      color: #5a5a5a;
      background: #f1f1f1;
      position: relative;
      z-index: 998;

      .nav-bar-top {
        position: absolute;
        top: 0px;
        z-index: 1;
      }

      .con {
        height: 80vh;
      }

      .rdr-content {
        background-color: #f1f1f1;
        padding: 0rpx 29rpx 140rpx 29rpx;
        width: 100%;
        box-sizing: border-box;

        .icon-box {
          display: flex;
          width: 100%;
          padding: 18.11rpx 0;
          white-space: nowrap;

          .company-name {
            color: grey;
            margin: 10rpx
          }

          .job-name {
            color: grey;
            margin-top: 1rpx;
            margin-left: 18rpx;
            margin-right: 18rpx;
          }

          .focusText {
            font-size: 20px;
            color: #5a5a5a;
            font-weight: bold;
          }
        }

        .company-box {
          height: 260rpx;
        }

        .icon {
          border-radius: 50%;
          width: 148rpx;

          image {
            margin: 0rpx 30rpx;
            width: 68rpx;
            height: 68rpx;
            border-radius: 50%;
          }
        }



        .select-button {
          margin: 28.98rpx 0 21.73rpx;

          .left-button {
            .btn {
              height: 56.4rpx;
              font-size: 24rpx;
              margin: 0 14.49rpx 0 0;
              padding: 5.43rpx 12.68rpx;
              border-radius: 5.43rpx;
              color: #5a5a5a;
              background-color: #e9e9e9;
            }

            .active {
              border-radius: 5.43rpx;
              background-color: #034462;
              color: #ffffff;
            }
          }

          .right {
            align-items: center;

            .search-input {
              width: 200rpx;
              border-bottom: #979797 2rpx solid;
            }

            .icon-sousuodianjihou {
              font-size: 78rpx;
              line-height: 56rpx;
            }

            .filterButton {
              position: relative;
              line-height: 56rpx;
              margin-left: 18.11rpx;
              font-size: 12px;
              border-radius: 5px;
              color: #034462;
              border: #034462 2rpx solid;
              overflow: inherit;

              &.filterColor {
                background-color: rgba(90, 90, 90, 0.5);
              }

              .sj {
                position: absolute;
                bottom: 7.24rpx;
                right: 7.24rpx;
                width: 0;
                height: 0;
                line-height: 0;
                border-right: 6px solid #034462;
                border-top: 6px solid transparent;
              }

              .clearIcon {
                position: absolute;
                top: -21.11rpx;
                right: -13.05rpx;
              }
            }
          }
        }

        .search-bar {
          height: 103.2rpx;
          // border-radius: 9.05rpx;
          // overflow: hidden;
          animation: showSearch 0.3s;

          @keyframes showSearch {
            from {
              height: 0;
              opacity: 0;
            }

            to {
              opacity: 1;
              height: 103.2rpx;
            }
          }
        }

        .form-con {
          width: 693.84rpx;
          // height: 1086.95rpx;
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

                  .userAvatar {
                    position: relative;
                    margin: 10rpx;
                    flex-shrink: 0;
                    width: 128.84rpx;
                    height: 128.84rpx;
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
                    font-size: 16px;
                    font-weight: bold;
                    margin-top: 10.86rpx;

                    .post-time {
                      font-size: 12px;
                      color: #9b9b9b;
                      background-color: #FFFFFF;
                    }
                  }

                  .gongzistl {
                    color: #d24630;
                    font-size: 14px;
                    font-weight: bold;
                    margin-top: 10.86rpx;
                    background-color: #FFFFFF;

                    .xinzistl {
                      color: #d24630;
                      font-size: 17px;
                      font-weight: bold;
                      background-color: #FFFFFF;

                      .xinzitxt {
                        font-size: 12px;
                        color: #9b9b9b;
                        background-color: #FFFFFF;
                      }
                    }
                  }


                  .user-des {
                    line-height: 28.98rpx;
                    font-size: 12px;
                    color: #9b9b9b;
                    margin-top: 17.24rpx;
                    margin-bottom: 10.86rpx;
                  }



                  .real-name {
                    font-size: 14px;
                    font-weight: bold;
                    margin-top: 16.86rpx;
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
      }

      // 底部弹窗
      .auto-post {
        position: fixed;
        left: 0;
        right: 0;
        top: 0;
        height: 100vh;
        background-color: rgba(0, 0, 0, 0.6);
        z-index: 9998;

        .popup-info {
          position: fixed;
          width: 100%;
          height: 574.27rpx;
          top: 70%;
          left: 50%;
          bottom: 80px;
          transform: translate(-50%, -50%);
          font-size: 30upx;
          padding: 40rpx 40rpx;
          border-radius: 20rpx;
          background-color: #fff;
          z-index: 9999;

          .text-left {
            .title {
              font-size: 16px;
              font-weight: 600;
            }

            text {
              font-size: 12px;
              color: #666666;
              margin-top: 16.3rpx;
            }

            uni-icons {
              position: absolute;
              right: 36.23rpx;
              top: 18.11rpx;
            }
          }

          .form {
            margin-top: 63.4rpx;

            .select {
              padding: 15px 0;
              margin: auto 43.47rpx auto 54.34rpx;
              border-bottom: 1px solid #ececec;

              .select-lable {
                font-size: 13px;
                font-weight: 600;
              }

              text {
                font-size: 13px;
                color: #cfcfcf;
                width: 362.31rpx;
                margin-left: 5rpx;
              }
            }
          }

          .affirm {
            color: #ffffff;
            background-color: #37a2eb;
            margin-top: 100rpx;
            width: 362.31rpx;
            height: 72.46rpx;
          }
        }
      }
    }

    .mapIndex {
      width: 100vw;
      height: 100vh;
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      z-index: 99960;
      background-color: #fff !important;

      .job-map {
        position: absolute;
        z-index: 99961;
      }

      .map-index {
        position: absolute;
        z-index: 99961;
      }
    }


  }
</style>