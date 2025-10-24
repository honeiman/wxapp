/**
* @desc 职位发布组件
* @date 2021/7/22
*/
<template>
  <view class="jd-content">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="详情" @clickLeft="toBack"
      color="#ffffff" :border="false" :status-bar="true" />
    <view class="loading" v-if="loading === 'loading'">
      <loading v-model="loading" />
    </view>
    <view class="body-wrap" v-if="isEmptyObj(detail)">
      <view class="jd-type flex between">
        <view class="type-box flex center-v"
          @tap="guidanceInfo.isShowJdTypeGuidance = !guidanceInfo.isShowJdTypeGuidance">
          <view class="type-name" v-if="detail.jdInfo.isRecommend === 0">
            {{detail.enterpriseInfo.isEnterpriseCerted ? '官方招聘':'招聘职位'}}
          </view>
          <view class="type-name" v-if="detail.jdInfo.isRecommend === 1">个人推荐</view>
          <view class="icon iconfont icon-guanfangzhaopin"
            :style="{color:detail.enterpriseInfo.isEnterpriseCerted?'#EEB608':'#D6D6D6'} "
            v-if="detail.jdInfo.isRecommend === 0">
            <view style="color: #000; top: -0.5rpx ">
              {{detail.enterpriseInfo.isEnterpriseCerted ? '证' : '聘'}}
            </view>
          </view>
          <view class="icon iconfont icon-gerentuijianzhiwei" style="color: #D24630;"
            v-if="detail.jdInfo.isRecommend === 1">
            <view style="color: #000; top: -0.5rpx ">职</view>
          </view>
          <!-- <view class="tipsModal" v-show="guidanceInfo.isShowJdTypeGuidance">
						<view class="triangle"></view>
						<button class="closeGuidance" @tap.stop="closeGuidance">
							x
						</button>
						<view class="content-tips">
							<view class="item flex center-v">
								<view class="icon iconfont icon-gerentuijianzhiwei" style="color: #D24630">
									<view style="color: #fff; top: 0rpx ">职</view>
								</view>
								<view>此图标代表个人发布的推荐职位</view>
							</view>
							<view class="item flex center-v">
								<view class="icon iconfont icon-guanfangzhaopin" style="color: #EEB608">
									<view style="color: #000; top: -0.5rpx ">证</view>
								</view>
								<view>此图标代表认证企业发布的职位</view>
							</view>
							<view class="item flex center-v">
								<view class="icon iconfont icon-zhaopinzhiwei1" style="color: #D6D6D6">
									<view style="color: #000;  top: 0 ">聘</view>
								</view>
								<view>此图标代表非官方认证企业发布的职位</view>
							</view>
						</view>
					</view> -->
        </view>
        <view class="gongzi flex">
          <view class="xinzi" style="margin-right: 10rpx">薪资范围:</view>
          <view class="xinzi" v-if="detail.jdInfo.jdSalary.length && detail.jdInfo.jdSalary[0].name === '面议'">
            {{detail.jdInfo.jdSalary[0].name === '面议' ? '面议':''}}
          </view>
          <view class="xinzi" v-if="detail.jdInfo.jdSalary.length && detail.jdInfo.jdSalary[0].name !== '面议'">
            {{detail.jdInfo.jdSalary[0].name}}~{{detail.jdInfo.jdSalary[1].name}}
          </view>
        </view>
        <!-- <view>官方招聘</view>
				<view>个人推荐职位</view> -->
      </view>
      <view class="jdt-box">
        <view class="jdt-name">
          {{detail.jdInfo.jdPosition}}
        </view>
        <view class="jdt-require-list flex between">
          <view class="flex">
            <view v-if="isEmpty(detail.jdInfo.jdPlace)" class="jdt-require-item">{{detail.jdInfo.jdPlace}}
            </view>
            <view class="jdt-require-item">{{detail.jdInfo.jdYear}}</view>
            <view class="jdt-require-item">{{detail.jdInfo.jdDegree}}</view>
            <view class="jdt-require-item">
              {{detail.jdInfo.jdWorkType == 1 ? "全职": (detail.jdInfo.jdWorkType == 2 ? "兼职" : "实习") }}
            </view>
          </view>
          <view class="flex center-v collect" @tap="handlerCollect(detail.jdInfo)">
            <view
              :class="[detail.jdInfo.isFavorited ? 'active iconfont icon-a-shoucangdianji' :'iconfont icon-a-lujing218','icon']">
            </view>
            <view>收藏</view>
          </view>
          <view class="flex center-v collect" @tap="editfankui()">
            <view :class="['iconfont icon-bianji','icon']"></view>
            <view>反馈</view>
          </view>
          <view class="flex center-v collect" @tap="closeMask(1)">
            <view :class="['iconfont icon-zhuanfa','icon']"></view>
            <view>转发</view>
          </view>
        </view>
      </view>
      <view class="jdr-box">
        <view class="jdr-name">发布人</view>
        <view class="jdr-info">
          <recruiter-info-card :hrInfo="detail.hrInfo" @follow="follow"></recruiter-info-card>
        </view>
      </view>
      <view class="jdd-box">
        <view class="jdd-name">职位详情</view>
        <view class="jdd-info">
          <job-detail-card :jdInfo="detail.jdInfo" :videoInfo="detail.videoInfo"></job-detail-card>
        </view>
      </view>
      <view class="jdc-box" v-if="detail.jdInfo.isRecommend == 0">
        <view class="jdc-name">招聘企业</view>
        <view class="jdc-info">
          <reccompany-info-card :dataSource="detail.enterpriseInfo"></reccompany-info-card>
        </view>
      </view>
      <view class="jdc-box" v-if="detail.jdInfo.isRecommend == 1">
        <view class="jdc-name">招聘企业</view>
        <view class="jdc-info">
          <view class="companyText">{{detail.jdInfo.enterpriseName}}</view>
        </view>
      </view>
      <view class="chat-box flex center-h between" v-if="!isLoginUser()">
        <view class="flex center" @tap="talk">
          <view>和TA聊聊</view>
        </view>
        <view class="flex center" @tap="togglePostJd">
          <view>{{isPosted ? '已投递': '直接投递'}}</view>
        </view>
      </view>
      <view class="jdc-box" v-if="detail.relate">
        <view class="jdc-name">相似推荐</view>
        <view class="job-card" v-for="(item, index) in detail.relate" :key="item.id"
          @tap="navigateToJobDetail(item, index)">
          <view class="job-label flex between">
            <view :class="[
                  'detail-box',
                  'flex',
                  postedJdModalList[index] ? 'tip' : '',
                ]">
              <view class="position flex">
                <view class="position-detail flex">
                  <view class="companyAvatar" @tap="navigateToJobDetail(item, index)">
                    <image v-if="item.avatar" :src="item.avatar"></image>
                    <image v-else src="https://qiniu.chinardr.net/static/jdLogo.jpg"></image>
                    <!-- <view class="selected" v-if="jdSelectList[index]">
                        <view class="iconfont icon-gouxuan"></view>
                      </view>
                      <view class="un-selected"/> -->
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
                <button v-if="item.is_posted === 1" class="flex center posted" @tap.stop="togglePostedJd(item, index)">
                  <text>已投递</text>
                </button>
                <button v-else class="flex center post" @tap.stop="togglePostJds(item, index)">
                  <text v-if="item.is_posted === 0">直接投递</text>
                  <text v-if="item.is_posted === 1">已投递</text>
                  <text v-if="item.is_posted === 2">重复投递</text>
                </button>
              </view>
            </view>
            <view class="tip-box" v-if="postedJdModalList[index]" @tap.stop="togglePostedJd(item, index)">
              已投递，48小时内不能重复投递
            </view>
          </view>
        </view>
      </view>
    </view>
    <!-- <view class="qrcode-cover" v-if="qrMask">
    	<view class="popcode">
    		<view class="video-flag" style="background-color: #fff;padding: 10px;">
    			<tki-qrcode	:val="qrUrl" class="code" onval="true" @result = result
    						size="400" loadMake=ture background="#ffffff"></tki-qrcode>
    		</view>
    		<view class="close">
          <bg-view>
            <button type="default" @tap.stop="sharImg">转发</button>
          </bg-view>
          <button type="default" @tap="closeMask(0)">关闭</button>
    		</view>
    	</view>
    </view> -->
    <!-- <view class="qrFlag">
      <image src="https://qiniu.chinardr.net/60347c5ad754736721e4c691_20220418154854.png" mode=""
      @tap="closeMask(1)"></image>
    </view> -->
    <slider-bottom-pannal catch:touchmove="stopMove">
      <talk-list ref="talkList" @updatacom="updatacom" />
    </slider-bottom-pannal>
    <uni-popup ref="popup" type="dialog">
      <uni-popup-dialog type="input" title="提示" :content="popupTitle" :duration="2000" :before-close="true"
        @close="closeConfirm" @confirm="popConfirm"></uni-popup-dialog>
    </uni-popup>
    <!--添加反馈弹窗-->
    <view class="popCover flex center" v-show="linkPop" @tap.stop="editfankui()">
      <view class="popView">
        <view class="inputBox" @tap.stop>
          <uni-title title="反馈" type="h3"></uni-title>
          <view class="inputItem flex center-v">
            <!-- <input type="text" v-model="linkUrl.url" placeholder="在此处填写反馈意见"/> -->
            <textarea class="description-content" v-model="description" type="text" placeholder="在此处填写反馈意见"
              maxlength="300" placeholder-class="placeholder" />
          </view>
        </view>
        <view class="toolButton flex between">
          <button type="default" @tap.stop="cancelfeed()">取消</button>
          <button type="default" @tap.stop="submitfeed()">提交</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  import store from "@/store";
  const {
    commit,
    state
  } = store;
  import {
    mapState
  } from 'vuex'
  import jobDetailCard from '../components/job-detail-card/job-detail-card.vue'
  import reccompanyInfoCard from '../components/reccompany-info-card/reccompany-info-card.vue'
  import {
    applet_enterpriseJd_getEnterpriseJdInfoDetail
  } from '@/api/video/index.js'
  import {
    applet_jdBoard_postPosition,
    applet_jdBoard_getPostedCount,
    applet_collectForJd
  } from "@/api/jdboard";
  import {
    get_my_cardInfo,
    applet_feedback_add,
    post_getMyJobSeekInfo
  } from "@/api/user";
  import dayjs from "dayjs";
  export default {
    data() {
      return {
        popupTitle: "", //提示语
        detail: null, //职位详情
        personid: null, //hr ID
        videoId: "", //视频ID
        loading: 'loading',
        guidanceInfo: uni.getStorageSync('guidanceInfo'),
        isPosted: 0, //是否已投递
        haveCareer: false, //是否填写求职信息
        haveResume: false, //是否上传求职简历
        index: -1, //页面显示职位在看板职位列表中的下标\
        // qr蒙层显示控制
        qrMask: false,
        // 二维码链接
        qrUrl: '',
        // 二维码图片临时地址
        qrTmpPath: '',
        urlJdSalary: '',
        // 反馈弹窗控制
        linkPop: false,
        //反馈描述
        description: '',
        //自动获取反馈人电话号码
        userNumber: '',
        //图片列表
        picList: [],
        //相关职位推荐列表
        jdInfoList: [],
        postedJdModalList: [], //已投递职位点击提示的标记数组
        fromType: ''
      }
    },
    components: {
      jobDetailCard,
      reccompanyInfoCard,
    },
    //接收参数
    onLoad({
      enterpriseJdId,
      videoId,
      index,
      from
    }) {
      this.enterpriseJdId = enterpriseJdId || "";
      this.videoId = videoId || "";
      this.index = index || -1;
      this.fromType = from
      this.getPageData().finally(() => this.loading = 'more');
      this.getUserInfo();
      const upid = uni.getStorageSync('userid');
      const upchannel = "weixin_qrcode";
      this.qrUrl = 'https://wxapp.chinardr.net/qr2?upid=' + upid +
        `&jumpUrl=/pages/enterprise/jd?enterpriseJdId=${enterpriseJdId}&videoId=${videoId}`
      uni.$on('uploadResumeStatus', resumeStatus => {
        this.haveResume = resumeStatus
      })
    },
    onUnload() {
      uni.setStorageSync('current', 4)
    },
    mounted() {
      //删除评论更新数量
      uni.$on('delCommentforSearch', info => {
        this.detail.videoInfo.commentCount -= info.count
        this.$store.commit('components/update_title', `${this.detail.videoInfo.commentCount} 条评论`)
      })
    },
    onShareAppMessage(res) {
      if (res.from === 'menu') { // 来自页面内分享按钮
        let path = this.makeSharePath({
          jumpUrl: `/pages/enterprise/jd?enterpriseJdId=${this.enterpriseJdId}&videoId=${this.videoId}`,
          upchannel: "weixin_share"
        });
        return {
          title: '职位分享',
          path,
          type: 5,
        }
      }
    },

    methods: {
      parsePostedTime(postTime) {
        const time = dayjs(postTime).locale('zh-cn').format('MM月DD日 HH:mm');
        return time;
      },
      //已投递职位点击提示记录列表修改
      togglePostedJd(item, index) {
        uni.showToast({
          title: "该职位已投递，48小时内不能重复投递",
          icon: "none",
        });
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
            url: `../../me-pages/jobDetail?id=${item.id}&isPosted=${item.is_posted}&index=${index}&isPersonPostJd=${isPersonPostJd}`,
          });
        }
      },
      //打开编辑反馈弹窗
      editfankui() {
        this.linkPop = true
      },
      //取消反馈
      cancelfeed() {
        this.description = ''
        this.linkPop = false;
      },
      //提交反馈
      submitfeed() {
        const userId = uni.getStorageSync('userid');
        if (this.description.length > 6) {
          //获取用户手机号码
          post_getMyJobSeekInfo().then((res) => {
            const userNumber = res.phoneNumber
            const enterpriseName = this.detail.jdInfo.enterpriseName
            const reportDesc = `针对"${enterpriseName}"企业不规范行为反馈：${this.description}`
            var that = this
            applet_feedback_add({
              userid: userId,
              reportType: {
                id: "60ab4ea60849000044000855",
                name: "其他问题"
              },
              contactPhone: userNumber,
              reportDesc,
              reportPics: that.picList,
            }).then(res => {
              uni.showToast({
                title: '提交成功',
                success() {
                  that.description = ''
                  that.linkPop = false
                }
              });
            }).catch(res => {
              uni.showToast({
                title: '提交失败',
                icon: 'none',
              })
            })
          })
        } else {
          uni.showToast({
            title: '请输入六个字及以上的描述',
            icon: 'none'
          })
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
      // 更改二维码蒙层状态
      closeMask(status) {
        uni.navigateTo({
          url: `/util_pages/JobPoster?JdId=${this.enterpriseJdId}&type=WXMini`
        })
        // if(status) {
        //   this.qrMask = true
        // }else {
        //   this.qrMask = false
        // }
      },
      // 获取二维码临时地址
      result(e) {
        //console.log(e);
        this.qrTemPath = e
      },
      // 分享/保存职位二维码
      sharImg() {
        this.closeMask(0)
        wx.showShareImageMenu({
          path: this.qrTemPath
        })
      },
      // 简历收藏
      handlerCollect(item) {
        uni.showLoading({
          mask: true,
          title: '请稍候...'
        })
        let params = {
          jdId: item.id
        }
        return applet_collectForJd(params).then(res => {
            //console.log(res);
            if (res) {
              this.detail.jdInfo.isFavorited = !this.detail.jdInfo.isFavorited
              return
            }
            throw new Error('发生错误')
          })
          .catch(err => {
            this.toast('网络错误，请重试！')
          })
          .finally(() => {
            uni.hideLoading()
          })
      },
      closeConfirm() {
        // 弹窗关闭
        this.$refs.popup.close();
      },
      //投递改职位相关职位事件
      togglePostJds(item, index) {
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
        if (!this.haveResume) {
          this.popupTitle = '您的简历还未上传,是否去上传简历';
          this.$refs.popup.open();
          return
        } else if (!this.haveCareer) {
          this.popupTitle = '您的求职信息还未完善,是否去完善求职信息';
          this.$refs.popup.open();
          return
        }
        //投递的合法性检查
        if (item.is_posted === 1) {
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
                      item.is_posted = 1;
                      item.postedTime = dayjs();
                      uni.showToast({
                        title: "投递成功",
                      });
                      // self.$set(self.jdInfoList[index], 'postedType', res)
                    };
                  });
                })
            }
          },
        });
      },
      //投递简历函数
      togglePostJd() {
        //判断招聘者角色，招聘者无法投递
        const role = uni.getStorageSync('role')
        if (role == "recruiter") {
          uni.showToast({
            icon: "none",
            title: "招聘者身份无法投递"
          })
          return;
        }
        //isPosted==1表明职位已投递，提示用户。
        if (this.isPosted == 1) {
          uni.showToast({
            title: "该职位已投递，48小时内不能重复投递",
            icon: "none",
          });
          return;
        }
        if (!this.haveResume) {
          this.popupTitle = '您的简历还未上传,是否去上传简历';
          this.$refs.popup.open();
          return
        } else if (!this.haveCareer) {
          this.popupTitle = '您的求职信息还未完善,是否去完善求职信息';
          this.$refs.popup.open();
          return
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
                  //简历投递函数，参数传入职位id
                  return applet_jdBoard_postPosition({
                    jdidArr: [this.enterpriseJdId]
                  }).then(res => {
                    this.isPosted = 1;
                    this.toast('投递成功');
                    const time = dayjs();
                    //修改看板职位列表的投递状态
                    if (this.index != -1) {
                      if (this.fromType == 'map') {
                        this.$store.commit('user/changeMapJdInfoList', {
                          index: this.index,
                          isPosted: 1,
                          time,
                          postedType: 1
                        });
                      } else {
                        this.$store.commit('user/changeJdInfoList', {
                          index: this.index,
                          isPosted: 1,
                          time,
                          postedType: 1
                        });
                      }
                    }
                  });
                })
            }
          },
        });

      },
      //获取求职信息
      getUserInfo() {
        //如果没有求职数据或者简历数据，就向后台请求
        if (!this.haveCareer || !this.haveResume) {
          //获取个人求职状态信息
          get_my_cardInfo().then((res1) => {
            if (res1 && res1.myCardInfo) {
              this.haveCareer = !!res1.myCardInfo.haveCareer;
              this.haveResume = !!res1.myCardInfo.haveResume;
            }
          })
        }
      },
      toBack() {
        uni.navigateBack({
          success: () => { //存在上一个页面
            //console.log('success')
          },
          fail: () => { //不存在上一个页面 即转发进入 则跳转到公益招聘页面
            this.$store.commit('common/setScreenJobDetail', {
              jobPlace: this.detail.jdInfo.jdPlace,
              jdPosition: this.detail.jdInfo.jdPosition
            })
            uni.switchTab({
              url: '/tabBar/rdr/index'
            })
          }
        })
      },
      closeGuidance() { //关闭提示框
        let guidanceInfo = uni.getStorageSync("guidanceInfo")
        this.guidanceInfo.isShowJdTypeGuidance = guidanceInfo.isShowJdTypeGuidance = false
        uni.setStorageSync('guidanceInfo', guidanceInfo)
      },
      //评论数量更新
      updatacom() {
        this.detail.videoInfo.commentCount++
      },
      //关注状态
      follow(followStatus) {
        this.detail.hrInfo.isFollowed = followStatus
      },
      isEmpty(str) {
        if (!str) {
          return false
        } else if (!str.trim()) {
          return false
        } else {
          return true
        }
      },
      isEmptyObj(obj) {
        if (obj) {
          return true
        } else {
          return false
        }
      },
      //判断是否展示聊一聊
      isLoginUser() {
        const userid = uni.getStorageSync('userid')
        return this.detail.hrInfo.userid === userid
      },
      //跳转到聊天
      talk() {
        const {
          userid
        } = this.detail.hrInfo
        const info = {
          title: this.detail.jdInfo.jdPosition,
          year: this.detail.jdInfo.jdYear,
          education: this.detail.jdInfo.jdDegree,
          salary: this.urlJdSalary,
          city: this.detail.jdInfo.jdPlace
        }
        const jobInfo = JSON.stringify(info)
        // uni.navigateTo({
        //       url: `/pages/to-message/index?toId=` + userid
        //     })
        const url = `/message/TUI-Chat/chat?conversationID=C2C${userid}&jobInfo=${jobInfo}`;
        //console.log(url)
        uni.navigateTo({
          url
        });
      },
      //获取页面数据
      getPageData() {

        const {
          enterpriseJdId,
          videoId
        } = this;

        if (!enterpriseJdId) {
          return;
        }

        const params = {}
        params['enterpriseJdId'] = enterpriseJdId || "";
        params['videoId'] = videoId || "";

        return applet_enterpriseJd_getEnterpriseJdInfoDetail(params).then(res => {
          if (!res || !res.jdInfo || !res.jdInfo.id) {
            uni.showToast({
              title: '无职位数据',
              success: () => {
                uni.navigateBack()
              }
            });
            return;
          }
          if (res.jdInfo.jdSalary.length && res.jdInfo.jdSalary[0].name === '面议') {
            this.urlJdSalary = "面议"
          }
          if (res.jdInfo.jdSalary.length && res.jdInfo.jdSalary[0].name !== '面议') {
            this.urlJdSalary = res.jdInfo.jdSalary[0].name + '~' + res.jdInfo.jdSalary[1].name
          }
          this.detail = res;
          console.log(res)
          this.isPosted = this.detail.jdInfo.is_posted;
          let openStatus = this.detail.jdInfo.openStatus;
          if (openStatus == 1) {
            uni.showModal({
              title: '',
              duration: 1000,
              content: "职位已经关闭",
              showCancel: false,
              confirmText: "确定",
              success: () => {
                uni.navigateBack()
              }
            });
          }

          //职位有效期判断
          // let jdEffectDay = this.detail.jdInfo.jdEffectDay || 0;
          // if(jdEffectDay > 0) {
          //   let publishData = this.detail.jdInfo.publishDate || this.detail.jdInfo.cTime;
          // 	uni.showModal({
          // 		title: '',
          // 		duration: 1000,
          //     content: "该职位已经关闭",
          //     showCancel: false,
          //     confirmText: "确定",
          // 		success:() => {
          //       uni.navigateBack()
          // 		}
          // 	});
          // }



          try {
            let jdId = res.jdInfo.jdPositionId
            let jdName = res.jdInfo.positionName
            let enterpriseId = res.enterpriseInfo.enterpriseId;
            let enterpriseName = res.enterpriseInfo.enterpriseName
            let hrId = res.hrInfo.userid;
            let hrRealName = res.hrInfo.realName;
            //岗位浏览事件埋点
            getApp().logTrack.track('BrowseJd', {
              jdId,
              jdName,
              enterpriseId,
              enterpriseName,
              hrId,
              hrRealName
            });
          } catch (ex) {}
        })
      }
    },
  }
