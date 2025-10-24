<!-- 课程报名页 -->
<template>
  <view>
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" :leftText="isShareShow?'分享海报':'课程报名'"
      @clickLeft="back2(doBack,extra)" color="#ffffff" :border="false" :status-bar="true" />
    <image class="_img" show-menu-by-longpress mode="widthFix" :src="activity.posterCover"></image>

    <view class="max_box">
      <!-- 课程详情信息 -->
      <view class="course_introduce" v-if="activity.courseName">
        {{activity.courseName}}
      </view>
      <view style="display: flex;flex-direction: column; width: 97vw; margin:0 -12rpx;">
        <!-- <view class="particulars_item flex">
          <view class="flex">
            <image class="_inco" :src="getStaticIconPath('icon-liulan.png')" mode=""></image>
            <uni-icons type="eye" size="16" color="#999"></uni-icons>
            <text style="margin-left: 6rpx;">浏览</text>
          </view>
          <view class="flex" style="margin-left: 10rpx;">
            <image class="_inco" :src="getStaticIconPath('icon-xindong.png')" mode=""></image>
            <uni-icons type="heart" size="16" color="#999"></uni-icons>
            <text style="margin-left: 6rpx;">收藏</text>
          </view>
        </view> -->
        <view class="particulars_item flex" v-if="activity.beginDate">
          <image class="_inco" src="https://qiniu.chinardr.net/photoalbum_63004e806e37904cf6c3514f_202212151242300.png"
            mode=""></image>
          <!-- <uni-icons type="phone" size="16" color="#999"></uni-icons> -->
          <text
            class="mr-10">{{ activity.beginDate | formatTime('YYYY年MM月DD日 HH:mm')}}-{{activity.endDate | formatTime('YYYY年MM月DD日 HH:mm')}}</text>
        </view>
        <view class="particulars_item flex" v-if="activity.classAddress">
          <image class="_inco" src="https://qiniu.chinardr.net/photoalbum_63004e806e37904cf6c3514f_202212151246231.png"
            mode=""></image>
          <!-- <text class="weizhi rdr rdrweizhi" style="display: block;"></text> -->
          <text class="mr-10" @click='kk'>{{activity.classAddress}}</text>
        </view>
        <view class="particulars_item flex" v-if="activity.principal">
          <image class="_inco" src="https://qiniu.chinardr.net/photoalbum_63004e806e37904cf6c3514f_202212151246230.png"
            mode=""></image>
          <!-- <uni-icons type="phone" size="16" color="#999"></uni-icons> -->
          <text class="mr-10">职前培训负责人：{{activity.principal}}</text>
        </view>
        <view class="particulars_item flex" v-if="activity.telephone">
          <!-- <image class="_inco" :src="getStaticIconPath('icon-dianhua.png')" mode=""></image> -->
          <uni-icons type="phone" size="16" color="#999"></uni-icons>
          <text class="mr-10">负责人电话：{{activity.telephone}}</text>
        </view>

        <!-- 附件 -->
    <!--    <view class="particulars_item " style="height:auto;" v-if="activity.telephone">
          <view>附件：</view>
          <view v-for="(item,index) in jianli" :key="item">
            <text style="color: #007AFF; line-height: 50rpx;">{{item.a}}</text>
          </view>
        </view> -->
      </view>
      <!--
      <view class="content-padded rich-text" style="word-break:break-all">
        <rich-text :nodes="activity.content" :selectable="true" @click="showImg" @navigate="navigate"></rich-text>
      </view>
 -->
      <view class="content-padded rich-text ql-editor" style="white-space:pre-wrap;">
        <u-parse :content="activity.content" @navigate="navigate"></u-parse>
      </view>

      <view class="information">
        请填写报名信息
      </view>
      <!-- 姓名 -->
      <view class="box">
        <view style="padding-bottom: 5px; box-sizing: border-box;">
          <view class="information_box flex">
            <view class="information_box_item">
              姓名
            </view>
            <view class="input_box">
              <input type="text" placeholder="请输入姓名" v-model="realName">
            </view>
          </view>

          <!-- 手机号码 -->
          <view class="information_box flex">
            <view class="information_box_item">
              手机号码
            </view>
            <view class="input_box">
              <input type="number" placeholder="请输入手机号" v-model="phoneNumber">
            </view>
          </view>

          <!-- 课程名称 -->
          <!-- <view class="information_box flex">
          <view class="information_box_item">
            课程名称
          </view>
          <view class="input_box">
            <input type="text" placeholder="请输入课程名称" v-model="activity.courseName" disabled="true">
          </view>
        </view> -->

          <!-- 年级专业 -->
          <view class="information_box flex" v-if="activity.majorFlag==1">
            <view class="information_box_item">
              年级专业
            </view>
            <view class="input_box">
              <input type="text" placeholder="请输入年级专业" v-model="gradeSpecialty">
            </view>
          </view>

          <!-- 身份证 -->
          <view class="information_box flex" v-if="activity.idcardFlag==1">
            <view class="information_box_item">
              身份证号码后四位
            </view>
            <view class="input_box">
              <input type="text" placeholder="请输入身份证号码后四位" v-model="identityCard">
            </view>
          </view>

          <!-- 毕业时间 -->
          <view class="information_box flex" v-if="activity.graduateFlag==1">
            <view class="information_box_item">
              毕业时间
            </view>
            <view class="input_box">
              <picker mode="date" fields="month" :value="graduateDate" :start="startDate" :end="endDate"
                @change="graduateDateChange($event)">
                <text :class="[graduateDate?'tt':'txt']">{{graduateDate ? graduateDate : "请选择毕业时间"}}</text>
                <uni-icons type="bottom" color="#9b9b9b" size="18"></uni-icons>
              </picker>
            </view>
          </view>

          <!-- 公司名称 -->
          <view class="information_box flex" v-if="activity.companyFlag==1">
            <view class="information_box_item">
              公司名称
            </view>
            <view class="input_box">
              <input type="text" placeholder="请输入公司名称" v-model="companyName">
            </view>
          </view>

          <!-- 邮箱 -->
          <view class="information_box flex" v-if="activity.emailFlag==1">
            <view class="information_box_item">
              邮箱
            </view>
            <view class="input_box">
              <input type="text" placeholder="请输入邮箱" v-model="email">
            </view>
          </view>

          <!-- 职务 -->
          <view class="information_box flex" v-if="activity.positionFlag==1">
            <view class="information_box_item">
              职务
            </view>
            <view class="input_box">
              <input type="text" placeholder="请输入职务" v-model="post">
            </view>
          </view>

          <!-- 城市 -->
          <view class="information_box flex" v-if="activity.cityFlag==1">
            <view class="information_box_item">
              城市
            </view>
            <view class="input_box">
              <input type="text" placeholder="请输入城市" v-model="ciTy">
            </view>
          </view>


          <!-- <view class="information_box flex"  v-if="activity.skillFlag==1">
          <view class="information_box_item">
            外语基本技能
          </view>
          <view class="input_box">
            <picker :range="skill" :value="index" @change="skillchange">
              <text :class="[skillItem?'tt':'txt']">{{skillItem?skillItem:'请选择外语基本技能'}}</text>
              <uni-icons type="bottom" color="#9b9b9b" size="18"></uni-icons>
            </picker>
          </view>
        </view> -->

          <!-- 外语基本技能 -->
          <view class="information_box flex" v-if="activity.skillFlag==1">
            <view class="information_box_item">
              外语基本技能
            </view>
            <view class="input_box">
              <input type="text" placeholder="请输入外语基本技能" v-model="skillItem">
            </view>
          </view>

          <!-- 学历 -->
          <view class="information_box flex" v-if="activity.degreeFlag==1">
            <view class="information_box_item">
              学历
            </view>
            <view class="input_box">
              <picker :range="eduDegree" :value="eduDegreeInedx" @change="eduDegreeChange">
                <text :class="[eduDegreeItem?'tt':'txt']">{{eduDegreeItem?eduDegreeItem:'请选择学历'}}</text>
                <uni-icons type="bottom" color="#9b9b9b" size="18"></uni-icons>
              </picker>
            </view>
          </view>

          <!-- 目前状态 -->
          <view class="information_box flex" style="border-bottom: 0;" v-if="activity.currentStateFlag==1">
            <view class="information_box_itemm information_box_item">
              目前状态
            </view>
            <view class="state_box">
              <radio-group @change="radioChange">
                <label class="radio">
                  <radio value="1" :checked="currentState==1" style="transform:scale(0.7)" />在校生
                </label>
                <label class="radio">
                  <radio value="2" :checked="currentState==2" style="transform:scale(0.7)" />刚毕业
                </label>
                <label class="radio">
                  <radio value="3" :checked="currentState==3" style="transform:scale(0.7)" />待业
                </label>
                <label class="radio">
                  <radio value="4" :checked="currentState==4" style="transform:scale(0.7)" />在职
                </label>
              </radio-group>
            </view>
          </view>
        </view>
      </view>

      <!-- 其他具体需求 -->
      <view class="demand_box" v-if="activity.specialFlag==1">
        <view class="demand">
          其他具体需求
        </view>
        <view class="text_area_box">
          <textarea class="text_area" placeholder="请输入其他具体需求" maxlength="300" v-model="demand"></textarea>
        </view>
      </view>
    </view>

    <view v-if="isShow">
      <view class="button_left" @tap.stop="doShare">生成海报</view>

      <view v-if="isPast" class="button_right gray" disabled="true">报名已过期</view>
      <view v-else-if="isSignUp" class="button_right gray" :disabled="isSignUp">{{isSignUp?'已报名':'立即报名/￥0.00'}}
      </view>
      <view v-else class="button_right green" @tap="apply">{{isSignUp?'已报名':'立即报名/￥0.00'}}</view>

      <button style="font-size: 32rpx; padding: 0; background-color: #f7f70b;  z-index: 98; height: 6.5vh; line-height: 6.5vh; border: none; width: 33%;
    position: fixed;
    right: -6rpx;
    bottom: 0;" @click="activityShare" class="button"> 课程分享
      </button>
    </view>

    <canvas id="myCanvas" type="2d"
      style="margin: auto;margin-bottom: 36.23rpx;position: fixed;right: -5000px;width: 720px;height: 720px;" />
    <view class="dialog" v-if="isShareShow">
      <view class="picBox">
        <view :style="{position: 'relative', width:'100%', height: '100%', background:'#000'}">
          <view class=" picArea flex center-v">
            <image :src="tempImage" :mode="isVertical?'aspectFit':'widthFix'"
              :class="isVertical?'verticalMap':'acrossMap'"></image>
            <!-- :style="isVertical?'':`margin:${ImageHeight}rpx 0 0 0` " -->
          </view>

          <!--    <image :src="actInfo.posterPicPath" mode="widthFix" style="display:block; height: 100%;   position: absolute; right: 0; bottom: 0; z-index: 1;"></image> -->
          <!-- <image v-if="wxCodeUrl" :src="wxCodeUrl" mode="widthFix"
            style="display:block; width: 150rpx; position: absolute; right: 50rpx; bottom: 40rpx; z-index: 10;"></image> -->

        </view>
      </view>


      <view class="bottom-box flex center">
        <view class="saveBtn" @tap.stop='savePoster'>
          <view class="menuIcon flex center">
            <uni-icons type="download" color="#000" size="36.23rpx" style="display: block;"></uni-icons>
          </view>
          保存到相册
        </view>
        <view class="shareBtn" @tap.stop="sharePoster">
          <view class="menuIcon flex center">
            <uni-icons type="redo-filled" size="36.23rpx" color="rgb(7,193,96)" style="display: block;"></uni-icons>
          </view>
          分享给朋友
        </view>
        <view class="saveBtn" @tap.stop='isShareShow=false,isShow=true'>
          <view class="menuIcon flex center">
            <uni-icons type="closeempty" color="#000" size="36.23rpx" style="display: block;"></uni-icons>
          </view>
          取消
        </view>
      </view>
    </view>


    <view class="dialog" v-if="isShareShow2">
      <view class="mask"></view>
      <view class="bottom-box2">
        <view class="bottom-box-title2">分享到</view>
        <view class="flex center bottom-share-box2">
          <view class="saveBtn2" @tap.stop='postFriendCircle(activity)'>
            <view class="menuIcon2 flex center">
              <image mode="aspectFit" src="/static/tabbar/kanban.svg" role="img"></image>
            </view>
            校友圈
          </view>
          <view class="shareBtn2">
            <button open-type="share">
              <view class="menuIcon2 flex center">
                <uni-icons type="weixin" size="100rpx" color="rgb(7,193,96)" style="display: block;"></uni-icons>
              </view>
            </button>
            分享给朋友
          </view>
        </view>
        <view class="cancelBtn2" @tap.stop='isShareShow2=false,isShow=true'>
          取消
        </view>
      </view>
    </view>
    <register-pop></register-pop>
  </view>
