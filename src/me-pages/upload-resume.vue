/**
* @author 钟洋
* @desc 上传，删除简历
* @since 1.0迭代
* @date 2021/7/8
*/
<template>
  <view class="upload-resume">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="上传简历" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <!-- <loading v-model="loading" v-if="loading === 'loading'"></loading> -->
    <view class="resume-detail">
      <!-- <view class="resume-info" v-if="resumeUrl" @tap="downloadAndOpenDocument(resumeUrl)">
				<view class="info flex center">
					<image src="@/static/person-pages/DOC.svg" class="doc" mode="aspectFit"></image>
				</view>
				<view class="text-center cat" >
					点击预览
				</view>
			</view> -->
      <view class="title"> 轻松上传附件简历 </view>

      <view class="resume">
        <view class="detail-title">
          第一步，将简历发送至微信文件传输助手<br />
          第二步，点击“上传简历”进入文件选择界面<br />
          第三步，选择简历并上传
        </view>
        <view class="resume-show" v-if="resumelist.length >= 1">
          <view class="title"> 已上传简历 </view>
          <view class="form-con">
            <view class="flex card" v-for="(item,index) in resumelist" :key="index">
              <input class="label" type="text" :value="item.resumeName" @blur="revise($event,index)"
                :id="item.resumeId" />
              <view class="flex cat">
                <span class="iconfont icon-zhuanfa" :style="{color: '#034462',fontSize:'36rpx',margin: '0 5px 0 0'}"
                  @tap.stop="goCompile(item.resumeId)"></span>
                <uni-icons type="eye" @tap="downloadAndOpenDocument(item.resumeUrl)" color="#034462" size="24">
                </uni-icons>
                <!-- <uni-icons type="trash"  color="#000" size="24"></uni-icons> -->
                <i class="iconfont icon-shanchushipin" @tap="deleteResume" :id="item.resumeId"></i>
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- 下期做 -->
      <!-- 			<view class="resume">
				<view class="detail-title">方式二，网页端上传简历</view>
				<view class="form-con">
					<view class="card text-center">
						<view class="label1 text-center">
							在浏览器中打开网页 <text>http://resume.rdr.com</text>，通过扫一扫登录即可上传
						</view>
						<view class="info1 flex center-h">
							<view class="upload-btn">
								<bg-view>
									<button @tap="chooseVideo" :loading="loadingUpload">
										扫一扫
									</button>
								</bg-view>
							</view>
						</view>
					</view>
				</view>
			</view> -->
      <view class="agreement flex center" v-if="showAgreement" @tap.stop="agreementStatus = !agreementStatus">
        <uni-icons :type="agreementStatus ? 'checkbox-filled' : 'circle'" color="#5B5B5B" size="18"></uni-icons>
        <view style="margin-left: 9.05rpx;">
          我已阅读并同意<text @tap.stop="toAgreement(0)">《隐私政策》</text>和<text @tap.stop="toAgreement(1)">《用户协议》</text>
        </view>
      </view>
      <view class="flex center">
        <view class="submit-box">
          <bg-view>
            <button @tap="upload">上传简历</button>
          </bg-view>
        </view>
      </view>
      <view class="toast">
        <text>
          • 请注意简历大小不要超过10M，支持word、ppt、pdf、xls文件的上传
        </text>
        <text>
          • 作品集因大小原因无法上传的，可以单独发给指定hr
        </text>
      </view>

    </view>
    <uni-popup ref="popup" type="dialog">
      <uni-popup-dialog type="input" title="⚠️ 注意" content="是否删除该简历 ？" :duration="0" :before-close="true" @close="no"
        @confirm="yes">
      </uni-popup-dialog>
    </uni-popup>
  </view>
</template>

