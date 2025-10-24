/*
* @Description: 相册上传页面
* @Version: 1.0.0
* LYW
*/
<template>
  <view class="upload-page">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="上传照片" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <view class="upload-form">
      <view class="form-con">
        <view class="flex card between">
          <view class="label">
            选择图片
            <text class="Required">*</text>
          </view>
          <view class="select-desc">
            最多可以上传9张
          </view>
        </view>
        <view class="uploadImgBox" style="margin-top: 27.17rpx;">
          <view class="smallImgBox">
            <block v-for="(item,idx) in imageArr" :key="idx">
              <view class="logoinfo">
                <image class='logoinfo' mode="aspectFill" :src="item" @tap="previewImg(idx)" @longpress="deleteImg(idx)"
                  name="headimage"></image>
                <i class='del iconfont icon-qingchu' @tap="deleteImg(idx)"></i>
              </view>
            </block>
            <image @tap='chooseMedia' class='moreImg' v-if="imageArr.length<9"
              src="https://qiniu.chinardr.net/zengjiatupian.png"></image>
          </view>
        </view>
      </view>
      <view class="form-con">
        <view class="flex card">
          <!-- 图片类型 -->
          <view class="label">
            <text class="videoType"> 图片类型 </text>
            <text class="Required">*</text>
          </view>
          <view class="info">
            <!-- 求职状态选择器 -->
            <picker @change="imgTypeChange" :value="imgTypeIdx" :range="imgTypeList">
              <view class="flex right center-v check-box">
                <text :class="[albumDesc ? 'checked' : '', 'value']">
                  {{albumDesc ? albumDesc : "请选择"}}
                </text>
                <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
              </view>
            </picker>
          </view>
        </view>
        <view class="submit-box">
          <bg-view>
            <button @tap="submit" type="default">{{'确认上传'}}</button>
          </bg-view>
        </view>
      </view>
      <view class="tips">
        tips：后续可在“企业名片管理-企业相册管理”或“企业主页-图文介绍-查看全部”查看并管理已上传的图片
      </view>
    </view>
  </view>
</template>

<script>
  import {
    mapState
  } from "vuex";
  import {
    baseURL
  } from '@/utils/const.js';
  import {
    enterprise_album_create
  } from "@/api/enterprise"
  import qiniuUploader from "@/utils/qiniuUploader";
  import dayjs from 'dayjs';

  export default {
    data() {
      return {
        // 企业id
        enterpriseId:'',
        // 图片列表
        imageArr: [],
        // 描述列表
        imgTypeList: ['公司照片','工作环境','日常分享','活动照片'],
        // 图片描述
        albumDesc:'',
        // 默认类型
        imgTypeIdx:0,
        // 预览图idx
        current: 0,
      };
    },
    computed: {
      ...mapState({})
    },
    onLoad(e) {
      if(e && e.enterpriseId) {
        this.enterpriseId = e.enterpriseId
      }
      this.initQiniu()
    },
    methods: {
      // 选择图片描述/类型
      imgTypeChange(e) {
        this.imgTypeIdx = e.detail.value
        this.albumDesc = this.imgTypeList[this.imgTypeIdx]
      },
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
        let list = await qiniuUploader.upfile(event, 'photoalbum')
        return list
      },
      // 选择目标文件
      chooseMedia() {
        uni.chooseImage({
          count: 9 - this.imageArr.length,
          success: (e) => {
            //console.log(e.tempFilePaths)
            this.imageArr.push(...e.tempFilePaths)
          }
        })
      },
      // 删除已选图片或者视频
      deleteImg(idx, type) {
        this.imageArr.splice(idx, 1)
      },
      // 图片预览
      previewImg(id) {
        uni.previewImage({
          urls: this.imageArr,
          current: id
        })
      },
      // 提交上传
      async submit() {
        // 检查参数合法性
        if (!this.imageArr.length) {
          this.toast('请选择照片后上传！')
          return
        }
        if(!this.albumDesc) {
          this.toast('请选择照片类型后上传！')
          return
        }
        let upList = this.imageArr
        this.upload(upList).then(res => {
            let remoteUrlList = res.map(item => {
              return item.fileURL
            })
            let params = {
              albumEnterpriseId:this.enterpriseId,
              albumUrl:remoteUrlList,
              albumDesc:this.albumDesc,
              albumCover:remoteUrlList[0],
              location:''
            }
            return enterprise_album_create(params).then(result => {
              if (result) {
                this.toast('上传成功')
                // const eventChannel = this.getOpenerEventChannel()
                // 刷新主页精选列表
                uni.$emit('refreshFeature');
                // 刷新相册列表
                const channel = this.getOpenerEventChannel()
                channel.emit('refreshAlbums')
                uni.navigateBack({
                  delta: 1
                });
              }
            })
          })
          .catch(err => {
            console.log(err)
          })
      }
    }
  };
</script>

<style lang="scss">
  .Required {
    margin-left: 9.05rpx;
    color: red;
    padding-top: 7.24rpx;
  }

  .upload-page {
    min-height: 100vh;
    background: #f1f1f1;

    .city {
      margin-top: 20px;
      height: 24px;

      .rdr {
        font-size: 14px;
      }

      font-size: 12px;
    }

    .upload-form {
      padding: 0 28.98rpx;

      .form-con {
        width: 693.84rpx;
        height: auto;
        margin-top: 45.28rpx;
        box-sizing: border-box;
        padding: 36.23rpx 50.72rpx 36.23rpx;
        border-radius: 9.05rpx;
        background-color: #ffffff;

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
        }

        .video-box {
          margin-top: 36.23rpx;
          position: relative;

          .video-obj {
            width: 100%;
            height: 225px;
          }
        }

        .card {
          padding: 15px 0;
          border-bottom: 1px solid #ececec;

          .select-desc {
            font-size: 12px;
            color: #707070;
          }
        }

        .label {
          position: relative;

          .videoType {
            width: 136rpx;
          }

          view {
            &:first-child {
              display: flex;
              justify-content: space-between;
              width: 136rpx;
            }
          }

          width: 210rpx;
          font-size: 17px;
          line-height: 18px;
          font-weight: bold;
          color: #4a4a4a;
        }

        .permName {
          font-size: 13px;
          color: #707070;
        }

        .info {
          width: 391.3rpx;

          textarea {
            width: 100%;
            line-height: 18px;
            font-size: 13px;
          }

          input {
            font-size: 13px;
            width: inherit;
          }

          .value {
            font-size: 13px;
            height: 18px;
            line-height: 18px;
            color: #cfcfcf;

            &.checked {
              color: #000;
            }
          }
        }
      }

      .tips {
        font-size: 12px;
        color: #707070;
        margin-top: 54.34rpx;
        line-height: 36.23rpx;
      }

      .submit-box {
        width: 326.08rpx;
        margin: 83.33rpx auto 0;
        border-radius: 36.23rpx;
        overflow: hidden;

        button {
          line-height: 72.46rpx;
          font-size: 16px;
        }
      }
    }
  }
</style>
