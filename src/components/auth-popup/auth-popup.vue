/*
 * @Description: 	授权弹窗
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="auth-popup">
		<view class="popup" v-if="showAuthPop">
			<view class="popup-info">
				<view class="text-left">为了提供更好的服务,小程序需要获取您的微信昵称和头像.</view>
					<view class="popup-btn flex center-h">
						<!-- <view><button type="default" @tap="cancel">取消授权</button></view> -->
						<view>
							<button type="default" class="affirm flex center" @tap="check">确认授权</button>
							<!-- <button type="default" class="affirm flex center" open-type="getUserInfo" @getuserinfo="check">确认授权</button> -->
						</view>
				</view>
			</view>
		</view>
    <view class="popup" v-if="showInfo" @tap.stop>
      <view class="userFilePop">
        <view class="logo flex center-v">
          <image src="/static/tabbar/kanban.svg" mode="aspectFill"></image>
          <text>RDR视聘</text>
        </view>
        <view class="logo_title">
          新建用户信息
        </view>
        <view class="form flex column center-v">
          <button class="avatar-wrapper" open-type="chooseAvatar" @chooseavatar="onChooseAvatar">
            <image class="avatar" :src="userAvatar ? userAvatar : 'https://qiniu.chinardr.net/photoalbum_60347c5ad754736721e4c691_202212301204500.png'"></image>
          </button>
          <view class="nickName flex center-v">
            <text>昵称</text>
            <input type="nickname" class="weui-input" maxlength="8" v-model="userNickname" placeholder="请输入昵称"/>
          </view>
        </view>
        <view class="procBtn flex">
          <button type="default" @tap="cancelAuth">取消</button>
          <button type="default" @tap="affirmAuth">确认</button>
        </view>
      </view>
      <okingtz-cropper ref="cropper" :image="beforClipSrc" @uploadSuccess="uploadSuccess"></okingtz-cropper>
    </view>
	</view>
</template>

<script>
  import {
		mapState
	} from 'vuex';
  import qiniuUploader from "@/utils/qiniuUploader";
  import {
  	baseURL
  } from '@/utils/const.js';
  import dayjs from 'dayjs'
	export default {
		data() {
			return {
        // 用户昵称
        userNickname:'',
        // 默认头像
        defaultAvatar:'https://qiniu.chinardr.net/static/avatar_1_default.jpg',
        // 上传头像
        userAvatar:'',
        // 剪切前的头像临时地址
        beforClipSrc:'',
        // 控制填写头像昵称控件显示
        showInfo:false,
        params: {
          avatarUrl: '',
          city: "",
          country: "",
          gender: 0,
          language: "zh_CN",
          nickName: '',
          province: ""
        }
			};
		},
    computed: {
      ...mapState({
        showAuthPop: state => state.user.showAuthPop, // 控制授权弹窗
        systemInfo: state => state.common.systemInfo  ,// 获取当前系统信息
      }),
      // 动态判断当前用户的基础库版本，用于低版本授权兼容
      lowerVersion() {
        let { SDKVersion } = this.systemInfo || uni.getSystemInfoSync();
        return SDKVersion <= '2.27.0'
      }
    },
    mounted() {
      // console.log(this.lowerVersion)
    },
		methods: {
			// 点击弹窗确认
			check() {
        this.$store.commit('user/setTapPop',false)
        if(this.lowerVersion) {
          this.getAuthorization()
          .then(res => {
            this.$emit("success",res)
          })
          .catch(err => {
            // this.$store.commit('user/setTapPop',false)
            this.$emit("fail",err)
            uni.showToast({
              title: '拒绝授权会导致部分功能无法使用！',
              icon:'none',
              duration:1000
            });
          })
          .finally(() => {
            this.$emit("changeImlist")
            // uni.navigateBack()
          })
        }else {
          this.showInfo = true
        }

				this.$emit("changePopup",this.showAuthPop)
			},
			// 点击弹窗取消
			cancel() {
				this.$emit("changePopup",this.showAuthPop)
			},
      onChooseAvatar(e) {
        console.log(e.detail.avatarUrl);
        this.beforClipSrc = e.detail.avatarUrl
        this.$refs.cropper.show = true
      },
      // 裁剪完成续处理
      uploadSuccess(e) {
        console.log(e);
        this.userAvatar = e
      },
      // 拒绝新建用户信息
      cancelAuth() {
        this.showInfo = false
        // 拒绝新建为用户新建默认头像昵称
        // this.params.avatarUrl = this.defaultAvatar
        // this.params.nickName = '微信用户'
        // this.submit(this.params)
      },
      // 确认新建用户信息
      async affirmAuth() {
        let checked = await this.subCheck({
          nickName:this.userNickname,
          avatar:this.userAvatar
        })
        if(!checked) {
          return
        }
        this.showInfo = false
        const {
          params
        } = this
       if(this.userAvatar) {
         // step2：提交上传后的地址到后端(不填头像省略)
         let uploadAvatar = new Promise((resolve,reject) => {
           qiniuUploader.initQiniu(baseURL)
           let userid = uni.getStorageSync('userid');
           let _uploadFileNameKey = "avatar_1_" + userid +"_" + dayjs().format('YYYYMMDDHHmmss');
           let uploadKey = _uploadFileNameKey + ".jpg";
           qiniuUploader.upload(
             this.userAvatar,
             (res) => {
               // console.log(res.fileURL);
               if(res.fileURL && res.fileURL.indexOf("undefined") == -1) {
                 resolve(res.fileURL)
               }else{
                 reject('上传文件异常')
                 getApp().logTrack.track('error',{errorType:'avatarUpload',errorDesc:'上传失败,文件异常',errorMsg:JSON.stringify(res)});
               }
             },
             (err) => {
               console.log(err);
               reject(err)
               getApp().logTrack.track('error',{errorType:'avatarUpload',errorDesc:'上传失败,网络连接异常',errorMsg:JSON.stringify(err)});
             },
             {
               key:uploadKey
             }
           )
         })
         uploadAvatar.then(res => {
           params.avatarUrl = res
           params.nickName = this.userNickname
           this.submit(params)
         })
       }else{
         params.avatarUrl = this.defaultAvatar
         params.nickName = this.userNickname || '微信用户'
         this.submit(params)
       }
      },
      // 提交检查
      subCheck(info) {
        return new Promise((resolve,reject) => {
          let toastText
          if(!info.nickName || !info.avatar) {
            if(!info.nickName && !info.avatar) {
              toastText = '未选择头像、昵称，将使用默认头像、昵称新建用户信息'
            }else{
              toastText = !info.nickName ? '未填写昵称，将使用默认昵称新建用户信息' : '未选择头像，将使用默认头像新建用户信息'
            }
            uni.showModal({
              title: '提示',
              content: toastText
            })
            .then(res => {
              resolve(res[1].confirm)
            })
          }else {
            resolve(true)
          }
        })
      },
      submit(params) {
        // step3：调整本地授权标识，后续不再弹出
        this.$store.dispatch('user/updateUserInfo', params)
        .then(()=>{
          this.$emit("changeImlist")
        });
      }
		}
	}
</script>

<style lang="scss">
.auth-popup {
	.popup {
		position: fixed;
		left: 0;
		right: 0;
		top: 0;
		height: 100vh;
		background-color: rgba(0,0,0,0.6);
		z-index: 99998;

		.popup-info{
			position: fixed;
			width: 550upx;
			top: 50%;
			left: 50%;
			transform: translate(-50%,-50%);
			font-size: 30upx;
			padding: 80rpx 40rpx;
			border-radius: 20upx;
			background-color: #fff;
			z-index: 99999;

			.affirm {
				color: #FFFFFF;
				background-color: #d24630;
				margin-top: 55rpx;
				width: 362.31rpx;
				height: 72.46rpx;
			}
		}
    .userFilePop {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      width: 100vw;
      background-color: #FFF;
      box-sizing: border-box;
      border-top-left-radius: 40.05rpx;
      border-top-right-radius: 40.05rpx;
      padding: 65.69rpx 55.57rpx;
      animation: bottomIn 500ms;
      @keyframes bottomIn {
        0% {
          bottom: -1811.59rpx;
        }
        100% {
          bottom: 0;
        }
      }
      .logo {
        image {
          width: 55.46rpx;
          height: 55.46rpx;
        }
        text {
          font-size: 36.23rpx;
          font-weight: bold;
          margin-left: 18.11rpx;
        }
      }
      .logo_title {
        font-size: 28.98rpx;
        margin-top: 18.11rpx;
      }
      .form {
        margin-top: 27.17rpx;
        .avatar-wrapper {
          width: 144.92rpx;
          height: 144.92rpx;
          margin: 0;
          padding: 0;
          image {
            width: 100%;
            height: 100%;
          }
          &.noAvatar {
            border: 1.81rpx solid #d24630;
          }
        }
        .nickName {
          margin-top: 50.23rpx;
          width: 100%;
          height: 100.46rpx;
          box-sizing: border-box;
          padding: 0 54.34rpx;
          border-top: 1px solid #F1F1F1;
          border-bottom: 1px solid #F1F1F1;
          &.noNickname {
            border-top: 1px solid #d24630;
            border-bottom: 1px solid #d24630;
          }
          text {
            margin-right: 72.46rpx;
            width: 20vw;
          }
        }
      }
      .procBtn {
        margin-top: 90.23rpx;
        button {
          width: 35%;
          padding: 0;
        }
        button::after {
          border: none;
        }
        button:nth-child(1){
          color: rgb(88,190,107);
        }
        button:nth-child(2) {
          background-color: rgb(88,190,107);
          color: #FFF;
        }
      }
    }
	}
}
</style>