<script>
  import {
    baseURL
  } from '@/utils/const.js';
  import {
    mapState
  } from 'vuex';
  import {
    applet_resume_getUserResume,
    applet_resume_updateUserResume,
    applet_resume_List,
    applet_resume_updateName,
    applet_resume_delete,
    resume_addResume2
  } from '@/api/user'
  import qiniuUploader from '../utils/qiniuUploader.js';
  import dayjs from 'dayjs';
  export default {
    data() {
      return {
        //用于判断从哪个页面跳转来的
        place: '',
        // 用于提交的url
        resumeUrl: '',
        // 用于控制提交还是更新数据
        isUpload: false,
        isOpt: false,
        progress: 0,
        loadingUpload: false,
        // 简历id
        resumeId: '',
        // resumeName: [],
        // 简历列表（id，url，name）
        resumelist: [],
        loading: 'loading',
        showAgreement: !uni.getStorageSync('privacyAuth'), // 是否展示用户协议勾选框
        agreementStatus: false, //用户协议勾选状态
      }
    },
    computed: {
      ...mapState({
        userCardInfo: state => state.user.userCardInfo, // 个人中心数据用于判断基础信息是否填写完整
      }),
      // disabled() {
      // 	if (this.resumelist.length >= 10) {
      // 		return false
      // 	} else {
      // 		return true
      // 	}
      // }
    },
    watch: {
      resumelist: {
        handler(n) {
          this.$store.commit('user/setResumeNumber', n.length)
        }
      }
    },
    onLoad(opt) {
      // 传入的上个页面的地址
      this.place = opt?.place || '';
      // 获取简历列表数据
      this.getResumeList()
    },
    onShow() {
      qiniuUploader.initQiniu(baseURL);
    },

    methods: {
      //去校友圈编辑发布页
      goCompile(resumeId) {
        // console.log(resumeId,'resumeId');
        let resume = 'resume'
        uni.navigateTo({
          url: `/alumnus/release-news2?resumeId=${resumeId}&&type=${resume}`
        })
      },
      // 跳转用户协议
      toAgreement(type) {
        let url = ''
        if (type) {
          url = 'https://qiniu.chinardr.net/userPrivacyAgreement.html#user'
        } else {
          url = 'https://qiniu.chinardr.net/userPrivacyAgreement.html#pri'
        }
        uni.navigateTo({
          url: 'about?url=' + url
        })
      },
      // 获取简历列表
      getResumeList() {
        const myId = uni.getStorageSync('userid')
      return  applet_resume_List({
          personid: myId
        }).then(res => {
          //console.log(res);
          this.resumelist = []
          res.forEach(value => {
            this.resumelist.push({
              "resumeId": value.resumeId,
              "resumeUrl": value.resumeUrl,
              "resumeName": value.resumeName
            })
          });
          return this.resumelist
        })
      },
      // 上传简历
      upload() {
        if (this.showAgreement && !this.agreementStatus) {
          this.toast('请认真阅读相关协议并勾选后上传简历')
          return
        }
        if (this.place !== 'register') {
          if (!this.userCardInfo && !this.userCardInfo.myCardInfo && !this.userCardInfo.myCardInfo.haveCareer) {
            this.toast('上传简历前,请先填上职业信息');
          }
        }
        if (this.resumelist.length >= 10) {
          this.toast('最多上传10份简历');
          return;
        }
        const token = uni.getStorageSync('token')
        uni.chooseMessageFile({
          count: 1, // 文件总数
          type: 'file', // 文件类型
          extension: ['doc', 'docx', 'pdf', 'pptx', 'ppt', 'xls', 'xlsx'], // 指定后缀名
          success: (e) => {
            //console.log('选择成功', e, e.tempFiles, e.tempFiles[0].path)
            this.loadingUpload = true;
            this.uploadDocument(e.tempFiles[0])
          },
          fail: (err) => {
            // 取消上传
            //console.log(err);
          }
        });
      },
      // 上传文档
      uploadDocument(file) {
        let {
          path,
          size,
          name
        } = file
        // 文档不能大于10MB
        if (size > 1024 * 1024 * 10) {
          this.toast('文件过大，请重试！')
          return
        }
        uni.showLoading({
          title: '上传中...',
          mask: true
        })
        let suffix = path.split('.')[1]
        let userid = uni.getStorageSync('userid');
        //简历加前缀
        let _uploadFileNameKey = "resume_" + userid + "_" + dayjs().format('YYYYMMDDHHmmss') + '.' + suffix
        // console.log(path);
        qiniuUploader.upload(path, res => {
            resume_addResume2({
              resumeUrl: res.fileURL
            }).then(addRes => {
              console.log(addRes,'addRes');
              const myId = uni.getStorageSync('userid')
              if (this.showAgreement) {
                this.showAgreement = !this.showAgreement
                uni.setStorageSync('privacyAuth', true)
              }
              let Resumeid=addRes._id
              this.getResumeList()
              .then(res => {
                console.log(Resumeid);
                console.log(res,'res');
               res.map(val => {
                 if(Resumeid==val.resumeId){
                   applet_resume_updateName({
                     resumeId: val.resumeId,
                    resumeName: val.resumeName
                   }).then(res=>{
                     console.log(res,'ress');
                   })
                 }

                })
              })
              this.toast('上传成功');
              this.isOpt = true;
              uni.$emit('uploadResumeStatus', true)
              // 用于快速注册的上传状态更新
              const channel = this.getOpenerEventChannel()
              channel.emit('refreshUploaded')
              this.sub_wx_mpMsg()
              uni.hideLoading()
            })
          },
          err => {
            uni.hideLoading()
            this.toast('上传失败，请重试！')
            uni.$emit('uploadResumeStatus', false)
            getApp().logTrack.track('error', {
              errorType: 'documentUpload',
              errorDesc: '对象存储fileURL异常',
              errorMsg: JSON.stringify(err)
            });
          }, {
            key: _uploadFileNameKey
          })
      },

      revise(e, idx) {
        console.log(e.target.id, e.target.value)
        const params = {
          resumeId: e.target.id,
          resumeName: e.target.value
        };
        // console.log(params.resumeId, params.resumeName)
        applet_resume_updateName(params).then(() => {
          const renameInfo = {
            idx,
            resumeName: e.target.value
          }
          this.$store.commit('user/setResumeInfo', renameInfo) //上传简历页面重命名简历名称，更新store， computed获取watch监听，根据idx重命名
        })
      },
      // 打开删除简历弹窗
      deleteResume(e) {
        this.resumeId = e.target.id;
        this.$refs.popup.open('center')
      },
      // 关闭删除简历弹窗
      no() {
        this.$refs.popup.close()
      },
      // 根据id删除简历
      yes() {
        this.$refs.popup.close(),
          applet_resume_delete({
            resumeId: this.resumeId
          }).then(res => {
            const myId = uni.getStorageSync('userid')
            // 获取简历列表数据
            this.getResumeList()
          })
      }
    }
  }
