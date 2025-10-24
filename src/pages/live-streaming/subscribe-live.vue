<template>
  <view>
    <auth-popup @changeImlist="changeConversationList"></auth-popup>
    <uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :status-bar="true" titleAlign="left"
      title="返回">
      <view slot="left">
        <uni-icons type="arrowleft" @tap="back" color="#ffffff" size="24"></uni-icons>
      </view>
    </uni-nav-bar>
    <!-- 最外层容器 -->
    <view class="subscribeBox">
      <!-- 基本设置标题 -->
      <view class="set-title">
        基本设置
      </view>
      <!-- 直播间封面部分 -->
      <view class="smallImgBox">
        <view class="logoinfo">
          <!-- 展示区域 -->
          <image v-if="!ablePicNum" class="add-iamge" mode="aspectFill" :src="url" @longpress="delImg()"
            name="headimage"></image>
          <!-- 添加区域 -->
          <view class="btn-iamge" @click='choosePic' v-if="ablePicNum">
            <uni-icons type="plusempty" color="#bfbfbf" size="36"></uni-icons>
            <text>设置直播封面(长按可删除)</text>
          </view>
        </view>
      </view>
      <!-- 填写直播间标题 -->
      <view class="live-title flex between" style="padding-top: 10rpx;">
        <input class="title-input" maxlength='30' v-model="realName" placeholder="请在此处填写直播间标题"
          placeholder-class="placeholder" />
        <view class="word-limit">
          {{realName.length}}/30
        </view>
      </view>
      <!-- 填写直播间副标题 -->
      <view class="subhead-title flex center-v between" style=" padding: 20rpx 0;">
        <input placeholder="请在此处填写副标题" class="title-input" maxlength='50' v-model="subheadName"
          placeholder-class="placeholder" />
        <view class="word-limit">
          {{subheadName.length}}/50
        </view>
      </view>
      <!-- 评论开关 -->
      <view class="switch flex center-v">
        <view class="">评论</view>
        <switch @change="commentSwitch" :checked='comment' color="#41f05c" />
        <!-- style="transform:scale(0.8)" -->
      </view>
      <!-- 点赞开关 -->
      <view class="switch flex center-v">
        <view class="">点赞</view>
        <switch @change="likeSwitch" :checked='likeBooler' color="#41f05c" />
      </view>
      <!-- 分享开关 -->
      <view class="switch flex center-v">
        <view class="">分享</view>
        <switch @change="shareSwitch" :checked='share' color="#41f05c" />
      </view>
      <!-- 回放开关 -->
      <view class="switch flex center-v">
        <view class="">回放</view>
        <switch @change="playbackSwitch" :checked='playback' color="#41f05c" />
      </view>
      <!-- 时间设置标题 -->
      <view class="set-time" style="padding: 20rpx 0;">
        时间设置
      </view>
      <!-- 开始时间设置模块 -->
      <view class="active-time flex between center-v" @click="startTimePopup" style="padding: 20rpx 0;">
        <view class="active-title">
          开始时间
        </view>
        <view>{{activeDatetime}}</view>
      </view>
      <uni-popup class='live-popup' ref="startTime" background-color="#fff" type="bottom" safe-area>
        <view class="showStartTime flex">
          <view class="showBox flex">
            <view class="showDate" :class="ischeck?'activeB':''" @click="checkDate">
              {{startDate}}
            </view>
            <view class="showTime" :class="!ischeck?'activeB':''" @click="checkTime">
              {{startTime}}
            </view>
          </view>
          <view class="startBtn" @click="startAffirmBtn">
            确认
          </view>
        </view>
        <uniCalendar v-if="ischeck" :showMonth="false" :startDate="aTime" @change="startDateChange"></uniCalendar>
        <picker-view v-else :indicator-style="indicatorStyle" :value="startValue" @change="startTimeChange"
          class="picker-view" style="height: 804rpx; padding: 0 100rpx;">
          <picker-view-column value="0">
            <view class="item flex" style="align-items: center;
              		justify-content: center;
              		text-align: center; font-size: 48rpx;" v-for="(item,index) in hourArray" :key="index">{{item}}</view>
          </picker-view-column>
          <view style="line-height: 804rpx; padding: 0 40rpx; font-weight: 600; font-size: 40rpx;">
            :
          </view>
          <picker-view-column>
            <view class="item flex" style="align-items: center;
              		justify-content: center;
              		text-align: center;  font-size: 48rpx;" v-for="(item,index) in minuteArray" :key="index">{{item}}
            </view>
          </picker-view-column>
        </picker-view>
      </uni-popup>
      <!-- 结束时间设置模块 -->
      <view class="end-time flex between center-v" @click="endTimePopup" style="padding: 20rpx 0;">
        <view class="end-title">
          结束时间
        </view>
        <view>{{endDatetime}}</view>
      </view>
      <uni-popup class='live-popup' ref="endTime" type="bottom" background-color="#fff" style='padding: 0;' safe-area>
        <view class="showStartTime flex">
          <view class="showBox flex">
            <view class="showDate" :class="ischeck?'activeB':''" @click="checkDate">
              {{endDate}}
            </view>
            <view class="showTime" :class="!ischeck?'activeB':''" @click="checkTime">
              {{endTime}}
            </view>
          </view>
          <view class="startBtn" @click="endAffirmBtn">
            确认
          </view>
        </view>
        <uniCalendar v-if="ischeck" :showMonth="false" :startDate="eTime" @change="endDateChange"></uniCalendar>
        <picker-view v-else :indicator-style="indicatorStyle" :value="endValue" @change="endTimeChange"
          class="picker-view" style="height: 804rpx; padding: 0 100rpx;">
          <picker-view-column value="0">
            <view class="item flex" style="align-items: center;
             		justify-content: center;
             		text-align: center; font-size: 48rpx;" v-for="(item,index) in hourArray" :key="index">{{item}}</view>
          </picker-view-column>
          <view style="line-height: 804rpx; padding: 0 40rpx; font-weight: 600; font-size: 40rpx;">
            :
          </view>
          <picker-view-column>
            <view class="item flex" style="align-items: center;
             		justify-content: center;
             		text-align: center;  font-size: 48rpx;" v-for="(item,index) in minuteArray" :key="index">{{item}}</view>
          </picker-view-column>
        </picker-view>
      </uni-popup>
      <!-- 提醒功能模块 -->
      <view class="remind-me flex between center-v" style="padding: 20rpx 0;">
        <view class="end-title">
          提醒我
        </view>
        <view class="remind-right flex center-v" style="font-size: 30rpx;">
          <picker @change="bindPickerChange" :value="index" :range="array">
            <view class="uni-input">{{array[index]}}</view>
          </picker>
          <uni-icons type="right" color="#b6b5b5" size="24"></uni-icons>
        </view>
      </view>
      <!-- 预约直播按钮 -->
      <view class="subscribe-live" @click="subscribeLive">
        <view class="subscribe-btn" v-if="liveId===''">
          预约直播
        </view>
        <view class="subscribe-btn" @click='alterLiveSet' v-else>
          修改设置
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  import baseURL from "@/utils/const.js"
  import {
    mapState
  } from 'vuex'
  import {
    applet_live_setLive,
    applet_live_getLive,
    applet_live_detailed,
    applet_live_modifyLive
  } from "@/api/live/index.js"
  import dayjs from "dayjs"
  import qiniuUploader from "@/utils/qiniuUploader"; //轻牛云上传
  import uniCalendar from "../components/uni-calendar/uni-calendar.vue" //日期选择器组件
  export default {
    data() {
      return {
        url: '', //接收轻牛云上传的图片
        ablePicNum: true, //控制上传按钮和图片展示字段
        activeDatetime: '', //开始时间的双向数据绑定
        endDatetime: '', //结束时间的双向数据绑定
        realName: '', //直播间标题双向数据绑定字段
        subheadName: '', //直播间副标题
        aTime: '', //当前时间
        array: ['5分钟', '15分钟', '30分钟', '1小时'], //提醒弹框数据
        bepArray: [300000, 900000, 1800000, 3600000],
        hourArray: ['00', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15',
          '16', '17', '18', '19', '20', '21', '22', '23'
        ], //小时数组
        minuteArray: ['00', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15',
          '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33',
          '34', '35', '36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46', '47', '48', '49', '50', '51',
          '52', '53', '54', '55', '56', '57', '58', '59'
        ], //分钟数组
        index: 0, //提醒弹框下标,
        eTime: '', //结束时间的默认时间
        comment: false, //评论开关的默认值
        likeBooler: false, //点赞开关的默认值
        share: false, //分享开关的默认值
        playback: false, //回放开关的默认值
        liveId: '',
        params: {},
        startDate: '', //开始日期
        startTime: '', //开始时间
        endDate: '', //结束日期
        endTime: '', //结束时间
        ischeck: true, //日期和时间切换布尔值
        startValue: [], //接受选择的开始时间
        endValue: [], //接受选择的结束时间
        indicatorStyle: `height:50px;`, //设置时间选择器的样式
        weekArray: ['', '周一', '周二', '周三', '周四', '周五', '周六', '周日'], // 初始星期数组
        startWeek: '', //开始星期字段
        endWeek: '', //结束星期字段
        nowYear: '',
        temporaryStartDate: '', //临时开始日期数据格式 xxxx-xx-xx
        temporaryEndDate: '', //临时结束日期数据格式 xxxx-xx-xx
        bepStart: '', //传递到后端的时间数据
        bepEnd: '', //传递到后端的时间数据
        remindMe: dayjs(new Date().getTime() - 300000).format("YYYY-MM-DD HH:mm"),
        conversation: {}
      }
    },
    // 注册组件
    components: {
      uniCalendar
    },
    watch: {},
    onLoad(options) {
      this.conversation = JSON.parse(options.conversation)
      const hh = JSON.parse(options.subscribeDate)
      this.params = JSON.parse(options.params)
      this.liveId = hh.liveId
      if (hh.liveId) {
        applet_live_detailed({
          liveId: hh.liveId
        }).then(res => {
          const d = new Date(res.startTime);
          const b = new Date(res.endTime)
          const rTime = d.getTime() - new Date(res.remindTime).getTime();
          this.bepArray.map((item, index) => {
            if (item === rTime) {
              this.index = index
            }
          })
          const dtimes = (d.getMonth() + 1 < 10 ? "0" + (d.getMonth() + 1) : d.getMonth() +
              1) +
            '-' + (d.getDate() < 10 ? "0" + d.getDate() : d.getDate()) + ' ' + this.weekArray[d.getDay()] + ' ' + (d
              .getHours() < 10 ? "0" + d.getHours() : d.getHours()) + ':' + (d.getMinutes() < 10 ? "0" + d
              .getMinutes() : d.getMinutes());
          const btimes = (b.getMonth() + 1 < 10 ? "0" + (b.getMonth() + 1) : b.getMonth() +
              1) +
            '-' + (b.getDate() < 10 ? "0" + b.getDate() : b.getDate()) + ' ' + this.weekArray[b.getDay()] + ' ' + (b
              .getHours() < 10 ? "0" + b.getHours() : b.getHours()) + ':' + (b.getMinutes() < 10 ? "0" + b
              .getMinutes() : b.getMinutes());
          this.activeDatetime = dtimes
          this.endDatetime = btimes
          this.nowYear = d.getFullYear()
          this.startDate = (d.getMonth() + 1 < 10 ? "0" + (d.getMonth() + 1) : d.getMonth() +
            1) + '-' + (d.getDate() < 10 ? "0" + d.getDate() : d.getDate())
          this.endDate = (b.getMonth() + 1 < 10 ? "0" + (b.getMonth() + 1) : b.getMonth() +
            1) + '-' + (b.getDate() < 10 ? "0" + b.getDate() : b.getDate())
          this.startTime = (d.getHours() < 10 ? "0" + d.getHours() : d.getHours()) + ':' + (d.getMinutes() < 10 ?
            "0" + d.getMinutes() : d.getMinutes())
          this.endTime = (b.getHours() < 10 ? "0" + b.getHours() : b.getHours()) + ':' + (b.getMinutes() < 10 ?
            "0" + b.getMinutes() : b.getMinutes())
          this.startValue.push((d.getHours() < 10 ? "0" + d.getHours() : d.getHours()))
          this.endValue.push((b.getMinutes() < 10 ? "0" + b.getMinutes() : b.getMinutes()))
          this.startWeek = this.weekArray[d.getDay()]
          this.endWeek = this.weekArray[b.getDay()]
          this.activeDatetime = this.startDate + ' ' + this.startWeek + " " + this.startTime
          this.endDatetime = this.endDate + ' ' + this.endWeek + ' ' + this.endTime
          this.bepStart = this.nowYear + '-' + this.startDate + ' ' + this.startTime
          this.bepEnd = this.nowYear + '-' + this.endDate + ' ' + this.endTime
          this.remindMe = res.remindTime
          this.ablePicNum = false
          this.url = res.coverUrl
          this.comment = res.comment
          this.share = res.shared
          this.likeBooler = res.like
          this.playback = res.playback
          this.realName = res.title
          this.subheadName = res.viceTitle
        })
      } else {
        if (hh.url) {
          this.ablePicNum = false
          this.url = hh.url
        }
        this.realName = hh.realName
        this.subheadName = hh.subheadName
        this.comment = hh.comment
        this.share = hh.share
        this.likeBooler = hh.likeBooler
        this.playback = hh.playback
      }
    },
    mounted() {
      this.aTime = dayjs(new Date()).format("YYYY-MM-DD HH:mm")
      if (this.liveId) {

      } else {
        const a = new Date()
        const hour = ''
        const minutes = ''
        const week = a.getDay()
        const month = (a.getMonth() + 1 < 10 ? "0" + (a.getMonth() + 1) : a.getMonth() + 1)
        const date = (a.getDate() < 10 ? "0" + a.getDate() : a.getDate())
        this.nowYear = a.getFullYear()
        this.startDate = month + '-' + date
        this.endDate = month + '-' + (a.getDate() < 9 ? "0" + (a.getDate() + 1) : a.getDate() + 1)
        this.startTime = (a.getHours() < 10 ? "0" + a
          .getHours() : a.getHours()) + ':' + (a.getMinutes() < 10 ? "0" + a.getMinutes() : a.getMinutes())
        this.startValue.push((a.getHours() < 10 ? "0" + a.getHours() : a.getHours()))
        this.endValue.push((a.getMinutes() < 10 ? "0" + a.getMinutes() : a.getMinutes()))
        this.startWeek = this.weekArray[week]
        this.endWeek = this.weekArray[week + 1]
        this.activeDatetime = this.startDate + ' ' + this.startWeek + " " + this.startTime
        this.endDatetime = this.endDate + ' ' + this.endWeek + ' ' + this.startTime
        this.endTime = this.startTime
        this.bepStart = this.aTime
        this.bepEnd = this.nowYear + '-' + this.endDate + ' ' + this.endTime
      }
    },
    methods: {
      startAffirmBtn() {
        const endDay = (this.startDate.split('-')[1] * 1) + 1
        if (new Date(this.nowYear + '-' + this.startDate + " " + this.startTime).getTime() < new Date().getTime()) {
          uni.showToast({
            title: '开始时间不能小于当前时间',
            icon: 'none',
            duration: 2000
          })
        } else {
          this.activeDatetime = this.startDate + ' ' + this.startWeek + ' ' + this.startTime
          this.bepStart = this.nowYear + '-' + this.startDate + " " + this.startTime
          this.$refs.startTime.close()
        }
      },
      endAffirmBtn() {
        if (new Date(this.nowYear + '-' + this.endDate + ' ' + this.endTime).getTime() < new Date(this.bepStart)
          .getTime()) {
          uni.showToast({
            title: '结束时间不能小于开始时间',
            icon: 'none',
            duration: 2000
          })
        } else {
          this.bepEnd = this.nowYear + '-' + this.endDate + ' ' + this.endTime
          this.$refs.endTime.close()
          this.endDatetime = this.endDate + ' ' + this.endWeek + ' ' + this.endTime
        }
      },
      //切换到时间选择
      checkTime() {
        this.ischeck = false
        this.startValue = []
        this.endValue = []
        this.startValue.push(this.startTime.split(':')[0].replace(/\b(0+)/gi, ""))
        this.startValue.push(this.startTime.split(':')[1].replace(/\b(0+)/gi, ""))
        this.endValue.push(this.endTime.split(':')[0].replace(/\b(0+)/gi, ""))
        this.endValue.push(this.endTime.split(':')[1].replace(/\b(0+)/gi, ""))
      },
      //切换到日期选择
      checkDate() {
        this.ischeck = true
      },
      //获取选择的时间
      startTimeChange(e) {
        this.startTime = (e.detail.value[0] < 10 ? '0' + e.detail.value[0] : e.detail.value[0]) + ':' + (e.detail.value[
          1] < 10 ? '0' + e.detail.value[1] : e.detail.value[1])
      },
      //获取选择的开始时间
      startDateChange(e) {
        this.startDate = e.month + '-' + (e.date < 10 ? '0' + e.date : e.date)
        this.startWeek = this.weekArray[e.lunar.nWeek]
        this.endWeek = this.weekArray[e.lunar.nWeek + 1]
        this.nowYear = e.year
        this.temporaryStartDate = e.fulldate
      },
      endTimeChange(e) {
        this.endTime = (e.detail.value[0] < 10 ? '0' + e.detail.value[0] : e.detail.value[0]) + ':' + (e.detail.value[
          1] < 10 ? '0' + e.detail.value[1] : e.detail.value[1])
      },
      endDateChange(e) {
        this.endDate = e.month + '-' + (e.date < 10 ? '0' + e.date : e.date)
        this.endWeek = this.weekArray[e.lunar.nWeek]
        this.nowYear = e.year
        this.temporaryEndDate = e.fulldate
      },
      // 选择开始时间弹框
      startTimePopup() {
        this.$refs.startTime.open()
        this.ischeck = true
      },
      // 选择结束时间弹框
      endTimePopup() {
        this.ischeck = true
        this.$refs.endTime.open()
      },
      alterLiveSet() {
        const showBtn = ''
        const liveType = 'subscribe'
        let userleibie = 'Owner'
        applet_live_modifyLive({
          liveId: this.liveId,
          comment: this.comment,
          like: this.likeBooler,
          shared: this.share,
          playback: this.playback,
          title: this.realName,
          viceTitle: this.subheadName,
          startTime: this.bepStart,
          endTime: this.bepEnd,
          remindTime: this.remindMe
        }).then(res => {
          uni.showToast({
            title: '修改成功',
            icon: 'success',
            duration: 2000,
          })
          setTimeout(() => {
            uni.navigateTo({
              url: `/pages/live-streaming/push-live-room?liveType=${liveType}&conversation=${JSON.stringify(this.conversation)}&userleibie=${userleibie}&liveId=${this.liveId}&showBtn=${showBtn}&createGroup=no&jumpType=groupLive`
            })
          }, 2000)
        })
      },
      bindPickerChange(e) {
        this.index = e.detail.value
        const start = new Date(this.bepStart).getTime() - this.bepArray[e.detail.value]
        this.remindMe = dayjs(new Date(start)).format("YYYY-MM-DD HH:mm")
      },
      // 预约直播跳转按钮
      async subscribeLive() {
        let liveType = 'subscribe'
        let userleibie = 'Owner'
        let liveRoomId = this.liveId
        let showBtn = ''
        if (!this.url) { // 判断直播间封面字段
          uni.showToast({
            icon: 'none',
            title: '未设置直播间封面',
            duration: 2000
          });
        } else if (!this.realName) { // 判断直播间标题字段
          uni.showToast({
            icon: 'none',
            title: '未设置直播间标题',
            duration: 2000
          });
        } else if (!this.subheadName) { // 判断直播间标题字段
          uni.showToast({
            icon: 'none',
            title: '未设置直播间副标题',
            duration: 2000
          });
        } else if (this.activeDatetime === '未选择') {
          uni.showToast({
            icon: 'none',
            title: '未设置直播开始时间',
            duration: 2000
          });
        } else if (this.endDatetime === '未选择') {
          uni.showToast({
            icon: 'none',
            title: '未设置直播结束时间',
            duration: 2000
          });
        } else if (this.liveId === '') {
          this.params.startTime = this.bepStart
          this.params.endTime = this.bepEnd
          this.params.remindTime = this.remindMe
          this.params.title = this.realName
          this.params.viceTitle = this.subheadName
          this.params.coverUrl = this.url
          this.params.comment = this.comment
          this.params.like = this.likeBooler
          this.params.shared = this.share
          this.params.playback = this.playback
          await applet_live_setLive(this.params).then(res => {
            if (res.errCode == 1) {
              uni.showToast({
                title: '您已拥有未开播直播间，请勿重复创建',
                icon: 'exception',
                duration: 2000
              })
            } else {
              this.liveId = res.liveId
              this.sendLiveInfo(res.liveId)
              uni.navigateTo({
                url: `/pages/live-streaming/push-live-room?liveType=${liveType}&conversation=${JSON.stringify(this.conversation)}&userleibie=${userleibie}&liveId=${this.liveId}&showBtn=${showBtn}&createGroup=yes&jumpType=3`
              })
            }
          })
        }
      },
      //发送直播群通告
      sendLiveInfo(id) {
        applet_live_detailed({
          liveId: id
        }).then(res => {
          let b = new Date(res.startTime)
          let liveTime = (b.getMonth() + 1 < 10 ? "0" + (b.getMonth() + 1) : b.getMonth() +
              1) +
            '-' + (b.getDate() < 10 ? "0" + b.getDate() : b.getDate()) + ' ' + (b.getHours() < 10 ? "0" + b
              .getHours() : b.getHours()) + ':' + (b.getMinutes() < 10 ? "0" + b.getMinutes() : b.getMinutes())
          let info = {
            liveImg: res.coverUrl,
            liveTitle: res.title,
            liveViceTitle: res.viceTitle,
            liveRoomStatus: res.liveRoomStatus,
            userName: res.userData.realName,
            liveTime: liveTime,
            userIcon: res.userData.avatar,
            userId: res.userId,
            liveId: res.liveId
          }
          let liveInfo = JSON.stringify(info)
          let messageJob = uni.$TUIKit.createTextMessage({
            to: res.IMId.replace("GROUP", ""), // 目标用户的 ID
            conversationType: 'GROUP', // 字符串常量
            payload: {
              text: `//直播信息:${liveInfo}`
            },
            needReadReceipt: false
          });
          uni.$TUIKit.sendMessage(messageJob)
        })

      },
      //评论开关change事件
      commentSwitch(e) {
        this.comment = e.detail.value
      },
      //点赞开关change事件
      likeSwitch(e) {
        this.likeBooler = e.detail.value
      },
      //分享开关change事件
      shareSwitch(e) {
        this.share = e.detail.value
      },
      //回放开关change事件
      playbackSwitch(e) {
        this.playback = e.detail.value
      },
      // 添加图片
      choosePic() {
        let that = this
        uni.chooseImage({
          // count: this.ablePicNum,
          // mediaType: this.openType,
          success: (e) => {
            that.upload(e.tempFilePaths).then(res => {
              this.url = res[0].imageURL
            })
            this.ablePicNum = false
            uni.hideLoading()
          },
          fail: (err) => {}
        })
      },
      async upload(event) {
        let list = await qiniuUploader.upfile(event)
        return list
      },
      // 删除图片
      delImg() {
        uni.showModal({
          content: '删除图片',
          success: res => {
            if (res.confirm) {
              this.url = ''
              this.ablePicNum = true
              uni.showToast({
                title: '删除成功',
                icon: "success",
                duration: 1000
              });
            } else if (res.cancel) {
              uni.showToast({
                title: '取消删除',
                icon: "error",
                duration: 1000
              });
            }
          }
        })
      },
    }
  }
