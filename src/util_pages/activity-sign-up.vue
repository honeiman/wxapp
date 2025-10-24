/*
* @Description: 活动报名
* @Version: 1.0.0
* wy
* 优化: zk
*/
<template>
  <view class="sign-up-info">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" :leftText="backTitle" @clickLeft="aBack(doBack)"
      color="#ffffff" :border="false" :status-bar="true" />

    <view class="wrap flex column between">
      <image :src="actInfo.bannerPicPath" show-menu-by-longpress style="width:100%" mode="widthFix"></image>
      <view class="subwrap">
        <view class="content-padded">
          <view class="event_title">
            {{actInfo.title}}
          </view>

          <view class="date flex">
            <text class="weizhi iconfont icon-shichang" style="display: block;"></text>
            <text class="font">
              {{actInfo.startDate | formatTime('YYYY年MM月DD日 HH:mm')}}-{{actInfo.endDate | formatTime('YYYY年MM月DD日 HH:mm')}}
            </text>
          </view>

          <view class="location">
            <view class="flex">
              <text class="weizhi rdr rdrweizhi" style="display: block;"></text>
              <text class="font">
                {{actInfo.address}}
              </text>
            </view>
          </view>

          <view class="event_location" v-if="actInfo.leader||actInfo.phone">
            <view class="location flex">
              <text class="weizhi rdr" style="display: block;"></text>
              <text v-if="actInfo.leader" style="margin-right:20rpx">负责人：{{actInfo.leader||''}}</text> <text
                v-if="actInfo.phone">联系电话：{{actInfo.phone||''}}</text>
            </view>
          </view>

          <view class="event_location" v-if="actInfo.enclosure.length>0">
            <view class="location">
              附件：
              <view v-for="(item,index) in actInfo.enclosure" :key="item" @tap="navigate(item.url)">
                <text style="line-height: 36rpx; color:#007AFF">{{item.name}}</text>
              </view>
            </view>
          </view>


        </view>
      </view>
    </view>
    <view v-if="!isSignIn">
      <view class="form flex column between">
        <view class="list">
          <view class="card flex between">
            <view class="flex center-v">
              <text class="label">姓名</text>
            </view>
            <view class="check flex center-v">
              <input class="value checked" v-model="form.realName" placeholder="请输入姓名"
                placeholder-class="placeholder" />
              <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
            </view>
          </view>

          <view class="card flex between">
            <view class="flex center-v">
              <text class="label">手机号码</text>
            </view>
            <view class="check flex center-v">
              <input class="value checked" v-model="form.phoneNumber" placeholder="请输入手机号码"
                placeholder-class="placeholder" />
              <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
            </view>
          </view>

          <!-- <view class="card flex between" v-if="UserSignUpInfo.needs.isNeedWechat">
            <view class="flex center-v">
              <text class="label">微信号</text>
            </view>
            <view class="check flex center-v">
               <input class="value checked" v-model = "form.wechatNo" placeholder="请输入微信号" placeholder-class="placeholder" />
               <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
            </view>
          </view> -->

          <view class="card flex between" v-if="UserSignUpInfo.needs.isNeedGrade">
            <view class="flex center-v">
              <text class="label">年级专业</text>
            </view>
            <view class="check flex center-v">
              <input class="value checked" v-model="form.grade" placeholder="请输入年级专业" placeholder-class="placeholder" />
              <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
            </view>
          </view>

          <view class="card flex between" v-if="UserSignUpInfo.needs.isNeedIdCard">
            <view class="flex center-v">
              <text class="label">身份证号码后四位</text>
            </view>
            <view class="check flex center-v">
              <input class="value checked" v-model="form.idCard" placeholder="请输入身份证号码后四位"
                placeholder-class="placeholder" />
              <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
            </view>
          </view>


          <view class="card flex between" v-if="UserSignUpInfo.needs.isNeedEmail">
            <view class="flex center-v">
              <text class="label">电子邮箱</text>
            </view>
            <view class="check flex center-v">
              <input class="value checked" v-model="form.email" placeholder="请输入电子邮箱" placeholder-class="placeholder" />
              <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
            </view>
          </view>

          <view class="card flex between" v-if="UserSignUpInfo.needs.isNeedCompany">
            <view class="flex center-v">
              <text class="label">公司</text>
            </view>
            <view class="check flex center-v">
              <input class="value checked" v-model="form.jobEnterprise" placeholder="请输入公司"
                placeholder-class="placeholder" />
              <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
            </view>
          </view>

          <view class="card flex between" v-if="UserSignUpInfo.needs.isNeedJob">
            <view class="flex center-v">
              <text class="label">职位</text>
            </view>
            <view class="check flex center-v">
              <input class="value checked" v-model="form.jobTitle" placeholder="请输入职位"
                placeholder-class="placeholder" />
              <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
            </view>
          </view>
        </view>
      </view>
      <view v-if="!isSigned" class="bar bar-tab signing" @click="doSign">
        立即报名 / ￥0.00
      </view>
      <view v-else class="bar bar-tab signinged">
        {{signMessage?signMessage:'已报名'}}
      </view>
    </view>

    <view v-else class="form flex column between">
      <view class="signBox">
        <view v-if="isGetPhoneShow">
          <button class="getPhoneButton" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber">点击签到</button>
        </view>
        <view v-else>
          <image
            :src="`https://qiniu.chinardr.net/static/images/${isSignInSuccess?'signInSuccess.png':'signInFail.png'}?v=1`"
            mode="widthFix"></image>
          <view class="text">
            时间 {{signTime()}}
          </view>
          <view class="failReason" v-if="failReason">
            {{failReason}}
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  import {
    get_userSignUp,
    post_userSignUp,
    get_actDetail,
    userSignIn
  } from '../api/common/index.js'
  import {
    isPhone,
    idCardLastFour
  } from '@/utils/checkRules.js'
  import {
    get_wxAuth_getPhoneNumber,
    get_my_centre,
    post_getMyJobSeekInfo
  } from "@/api/user";
  import {
    mapState
  } from "vuex";
  import wxauth from '@/utils/wxauth.js'
  export default {
    data() {
      return {
        id: '',
        actInfo: {},
        form: {},
        userId: uni.getStorageSync('userid'),
        isSignIn: false, //是否过来签到的
        isGetPhoneShow: false, //手动点击获取签到按钮
        signInParams: {},
        isSignInSuccess: true,
        isSigned: false, //报过名
        signMessage: "",
        failReason: '', //失败原因
        upUser: '', //推荐人id
        backTitle: '活动推广', //返回标题
      };
    },
    computed: {
      ...mapState({
        UserSignUpInfo: state => state.common.UserSignUpInfo,
      }),
    },
    mounted() {

    },

    async onLoad(e) {
      this.id = e.actId ? e.actId : e.params;
      this.actInfo = await get_actDetail({
        id: this.id
      });
      this.upUser = e.upUser;
      // 如果userid 说明是之前注册过 以及token未过期的用户签到的时候 签到的时候直接用userid签到
      // 如果没有userid 就用手机号授权签到
      if (e.params) {
        //签到流程
        this.signInParams.activityId = this.id;
        this.isSignIn = true
        this.backTitle = "活动签到"
        if (this.userId) {
          //console.log('userid签到');
          this.signInParams.userId = this.userId
          post_getMyJobSeekInfo().then(res=>{
            this.signInParams.phoneNumber = res.phoneNumber
            this.doSignIn()
          })
        } else {
          console.log('手机签到');
          this.isGetPhoneShow = true;
        }
      } else {
        this.getUserSignUp({
          userId: this.userId,
          activityId: this.id
        })
        if(this.UserSignUpInfo?.records && !this.UserSignUpInfo.records.realName) {
          try{
            let res = await post_getMyJobSeekInfo()
            this.form.realName = res.realName
            this.form.phoneNumber = res.phoneNumber
            this.form.email = res.email
            this.$forceUpdate()
          }catch(e){
            //TODO handle the exception
            console.log(e);
          }
        }else {
          for (let item in this.UserSignUpInfo.records) {
            this.form[item] = this.UserSignUpInfo.records[item];
          }
        }
      }
    },
    methods: {
      aBack(fn, extra) {
        this.bacKTitle = "活动推广"
        if (extra && extra()) {
          return
        }
        let pages = getCurrentPages();
        let currPage = pages[pages.length - 1]; //当前页面
        let prevPage = pages[pages.length - 2]; //上一个页面
        if (!prevPage) {
          if (fn) {
            return fn()
          } else {
            uni.switchTab({
              url: '/tabBar/home/index'
            });
          }
          return;
        }

        uni.navigateBack({
          success: () => {
            //console.log('success')
          },
          fail: () => {
            //console.log('fail')
            uni.switchTab({
              url: '/tabBar/home/index'
            })
          }
        })
      },
      getUserSignUp(params) {
        uni.showLoading({
          mask: true,
          title: '加载中'
        })
        get_userSignUp(params).then(res => {
          if (res && res.signUpStatus) {
            this.isSigned = false;
            this.signMessage = res.signUpMsg
          }
          uni.hideLoading();
        })
      },
      doSign() {
        if (!this.form.realName) {
          return this.toast('请输入姓名！')
        }
        if (!this.form.phoneNumber) {
          return this.toast('请输入手机号码！')
        }
        if (!isPhone.test(this.form.phoneNumber)) {
          return this.toast('请正确填写手机号！')
        }
        if (this.UserSignUpInfo.needs.isNeedIdCard && !idCardLastFour.test(this.form.idCard)) {
          return this.toast('请正确填写身份证后4位！')
        }
        if (this.UserSignUpInfo.needs.isNeedCompany && !this.form.jobEnterprise) {
          return this.toast('请输入公司！')
        }

        if (this.UserSignUpInfo.needs.isNeedJob && !this.form.jobTitle) {
          return this.toast('请输入职位！')
        }

        this.postUserSignUp(Object.assign({}, this.form, {
          userId: this.userId,
          activityId: this.id
        }))
      },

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

      //报名
      postUserSignUp(params) {
        params.version = 1
        params.upUser = this.upUser
        return post_userSignUp(params).then(res => {
          if (res && res.signUpStatus) {
            this.toast(res.signUpMsg);
            this.isSigned = true;
            this.signMessage = res.signUpMsg
          } else {
            this.isSigned = true;
            const message = this.UserSignUpInfo.needs.isNeedCheck ? "报名成功等待管理员审核" : "报名成功"

            uni.showModal({
              content: message,
              showCancel: false,
              complete: () => {
                this.subMsg('wIxZlS0Q6WzPkwstUebWXtMmOY_szq4YPDP8IiZKFYM')
              }
            })
          }
        })
      },

      doBack() {
        uni.redirectTo({
          url: `/util_pages/activity-detail?actId=${this.id}`
        })

      },

      signTime() {
        const now = new Date();
        const month = now.getMonth() + 1;
        const date = now.getDate();
        const hour = now.getHours();
        const min = now.getMinutes();
        return `${month}/${date} ${hour}:${min}`
      },

      //签到
      doSignIn() {
        this.isGetPhoneShow = false;
        userSignIn(this.signInParams).then(res => {
          console.log(res, 'jjjjjjjjj')
          if (res.status) {
            this.isSignInSuccess = true;
          } else {
            this.isSignInSuccess = false;
            this.failReason = res.msg
          }
        })
      },

      // 获取手机号码
      getPhoneNumber(e) {
        const {
          code,
          errMsg
        } = e.detail
        if (errMsg === 'getPhoneNumber:ok') {
          wxauth.checkToken().then(() => {
            this.loadingPhone = true
            get_wxAuth_getPhoneNumber({
                code
              })
              .then(res => {
                const {
                  phoneNumber
                } = res
                console.log('phoneNumber', phoneNumber);
                this.signInParams.phoneNumber = phoneNumber;
                this.doSignIn();
              })
              .catch(err => {
                uni.setStorageSync('token', null)
                wxauth.checkToken().then(() => {
                  get_wxAuth_getPhoneNumber({
                      code
                    })
                    .then(res => {
                      const {
                        phoneNumber
                      } = res
                      console.log('phoneNumber', phoneNumber);
                      this.signInParams.phoneNumber = phoneNumber;
                      this.doSignIn();
                    })
                })
              })
              .finally(() => {
                this.loadingPhone = false
              })
          })
        }
      },
    }
  };
