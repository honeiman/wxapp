/*
* @Description: 校友圈视频、简历、留言板发布
* @Version: 1.0.0
* zh
*/
<template>
  <view>
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft"
      :leftText="openType[0]=='video'?'转发视频':(openType[0]=='bbs'?'转发留言板':'转发简历')" @clickLeft="back()" color="#ffffff"
      :border="false" :status-bar="true" />

    <view class="top">
      <textarea class="input" v-model="describe" auto-height placeholder="今天又是新的一天..."
        placeholder-class="placeholderStyle" focus-auto maxlength="500" />

      <!-- 留言板 -->
      <template v-if="openType[0] == 'bbs'">
        <view style="padding: 5px 0; margin-left: -10px;">
          <text style="color: #59ADFF;">【留言板】</text>
          {{bbslist.title}}
        </view>
        <view style="padding: 5px 0px;">{{bbsText}}</view>
        <view>
          <uni-link :href="bbslist.links[0].url" :text="bbslist.links[0].linkText || bbslist.links[0].url"
            color="#034462"></uni-link>
        </view>
        <view style="display: flex;align-items: center;" v-for="(item,index) in bbslist.files" :key='index'
          @tap="downloadAndOpenDocument(item.fileUrl || item)">
          <i class="iconfont icon-wendangwenjian" style="color: #034462; font-size: 30px;"></i>
          <view style="color: #034462;padding: 10px 5px;">
            {{item.key}}
          </view>
        </view>
      </template>
    </view>

    <view class="uploadImgBox">
      <view class="smallImgBox">

        <!-- 传统简历 -->
        <block v-if="openType[0] == 'resume'">
          <view class="flex">
            <view class="iconfont icon-fasongjianli resume-info-img flex center-v"></view>
            <view style="width: 280px;line-height: 90px;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;}">
              {{resumeList.webResumeName?resumeList.webResumeName:personInfo.realName+'的简历'}}.{{suffix}}</view>
          </view>
        </block>

        <block v-for="(item,idx) in media_arr" :key="idx" v-else>
          <view class="logoinfo">
            <image class='logoinfo' mode="aspectFill" :src="item" @tap="previewImg(idx)" @longpress="deleteImg(idx)"
              name="headimage" v-if="openType[0] == 'bbs'"></image>
            <video class='logoinfo' :src="item" objectFit="cover" mode="content" controls
              v-if="openType[0] == 'video'"></video>
            <!-- <i class='del iconfont icon-qingchu' @tap="deleteImg(idx)"></i> -->
          </view>
        </block>
        <!-- <image @tap='chooseMedia' class='moreImg' src="https://qiniu.chinardr.net/zengjiatupian.png"
				v-if="addControl" ></image> -->
      </view>
    </view>

    <view class="detail">
      <view class="details">
        <view class="table flex center-v between" @tap="getLocation">
          <view class="dingwei flex center-v">
            <i class="weizhi rdr rdrweizhi"></i>
            <text v-if="location">{{location.city+location.district}}</text>
            <view v-if="!location">添加定位</view>
          </view>
          <uni-icons v-if="location" type="trash" @tap.stop="delLocation()" color="#586B93" size="25"></uni-icons>
        </view>
        <view class="table flex center-v between" @tap="toPrivacy(1)">
          <view class="dingwei flex center-v">
            <i class="weizhi rdr rdrweizhi"></i>
            <view>{{currentType ? currentType:'隐私设置'}}</view>
          </view>
          <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
        </view>
      </view>
    </view>

    <!-- 发布 -->
    <view class="play">
      <button class="button-tijiao" @tap="submit">发布</button>
    </view>


    <!-- 隐私设置 -->
    <view class="privacy-cover" v-if="showPrivacy" @tap.stop='toPrivacy(0)' catch:touchmove="stopMove">
      <view class="privacy-pannel" @tap.stop>
        <view class="pannel-title text-center">隐私设置</view>
        <view class="pannel-body flex between">
          <view class="pannel-left">
            <radio-group @change="privacyChange">
              <label class="label flex center-v" v-for="(item, index) in items" :key="item.value">
                <view>
                  <radio :value="item.value" color="#034462" :checked="index === current" />
                </view>
                <view class="privacyDetail">
                  {{item.name}}
                  <view class="desc">
                    {{item.desc}}
                  </view>
                </view>
              </label>
            </radio-group>
          </view>
          <view class="pannel-right">
            <view class="flex between center-v">
              <text style="font-size: 14px;font-weight: bold;">不给谁看：</text>
              <button type="default" class="pannel-btn" @tap.stop="addTag">添加名单</button>
            </view>
            <input type="text" class="tag-info" value="" v-model="tagText" placeholder="请输入用户昵称或姓名(完整格式)"
              @confirm="addTag()" placeholder-style="font-size: 13px;" />
            <view class="tag-box flex between">
              <text v-for="(tag,tdx) in noPermUserNameList" class="tag text-ellipsis text-center"
                @tap.stop="delTag(tdx)" @longpress="delTag(tdx)">{{tag}}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  import {
    applet_qqMap_getMapGeocoder,
    applet_getTranslateInfoById
  } from "@/api/common";
  import {
    post_friend_circle,
    isFriendCircleAdmin
  } from '@/api/friend/index.js';
  import qiniuUploader from "@/utils/qiniuUploader";
  import dayjs from 'dayjs';
  import {
    baseURL
  } from '@/utils/const.js';
  import {
    mapState
  } from "vuex";
  export default {
    data() {
      return {
        guidanceInfo: uni.getStorageSync('guidanceInfo'),
        isAdminUser: false,
        //从留言板携带过来的留言板内容
        bbsText: '',
        // 校友圈文案
        describe: '',
        // 校友圈媒体文件
        media_arr: [],
        location: uni.getStorageSync('location') ? uni.getStorageSync('location') : '',
        // 定位授权
        auth: false,
        // 活动发布选择
        radioCheck: false,
        date: '活动日期',
        // 活动地址
        address: '',
        // 活动链接
        actHref: '',
        // 权限类型
        hasPermGroupType: 'FC_PERM_000',
        // 不可见人列表
        noPermUserNameList: [],
        // 控制添加媒体文件类型
        openType: [],
        // 视频信息
        videoInfo: {},
        // 权限类型数据
        items: [{
            value: 'open',
            name: '公开',
            desc: '所有朋友可见',
            type: 'FC_PERM_000'
          },
          {
            value: 'privacy',
            name: '私密',
            checked: 'true',
            desc: '仅自己可见',
            type: 'FC_PERM_001'
          },
          {
            value: 'each',
            name: '仅互关',
            desc: '仅互相关注可见',
            type: 'FC_PERM_002'
          },
          {
            value: 'school',
            name: '仅校友',
            desc: '仅校友可见',
            type: 'FC_PERM_003'
          },
        ],
        current: 0,
        // 用于显示隐私权限设置结果
        currentType: '',
        // 控制隐私设置弹窗显示
        showPrivacy: false,
        // 屏蔽标签文本
        tagText: '',
        //留言板数据
        bbslist: {},
        //简历数据
        resumeList: {},
        //简历后缀名
        suffix: '',
        hideText: null,
        //企业id
        enterpriseId: ''
      }
    },
    computed: {
      startDate() {
        return this.getDate('start');
      },
      endDate() {
        return this.getDate('end');
      },
      addControl() {
        if (this.openType[0] === 'image' && this.media_arr.length < 9) {
          return true
        } else if (this.openType[0] === 'video' && this.media_arr.length == 0) {
          return true
        }
        return false
      },
      ...mapState({
        personInfo: state => state.user.personInfo
      })

    },
    onShow() {
      this.initQiniu()
    },
    onLoad(options) {
      // console.log(this.userInfo, 'userInfo')
      if (options.type == 'video') {
        this.openType = ['video']
        applet_getTranslateInfoById({
          oid: options.videoId,
          type: 0
        }).then(res => {
          console.log(res);
          this.media_arr.push(res.videoUrl)
          this.hideText = options.hideText
          this.describe = res.videoDesc
          // console.log(this.hideText,'hideText');
          this.enterpriseId = res.enterpriseId
          // console.log(this.enterpriseId,'this.enterpriseId');
          this.videoInfo = {
            width: res.videoWidth,
            height: res.videoHeight,
            duration: res.videoDuration
          }
        })
      } else if (options.type == 'bbs') {
        this.openType = ['bbs']
        applet_getTranslateInfoById({
          oid: options.msgId,
          type: 1
        }).then(res => {
          // console.log(res);
          this.bbslist = res
          this.bbsText = res.content
          res.images.map(item => {
            this.media_arr.push(item)
          })
          // console.log(this.media_arr,'this.media_arr');
        })
      } else if (options.type == 'resume') {
        this.openType = ['resume']
        applet_getTranslateInfoById({
          oid: options.resumeId,
          type: 2
        }).then(res => {
          this.resumeList = res
          /*只获取文件后缀名*/
          this.suffix = res.resumeName.substring(res.resumeName.lastIndexOf(".") + 1);
          // console.log(res, 'res');
        })
      }
    },
    methods: {
      closeGuidance() { //隐藏提示语
        const guidanceInfo = uni.getStorageSync("guidanceInfo")
        this.guidanceInfo.isShowAlumniGuidance = guidanceInfo.isShowAlumniGuidance = false
        uni.setStorageSync('guidanceInfo', guidanceInfo)
      },
      // 选择时间
      bindDateChange: function(e) {
        this.date = e.target.value
      },
      getDate(type) {
        const date = new Date();
        let year = date.getFullYear();
        let month = date.getMonth() + 1;
        let day = date.getDate();
        if (type === 'start') {
          year = year;
        } else if (type === 'end') {
          year = year + 5;
        }
        month = month > 9 ? month : '0' + month;;
        day = day > 9 ? day : '0' + day;
        return `${year}-${month}-${day}`;
      },
      delLocation() {
        this.location = null
      },
      toPrivacy(status) {
        if (status) {
          this.showPrivacy = true
        } else {
          this.showPrivacy = false
        }
      },
      // 选择隐私设置的类别
      privacyChange(e) {
        //console.log(e)
        for (let i = 0; i < this.items.length; i++) {
          if (this.items[i].value === e.detail.value) {
            this.hasPermGroupType = this.items[i].type
            this.currentType = this.items[i].desc
            this.current = i;
            this.toPrivacy(0)
            break;
          }
        }
      },
      // 添加隐私不给谁看标签
      addTag() {
        if (!this.tagText) {
          this.toast('请输入内容后重试')
          return
        }
        this.noPermUserNameList.unshift(this.tagText)
        this.tagText = ''
      },
      // 删除选中的屏蔽标签
      delTag(id) {
        this.noPermUserNameList.splice(id, 1)
      },
      // 选择图片或视频选项
      // chooseMedia() {
      // 	const len = this.media_arr.length
      // 	if(len == 0) {
      // 		uni.showActionSheet({
      // 			itemList: ['图片', '视频'],
      // 			success: (res) => {
      // 				if(res.tapIndex == 0) {
      // 					this.openType = ['image']
      // 					return this.chooseAvatar(9)
      // 				}
      // 				this.openType = ['video']
      // 				this.chooseAvatar(1)
      // 			},
      // 			fail: (res) => {
      // 				console.log(res)
      // 			}
      // 		});
      // 	} else {
      // 		this.openType[0] == 'video' ? this.toast('仅支持单视频上传')
      // 		: this.chooseAvatar(9-this.media_arr.length)
      // 	}

      // },

      // // 选择图片或视频
      // chooseAvatar(count) {
      // 	// uni.showLoading({
      // 	// 	title: '请稍后!',
      // 	// 	mask: true
      // 	// })
      // 	uni.chooseMedia({
      // 		count: count,
      // 		mediaType: this.openType,
      // 		success: (e) => {
      // 				// this.media_arr = this.media_arr.push( ...e.tempFiles)
      // 				if (e.type === 'video') {
      // 					this.media_arr.push(e.tempFiles[0].tempFilePath)
      // 					//console.log(e)
      // 					const { width,height,duration,size } = e.tempFiles[0]
      // 					this.videoInfo = {width,height,duration,size}
      // 					//console.log(this.videoInfo)
      // 					// this.toast('仅支持单视频上传，为您保留一个视频')
      // 				}else {
      // 					e.tempFiles.forEach(n => {
      // 						this.media_arr.push(n.tempFilePath)
      // 					})
      // 				}
      // 				this.openType = [e.type]
      // 				uni.hideLoading()
      // 		},
      // 		fail: (e) => {
      // 			// this.toast('选择失败')
      // 			console.log(e)
      // 			// uni.hideLoading()
      // 		}
      // 	})
      // },

      //初始化七牛云上传接口
      initQiniu() {
        qiniuUploader.getQiniuToken(function(uptoken) {
          var options = {
            //bucket所在区域，这里是华北区。ECN, SCN, NCN, NA, ASG，分别对应七牛云的：华东，华南，华北，北美，新加坡 5 个区域
            region: 'ECN',
            domain: 'https://qiniu.chinardr.net',
            uptoken: uptoken,
            shouldUseQiniuFileName: false
          };
          //将七牛云相关配置初始化进本sdk
          qiniuUploader.init(options);
        }, baseURL + 'applet/upload/getQiniuUploadToken')
      },

      //前端直传视频到七牛云
      async upload(event) {
        let list = await qiniuUploader.upfile(event, "friend")
        //console.log(list)
        return list
      },


      // 删除已选图片或者视频
      // deleteImg(idx, type) {
      // 	this.media_arr.splice(idx, 1)
      // 	if (!this.media_arr.length) {
      // 		this.openType = ['video','image']
      // 	}
      // },
      // 获取定位
      getLocation(call) {
        if (this.location) {
          return false
        }
        uni.getLocation({
          success: (result) => {
            const {
              latitude,
              longitude
            } = result
            //坐标反解析
            applet_qqMap_getMapGeocoder({
                lat: latitude,
                lng: longitude
              })
              .then(res => {
                  this.location = res.geoInfo
                  uni.setStorageSync('location', res.geoInfo)
                },
                err => {
                  //console.log(err);
                  this.toast('拒绝授权获取位置信息可能导致无法发布视频')
                  this.auth = false
                })
          },
          fail: err => {
            // 开启自定义授权
            this.auth = false
            this.toast('请检查小程序位置信息授权')
          }
        })
      },
      // 提交校友圈到服务器
      async submit() {
        let {
          describe,
          media_arr,
          location,
          hasPermGroupType,
          noPermUserNameList,
          bbsText
        } = this
        let params = {}
        const oType = this.openType[0]
        // console.log(oType);
        if (oType === 'video') {
          if (describe == '' && this.enterpriseId) {
            describe = '分享了企业视频'
          } else if (describe == '' && this.hideText == 'true') {
            describe = '分享了视频简历'
          } else if (describe == '' && this.hideText == 'false') {
            describe = '分享了视频'
          }
        } else if (oType === 'bbs') {
          if (describe == '') {
            describe = '分享了留言板'
          }
        } else {
          if (describe == '') {
            describe = '分享了简历'
          }
        }
        params = {
          content: describe, // 编辑内容
          videos: oType === 'video' ? [{
            url: media_arr[0],
            videoInfo: this.videoInfo
          }] : [],
          images: oType === 'bbs' ? media_arr : [],
          title: oType === 'bbs' ? this.bbslist.title : '', //留言板标题
          file: oType === 'bbs' ? this.bbslist.files : '', //留言板文档
          geolocation: location ? { //目前地址
            location: location.city,
            point: location.location
          } : '',
          permData: {
            hasPermGroupType, //权限
            noPermUserNameList, //黑名单
            bbsText //留言板文本内容
          },
          msgType: oType === 'bbs' ? 3 : 1, //留言板 3  简历和视频 1
          messageid: oType === 'bbs' ? this.bbslist._id : '', //留言板id
          resumeId: oType === 'resume' ? this.resumeList._id : '', //简历id
          links: oType === 'bbs' ? this.bbslist.links : '' //留言板链接
        }
        if (params.content.length) {
          let textCheck = await this.sensitiveDetection(params.content)
          if (!textCheck) {
            return
          }
        }
        return post_friend_circle(params).then(res => {
          uni.setStorageSync('updataAlumuns', true)
          uni.reLaunch({
            url: '/alumnus/alumni-Moments'
          })
        })
      },
      // 先上传文件，在进行提交
      // dosubmit() {
      //   if (this.media_arr.length === 0) {
      //     this.toast('不可发布空内容！')
      //     return
      //   }
      //   this.upload(this.media_arr).then((res) => {
      //     const fileList = []
      //     res.forEach(item => {
      //       fileList.push(item.imageURL)
      //     })
      //     this.submit(fileList)
      //   })
      // }
    }
  }