</script>

<style lang="scss">
  .activeB {
    background-color: #fff;
  }

  .subscribeBox {
    padding: 0 40rpx;

    .set-title {
      margin: 30rpx 0;
      font-size: 34rpx;
      font-weight: 600;
    }

    .example-body {
      background-color: #fff;
      padding: 10px;
    }

    .smallImgBox {

      .logoinfo {
        border-radius: 20rpx;
        position: relative;
        overflow: hidden;
        height: 400rpx;

        .add-iamge {
          width: 100%;
          height: 400rpx;
        }

        .btn-iamge {
          width: 100%;
          height: 400rpx;
          background-color: #f6f5f5;
          display: flex;
          align-items: center;
          justify-content: center;

          text {
            color: #bfbfbf;
          }

          image {
            height: 188rpx;
            width: 188rpx;
          }

        }
      }
    }

    .live-title,
    .subhead-title {
      height: 80rpx;
      display: flex;
      align-items: center;
      font-weight: 600;

      .word-limit {
        color: #bfbfbf;
        font-size: 32rpx;
        margin-top: 1vh;
      }

      .title-input {
        width: 95%;
      }

      .placeholder {
        color: #bfbfbf;
      }
    }

    .switch {
      width: 100%;
      padding: 10rpx 0;
      display: flex;
      justify-content: space-between;
    }

    .set-time {
      font-size: 34rpx;
      font-weight: 600;
    }

    .live-popup {
      /deep/ .uni-popup__wrapper-box {
        display: flex;
        flex-direction: column;
        // align-items: center;
        // justify-content: flex-end;
        padding: 0;
        background-color: #fff;

        .showStartTime {
          box-sizing: border-box;
          width: 100%;
          height: 140rpx;
          padding: 20rpx 40rpx 0 20rpx;
          align-items: center;
          justify-content: space-between;
          color: #044563;

          .showBox {
            background-color: #F3F3F3;
            border-radius: 40rpx;
            height: 80rpx;
            padding: 0 20rpx;
            width: 70%;
            align-items: center;
            justify-content: space-between;

            .showDate,
            .showTime {
              height: 60rpx;
              border-radius: 30rpx;
              text-align: center;
              line-height: 60rpx;
              width: 180rpx;
            }
          }

          .startBtn {
            font-size: 32rpx;
          }

        }

        .uni-calendar {
          // background-color: #fff;
          padding-bottom: 30rpx;
        }
      }
    }

    .subscribe-live {
      padding-bottom: 30rpx;

      .subscribe-btn {
        margin: 16rpx auto 0;
        border-radius: 10rpx;
        width: 80vw;
        height: 6vh;
        line-height: 6vh;
        text-align: center;
        background-color: #044563;
        color: #fff;
        font-size: 30rpx;
      }
    }
  }
</style>