</template>

<script>
  import dayjs from 'dayjs'
  import {
    get_curriculum,
    createMessage
  } from '../api/common/index.js'
  import {
    conserve_curriculum,
    get_curriculumUserInfo
  } from '../api/common/index.js'
  import {
    applet_wxAuth_getWxaCodeByLongLink
  } from '@/api/user/index.js'
  import {
    post_getMyJobSeekInfo,
    get_my_cardInfo
  } from "@/api/user";
  import {
    mapState
  } from 'vuex';
  import uParse from './components/u-parse/u-parse.vue'
  export default {
    components: {
      uParse
    },
    data() {
      return {
        jianli: [{
            a: '1236356712537625367256712'
          },
          {
            a: '1236356712537625367256712'
          }, {
            a: '1236356712537625367256712'
          }, {
            a: '1236356712537625367256712'
          }
        ],
        realName: "", // 真实姓名
        phoneNumber: '', //电话号码
        // courseTitle: "", //课程名称
        gradeSpecialty: "", //年级专业
        identityCard: '', //身份证号码
        startDate: "1949-01", //开始时间
        endDate: ((new Date().getFullYear() + 10) + '-' + (new Date().getMonth() + 1)), //结束时间  //放开10年后可选
        graduateDate: "", //页面显示的毕业时间
        companyName: "", //公司名称
        email: "", //邮箱
        post: "", //职务
        ciTy: "", //城市
        skill: ['英语四级', '英语六级'], //外语基本技能数据
        skillItem: "", //页面显示外语基本技能的数据
        index: 0, //外语基本技能选择器value下标
        eduDegree: ['专科以下', '专科', '本科', '硕士', '博士'], //学历数据
        eduDegreeItem: "", //页面显示学历的数据
        eduDegreeInedx: 0, //学历选择器value下标
        currentState: '', //目前状态
        demand: "", //其他具体需求
        activity: {}, //每项课程的数据
        id: '', //课程id
        lat: '', //经度
        lon: '', //纬度
        isSignUp: '', //判断是否已经报名
        isShareShow: false,
        isShareShow2: false, //控制活动分享开关
        wxCodeUrl: "",
        isVertical: false,
        isShow: true,
        isPast: '', //判断课程是否过期
        ID: '', //用户userid
        tempImage: ''

      }
    },
    computed: {
      // picW() {
      //   return this.isVertical ? "100%" : wx.getSystemInfoSync().screenHeight - 64 - 79 + "px"
      // },

      // picH() {
      //   return this.isVertical ? "100%" : "100%"
      // }

      picW() {
        return this.isVertical ? "100%" : "100%"
      },

      picH() {
        return this.isVertical ? "100%" : "100%"
      },
      ...mapState({
        userInfo: (state) => state.user.userInfo
      })
    },
    watch: {
      isVertical(n, o) {
        // console.log(n,o);
        this.isVertical = n
      }
    },
    onLoad(option) {
      // console.log(option,'我是option');
      this.ID = option.ID
      // let userInfo=uni.getStorageSync('userInfo')
      // this.kks=userInfo.userid
      // console.log(this.kks,'aaa');
      uni.showLoading({
        title: '加载中'
      })
      get_curriculumUserInfo({
        lessonId: option.id,
      }).then(res => {
        // console.log(res,'456');
        uni.hideLoading()
        this.activity = res.lessonInfo
        this.activity.content = res.lessonInfo.content.replace(/<img/gi,
          '<img style="max-width:100%;height:auto;display:block;text-align:center;"')
        // console.log(this.activity);
        this.currentState = this.activity.currentStateFlag == 1 ? '1' : ''
        this.id = this.activity._id
        this.lat = this.activity.lat
        this.lon = this.activity.lon
        this.isPast = dayjs(this.activity.beginDate).format("YYYY-MM-DD HH:mm:ss") < dayjs(new Date()).format(
          "YYYY-MM-DD HH:mm:ss")
        this.init();
        this.drawPoster()

        // console.log(this.lat,this.lon);
        this.isSignUp = res.userSignUpInfo ? true : false

        //判断用户是否报过名
        if (this.isSignUp) {
          get_curriculumUserInfo({
            lessonId: this.id,
          }).then(res => {
            // console.log(res,'默认用户信息');
            this.realName = res.userSignUpInfo.name;
            this.phoneNumber = res.userSignUpInfo.mobile
            this.eduDegreeItem = res.userSignUpInfo.education
            this.ciTy = res.userSignUpInfo.city
            this.gradeSpecialty = res.userSignUpInfo.grade
            this.skillItem = res.userSignUpInfo.skill
            this.currentState = res.userSignUpInfo.status
            this.identityCard = res.userSignUpInfo.idCard
            this.email = res.userSignUpInfo.email
            this.companyName = res.userSignUpInfo.company
            this.post = res.userSignUpInfo.occupation
            this.demand = res.userSignUpInfo.other
            this.graduateDate = res.userSignUpInfo.graduationTime
          }).catch(e => {
            console.log('默认用户信息错误了:', e)
          })
        } else {
          this.getDefaultInfo()
        }
      }).catch(e => {
        console.log('默认用户信息错误了:', e)
      })
    },
    onShow() {
      // 查询用户注册信息，已注册未获取用户名时重新获取基本信息
      if(this.$store.state.user.authInfo.careerAuth && (!this.realName || !this.phoneNumber)) {
        this.getDefaultInfo()
      }
    },
    //如果没报过名，把填过的信息保存到本地，在下次页面进来的时候在取出来
    destroyed() {
      if (!this.isSignUp) {
        let message = {
          phoneNumber: this.phoneNumber,
          ciTy: this.ciTy,
          demand: this.demand,
          eduDegreeItem: this.eduDegreeItem,
          gradeSpecialty: this.gradeSpecialty,
          skillItem: this.skillItem,
          currentState: this.currentState,
          identityCard: this.identityCard,
          email: this.email,
          companyName: this.companyName,
          post: this.post,
          graduateDate: this.graduateDate,
          lessonId: this.id
        }
        uni.setStorageSync('curriculum_message', JSON.stringify(message))
      }
    },

    //分享函数
    onShareAppMessage() {
      let path, imageUrl, title;
      let userInfo = uni.getStorageSync('userInfo')
      let userID = userInfo.userid
      path = this.makeSharePath({
        jumpUrl: '/util_pages/apply-page?id=' + this.id + '&ID=' + userID,
        upchannel: "weixin_share",
      });
      imageUrl = this.activity.posterCover
      title = this.activity.courseName
      this.isShareShow2 = false
      this.isShow = true
      return {
        title,
        path,
        imageUrl,
        type: 1,
      }

    },

    methods: {
      // 预览
      // showImg(e){
      // 	let contentimg =  this.activity.content
      // 	let imgs = contentimg.match(/<img[^>]+>/g); //把img所有节点的图片选择出来
      // 	let arrImg = [];
      // 	//遍历标签拼拿到你的图片的src里面的内容放在我们数组中
      // 	for (var j = 0; j < imgs.length; j++) {
      // 		imgs[j].replace(/<img[^>]*src=['"]([^'"]+)[^>]*>/gi, function(match, capture) {
      // 			arrImg.push(capture)
      // 		})
      // 	}
      // 	//最后一步就是把我们的所有图片放在预览的api中就可以了
      // 	uni.previewImage({
      // 		current: arrImg,
      // 		urls: arrImg,
      // 	})
      // },
      // 获取默认用户信息
      getDefaultInfo() {
        //如果没报过名，获取小程序用户个人信息
        return post_getMyJobSeekInfo().then(res => {
          this.realName = res.realName;
          this.phoneNumber = res.phoneNumber
          this.eduDegreeItem = res.degree
          this.gradeSpecialty = res.major
          this.email = res.email
          this.companyName = res.jobEnterprise
          this.post = res.jobTitle
          this.graduateDate = res.endEduDate
          this.eduDegreeItem = res.degree
          let str = uni.getStorageSync('curriculum_message')
          if (str) {
            let strr = JSON.parse(str)
            // console.log(strr,'5555');
            if (strr.lessonId == this.id) {
              this.phoneNumber = strr.phoneNumber
              this.ciTy = strr.ciTy
              this.demand = strr.demand
              this.eduDegreeItem = strr.eduDegreeItem
              this.gradeSpecialty = strr.gradeSpecialty
              this.skillItem = strr.skillItem
              this.currentState = strr.currentState
              this.identityCard = strr.identityCard
              this.email = strr.email
              this.companyName = strr.companyName
              this.post = strr.post
              this.graduateDate = strr.graduateDate
            }
          }
        }).catch(e => {
          console.log('获取个人默认信息错误了:', e)
        })
      },
      goBack() {
        uni.navigateBack({
          fail: () => {
            uni.redirectTo({
              url: './curriculum-page'
            })
          }
        })
      },

      doBack() {
        uni.redirectTo({
          url: `/util_pages/curriculum-page`
          // url: `/util_pages/activity`
        })

      },

      extra() {
        if (this.isShareShow) {
          this.isShareShow = false
          this.isShow = true
          return true
        }
      },

      //课程分享事件
      activityShare() {
        this.isShareShow2 = true
        this.isShow = false
      },
      //课程分享校友圈
      postFriendCircle(item) {
        createMessage({
          content: this.activity.courseName,
          images: this.activity.posterCover,
          lessonId: this.activity._id,
          msgType: 2,
          extData: {
            activitySignUpLink: item,
            activityDate: this.activity.beginDate,
            activityPromotionPage: "推广页",
            activityAddress: this.activity.classAddress
          }
        }).then(res => {
          console.log(res);
          this.isShareShow2 = false;
          this.toast('已分享！');
          this.isShow = true
        })
      },


      //打开文档的方法
      navigate(href, a) {
        uni.showLoading({
          mask: true,
          title: '加载中'
        })

        uni.downloadFile({
          url: href,
          success: function(res) {
            var filePath = res.tempFilePath;
            //打开文件有效值 doc, xls, ppt, pdf, docx, xlsx, pptx
            uni.openDocument({
              filePath: filePath,
              success: function(res) {
                uni.hideLoading();
              },
              fail() {
                uni.showToast({
                  title: '暂不支持此类型',
                  duration: 2000
                });
                uni.hideLoading();
              }
            });
          }
        });
      },



      async init() {
        this.getWXcode()
      },

      // 保存海报
      savePoster() {
        uni.showLoading({
          title: '生成中...'
        })
        this.drawPoster().then(res => {
          this.tempImage = res.tempFilePath
          // console.log(this.tempImage, 'lll');
          uni.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            success: () => {
              uni.showModal({
                content: '保存成功',
                showCancel: false
              })
            }
          })
        }).finally(() => {
          uni.hideLoading()
        })
      },

      // 分享海报
      sharePoster() {
        // console.log(this.ID);
        wx.showShareImageMenu({
          path: this.tempImage
        })
      },

      //生成海报分享
      doShare() {
        this.isShareShow = true
        this.isShow = false
        this.$nextTick(() => {
          uni.showLoading({
            title: '生成中...'
          })
          this.drawPoster()
            .then(res => {
              this.tempImage = res.tempFilePath
            })
            .catch(err => {
              console.log(err, '错误了');
            })
            .finally(() => {
              uni.hideLoading()
            })
        })

      },

      async getWXcode() {
        let userInfo = this.userInfo
        let userID = userInfo.userid
        let longLink = '/util_pages/apply-page?id=' + this.id + '&ID=' + userID
        // console.log(longLink,'longLink');
        // '/util_pages/apply-page?id='+this.id
        let codeResult = await applet_wxAuth_getWxaCodeByLongLink({
          longLink
        })
        this.wxCodeUrl = codeResult.wxaCodeUrl
        // console.log('微信小程序码',this.wxCodeUrl);
      },

      // 绘制图片
      imgLoad(image) {
        // console.log(image,'我是image');
        return new Promise((resolve, reject) => {
            image.onload = () => {
              resolve()
            }
          })
          .catch(err => {
            console.log(err, 'err');
          })
      },

      // 绘制分享海报
      async drawPoster() {
        const query = await new Promise((resolve, reject) => {
          wx.createSelectorQuery()
            .select('#myCanvas') // 在 WXML 中填入的 id
            .fields({
              node: true,
              size: true
            })
            .exec(res => {
              resolve(res)
            })
        })
        let canvas = query[0].node
        const ctx = canvas.getContext('2d')
        const dpr = wx.getSystemInfoSync().pixelRatio
        const scrH = wx.getSystemInfoSync().screenHeight
        const scrW = wx.getSystemInfoSync().screenWidth
        if (canvas.width * dpr > 4096 || canvas.height * dpr > 4096) {
          canvas.width = 4096
          canvas.height = 4096
          let canvasWidth = (4096 / 720).toFixed(2)
          let canvasHeight = (4096 / 720).toFixed(2)
          ctx.scale(canvasWidth, canvasHeight);
        } else {
          canvas.width = query[0].width * dpr;
          canvas.height = query[0].height * dpr;
          ctx.scale(dpr, dpr);
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height)
        // 绘制背景图
        const image = canvas.createImage()
        image.src = this.activity.posterPicPath
        await this.imgLoad(image)
        this.isVertical = image.height > image.width
        if (this.isVertical) {
          let imgScale = 1
          // 获取图片比例默认1
          if (image.height > query[0].height) {
            imgScale = image.height / image.width
          }
          ctx.drawImage(image, 0, 0, query[0].width / imgScale, query[0].height)
          ctx.save();
          // 绘制小程序菊花码
          const wxCodeImg = canvas.createImage()
          wxCodeImg.src = this.wxCodeUrl
          await this.imgLoad(wxCodeImg)
          // 竖屏取20%高度作为小程序码宽度
          let codeWidth = query[0].width / imgScale * 0.2
          ctx.drawImage(wxCodeImg, query[0].width / imgScale - codeWidth - 20, query[0].height - codeWidth - 20,
            codeWidth, codeWidth)
          // 取绘制区域导出
          return wx.canvasToTempFilePath({
            x: 0,
            y: 0,
            width: query[0].width / imgScale,
            height: query[0].height,
            quality: 1,
            canvas: canvas,
          })
        } else {
          let imgScale = 1
          console.log(query[0].height, image.height, 'query[0].height');
          if (image.width > query[0].width) {
            imgScale = image.height / image.width
          }
          ctx.drawImage(image, 0, 0, query[0].width, query[0].height * imgScale)
          ctx.save();
          // 绘制小程序菊花码
          const wxCodeImg = canvas.createImage()
          wxCodeImg.src = this.wxCodeUrl
          await this.imgLoad(wxCodeImg)
          // 横屏取20%高度作为小程序码宽度
          let codeWidth = query[0].height * 0.2
          ctx.drawImage(wxCodeImg, query[0].width - codeWidth - 20, query[0].height * imgScale - codeWidth - 20,
            codeWidth, codeWidth)
          // 取绘制区域导出
          return wx.canvasToTempFilePath({
            x: 0,
            y: 0,
            width: query[0].width,
            height: query[0].height * imgScale,
            quality: 1,
            canvas: canvas,
          })
        }
      },
      //打开地图
      kk() {
        if (this.lat == 0 && this.lon == 0) {
          return
        } else {
          wx.openLocation({
            latitude: this.lat,
            longitude: this.lon,
            success: (res) => {
              // console.log(res);
            },
            fail: (err) => {
              //console.log(err);
            }
          })
        }

      },
      //毕业时间选择器发生改变
      graduateDateChange($event) {
        // console.log(e);
        this.graduateDate = $event.detail.value
        // console.log(this.graduateDate, typeof(this.graduateDate));
      },

      //外语基本技能选择器发生改变
      // skillchange(e) {
      //   // console.log(e);
      //   this.index = e.detail.value
      //   this.skillItem = this.skill[Number(this.index)]
      //   console.log(this.skillItem, typeof(this.skillItem));
      // },

      //学历选择器发生改变
      eduDegreeChange(e) {
        this.eduDegreeInedx = e.detail.value
        this.eduDegreeItem = this.eduDegree[Number(this.eduDegreeInedx)]
        // console.log(this.eduDegreeItem, typeof(this.eduDegreeItem));
      },
      //目前状态选择器发生改变
      radioChange(e) {
        // console.log(e);
        this.currentState = e.detail.value
        // console.log(this.currentState, typeof(this.currentState));
      },
      //保存填写的报名信息
      apply() {
        // 未注册弹出注册弹窗
        if(!this.$store.state.user.authInfo.careerAuth) {
          return this.$store.state.user.showRegPop = true
        }
        let {
          realName,
          phoneNumber,
          // courseTitle,
          gradeSpecialty,
          identityCard,
          graduateDate,
          companyName,
          email,
          post,
          ciTy,
          skill,
          skillItem,
          index,
          eduDegree,
          eduDegreeItem,
          eduDegreeInedx,
          currentState,
          demand,
          id
        } = this
        //判断姓名字段
        realName = this.trimString(realName);
        if (realName.length == 0) {
          uni.showModal({
            content: '请输入姓名',
            showCancel: false,
            success: function(res) {
              if (res.confirm) {
                // console.log('用户点击确定');
              }
            }
          });
          return
        }

        //判断手机号字段
        phoneNumber = this.trimString(phoneNumber);
        if (phoneNumber.length == 0) {
          uni.showModal({
            content: '请输入手机号',
            showCancel: false,
            success: function(res) {
              if (res.confirm) {
                // console.log('用户点击确定');
              }
            }
          });
          return
        }
        // var CellPoe = /^[1][3,4,5,7,8,9][0-9]{9}$/;  //手机号正则
        var CellPoe = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/;
        if (!CellPoe.test(phoneNumber)) {
          uni.showModal({
            content: '手机号填写错误',
            showCancel: false,
            success: function(res) {
              if (res.confirm) {
                // console.log('用户点击确定');
              }
            }
          });
          return
        }

        //判断年级专业字段
        if (this.activity.majorFlag == 1) {
          gradeSpecialty = this.trimString(gradeSpecialty)
          if (gradeSpecialty.length == 0) {
            uni.showModal({
              content: '请输入年级专业',
              showCancel: false,
              success: function(res) {
                if (res.confirm) {
                  // console.log('用户点击确定');
                }
              }
            });
            return
          }
        }


        //判断身份证字段  身份证有15位和18位的所以判断两种
        // let _IDRe18 = /^([1-6][1-9]|50)\d{4}(18|19|20)\d{2}((0[1-9])|10|11|12)(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/
        // let _IDre15 = /^([1-6][1-9]|50)\d{4}\d{2}((0[1-9])|10|11|12)(([0-2][1-9])|10|20|30|31)\d{3}$/
        if (this.activity.idcardFlag == 1) {
          if (identityCard) {
            //去除身份证字段内的所有空格
            identityCard = identityCard.replace(/\s*/g, "");
            if (identityCard.length > 4 || identityCard.length < 4) {
              uni.showModal({
                content: '身份证号填写错误',
                showCancel: false,
                success: function(res) {
                  if (res.confirm) {
                    // console.log('用户点击确定');
                  }
                }
              });
              return
            }
          } else {
            uni.showModal({
              content: '请输入身份证号',
              showCancel: false,
              success: function(res) {
                if (res.confirm) {
                  // console.log('用户点击确定');
                }
              }
            });
            return
          }
        }

        //判断毕业时间
        if (this.activity.graduateFlag == 1) {
          if (graduateDate.length == 0) {
            uni.showModal({
              content: '请输入毕业时间',
              showCancel: false,
              success: function(res) {
                if (res.confirm) {
                  // console.log('用户点击确定');
                }
              }
            });
            return
          }
        }


        //判断公司名称
        // if(this.activity.companyFlag==1){
        //   companyName = this.trimString(companyName)
        //   if (companyName.length == 0) {
        //     uni.showModal({
        //       content: '请输入公司名称',
        //       showCancel: false,
        //       success: function(res) {
        //         if (res.confirm) {
        //           // console.log('用户点击确定');
        //         }
        //       }
        //     });
        //     return
        //   }

        // }


        //判断邮箱字段
        if (this.activity.emailFlag == 1) {
          email = this.trimString(email)
          if (email.length == 0) {
            uni.showModal({
              content: '请输入邮箱',
              showCancel: false,
              success: function(res) {
                if (res.confirm) {
                  // console.log('用户点击确定');
                }
              }
            });
            return
          }

          let _email = /^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/
          if (!_email.test(email)) {
            uni.showModal({
              content: '邮箱填写错误',
              showCancel: false,
              success: function(res) {
                if (res.confirm) {
                  // console.log('用户点击确定');
                }
              }
            });
            return
          }
        }


        //判断职务字段
        if (this.activity.positionFlag == 1) {
          post = this.trimString(post)
          if (post.length == 0) {
            uni.showModal({
              content: '请输入职务',
              showCancel: false,
              success: function(res) {
                if (res.confirm) {
                  // console.log('用户点击确定');
                }
              }
            });
            return
          }
        }

        //判断城市字段
        if (this.activity.cityFlag == 1) {
          ciTy = this.trimString(ciTy)
          if (ciTy.length == 0) {
            uni.showModal({
              content: '请输入城市',
              showCancel: false,
              success: function(res) {
                if (res.confirm) {
                  // console.log('用户点击确定');
                }
              }
            });
            return
          }
        }


        //判断外语基本技能
        if (this.activity.skillFlag == 1) {
          skillItem = this.trimString(skillItem)
          if (skillItem.length == 0) {
            uni.showModal({
              content: '请输入外语基本技能',
              showCancel: false,
              success: function(res) {
                if (res.confirm) {
                  // console.log('用户点击确定');
                }
              }
            });
            return
          }
        }



        //判断学历字段
        if (this.activity.degreeFlag == 1) {
          if (eduDegreeItem.length == 0) {
            uni.showModal({
              content: '请选择学历',
              showCancel: false,
              success: function(res) {
                if (res.confirm) {
                  // console.log('用户点击确定');
                }
              }
            });
            return
          }
        }

        //判断目前状态
        if (this.activity.currentStateFlag == 1) {
          if (currentState.length == 0) {
            uni.showModal({
              content: '请选择目前状态',
              showCancel: false,
              success: function(res) {
                if (res.confirm) {
                  // console.log('用户点击确定');
                }
              }
            });
            return
          }
        }

        //判断其他具体需求
        if (this.activity.specialFlag == 1) {
          demand = this.trimString(demand)
          if (demand.length == 0) {
            uni.showModal({
              content: '请输入其他具体需求',
              showCancel: false,
              success: function(res) {
                if (res.confirm) {
                  // console.log('用户点击确定');
                }
              }
            });
            return
          }
        }

        let params = {
          id,
          realName,
          phoneNumber,
          gradeSpecialty,
          identityCard,
          graduateDate,
          companyName,
          email,
          post,
          ciTy,
          skillItem,
          eduDegreeItem,
          currentState,
          demand
        }
        // console.log(params,'123');
        // 保存用户信息
        conserve_curriculum({
          lessonId: id,
          name: realName,
          mobile: phoneNumber,
          education: eduDegreeItem,
          city: ciTy,
          grade: gradeSpecialty,
          skill: skillItem,
          status: currentState,
          idCard: identityCard,
          email: email,
          company: companyName,
          occupation: post,
          other: demand,
          graduationTime: graduateDate,
          version: 1,
          upUser: this.ID
        }).then(res => {
          this.isSignUp = true
          console.log('保存成功', res);
          if (this.activity.checkFlag == 1) {
            let that = this
            uni.showModal({
              content: '报名成功,请等待管理员审核',
              showCancel: false,
              success: function(res) {
                if (res.confirm) {
                  // console.log('用户点击确定');
                  get_my_cardInfo({}).then(res => {
                    // console.log(res, '加油1');
                    if (!res.myCardInfo.isCoaccount) {
                      that.subMsg('wIxZlS0Q6WzPkwstUebWXtMmOY_szq4YPDP8IiZKFYM')
                    }
                  })
                }
              }
            });
          } else {
            let that = this
            uni.showModal({
              content: '报名成功',
              showCancel: false,
              success: function(res) {
                if (res.confirm) {
                  // console.log('用户点击确定');
                  get_my_cardInfo({}).then(res => {
                    // console.log(res, '加油2');
                    if (!res.myCardInfo.isCoaccount) {
                      that.subMsg('wIxZlS0Q6WzPkwstUebWXtMmOY_szq4YPDP8IiZKFYM')
                    }
                  })
                }
              }
            });
          }
        }).catch(err => {
          // console.log('错了',err);
          uni.showToast({
            title: err.msg,
            icon: 'none',
            duration: 2000
          })
        })
      },
    }
  }