</script>
<style lang='scss' scoped>
  .wrap {
    border-radius: 9.05rpx;
    overflow: hidden;
    margin: 28.98rpx 30.79rpx 0;
    box-sizing: border-box;
    box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
    background-color: #ffffff;
    font-size: 24rpx;
    padding-bottom: 20rpx;
  }

  .sign-up-info {
    min-height: 100vh;
    padding-bottom: 90.57rpx;
    background-image: linear-gradient(to bottom, #f9f9f9, #f1f1f1);

    .loading-box {
      height: 80vh;
      margin-bottom: 20vh;
      display: block;
    }

    .placeholder {
      line-height: 32.6rpx;
      font-size: 13px;
      color: #cfcfcf;
    }

    .visibility {
      visibility: hidden;
    }

    .title {
      position: relative;
      display: flex;
      flex-direction: row;
      padding: 0 30.79rpx;
      margin-top: 54.34rpx;

      text {
        font-size: 18px;
        font-weight: 600;
        color: #000000;
        line-height: 45.28rpx;
      }

      .advise {
        margin-left: 18.11rpx;
        font-size: 13px;
        font-weight: 600;
      }
    }

    .subwrap {
      padding: 36.23rpx 23.55rpx 0rpx;

      .event_title {
        font-size: 32rpx;
        color: #343434;
        margin-bottom: 20rpx;
      }

      .date {
        font-size: 24rpx;
        color: #A8A8A8;
        padding: 10rpx 0;

        .font {
          margin-left: 10rpx
        }
      }

      .location {
        @extend .date
      }
    }

    .form {
      box-sizing: border-box;
      width: 688.4rpx;
      margin: 28.98rpx 30.79rpx 0;
      padding: 36.23rpx 23.55rpx 0rpx;
      border-radius: 9.05rpx;
      box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
      background-color: #ffffff;

      .list {
        margin-bottom: 54.34rpx;

        .card {
          height: 83.33rpx;
          border-bottom: solid 1px #ececec;

          text,
          input {
            line-height: 32.6rpx;
            font-size: 13px;
            text-align: left;
          }

          .label {
            color: #000000;
            margin-left: 28.98rpx;
          }

          .value {
            color: #cfcfcf;
            display: inline-block;
            width: 50vw;

            &.checked {
              color: #333333;
            }
          }

          .phone {
            height: 63rpx;
            width: 130rpx;
            line-height: 63rpx;
            margin-right: 9.05rpx;
            font-size: 12px;
            padding: 0;
            // z-index: 100;
          }

        }
      }
    }

    .agreement {
      width: 100%;
      font-size: 13px;
      margin-top: 20px;

      text {
        color: #034462;
      }
    }

    .btn {
      width: 471.01rpx;
      border-radius: 54.34rpx;
      overflow: hidden;
      margin: 54.34rpx auto;

      .btn-box {
        button {
          line-height: 72.46rpx;
          color: #fff;
          font-size: 16px;

        }
      }
    }

    .bg-view {
      view {
        padding: 0 18.11rpx;
        height: 100%;
        line-height: 25px;
        height: 25px;
        font-size: 12px;
      }
    }
  }

  .bar {
    position: fixed;
    right: 0;
    left: 0;
    z-index: 10;
    height: 88rpx;
    padding-right: 20rpx;
    padding-left: 20rpx;
    background-color: #f7f7f8;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
  }

  .bar-tab {
    bottom: 0;
    width: 100%;
    text-align: center;
    line-height: 100rpx;
    height: 100rpx;
    padding: 0;
    table-layout: fixed;
  }

  .signing {
    background-color: #05C160;
    font-family: "PingFang SC Regular";
    font-size: 40rpx;
    font-weight: 100;
    color: #fff;
  }

  .signinged {
    background-color: #f1f1f1;
    font-family: "PingFang SC Regular";
    font-size: 40rpx;
    font-weight: 100;
    color: #999;
  }


  .detail {
    // border-bottom: 1px solid #ececec;
    padding-bottom: 18.11rpx;
    margin-top: 16.3rpx;

    .hot,
    .date,
    .location,
    .num {
      color: #9B9B9B;
      font-size: 12px;
      line-height: 27.17rpx;

      .weizhi {
        font-size: 12px;
        margin-right: 5.43rpx;
        line-height: 27.17rpx;
      }
    }
  }

  .desc {

    // margin-top: 28.98rpx;
    .text {
      // width: 445.65rpx;
      min-height: 108.69rpx;
      font-size: 12px;
      color: #5A5A5A;
    }
  }


  .signBox {
    width: 80vw;
    margin: 50rpx auto;
    text-align: center;

    image {
      width: 40%
    }

    .getPhoneButton {
      background-color: #05C160;
      color: #fff;
    }

    .text {
      color: #A8A8A8;
      font-size: 24rpx;
      font-weight: 100;
    }

    .failReason {
      color: #999;
      font-size: 36rpx;
      font-weight: 100;
    }

  }
</style>
