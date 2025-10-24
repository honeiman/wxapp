<template>
  <view class='mb'>
    <uni-nav-bar id="unb" class="nav-bar-top" color="#fff" :fixed="true" :border="false" :status-bar="true"
      titleAlign="left" title="求职地图">
      <view slot="left" @tap="backJob">
        <uni-icons type="arrowleft" color="#fff" size="24"></uni-icons>
      </view>
    </uni-nav-bar>
    <!-- <view class="leftBackIcon">
			<uni-icons type="arrowleft" @tap="back" color="#fff" size="24"></uni-icons>
		</view> -->
    <view class="mapBox" id="mapBox" :style="{height:`calc(100vh - ${paddingTop})`}">
      <map id="map" show-scale class="map" :style="{width:'100vw',height:`calc(100vh - ${paddingTop})`}" ref="map"
        :markers="covers" :latitude="latitude" :circles="circles" :longitude="longitude" @regionchange="regionchange"
        enable-poi :scale="mapScale" @poitap="poitap" @tap="tap" min-scale="11" max-scale="16.85"></map>
      <view class="jobTip flex">
        <view class="flex center-v">
          <span class="oneJob"></span>
          <text>1个岗位</text>
        </view>
        <view class="flex center-v">
          <span class="tfJob"></span>
          <text>2-5个岗位</text>
        </view>
        <view class="flex center-v">
          <span class="fiveJob"></span>
          <text>5个以上岗位</text>
        </view>
      </view>
      <view class="topAp" v-if="!search">
        <view class="Ap-Card">
          <view class="Ap-Card-left">
            <image src='https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202304272107250.png'>
            </image>
            <!-- <text @click="openSearch">{{obj.output}}</text> -->
            <text @click="openSearch">{{apValue}}</text>
          </view>
          <!-- <view class="Ap-Card-right">
						<view class="checkDistance">
							按距离
						</view>
						<view class="">
							按通勤
						</view>
					</view> -->
        </view>
        <view class="distance">
          <text class="distance-item" v-for="(item,index) in distanceList" :class="item.active?'distance-active':''"
            @click='changeDistance(index,item)'>
            {{item.distance}}
          </text>
        </view>
      </view>
      <view class="jobMapPopUp" id="jobMapPopUp" :style="{height:scrollHeight}">
        <view class="topLine" @click="checkJobList">
          <uni-icons v-if="!checkJobListHeight" type="top" size="30"></uni-icons>
          <uni-icons v-else type="bottom" size="30"></uni-icons>
        </view>
        <view class="topNav" id="topNav">
          <view class="jobNav" @click="checked('job')" :style="{color:jActive?'#000':'#777'}">
            职位
          </view>
          <view class="enterpriseNav" @click="checked('ent')" :style="{color:eActive?'#000':'#777'}">
            <!-- 公司 -->
          </view>
          <view class="bottomLine" id="bottomLine" :style="{transform: `translateX(${X}px) translateX(-50%)`}">
          </view>
        </view>
        <view class="rightOptions">
          <view class="openMultiole filder" :class="isOpenMultiple?'yesOpen':''" @tap="openMultiole">
            {{openMultipleText}}
          </view>
          <view class="filder" @tap="toFilter()" style="margin-left: 17px;">
            筛选{{Object.keys(selectedList).length ? ' · 	'+Object.keys(selectedList).length : ''}}
            <view class="rbs">
            </view>
          </view>
        </view>
        <view class="jobScreen">
          <view class="screenOptions" v-for="(item,index) in screenList" :key="index" @click="checkScreen(index)">
            <view class="optionsText" :style="{color:item.active?'#007AFF':'#777'}">
              {{item.text}}
            </view>
            <img v-if="item.sort==null" src="https://qiniu.chinardr.net/common/sort.jpg" alt="">
            <img v-else-if="item.sort" src="https://qiniu.chinardr.net/common/sort_asc.jpg" alt="">
            <img v-else src="https://qiniu.chinardr.net/common/sort_desc.jpg" alt="">
          </view>
        </view>
        <view class="scAn" :style="{maxHeight:`calc(${scrollHeight} - 85px)`}">
          <view class="noData" v-if="noLength">
            抱歉，暂时没有符合条件的职位。
          </view>
          <scroll-view class="scAn" :throttle="false" :style="{maxHeight:`calc(${scrollHeight} - 85px)`}"
            @scroll="onScroll" scroll-y="true" @scrolltolower="onScrolltolower">
            <view @tap='navigateToJobDetail(item,index)' class="jobItem flex column" v-for="(item,index) in mapJdList"
              :key="index" @longpress="longpress(index)" :style="{padding:sendResume?'0 20px 0 40px':'0 20px;'}">
              <view class="content-one flex between">
                <view class="jobName">
                  {{item.jdPosition}}
                </view>
                <view class="jobPay" v-if="item.jdSalary[0].name == '面议' || item.jdSalary[1].name == '面议'">
                  面议
                </view>
                <view class="jobPay" v-else>
                  {{item.jdSalary[0].name}}-{{item.jdSalary[1].name}}
                </view>
              </view>
              <view class="content-two flex">
                <view class="enterpriseName">
                  {{item.enterpriseInfo.enterpriseName}}
                </view>
                <view class="enterpriseScale">
                  {{item.enterpriseInfo.scale}}
                </view>
              </view>
              <view class="content-Three flex">
                <view class="flex">
                  <view class="jobRequirement" v-show="items != ''" v-for="(items,index1) in item.jobNeed"
                    :key="index1">
                    {{items}}

                  </view>
                </view>
              </view>
              <view class="content-four flex">
                <view class="HRMessage flex" @tap="toHrIndex(item.hrInfo)">
                  <image :src="item.hrInfo.Avartar" mode=""></image>
                  <text>{{item.hrInfo.realName}}</text>
                </view>
                <view class="enterpriseAddress flex">
                  <view class="address" :key='index'>
                    {{item.address}}
                  </view>
                  <view class="distance">
                    {{item.distance}}
                  </view>
                </view>
              </view>
              <view class="selectIcon" v-if="sendResume">
                <image src="https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202305091500061.png" mode=""
                  v-if="item.isSelectIcon"></image>
                <image src="https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202305091500060.png" mode=""
                  v-else></image>

              </view>
              <view class="deliveryStatus">
                <view class="deliveryCategoryOne" v-if="item.isPosted == 0" @tap.stop="togglePostJd(item, index)">
                  直接投递
                </view>
                <view class="deliveryCategoryTwo" v-if="item.isPosted == 1" @tap.stop="togglePostJd(item, index)">
                  已投递
                </view>
                <view class="deliveryCategoryOne" v-if="item.isPosted == 2" @tap.stop="togglePostJd(item, index)">
                  重复投递
                </view>
              </view>
            </view>
            <view class="flex nextLength" v-if="nextLength">
              没有更多内容了~~~~
            </view>
          </scroll-view>
        </view>
      </view>
      <view class="sendResumeBox flex" v-if="sendResume">
        <view class="select flex" @tap="checkAll">
          <checkbox value="cb" :checked="isCheckAll" />
          <view class=" allSelect">
            多选({{selectList.length}}/20)
          </view>
        </view>
        <view class="send flex" @tap="setJdOneKeyPost">
          一键海投
        </view>
      </view>
      <uni-popup ref="popup" type="dialog">
        <uni-popup-dialog type="input" title="提示" :content="popupTitle" :duration="2000" :before-close="true"
          @close="closeConfirm" @confirm="popConfirm"></uni-popup-dialog>
      </uni-popup>
      <view class="searchI" v-show="search">
        <view class="searchTop">
          <view @tap='cacelSearch'>
            <image class='back' mode="aspectFill"
              src="https://qiniu.chinardr.net/photoalbum_632028277fd2d7e3c89b149e_202305111510441.png" />
          </view>
          <viwe class="searchInput">
            <input type="text" placeholder="请输入位置" @input='input' v-model='inputPlaceValue' />
            <image class="search-icon" @tap='starSearch'
              src="https://qiniu.chinardr.net/photoalbum_632028277fd2d7e3c89b149e_202305111510442.png" />
          </viwe>
        </view>
        <view class="searchTip">
          <view v-for="(item, index) in tips" :key="index" class="text_box" @tap="bindSearch(item)">
            <image class="search-tips" mode="aspectFill"
              src="https://qiniu.chinardr.net/photoalbum_632028277fd2d7e3c89b149e_202305081418550.png" />
            {{ item.name }}
          </view>
          <view @tap="delsearRecord" v-if="inputPlaceValue === '' && searchReord === true" class="delete_box">
            清空历史搜索
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  // import EasyTyper from 'easy-typer-js'
  import store from "@/store";
  const {
    commit,
    state
  } = store;
  import {
    mapState
  } from "vuex";
  import dayjs from "dayjs";
  import {
    applet_mapAncho2_createAncho,
    applet_mapAncho2_createCoordinates,
    applet_mapAncho2_getAncho,
    getUserInfo,
    createNameAncho,
    delUserInfo,
    delAncho
  } from "@/api/map/index.js"
  import {
    applet_jdboard_getCompanyInfoList,
    applet_jdBoard_positionList,
    applet_jdBoard_postPosition,
    applet_jdBoard_subscribeInfo,
    applet_jdBoard_getPostedCount,
    applet_jdBoard_getSwiper
  } from "@/api/jdboard";
  var customParseFormat = require('dayjs/plugin/customParseFormat')
  dayjs.extend(customParseFormat)
  export default {
    data() {
      return {
        distanceIndex: 0, //当前选中距离的下标
        popupTitle: '', //弹框标题
        id: 0, // 使用 marker点击事件 需要填写id
        // title: 'map',
        latitude: 0, //纬度
        longitude: 0, //经度
        covers: [], //地图 markers数据
        mapContext: null, //位置文本
        apValue: '', //位置文本
        city: '', //当前城市
        jobH: '', //职位列表高度
        //距离列表
        distanceList: [{
          distance: '1 km',
          num: 1000,
          active: true,
          scale: 14.3
        }, {
          distance: '3 km',
          num: 3000,
          active: false,
          scale: 12.3
        }, {
          distance: '7 km',
          num: 7000,
          active: false,
          scale: 12
        }, {
          distance: '15 km',
          num: 15000,
          active: false,
          scale: 11
        }],
        jobList: [], //职位列表
        jActive: true, //选中职位e
        eActive: false, //选中公司
        X: 0,
        screenList: [{
          text: '距离',
          sortType: 'distanceASC',
          sort: null
        }, {
          text: '薪资',
          sortType: 'salaryASC',
          sort: null
        }], //排序渲染数据
        // , {
        // 	text: '匹配度',
        // 	active: false
        // }
        scrollHeight: '28vh', //职位盒子的高度
        mapBoxHeight: 0, //地图盒子的高度
        pageNum: 0, //职位页数
        getList: [], //获取接口返回的职位列表
        selectedList: {}, //筛选页数据
        salaryRange: [], //薪资范围
        dateRange: [], //日期范围
        degreeRequire: "", //学历
        jdYear: '', //工作经验要求
        nowDate: "", //用户选择的职位筛选当前时间
        fromDate: "", //用户选择的职位筛选起始时间
        isfilter: false, //是否开启筛选
        sortConditionList: {
          pay: null,
          distance: null
        }, //排序选中类型bool
        pitchSort: [], //排序选中下标数组
        sendResume: false, //进入简历投递状态
        selectList: [], //选中职位列表
        isCheckAll: false, //是否开启全选
        noLength: false,
        nextLength: false,
        inputPlaceValue: '',
        search: false,
        tips: [],
        searchReord: '',
        isSet: null,
        paddingTop: null,
        mapScale: 14.3,
        circles: [],
        isOpenMultiple: false, //是否开启多选
        openMultipleText: '开启多选', //开启多选按钮文本
        isClickPoitap: false,
        startX: 0,
        startY: 0,
        moveX: 0,
        moveY: 0,
        disX: 0,
        disY: 0,
        msgContent: [],
        obj: {
          output: '',
          isEnd: false,
          speed: 100,
          singleBack: false,
          sleep: 0,
          type: 'normal',
          backSpeed: 40,
          sentencePause: false
        },
        question: ' 你可以做什么？',
        checkJobListHeight: false,
        sortParam: [],
        sortBooler: null
      }
    },

    props: {
      haveResume: {
        type: Boolean
      },
      haveCareer: {
        type: Boolean
      },
    },
    computed: {
      ...mapState({
        mapJdList: (state) => state.user.mapJdList, //职位数据列表
      }),
    },
    watch: {
      noLength(newVal) {
        if (newVal) {
          this.nextLength = false
        }
      },
      isOpenMultiple: {
        handler(newVal) {
          if (newVal) {
            this.openMultipleText = '退出多选'
          } else {
            this.openMultipleText = '开启多选'
          }
        },
      },
      jobList: {
        handler(newVal) {
          if (newVal) {
            this.jobList.map((item, index) => {
              item.isSelectIcon = newVal[index].isSelectIcon
            })
            this.$forceUpdate()
          }
        },
        deep: true,
      },
    },
    created() {
      this.mapContext = uni.createMapContext("map", this);
      this.mapContext.setCenterOffset({
        offset: [0.5, 0.42]
      })
      this.getLocation();
      applet_mapAncho2_getAncho({
        type: 1,
        userid: uni.getStorageSync("userid")
      }).then(res => {
        if (res.length == 0) {
          this.isSet = true
          applet_mapAncho2_createAncho({
            userid: uni.getStorageSync('userid'),
            type: 1,
            coordinates: [121.474912, 31.23554],
          })
          this.myAmapFun.getRegeo({
            location: '121.474912,31.23554',
            success: (res) => {
              this.apValue = res[0].name
            },
            fail: (err) => {}
          })
          this.latitude = 31.23554
          this.longitude = 121.474912
          this.setCovers(31.23554, 121.474912)
        } else {
          this.isSet = true
          this.latitude = res[0].coordinates[1]
          this.longitude = res[0].coordinates[0]
          this.myAmapFun.getRegeo({
            location: `${res[0].coordinates[0]},${res[0].coordinates[1]}`,
            success: (res) => {
              this.apValue = res[0].name
            },
            fail: (err) => {}
          })
          this.setCovers(res[0].coordinates[1], res[0].coordinates[0])
        }
      })
      if (this.noLength) {
        this.nextLength = false
      }
      // this.markers()
      // this.getMapBoxHeight()
      this.dynamic(0)
      this.mapContext.initMarkerCluster({
        enableDefaultStyle: false,
        zoomOnClick: true,
        gridSize: 2,
        complete(res) {}
      });
      this.mapContext.on("markerClusterCreate", (e) => {
        let clusterMarkers = []
        const clusters = e.clusters // 新产生的聚合簇
        clusters.forEach((cluster, index) => {
          const {
            center, // 聚合点的经纬度数组
            clusterId, // 聚合簇id
            markerIds // 已经聚合了的标记点id数组
          } = cluster
          let clusterObj = {
            clusterId, //必须
            ...center,
            width: 30,
            height: 30,
            zIndex: 99999,
            iconPath: 'https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202305161647262.png',
          }
          clusterMarkers.push(clusterObj)
        })
        // 添加聚合簇
        this.mapContext.addMarkers({
          markers: clusterMarkers,
          clear: false, //是否先清空地图上所有的marker
        })
      });
      // })
    },
    mounted() {
      let scrollInfo = uni.getSystemInfoSync()
      let nub = uni.createSelectorQuery().in(this).select('#unb');
      nub.fields({
        size: true
      }, data => {
        this.paddingTop = data.height + 'px'
        this.mapBoxHeight = scrollInfo.windowHeight - data.height
      }).exec()
      let outter = uni.createSelectorQuery().in(this).select('#jobMapPopUp');
      outter.fields({
        size: true
      }, data => {
        this.jobPopUpHeight = data.height
        this.jobH = 'calc(100vh - 88px - ' + data.height / 1.5 + 'px)'
      }).exec()
    },
    methods: {
      checkJobList() {
        this.checkJobListHeight = !this.checkJobListHeight
        if (this.checkJobListHeight) {
          this.scrollHeight = this.mapBoxHeight + 'px'
          console.log(this.mapBoxHeight)
        } else {
          this.scrollHeight = this.jobPopUpHeight + 'px'
          console.log(this.jobPopUpHeight)
        }
      },
      // lineTouchstart(e) {
      //   this.startX = e.touches[0].clientX;
      //   this.startY = e.touches[0].clientY;
      // },
      // lineTouchmove(e) {
      //   this.moveX = e.touches[0].clientX;
      //   this.moveY = e.touches[0].clientY;
      //   this.disX = this.moveX - this.startX;
      //   this.disY = this.moveY - this.startY;
      //   if (this.moveY < this.paddingTop.slice(0, 2)) {
      //     this.scrollHeight = this.mapBoxHeight - this.paddingTop.slice(0, 2) + 'px'
      //   } else if (this.moveY > (this.mapBoxHeight - this.jobPopUpHeight - 9)) {
      //     this.scrollHeight = this.jobPopUpHeight + 'px'
      //   } else {
      //     this.scrollHeight = this.mapBoxHeight - this.moveY + 'px'
      //     // this.scrollHeight = this.jobPopUpHeight++
      //   }
      // },
      // lineTouchend(e) {
      //   if (this.scrollHeight.split('px')[0] > (this.mapBoxHeight / 2)) {
      //     this.scrollHeight = this.mapBoxHeight - this.paddingTop.slice(0, 2) + 'px'
      //   } else {
      //     this.scrollHeight = this.jobPopUpHeight + 'px'
      //   }
      // },
      deepClone(target) {
        // 定义一个变量
        let result
        // 如果当前需要深拷贝的是一个对象的话
        if (typeof target === 'object') {
          // 如果是一个数组的话
          if (Array.isArray(target)) {
            result = [] // 将result赋值为一个数组，并且执行遍历
            for (let i in target) {
              // 递归克隆数组中的每一项
              result.push(this.deepClone(target[i]))
            }
            // 判断如果当前的值是null的话；直接赋值为null
          } else if (target === null) {
            result = null
            // 判断如果当前的值是一个RegExp对象的话，直接赋值
          } else if (target.constructor === RegExp) {
            result = target
          } else {
            // 否则是普通对象，直接for in循环，递归赋值对象的所有值
            result = {}
            for (let i in target) {
              result[i] = this.deepClone(target[i])
            }
          }
          // 如果不是对象的话，就是基本数据类型，那么直接赋值
        } else {
          result = target
        }
        // 返回最终结果
        return result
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
        // //投递的合法性检查
        // if (!this.checkCareer()) {
        // 	return false;
        // }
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
                    jdidArr: [item._id],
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
      //开启多选选项
      openMultiole() {
        this.isCheckAll = false
        if (this.isOpenMultiple) {
          this.isOpenMultiple = false
          this.sendResume = false
          this.jobList.map((item, index) => {
            item.isSelectIcon = false
          })
          this.selectList = []
        } else {
          this.isOpenMultiple = true
          this.sendResume = true
          // this.scrollHeight = this.mapBoxHeight + 'px'
        }

      },
      backJob() {
        this.$store.commit('user/setExitMap', true)
        this.$store.commit('user/setMapShow', false)
      },
      tap(e) {
        this.jobList = []
        let lon = Math.round(e.detail.longitude * 1000000) / 1000000
        let lat = Math.round(e.detail.latitude * 1000000) / 1000000
        console.log(this.isClickPoitap)
        setTimeout(() => {
          if (this.isClickPoitap == false) {
            this.myAmapFun.getRegeo({
              location: `${lon},${lat}`,
              success: (res) => {
                this.apValue = res[0].name
              },
              fail: (err) => {}
            })
            this.setCovers(e.detail.latitude, e.detail.longitude)
            this.$forceUpdate()
          }
        }, 100)
      },
      poitap(e) {
        this.jobList = []
        this.isClickPoitap = true
        setTimeout(() => {
          this.isClickPoitap = false
        }, 1000)
        console.log(this.isClickPoitap)
        this.apValue = e.detail.name
        this.setCovers(e.detail.latitude, e.detail.longitude)
      },
      openSearch() {
        this.search = true
      },
      //搜索位置
      starSearch() {
        let that = this
        this.jobList = []
        that.myAmapFun.getGeo({
          options: {
            address: that.inputPlaceValue,
            // city: '上海市'
          },
          success: (data) => {
            createNameAncho({
              userid: uni.getStorageSync('userid'),
              name: that.inputPlaceValue,
              location: data.geocodes[0].location,
            }).then((res) => {
              let locations = data.geocodes[0].location.split(",")
              let a = locations[1]
              let b = locations[0]
              this.setCovers(a, b)
              this.search = false
            })
          },
        })
      },
      cacelSearch() {
        this.search = false
      },
      setlSearch() {
        this.search = true
        this.inputPlaceValue = ''
        getUserInfo({
          userid: uni.getStorageSync('userid')
        }).then((res) => {
          if (res.length != 0) {
            this.searchReord = true
            this.tips = res
          } else {
            this.searchReord = false
          }
        })
      },
      //位置联想列表
      input(e) {
        let that = this
        if (e.detail.value === "") {
          getUserInfo({
            userid: uni.getStorageSync('userid')
          }).then((res) => {
            if (res.length != 0) {
              that.searchReord = true
              that.tips = res
            } else {
              that.tips = []
            }
          })
        } else {
          that.myAmapFun.getInputtips({
            keywords: that.inputPlaceValue,
            location: `${that.longitude},${that.latitude}`,
            city: that.city,
            success: function(data) {
              that.tips = data.tips
            }
          })
        }
      },
      //选择搜索提示位置
      bindSearch(item) {
        createNameAncho({
          userid: uni.getStorageSync('userid'),
          name: item.name,
          location: item.location,
        }).then((res) => {
          this.inputPlaceValue = item.name
          this.apValue = item.name
          let locations = item.location.split(",")
          let a = locations[1]
          let b = locations[0]
          this.setCovers(a, b)
          this.search = false
          this.jobList = []
        })
      },
      //设置点位
      setCovers(latitude, longitude) {
        let that = this
        let location = {
          id: 0,
          latitude: Number(latitude),
          longitude: Number(longitude),
          width: uni.upx2px(30),
          height: uni.upx2px(45),
          iconPath: 'https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202305161647263.png',
          // label: {
          // 	content: '',
          // 	height: 300,
          // 	width: 300,
          // 	borderWidth: 1, //边框宽度
          // 	borderColor: '#FF9500', //边框颜色
          // 	borderRadius: 150, //边框圆角
          // 	anchorX: String(-150),
          // 	anchorY: String(-156),
          // 	bgColor: '#FF950020',
          // }, //为标记点旁边增加标签
        }
        let circlesArr = {
          latitude: Number(latitude),
          longitude: Number(longitude),
          color: '#007AFF',
          fillColor: '#007AFF20',
          radius: 1000,
          strokeWidth: 2,
        }
        that.mapContext.moveToLocation({
          longitude: Number(longitude),
          latitude: Number(latitude),
        })
        that.latitude = latitude
        that.longitude = longitude
        that.covers = [location]
        that.circles = [circlesArr]
        that.getJobList(this.distanceIndex)
      },
      //删除用户搜索历史记录
      delsearRecord() {
        let that = this
        uni.showModal({
          title: '提示',
          content: '清空历史记录？',
          success: function(res) {
            if (res.confirm) {
              delUserInfo({
                userid: uni.getStorageSync('userid')
              }).then((res) => {
                if (res === true) {
                  that.tips = []
                  that.searchReord = false
                }
              })
            } else if (res.cancel) {
              console.log('用户点击取消');
            }
          }
        });
      },
      setJdOneKeyPost() {
        const {
          hasAuth
        } = store.state.user;
        if (!hasAuth) {
          this.$store.commit('user/setMapTapPop', true)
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
        if (self.selectList && self.selectList.length) {
          //jdPostList是所有已选中的未投递职位
          let jdPostList = []
          self.selectList.map(item => {
            jdPostList.push(item._id)
          })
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
                    jdPostList.splice(availableCount, len - availableCount >
                      0 ? len -
                      availableCount : 0);
                    applet_jdBoard_postPosition({
                        jdidArr: jdPostList,
                      })
                      .then((res) => {
                        if (res) {
                          //投递完职位类型转换为所有
                          if (res == 0) {
                            uni.showToast({
                              title: "职位不存在或已关闭",
                              icon: "none",
                              success: () => {
                                //投递成功后取消选中
                                self.selectList
                                  .map((item,
                                    index
                                  ) => {
                                    self.selectList[
                                        index
                                      ]
                                      .isSelectIcon =
                                      false
                                  })
                                self.selectList = []
                                self.sendResume =
                                  false
                              },
                            });
                          } else {

                            uni.showToast({
                              title: "批量投递操作成功",
                              icon: "none",
                              success: () => {
                                //投递成功后取消选中
                                //重新请求职位数据
                                self.selectList
                                  .map((item,
                                    index
                                  ) => {
                                    self.selectList[
                                        index
                                      ]
                                      .isSelectIcon =
                                      false
                                  })
                                self.selectList = []
                                self.sendResume =
                                  false
                                self.checkAll()
                                self.isOpenMultiple = false
                                self.getJobList(0,
                                  'multiple')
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
      //全选和多选切换
      checkAll() {
        this.isCheckAll = !this.isCheckAll
        if (this.isCheckAll) {
          this.selectList = this.jobList.slice(0, 20)
          this.selectList.map((item, index) => {

            this.selectList[index].isSelectIcon = true
          })
        } else {
          this.selectList.map((item, index) => {
            this.selectList[index].isSelectIcon = false
          })
          this.selectList = []
        }
      },
      longpress(i) {
        if (this.sendResume == true) {
          return
        }
        if (this.jobList[i].isPosted == 1) {
          uni.showToast({
            title: "该职位已投递，48小时内不能重复投递",
            icon: "none",
          });
          // return false;
          this.jobList[i].isSelectIcon = false
        } else {
          this.jobList[i].isSelectIcon = true
          this.selectList.push(this.jobList[i])
        }
        this.sendResume = true
        this.isOpenMultiple = true
      },
      toHrIndex(hrInfo) {
        this.navToAuto(hrInfo);
      },
      onScrolltolower() {
        this.pageNum += 1
        this.getJobList(this.pageNum)
      },
      //进入筛选页按钮
      toFilter() {
        uni.navigateTo({
          url: `/pages/jdBoard-filter/index?selectList=${encodeURIComponent(JSON.stringify(this.selectedList))}&type=map`,
          events: {
            mapPostFilterData: (res) => {
              this.isfilter = true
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
                  res.params.salarySelection.maxSalary === "以上" ? 1000000 :
                  Number(
                    res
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
              this.getJobList(0, 'multiple')
            },
          }
        })
      },
      navigateToJobDetail(item, index) {
        if (this.sendResume) {
          // this.$nextTick(function() {
          if (item.isPosted == 1) {
            uni.showToast({
              title: "该职位已投递，请选择其他职位",
              icon: "none",
            });
            return;
          }
          if (item.isSelectIcon) {
            this.jobList[index].isSelectIcon = false
            this.selectList = this.selectList.filter(item => {
              return item != this.jobList[index]
            })
          } else {
            if (this.selectList.length == 20) {
              uni.showToast({
                title: "一次最多选中20个职位",
                icon: "none",
                duration: 1000
              })
            } else {
              this.jobList[index].isSelectIcon = true
              this.selectList.push(this.jobList[index])
            }
          }
          this.$forceUpdate()
          // })
        } else {
          let isPersonPostJd = 0
          if ((item.createFrom == 1 || item.createFrom == 2) && item.id && item
            .hrUserId) { // createFrom1 并且企业id存在 即true 企业发布的职位 ，id不存在就是个人发布的
            uni.navigateTo({
              url: `/pages/enterprise/jd?enterpriseJdId=${item._id}&index=${index}&from=map`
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
              url: `../../me-pages/jobDetail?id=${item._id}&isPosted=${item.isPosted}&index=${index}&isPersonPostJd=${isPersonPostJd}&from=map`,
            });
          }
        }
      },
      //滚动监听
      onScroll(e) {
        this.scrollHeight = `calc(100vh - ${this.paddingTop})`
        this.checkJobListHeight = true
      },
      //排序开关
      checkScreen(idx) {
        if (this.screenList[idx].sort == null) {
          this.screenList[idx].sort = true
        } else {
          this.screenList[idx].sort = !this.screenList[idx].sort
        }
        if (this.sortParam.length == 0) {
          // distanceDESC
          // distanceASC
          // salaryDESC
          // salaryASC
          this.sortParam.push(this.screenList[idx].sortType)
          console.log('sortParam:', this.sortParam)
        } else if (this.sortParam.length == 1) {
          if (idx == 0) {
            if (this.sortParam[0] == 'distanceASC') {
              this.sortParam[0] = 'distanceDESC'
            } else if (this.sortParam[0] == 'distanceDESC') {
              this.sortParam[0] = 'distanceASC'
            } else {
              this.sortParam.push(this.screenList[idx].sortType)
            }
          } else {
            if (this.sortParam[0] == 'salaryASC') {
              this.sortParam[0] = 'salaryDESC'
            } else if (this.sortParam[0] == 'salaryDESC') {
              this.sortParam[0] = 'salaryASC'
            } else {
              this.sortParam.push(this.screenList[idx].sortType)
            }
          }
          console.log('sortParam-1:', this.sortParam)
        } else {
          if (idx == 0) {
            if (this.sortParam[0] == 'distanceASC') {
              this.sortParam[0] = 'distanceDESC'
            } else if (this.sortParam[0] == 'distanceDESC') {
              this.sortParam[0] = 'distanceASC'
            } else if (this.sortParam[1] == 'distanceASC') {
              this.sortParam[1] = 'distanceDESC'
            } else if (this.sortParam[1] == 'distanceDESC') {
              this.sortParam[1] = 'distanceASC'
            }
          } else {
            if (this.sortParam[0] == 'salaryASC') {
              this.sortParam[0] = 'salaryDESC'
            } else if (this.sortParam[0] == 'salaryDESC') {
              this.sortParam[0] = 'salaryASC'
            } else if (this.sortParam[1] == 'salaryASC') {
              this.sortParam[1] = 'salaryDESC'
            } else if (this.sortParam[1] == 'salaryDESC') {
              this.sortParam[1] = 'salaryASC'
            }
          }
          console.log('sortParam-2:', this.sortParam)
        }
        this.getJobList(0, 'multiple')
      },
      //导航底部线条动画
      dynamic(num) {
        let query = uni.createSelectorQuery().in(this)
        query.select('#topNav').fields({
          size: true
        }, data => {
          // this.X = (data.width / 4) + (data.width / 2 * num)
          this.X = 35
        }).exec()
      },
      //切换公司和职位选项
      checked(type) {
        if (type == 'job') {
          this.jActive = true
          this.eActive = false
          this.dynamic(0)
        } else {
          this.jActive = false
          this.eActive = true
          this.dynamic(1)
        }
      },
      //切换距离选项
      changeDistance(idx, item) {
        this.jobList = []
        this.mapScale = this.distanceList[idx].scale
        this.distanceIndex = idx
        this.distanceList.map((items, index) => {
          if (idx == index) {
            this.distanceList[index].active = true
          } else {
            this.distanceList[index].active = false
          }
        })
        this.getJobList(0, 'multiple')
      },
      regionchange(e) {
        let getS = 0
        this.mapContext.getScale({
          success: function(data) {
            getS = data.scale
          }
        })
        this.mapContext.getRegion({
          success: res => {
            let lng1 = res.northeast.longitude;
            let lat1 = res.northeast.latitude;
            let lng2 = res.southwest.longitude;
            let lat2 = res.southwest.latitude;
            let longitude = lng1 - lng2;
            let latitude = lat1 - lat2;
            let flag = longitude > latitude ? true : false;
            let radius = 0;
            //计算得到短边，然后再通过*1000转变为m，除2得到半径，*0.8优化显示，让圈圈只占界面的80%
            if (flag) {
              if (this.distanceList[0].active) {
                radius = 1000;
              } else if (this.distanceList[1].active) {
                radius = 4000;
              } else if (this.distanceList[2].active) {
                radius = 5000;
              } else if (this.distanceList[3].active) {
                radius = 10000;
              }
            } else {
              if (this.distanceList[0].active) {
                radius = 1000;
              } else if (this.distanceList[1].active) {
                radius = 4000;
              } else if (this.distanceList[2].active) {
                radius = 5000;
              } else if (this.distanceList[3].active) {
                radius = 10000;
              }
            }
            this.circles[0].radius = radius
          }
        });
      },
      // 获取当前定位经纬度
      getLocation() {
        let that = this
        that.myAmapFun.getRegeo({
          success: (data) => {
            that.city = data[0].regeocodeData.addressComponent.province
            // that.apValue = data[0].name
          },
          fail: function(e) {
            //这里是获取失败的时候
            uni.getSetting({
              success: res => {
                if (typeof(res.authSetting['scope.userLocation']) !=
                  'undefined' &&
                  !res.authSetting['scope.userLocation']) {
                  // 用户拒绝了授权
                  wx.showModal({
                    title: '提示',
                    content: '已拒绝，是否前往开启地图权限',
                    success: res => {
                      if (res.confirm) {
                        //打开设置 让用户点击允许 这样可以重新获取
                        wx.openSetting({
                          success: res => {
                            if (res
                              .authSetting[
                                'scope.userLocation'
                              ]) {
                              // 授权成功，重新定位即可
                              that.getLocation()
                            } else {
                              // 没有允许定位权限
                              wx.showToast({
                                title: '没有允许定位权限',
                                icon: 'none'
                              });
                            }
                          }
                        });
                      }
                    }
                  });
                }
              }
            });

          }
        })
      },
      //距离计算
      countDistance(lat1, lat2, lng1, lng2) {
        var radLat1 = lat1 * Math.PI / 180.0;
        var radLat2 = lat2 * Math.PI / 180.0;
        var a = radLat1 - radLat2;
        var b = lng1 * Math.PI / 180.0 - lng2 * Math.PI / 180.0;
        var s = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(a / 2), 2) +
          Math.cos(radLat1) * Math.cos(radLat2) * Math.pow(Math.sin(b / 2), 2)));
        s = s * 6378.137; // EARTH_RADIUS;
        s = Math.round(s * 10000) / 10000;
        if (s < 1) {
          s = Math.round(s * 1000) + 'm'
        } else {
          s = Math.round(s * 10) / 10 + 'km'
        }
        return s
      },
      getAddress(address) {
        return address
      },
      //获取发布职位公司的地址
      getJobAddres(lonAndLat) {
        // let that = this
        this.myAmapFun.getRegeo({
          location: `${lonAndLat.longitude},${lonAndLat.latitude}`,
          success: (data) => {
            // this.getList[lonAndLat.index].address = data[0].name
            this.$set(this.getList[lonAndLat.index], 'address', data[0].name)
          },
          async: false
        })
      },
      //获取职位列表
      getJobList(idx, dis) {
        if (!this.isSet) {
          return
        }
        uni.showLoading({
          title: '获取职位中',
          icon: 'loading',
        })
        let params = {
          distance: this.distanceList[this.distanceIndex].num,
          Coordinates: [Number(this.longitude), Number(this.latitude)],
          pageNo: idx + 1,
          pageSize: 10,
          salary: this.salaryRange,
          publishDate: this.dateRange,
          degree: this.degreeRequire,
          jdYear: this.jdYear,
          sortParam: this.sortParam
        }
        // type: 1,
        applet_mapAncho2_createCoordinates(params).then(res => {
          if (res.data.length == 0) {
            // if (idx == 0) {
            if (this.jobList.length == 0) {
              this.noLength = true
            } else {
              this.nextLength = true
              this.noLength = false
              uni.hideLoading()
              return
            }
          } else if (res.data.length < 10) {
            this.noLength = false
            this.nextLength = true
          } else {
            this.noLength = false
            this.nextLength = false
          }
          this.getList = res.data
          this.getList.map((item, index) => {
            item.jobNeed = [
              item.jdYear,
              item.jdDegree,
              item.jdIndustry
            ]
            item.isSelectIcon = false
            this.getJobAddres({
              longitude: item.enterpriseInfo.coordinates[0],
              latitude: item.enterpriseInfo
                .coordinates[1],
              index: index
            })
            item.distance = this.countDistance(this.latitude, item.enterpriseInfo
              .coordinates[1],
              this
              .longitude, item.enterpriseInfo
              .coordinates[0])
          })
          if (this.isfilter) {
            this.jobList = []
            this.isfilter = false
            this.jobList = [...this.jobList, ...this.getList]
          } else if (dis == 'multiple') {
            this.jobList = []
            this.jobList = [...this.jobList, ...this.getList]
          } else {
            this.jobList = [...this.jobList, ...this.getList]
          }
          this.$store.commit("user/setMapJdInfoList", this.jobList);
          this.$nextTick(() => {
            this.addMarkers()
          })
          uni.hideLoading()
        })
      },
      addMarkers() {
        let positions = []
        let latLon = {}
        let setArr = []
        this.jobList.map(item => {
          latLon.latitude = item.enterpriseInfo.coordinates[1]
          latLon.longitude = item.enterpriseInfo.coordinates[0]
          positions.push(latLon)
        })
        setArr = [...new Set(positions)]
        let markers = []
        let arrObj = []
        let iconPath = ''
        setArr.forEach((p, i) => {
          p.result = 0
          positions.forEach((a, b) => {
            if (p == a) {
              p.result += 1
            }
          })
        })
        setArr.forEach((p, i) => {
          if (p.result < 2) {
            iconPath =
              'https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202305161647250.png'
          } else if (p.result >= 2 && p.result <= 5) {
            iconPath =
              'https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202305161647261.png'
          } else if (p.result > 5) {
            iconPath =
              "https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202305161647262.png"
          }
          arrObj.push(
            Object.assign({}, {
              width: 30,
              height: 30,
              id: 1,
              iconPath: iconPath,
              joinCluster: true, // 指定了该参数才会参与聚合
              zIndex: 99999,
            }, p)
          )
        })
        markers = this.deepClone(arrObj)
        this.mapContext.addMarkers({
          markers,
          clear: false,
          complete(res) {}
        })
      },
      markers() {
        let positions = [{
          latitude: 31.235010,
          longitude: 121.478178,
        }, {
          latitude: 31.235010,
          longitude: 121.478178,
        }, {
          latitude: 31.235010,
          longitude: 121.478178,
        }, {
          latitude: 31.234143,
          longitude: 121.480716,
        }]
        let markers = []
        positions.forEach((p, i) => {
          markers.push(
            Object.assign({}, {
              id: 2 + i,
              iconPath: 'https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202305161647262.png',
              width: 30,
              height: 30,
              joinCluster: true, // 指定了该参数才会参与聚合
              zIndex: 99999,
            }, p)
          )
        })
        this.mapContext.addMarkers({
          markers,
          clear: false,
          complete(res) {}
        })
      }
    },

  }
</script>

<style lang="scss" scoped>
  .mb {
    position: fixed;
    z-index: 99961;
  }

  .distance-active {
    background: #EFF6FF !important;
    border: 1px solid #007AFF !important;
    color: #007AFF !important;
  }

  .scAn {
    transition: all .5s;

    .noData {
      width: 64%;
      color: #777;
      font-size: 16px;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%);
    }

    .nextLength {
      width: 100vw;
      height: 80px;
      align-items: center;
      justify-content: center;
      color: #777;
    }
  }

  .leftIcon-active {
    margin-bottom: 5px !important;
    border-top: 5px solid transparent !important;
    border-bottom: 5px solid #007AFF !important;
  }

  // .leftBackIcon {}

  .mapBox {
    width: 100vw;
    position: relative;

    .jobTip {
      width: 72px;
      height: 67px;
      flex-direction: column;
      justify-content: space-evenly;
      padding: 3px 8px;
      background-color: #fff;
      color: #777;
      z-index: 99963;
      position: absolute;
      font-size: 10px;
      top: 135px;
      right: 20px;
      border-radius: 5px;

      span {
        width: 10px;
        height: 10px;
        border-radius: 5px;
        margin-right: 5px;
      }

      .oneJob {
        background-color: #FFD497;
      }

      .tfJob {
        background-color: #FFB143;
      }

      .fiveJob {
        background-color: #FF9500;
      }
    }

    .map {
      z-index: 99962;
      position: absolute;
      -webkit-overflow-scrolling: touch;
    }

    .jobMapPopUp {
      z-index: 99963;
      background-color: #fff;
      width: 100vw;

      bottom: 0px;
      border-top-left-radius: 10px;
      border-top-right-radius: 10px;
      position: relative;
      position: absolute;
      transition: all .3s;

      .rightOptions {

        .yesOpen {
          color: #007AFF !important;
          border: 1px solid #007AFF;
          border-radius: 2px;
        }

        .openMultiole {
          font-size: 13px !important;
          right: 95px !important;
          padding: 4px 10px !important;

        }

        .filder {
          font-size: 13px;
          color: #777;
          position: relative;
          position: absolute;
          top: 11px;
          right: 20px;
          padding: 4px 15px 4px 10px;
          background-color: #f6f6f6;

          .rbs {
            position: absolute;
            border-top: 4px solid #777;
            border-right: 4px solid transparent;
            border-bottom: 4px solid transparent;
            border-left: 4px solid transparent;
            transform: rotate(-45deg);
            bottom: 0px;
            right: 0px;
          }
        }
      }

      .topLine {
        width: 40px;
        height: 40px;
        position: absolute;
        top: 8px;
        left: 50%;
        transform: translate(-50%);
      }

      .topNav {
        padding: 15px 5px 10px;
        font-size: 14px;
        display: flex;
        width: 90px;
        height: 20px;
        position: relative;
        justify-content: space-around;

        .bottomLine {
          width: 27px;
          height: 3px;
          border-radius: 1px;
          position: absolute;
          background: #007AFF;
          bottom: 0;
          left: 0;
          transition: 0.3s all;

        }
      }

      .jobScreen {
        height: 40px;
        padding: 0 15px;
        font-size: 11px;
        display: flex;
        color: #777;
        align-items: center;
        justify-content: space-around;
        border: 0.5px solid #EEEEEE;
        box-sizing: border-box;

        .screenOptions {
          display: flex;
          align-items: center;

          img {
            width: 30rpx;
            height: 30rpx;
          }
        }
      }

      .jobItem {
        width: 100vw;
        height: 140px;
        border-bottom: 0.5px solid #EEE;
        justify-content: space-evenly;
        box-sizing: border-box;
        position: relative;

        .deliveryStatus {
          position: absolute;
          top: 53px;
          right: 20px;

          .deliveryCategoryOne {
            padding: 6px 10px;
            background-color: #007AFF;
            color: #fff;
            font-size: 14px;
            border-radius: 4px;
          }

          .deliveryCategoryTwo {
            padding: 6px 10px;
            background-color: #f6f6f6;
            color: #777;
            font-size: 14px;
            border-radius: 4px;
          }
        }

        .content-one {
          font-size: 18px;

          .jobName {
            font-weight: 600;
          }

          // display: flex;
          .jobPay {
            color: #FF9500;
          }
        }

        .content-two {
          // display: flex;
          font-size: 12px;
          color: #777777;

          .enterpriseName {
            padding-right: 15px;
          }
        }

        .content-Three {
          font-size: 10px;
          color: #777777;
          justify-content: space-between;

          .jobRequirement {
            padding: 5px;
            background-color: #F6F6F6;
            margin-right: 10px;
          }
        }

        .content-four {
          justify-content: space-between;

          .HRMessage {
            image {
              width: 26px;
              height: 26px;
              border-radius: 13px;
              margin-right: 10px;
            }

            text {
              font-size: 12px;
              line-height: 26px;
            }
          }

          .enterpriseAddress {
            color: #777;
            align-items: center;
            font-size: 12px;

            .address {
              padding-right: 10px;
            }
          }
        }

        .selectIcon {
          position: absolute;
          top: 10%;
          left: 12px;

          image {
            width: 17px;
            height: 17px;
          }
        }
      }
    }

    .topAp {
      z-index: 99962;
      position: absolute;
      top: 2vh;
      left: 50%;
      transform: translate(-50%);
      width: 90vw;
      height: 12vh;
      border-radius: 15px;
      background-color: #fff;
      padding: 0 15px;
      box-sizing: border-box;

      .Ap-Card {
        height: 49%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 10px;
        border-bottom: 0.5px solid #EEEEEE;
        position: relative;

        .Ap-Card-left {
          image {
            top: 17px;
            left: 10px;
            position: absolute;
            width: 14px;
            height: 14px;
          }

          text {
            padding-left: 20px;
            color: #333333;
            font-size: 13px;
          }

        }

        .Ap-Card-right {
          margin-top: 5px;
          display: flex;
          font-size: 11px;
          color: #777'';
          width: 12vh;
          background-color: #F6F6F6;
          border-radius: 15px;
          height: 2.8vh;
          padding: 1px;
          align-items: center;
          justify-content: space-between;

          view {
            height: 2.8vh;
            width: 47%;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .checkDistance {
            color: #007AFF;
            background-color: #fff;
            border-radius: 15px;
          }
        }
      }

      .distance {
        height: 50%;
        display: flex;
        align-items: center;
        padding: 0 10px;

        .distance-item {
          background-color: #F6F6F6;
          padding: 4px 8px;
          font-size: 10px;
          border-radius: 2px;
          color: #777;
          margin-right: 15px;
          box-sizing: border-box;
        }
      }
    }

    .sendResumeBox {
      width: 100vw;
      height: 65px;
      position: absolute;
      bottom: 0px;
      z-index: 99963;
      font-size: 17px;

      .select {
        width: 50%;
        height: 100%;
        background-color: #F9F9F9;
        align-items: center;
        line-height: 65px;
        justify-content: center;
        color: #777777;
      }

      .send {
        width: 50%;
        height: 100%;
        background-color: #007AFF;
        align-items: center;
        line-height: 65px;
        justify-content: center;
        color: #fff;
      }

      .qx {
        display: flex;
        background-color: red;
      }
    }

    .searchI {
      width: 100vw;
      hieght: 100vh;
      position: absolute;
      top: 30px;
      z-index: 99962;

      .searchTop {
        z-index: 99962;
        width: 90vw;
        display: flex;
        justify-content: start;
        align-items: center;
        margin-left: 5vw;

        .back {
          width: 7vw;
          height: 7vw;
          margin-left: 2vw;
        }

        .searchInput {
          z-index: 99962;
          position: absolute;
          width: 80vw;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-left: 10vw;
          height: 80rpx;
          line-height: 80rpx;
          background-color: #fff;
          border-radius: 60rpx;


          input {
            flex: 1;
            width: 90vw;
            justify-content: center;
            align-items: center;
            border-radius: 60rpx;
            padding: 0 20rpx;
            height: 80rpx;
            line-height: 80rpx;
            background-color: #fff;
          }

          .search-icon {
            width: 30rpx;
            height: 30rpx;
            margin-right: 20rpx;
          }
        }
      }



      .searchTip {
        z-index: 99962;
        position: absolute;
        display: flex;
        width: 90vw;
        flex-direction: column;
        justify-content: center;
        align-items: start;
        background: #FFFFFF;
        top: 80rpx;
        border-radius: 40rpx;
        margin-left: 5vw;
      }

      .text_box {
        padding-left: 10rpx;
        height: 80rpx;
        white-space: nowarp;
        overflow: hidden;
        line-height: 80rpx;
        width: 88vw;
        font-weight: bolder;
        border-bottom: 1px solid #ccc;
      }

      .text_box:last-child {
        border-bottom: 0rpx;
      }

      .delete_box {
        display: flex;
        flex-direction: row;
        width: 88vw;
        line-height: 60rpx;
        height: 60rpx;
        justify-content: center;
      }

      .search-tips {
        width: 26rpx;
        height: 30rpx;
        margin: 0 16rpx;
      }

    }
  }
</style>