</script>

<style lang="scss">
  .privacy-cover {
    z-index: 1000;
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
    height: 100vh;
    background-color: rgba(136, 136, 136, 0.56);

    .privacy-pannel {
      position: fixed;
      bottom: 0;
      width: 100vw;
      // height: 45vh;
      box-sizing: border-box;
      background-color: #FFF;
      border-radius: 9.05rpx;
      padding: 27.17rpx 18.11rpx 70.17rpx;
      animation: toslider 0.3s;

      @keyframes toslider {
        from {
          bottom: -905.79rpx;
        }

        to {
          bottom: 0;
        }
      }

      .pannel-title {
        color: #034462;
        font-size: 17px;
        font-weight: bold;
      }

      .pannel-body {
        margin-top: 27.17rpx;

        .pannel-left {
          height: 80%;

          .label {
            // border-bottom: 1.81rpx solid #034462;
            height: 110.57rpx;
            width: 40vw;
            padding-left: 36.23rpx;

            .privacyDetail {
              font-size: 16px;

              .desc {
                font-size: 13px;
                color: #9B9B9B;
              }
            }
          }
        }

        .pannel-right {
          width: 54%;

          .pannel-btn {
            background-color: #034462;
            color: #fff;
            font-size: 14px;
            height: 55.23rpx;
            line-height: 55.23rpx;
            margin: 0;
          }

          .tag-info {
            margin-top: 36.23rpx;
            border: 1.81rpx solid #034462;
            border-radius: 9.05rpx;
            height: 98.69rpx;
            padding: 9.05rpx;
          }

          .tag-box {
            margin-top: 27.17rpx;
            flex-wrap: wrap;
            height: 195.15rpx;
            overflow-y: scroll;

            .tag {
              height: 37.15rpx;
              width: 164.92rpx;
              border: 1.81rpx solid #034462;
              padding: 9.05rpx;
              font-size: 13px;
              margin: 0 0 18.11rpx 0;
              display: block;
              border-radius: 9.05rpx;
            }
          }
        }
      }
    }
  }

  .top {
    box-sizing: border-box;
    width: 100vw;
    min-height: 253.62rpx;
    padding: 54.34rpx 45.27rpx 30.11rpx 45.27rpx;

    .input {
      font-size: 16px;
      width: 100%;
    }
  }

  .video-box {
    min-height: 434.78rpx;
    width: 434.78rpx;
    position: relative;

    video {
      width: 100%;
    }

    .del {
      color: #CFCFCF;
      position: absolute;
      top: -12.05rpx;
      right: -12.68rpx;
    }

  }

  .moreImg {
    border-radius: 10rpx;
    height: 188rpx;
    width: 188rpx;
  }

  .smallImgBox {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(1, 180rpx);
    grid-gap: 33rpx 0rpx;
    margin-left: 45.46rpx;

    .logoinfo {
      height: 188rpx;
      width: 188rpx;
      border-radius: 10rpx;
      position: relative;

      .del {
        color: #CFCFCF;
        position: absolute;
        top: -12.05rpx;
        right: -12.68rpx;
      }
    }

    // .moreImg {
    // 	border-radius: 10rpx;
    // 	height: 188rpx;
    // 	width: 188rpx;
    // }
  }

  .detail {
    margin-top: 72.46rpx;
  }

  .details {
    min-height: 173.91rpx;
    color: #5a5a5a;
    margin-top: 18.11rpx;
    border-top: 1px solid #f1f1f1;

    .table {
      margin: 0 86.95rpx 0 77.89rpx;

      .dingwei {
        min-width: 175.6rpx;
        height: 38.04rpx;
        font-size: 16px;
        color: #5a5a5a;
        height: 86.95rpx;

        input,
        picker,
        textarea {
          width: 400.71rpx;
          margin-left: 27.17rpx;
        }

        i {
          margin-right: 15.05rpx;
        }

        .weizhi {
          margin-top: 5.43rpx;
        }
      }
    }

  }

  .play {
    height: 197.11rpx;
  }

  .button-tijiao {
    margin-top: 257.56rpx;
    height: 96.46rpx;
    line-height: 96.46rpx;
    width: 317.02rpx;
    border-radius: 54.34rpx;
    background: transpent;
    background-color: #034462;
    color: #FFFFFF;
  }

  .resume-info-img {
    font-size: 102.46rpx;
    margin-right: 36.23rpx;
  }
</style>
