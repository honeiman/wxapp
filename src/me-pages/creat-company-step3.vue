<template>
  <view>
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="对公打款信息" @clickLeft="reback"
      color="#ffffff" :border="false" :status-bar="true" />
    <view class="mainInfo">
      <view class="title">
        请使用贵司对公账号小额打款进行资质认证（￥0.1元）。
      </view>
      <view class="info">
        <view class="companyName label">
          公司名称：
          <view>
            上海零碳在线投资股份有限公司
          </view>
        </view>
        <view class="bankInfo label">
          开户银行：
          <view class="bank">
            交通银行上海新昌路支行
          </view>
          银行账号：
          <view class="account">
            310066412018010047239
          </view>
        </view>
        <view class="phoneInfo label">
          如有疑问请联系：蒋老师
          <view>
            手机：18916759591（微信同号）
          </view>
        </view>
      </view>
      <view class="upload-content">
        上传打款凭证：
        <view class="picView">
          <image @tap='chooseMedia' v-if="!accountPic.length" class='moreImg'
            src="https://qiniu.chinardr.net/zengjiatupian.png"></image>
          <image :src="accountPic" class="moreImg" v-else mode="aspectFill"></image>
          <i class='icon iconfont icon-qingchu' v-if="accountPic.length && !subStatus" @tap="delImg"></i>
        </view>
        <bg-view>
          <button type="default" @tap="submit" :disabled="subStatus">我已汇款</button>
        </bg-view>
      </view>
    </view>
  </view>
</template>

<script>
  import qiniuUploader from "@/utils/qiniuUploader";
  import dayjs from 'dayjs';
  import {
    baseURL
  } from '@/utils/const.js';
  import {
    get_enterprise_payCert,
    save_enterprise_payCert
  } from '@/api/enterprise'
  export default {
    data() {
      return {
        // 打款凭证
        accountPic: '',
        // 是否是提交待审核状态
        subStatus: false,
        // 企业id
        enterpriseId:''
      };
    },
    methods: {
      //初始化七牛云上传接口
      initQiniu() {
        qiniuUploader.getQiniuToken(function(uptoken) {
          let options = {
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
      // 选择目标文件
      async chooseMedia() {
        uni.chooseImage({
          count: 1,
          success: (e) => {
            uni.showLoading({
              mask:true,
              title:'上传中...'
            })
            // console.log(e.tempFilePaths)
            let userid = uni.getStorageSync('userid');
            let _uploadFileNameKey = "enter_" + userid + "_" + dayjs().format('YYYYMMDDHHmmss');
            let suffix = e.tempFilePaths[0].split('.')[1]
            this.accountPic = qiniuUploader.upload(
              e.tempFilePaths[0],
              (res) => {
               //console.log(res);
                this.accountPic = res.fileURL
                uni.hideLoading()
              },
              (err) => {
               //console.log(err);
                uni.hideLoading()
              }, {
                key: _uploadFileNameKey + '.' + (suffix || 'jpg')
              }
            )
          }
        })
      },
      // 清除图片数据
      delImg() {
        this.accountPic = ''
      },
      // 获取打款信息
      getPayCert() {
        let params = {
          enterpriseId:this.enterpriseId,
        }
        return get_enterprise_payCert(params).then(res=> {
          if(!res.isEnterpriseCerted && res.payCertPath.length) {
            this.accountPic = res.payCertPath
          }
        })
      },
      // 返回主页，防止重复提交
      reback() {
        uni.switchTab({
        	url:'/tabBar/me/index'
        })
      },
      // 提交打款信息
      submit() {
        if(!this.accountPic.length) {
          this.toast('请提交打款凭证后重试')
          return
        }
        if(!this.enterpriseId) {
          this.toast('参数验证失败，请重试')
          return
        }
        let params = {
          enterpriseId: this.enterpriseId,
          payCertPath: this.accountPic
        }
        return save_enterprise_payCert(params).then(res=> {
          this.subStatus = true
          uni.showModal({
            showCancel: false,
            content: '上传成功，我们将尽快审核',
            success: (res) => {
              if (res.confirm) {
                uni.requestSubscribeMessage({
                  tmplIds: ['iEzDC30vjjvFLMHiHsEsd7LSNfyu0BD3JNTFcMaavfo'],
                  success(res) {
                    //console.log("success:"+res);
                  },
                  fail(res) {
                    //console.log("fail:"+res);
                  },
                  complete(res) {
                    uni.switchTab({
                    	url:'/tabBar/me/index'
                    })
                  }
                })
              }
            }
          })
        })
        .catch(err => {
         //console.log(err);
        })
      }
    },
    onLoad(opt) {
      this.initQiniu()
      if(opt && opt.enterpriseId) {
        this.enterpriseId = opt.enterpriseId
      }
      this.getPayCert()
    }
  }
</script>

<style lang="scss">
  .mainInfo {
    box-sizing: border-box;
    padding: 55.17rpx;

    .title {
      font-weight: bold;
    }

    .info {
      .label {
        margin-top: 27.17rpx;

        view {
          line-height: 72.46rpx;
        }

        .bank {
          margin-bottom: 18.11rpx;
        }
      }
    }

    .upload-content {
      margin-top: 27.17rpx;

      .picView {
        margin: 36.23rpx 0;
        width: 380.78rpx;
        position: relative;

        .icon {
          position: absolute;
          right: -15.68rpx;
          top: -15.68rpx;
          font-size: 36.23rpx;
        }

        .moreImg {
          width: 380.78rpx;
          height: 380.78rpx;
        }
      }
    }

  }
</style>
