<template>
	<view class="auth-pages">
		<uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :status-bar="true" title="授权" >
			<view slot="left">
				<uni-icons type="arrowleft" @tap="back" color="#034462" size="24"></uni-icons>
			</view>
		</uni-nav-bar>
		<view class="con">
			<view class="box flex column center-v">
        <button class="avatar-wrapper" open-type="chooseAvatar" @chooseavatar="onChooseAvatar">
          <image class="avatar" :src="userAvatar ? userAvatar : defaultAvatar"></image>
        </button>
        <view class="nickName flex center-v">
          <text>昵称</text>
          <input type="nickname" class="weui-input" maxlength="8" v-model="userNickname" placeholder="请输入昵称"/>
        </view>
			</view>
      <view class="sub-box flex center">
        <bg-view>
          <button type="default" @tap="submit">提交信息</button>
        </bg-view>
      </view>
		</view>
    <okingtz-cropper ref="cropper" :image="beforClipSrc" @uploadSuccess="uploadSuccess"></okingtz-cropper>
	</view>
</template>

<script>
	// 李亚威   是否授权检查
	export default {
    data() {
      return {
        userNickname:'',
        defaultAvatar:'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0',
        userAvatar:'',
        beforClipSrc:''
      }
    },
		methods: {
      onChooseAvatar(e) {
        console.log(e.detail.avatarUrl);
        this.beforClipSrc = e.detail.avatarUrl
        this.$refs.cropper.show = true
        // this.userAvatar = e.detail.avatarUrl
        // wx.cropImage({
        //   src: e.detail.avatarUrl, // 图片路径
        //   cropScale: '1:1', // 裁剪比例
        //   success: res => {
        //     console.log(wx.env.USER_DATA_PATH);
        //     console.log(res.tempFilePath)
        //     this.userAvatar = res.tempFilePath
        //   }
        // })
      },
      // 裁剪完成续处理
      uploadSuccess(e) {
        console.log(e);
        this.userAvatar = e
      },
      submit() {
        // step1：上传头像


        // step2：提交上传后的地址到后端(不填头像省略)
        let params = {
          avatarUrl: this.userAvatar ? this.userAvatar : this.defaultAvatar,
          city: "",
          country: "",
          gender: 0,
          language: "zh_CN",
          nickName: this.userNickname || '微信用户',
          province: ""
        }
        console.table(params)
        // step3：调整本地授权标识，后续不再弹出
        // dispatch('user/updateUserInfo', userInfo).then(()=>{
        // 	resolve(data);
        // });
      }
		}
	}
</script>

<style lang="scss">
	.auth-pages {
    .box {
      button {
      	width: 144.92rpx;
        height: 144.92rpx;
        margin: 0;
        padding: 0;
        image {
          width: 100%;
          height: 100%;
        }
      }
      .nickName {
        margin-top: 50.23rpx;
        width: 100%;
        height: 100.46rpx;
        box-sizing: border-box;
        padding: 0 54.34rpx;
        // line-height: 100.46rpx;
        border-top: 1px solid #F1F1F1;
        border-bottom: 1px solid #F1F1F1;
        text {
          margin-right: 72.46rpx;
          width: 20%;
        }
      }
    }
		.con {
			min-height: 90vh;
      position: relative;
      padding-top: 108.69rpx;
      box-sizing: border-box;
		}
    .sub-box {
      position: fixed;
      bottom: 10%;
      width: 100%;
      button {
        margin: 0;
        // padding: 0;
        width: 271.73rpx;
        border-radius: 54.34rpx;
      }
    }
	}
</style>