</script>

<style lang="scss" scoped>
  ._img {
    width: 100%;
    display: block;
  }

  .course_introduce {
    color: #666666;
    font-size: 43rpx;
    margin-left: -17rpx;
  }

  .particulars_item {
    color: #999;
    height: 5vh;
    border-bottom: 2rpx solid #CCCCCC;

    .mr-10 {
      margin-left: 10rpx;
      font-size: 31rpx;
    }

    ._inco {
      height: 13.8px;
      width: 13px;
    }
  }

  .input_box {
    width: 60%;
  }


  .txt {
    color: #969696;
    width: 40vw;
    display: inline-block;
  }

  .tt {
    width: 40vw;
    display: inline-block;
  }

  .state_box {
    width: 85vw;
  }

  .flex {
    display: flex;
    align-items: center;
  }


  .max_box {
    padding: 0 30rpx;
    background: #f1f1f1;
    padding-bottom: 170rpx;
    min-height: 50vh;



    .information {
      margin-left: -11rpx;
      margin-top: 55rpx;
      margin-bottom: 20rpx;
      font-size: 36rpx;
      color: #302F2E;
      font-weight: 600;
    }

    .box {
      margin: 0 -11rpx;
      padding: 0 40rpx;
      background-color: #FFFFFD;
    }

    .information_box {
      height: 6vh;
      border-bottom: solid 1px #ececec;

      .information_box_item {
        width: 40%;
        color: #181816;
        font-size: 30rpx;
      }


      .information_box_itemm {
        width: 22vw;
      }
    }

    .demand_box {
      margin: 0 -11rpx;
    }

    .demand {
      margin-top: 15rpx;
      font-size: 36rpx;
      color: #302F2E;
      font-weight: 600;
    }


    .text_area_box {
      width: 92vw;
      height: 10vh;
      background-color: #FFFFFD;
      padding: 40rpx 0 0 20rpx;
      margin-top: 20rpx;
    }

    .text_area {
      width: 92vw;
      height: 9vh;
      background-color: #FFFFFD;
    }

    .radio {
      font-size: 24rpx;
      color: #969696;
    }
  }



  .button_left {
    width: 34%;
    position: fixed;
    // bottom: calc(10rpx + env(safe-area-inset-bottom));
    bottom: 0;
    height: 6.5vh;
    text-align: center;
    line-height: 6.5vh;
    z-index: 99;
    background-color: #EFEFEF;
    color: #333;
  }

  .button_right {
    width: 35%;
    position: fixed;
    // bottom: calc(10rpx + env(safe-area-inset-bottom));
    bottom: 0;
    right: 240rpx;
    height: 6.5vh;
    text-align: center;
    line-height: 6.5vh;
    z-index: 99;
    color: #333;
  }

  .green {
    background-color: #00BC41;
    color: #E4FFE5;
  }

  .gray {
    background-color: #F7F7F8;
    color: #302F2E;
  }

  .rich-text {
    font-size: 28rpx;
  }

  .content-padded {
    margin: 20rpx;
    // padding-bottom:100rpx;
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

    .picBox {
      flex: 1;
      width: 100%;
      height: 100%;

      .picArea {
        // position: relative;
        // background-repeat: no-repeat;
        // background-size: cover;
        // background-position: center center;
        width: 100%;
        height: 100%;

      }
    }

  }


  .bottom-box {
    flex: 0 0 158.69rpx;
    width: 100%;
    position: relative;
    z-index: 99999;
    height: 158.69rpx;
    background-color: rgb(55, 58, 77);

    .shareBtn,
    .saveBtn {
      flex: 1;
      text-align: center;
      color: #FFF;
      font-size: 25.36rpx;

      .menuIcon {
        width: 75.15rpx;
        height: 75.15rpx;
        margin: auto;
        margin-bottom: 14.49rpx;
        background-color: #FFF;
        border-radius: 14.49rpx;
      }
    }
  }

  .verticalMap {
    width: 100%;
    height: 100%;
  }

  .acrossMap {
    width: 100%;
    // margin: 50% 0 0 0;
    height: 100%;
  }

  .button::after {
    border: none;
  }

  .mask {
    position: absolute;
    left: 0;
    top: 0;
    background: rgba(0, 0, 0, 0.6);
    width: 100%;
    height: 100%;
  }

  .bottom-box2 {
    position: absolute;
    z-index: 12;
    width: 100%;
    left: 0;
    bottom: 0;
    font-size: 32rpx;
    height: 450rpx;

    border-radius: 20rpx 20rpx 0 0;
    background-color: #fff;

    .bottom-box-title2 {
      padding-top: 20rpx;
      text-align: center;
    }

    .bottom-share-box2 {
      height: 280rpx;
    }

    .shareBtn2,
    .saveBtn2 {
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

      .menuIcon2 {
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

    .cancelBtn2 {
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
<style>
  @import url("./components/u-parse/u-parse.css");
</style>