</script>

<style lang="scss">
  .qrcode-cover {
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.6);
    z-index: 9998;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;

    .popcode {
      z-index: 9999;
      position: fixed;
      top: 35%;
      left: 159.42rpx;

      .close {
        margin-top: 72.46rpx;
        border-radius: 40.23rpx;

        button {
          width: 65%;
          margin-bottom: 36.23rpx;
          border-radius: 45.28rpx;
        }
      }
    }
  }

  .qrFlag {
    position: fixed;
    right: 0;
    bottom: 20%;

    image {
      width: 144.92rpx;
      height: 144.92rpx;
      opacity: 0.5;
    }
  }

  .gongzi {
    color: #d24630;
    font-weight: bold;
  }

  .xinzi {
    color: #d24630;
    font-size: 15px;
    font-weight: bold;
  }

  .popCover {
    z-index: 1000;
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
    height: 100vh;
    background-color: rgba(136, 136, 136, 0.56);

    .popView {
      width: 90vw;
      box-sizing: border-box;
      background-color: #FFF;
      border-radius: 25rpx;
      padding: 20rpx 18.11rpx 0;

      .inputBox {
        margin: 10rpx;

        // margin-bottom: 25.34rpx;
        .inputItem {
          margin-top: 15rpx;
          height: 200rpx;

          .description-content {
            padding: 10rpx;
            // width: 80vw;
            height: 200rpx;
            line-height: 32.6rpx;
            font-size: 13px;
            text-align: left;
            border-radius: 20rpx;
            border: 1px solid #dedede;
            background-color: #E6E6E6;
          }
        }
      }

      .toolButton {
        margin: 40rpx;

        button {
          width: 30%;
          // padding: 0rpx 12.68rpx;
          font-size: 12px;
          border-radius: 5px;
          color: #ffffff;
          background-color: #034462;
          line-height: 60rpx;
        }
      }
    }
  }

  .jd-content {
    min-height: 100vh;
    background-color: #F0F0F0;

    .body-wrap {
      width: 688.4rpx;
      height: auto;
      margin: 0 auto;
      overflow: hidden;

      .jd-type {
        margin-top: 40rpx;

        .type-box {
          position: relative;
          font-size: 15px;

          .tipsModal {
            top: 60rpx;
            left: 85rpx;
            z-index: 10000;
            position: absolute;
            width: 600rpx;
            border-radius: 14rpx;
            background-color: rgba(0, 0, 0, .7);

            .content-tips {
              height: 100%;
              padding: 10rpx 0;
              box-sizing: border-box;

              .item {
                color: #fff;
                font-size: 14px;
                padding: 24rpx 26rpx;
              }
            }

            .triangle {
              position: absolute;
              top: -20rpx;
              left: 62rpx;
              width: 0;
              height: 0;
              border-left: 12rpx solid transparent;
              border-right: 12rpx solid transparent;
              border-bottom: 21rpx solid rgba(0, 0, 0, 0.7);
            }

            .closeGuidance {
              position: absolute;
              right: 28rpx;
              top: -3rpx;
              margin-top: 22rpx;
              padding: 2rpx;
              background-color: #694e4e;
              margin-left: 55rpx;
              width: 32rpx;
              height: 32rpx;
              font-size: 14px;
              color: #fff;
              line-height: 24rpx;
              border-radius: 50%;
            }
          }

          .type-name {
            margin-right: 16rpx;
          }

          .icon {
            margin-top: 2rpx;
            font-size: 16px;
            position: relative;

            view {
              font-weight: bold;
              position: absolute;
              font-size: 12px;
              left: 6rpx
            }
          }
        }
      }

      .jdt-box {
        .jdt-name {
          font-size: 15px;
          font-weight: bold;
          color: #000000;
          padding: 18rpx 0;
        }

        .jdt-require-list {
          .jdt-require-item {
            margin-right: 15rpx;
            padding: 3.6rpx 14.49rpx;
            border-radius: 5.43rpx;
            background-color: #e9e9e9;
            font-size: 12px;
            color: #5a5a5a;
          }

          .collect {
            font-size: 14px;
            color: #666666;

            .icon {
              margin-right: 7rpx;

              &.active {
                color: #d24630;
              }
            }
          }
        }
      }

      .jdr-box {
        .jdr-name {
          margin-top: 14rpx;
          font-size: 15px;
          font-weight: 600;
          color: #5a5a5a;
          padding: 27.17rpx 0;
        }
      }

      .jdd-box {
        .jdd-name {
          margin-top: 8rpx;
          font-size: 15px;
          font-weight: 600;
          color: #5a5a5a;
          padding: 27.17rpx 0;
        }
      }

      .jdc-box {
        margin: 40rpx 0 40rpx 0;

        .jdc-name {
          margin-top: 8rpx;
          font-size: 15px;
          font-weight: 600;
          color: #5a5a5a;
          padding: 27.17rpx 0;
        }

        .companyText {
          padding: 27.17rpx;
          border-radius: 15.11rpx;
          box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
          background-color: #ffffff;
          font-size: 27.17rpx;
          line-height: 42.47rpx;
          font-weight: 500;
        }

        .job-card {
          .job-label {
            min-height: 180rpx;
            overflow: hidden;
            align-items: center;
            position: relative;
            box-sizing: border-box;
            padding: 5rpx 27.17rpx;
            border-radius: 9.05rpx;
            background-color: #ffffff;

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

                  // .selected {
                  //   position: absolute;
                  //   height: 68.84rpx;
                  //   width: 68.84rpx;
                  //   border-radius: 50%;
                  //   background-color: rgba(3, 68, 98, 0.7);
                  //   .iconfont {
                  //     height: 68.84rpx;
                  //     width: 68.84rpx;
                  //     line-height: 68.84rpx;
                  //     font-size: 68.84rpx;
                  //     color: #f1f1f1;
                  //   }
                  // }

                  // .un-selected {
                  //   height: 68.84rpx;
                  //   width: 68.84rpx;
                  // }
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

          box-sizing: border-box;
          padding: 5rpx 20rpx;
          border-radius: 9.05rpx;
          background-color: #ffffff;
          border-bottom: 1px solid #ececec;
        }
      }

      .chat-box {
        margin: 62rpx 0;
        font-size: 16px;
        color: #fff;

        >view {
          width: 328rpx;
          font-size: 15px;
          border-radius: 14.11rpx;
          line-height: 65rpx;
          font-weight: 500;
          color: white;
          letter-spacing: 4rpx;
          background-color: #37a2eb;
        }
      }
    }

  }
</style>