</script>

<style lang="scss">
  .upload-resume {
    min-height: 100vh;
    background: #f1f1f1;

    .resume-detail {
      padding: 0 28.98rpx;

      .resume-info {
        margin-top: 181.15rpx;
        margin-bottom: 54.34rpx;
        font-size: 14px;
        color: 666;
      }

      .doc {
        width: 50px;
      }

      .title {
        line-height: 45.28rpx;
        font-size: 18px;
        font-weight: 600;
        margin: 0 0 30.79rpx;
        padding-top: 41.66rpx;
      }

      .resume {
        margin-bottom: 36.23rpx;

        .detail-title {
          font-size: 17px;
          color: #5a5a5a;
        }

        .form-con {
          width: 693.84rpx;
          height: auto;
          box-sizing: border-box;
          padding: 36.23rpx 21.73rpx 36.23rpx;
          border-radius: 9.05rpx;
          background-color: #ffffff;
          margin-top: 38.04rpx;

          .card {
            padding: 27.17rpx 0;
            border-bottom: 1px solid #ececec;

            .cat {

              margin-top: 18.11rpx;
              width: 142.18rpx;

              line-height: 0;

              .iconfont {
                color: #034462;
                font-size: 30px;
                // margin-left: 30rpx;
              }
            }
          }

          .label {
            width: 500.46rpx;
            font-size: 17px;
            line-height: 18px;
            color: #4a4a4a;
          }

          .label1 {
            font-size: 13px;
            font-weight: 600;
            color: #5a5a5a;

            text {
              color: #37a2eb;
            }
          }

          .info1 {
            margin-top: 18.11rpx;
          }

          .info {
            width: 391.3rpx;

            textarea {
              width: 100%;
              line-height: 18px;
              font-size: 13px;
              // text-align: right;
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

      .toast {
        color: #5a5a5a;
        font-size: 12px;
        margin-top: 54.34rpx;

        text {
          display: block;
          line-height: 54.34rpx;
        }
      }

      .submit-box {
        width: 181.15rpx;
        height: 54.34rpx;
        margin: 48.91rpx auto 0;
        border-radius: 9.05rpx;
        overflow: hidden;

        button {
          line-height: 54.34rpx;
          font-size: 13px;
          font-weight: 500;
        }
      }
    }
  }
</style>
