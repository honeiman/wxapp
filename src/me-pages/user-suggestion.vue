/*
* @Description: 	用户反馈页面
* @Version: 1.0.0
* 李松阳
*/
<template>
  <view>
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="意见反馈"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
    <view class="feedback-content">
      <view class="card flex between">
        <view class="flex center-v">
          <text class="label">反馈类型</text>
        </view>
        <view class="type flex center-v">
          <picker @change="typeChange" :range="sugTypeList" range-key="name">
            <text :class="[typeName?'checked':'', 'value']">{{typeName ? typeName  : "请选择" }}</text>
            <uni-icons type="arrowright" color="#9b9b9b" size="18" style="position: absolute;right: 0;"></uni-icons>
          </picker>
        </view>
      </view>
      <view class="card flex between">
        <view class="flex center-v">
          <text class="label">联系方式</text>
        </view>
        <view class="type flex center-v">
            <input class="value checked" v-model="userNumber" placeholder="输入手机号便于联系（非必填）" placeholder-class="placeholder" />
        </view>
      </view>
      <view class="description flex between">
        <view class="title flex center-v">
          <text class="label">反馈描述</text>
        </view>
        <view class="type flex center-v">
          <textarea class="description-content" auto-height v-model="description" type="text" placeholder="请输入反馈描述" maxlength="300" placeholder-class="placeholder"/>
        </view>
      </view>
    </view>
    <view class="upload-title">上传图片</view>
    <view>
      <view class="upload-content">
        <view @tap="uploadImg" class="upload-button">
          <image  class="upload-button-tap" src="https://qiniu.chinardr.net/zengjiatupian.png"></image>
        </view>
        <view v-for="(item, index) in imgList" :src="item" :key="index" class="imgItem" @longpress="deleteImg(index)" @tap="preview(index)">
          <img :src="item" class="imgItem-img">
        </view>
      </view>
    </view>
    <view class="feedback-submit">
      <button class="feedback-button" @tap="submit">提交反馈</button>
    </view>
  </view>
</template>

<script>
import {applet_pplParameter_list, applet_upload} from "@/api/common";
import {baseURL} from "@/utils/const";
import {applet_feedback_add} from "@/api/user";

export default {
  data() {
    return {
      userNumber: '',//用户的手机号
      picList: [],//图片列表
      sugTypeList:[],//用户反馈的类型
      currentTypeIndex: undefined,//当前选择反馈类型下标
      imgList: [],//已上传服务器的图片列表
      typeName: '',//反馈类型的名称
      typeId: '',//反馈类型的名称
      description: ''//反馈描述
    }
  },
  methods: {
    //反馈类型的切换事件
    typeChange(e){
      this.typeName = this.sugTypeList[e.detail.value].name;
      this.typeId = this.sugTypeList[e.detail.value].id;
    },
    //反馈参数的合法性检查
    checkInfo(){
      //如果没有选择反馈类型则返回false
      if(!this.typeName){
        uni.showToast({
          title: '请选择反馈类型',
          icon: 'none',
        })
        return false;
      }
      //如果反馈描述少于六个字则返回false
      if(this.description.length<6){
        uni.showToast({
          title: '请输入六个字及以上的描述',
          icon: 'none'
        })
        return false;
      }
      //入如果手机号的格式不合法则返回false
      if(this.userNumber.length!==0&&!(/^1[3456789]\d{9}$/.test(this.userNumber))){
        uni.showToast({
          title: '请输入正确手机号',
          icon: 'none'
        })
        return false;
      }
      return true;
    },
    //拿到反馈类型列表
    getFeedbackType(){
      applet_pplParameter_list({
        type: 'feedback_type',
      }).then(res => {
        //如果列表长度大于0则改变sugTypeList
        if(res.length>0){ this.sugTypeList = res; }
      });
    },
    //删除某个选中图片
    deleteImg(index){
      this.imgList.splice(index,1);
    },
    //预览图片
    preview(index){
      uni.previewImage({
        urls: [this.imgList[index]]
      })
    },
    //反馈提交事件
    submit(){
      const userId = uni.getStorageSync('userid');
      //先上传已选取的图片
      new Promise((resolve, reject)=>{
        if(this.upLoadPic()){
          resolve(true);
        }else {
          reject();
        }
      }).then(flag => {
        //上传后检查参数合法性，通过后向后台添加反馈数据
        if(flag&&this.checkInfo()){
          applet_feedback_add({
            userid: userId,
            reportType: {id: this.typeId, name:this.typeName},
            contactPhone: this.userNumber,
            reportDesc: this.description,
            reportPics: this.picList,
          }).then(res=>{
            uni.showToast({
              title: '提交成功',
              success() {
                //2秒钟后跳转至我的主页
                setTimeout(function() {
                uni.switchTab({url: '/tabBar/me/index'})
                }, 2000);
              }
            });
          }).catch(res=>{
            uni.showToast({
              title: '提交失败',
              icon: 'none',
            })
          })
        }
      }).catch(error => console.log(error));
    },
    //上传选中的图片
    upLoadPic(){
      const self = this;
      const token = uni.getStorageSync('token');
      //遍历已经选中的图片
      for(let i =0; i<this.imgList.length;i++){
        //上传图片
        uni.uploadFile({
          url: `${baseURL}applet/upload/upload`,
          filePath: self.imgList[i],
          name: 'file',
          fileType: 'image',
          formData: {
            type: 'other',
          },
          header: {token},
          success: function (e){
            //上传成功后将图片的服务器地址加入到已上传图片的列表中
            self.picList.push(JSON.parse(e.data).result.fileUrl);
          },
        })
      }
      return true;
    },
    //从本地选中图片
    uploadImg(){
      if(this.imgList.length>=9){
        uni.showToast({
          title: '最多选择9张图片',
          icon: 'none',
        })
        return;
      }
      const self = this;
      uni.chooseImage({
        count: 9-self.imgList.length,
        success: function (res){
          //选中后加入到图片列表中，判断是否大于九张图片，如果小于则提示
          self.imgList = self.imgList.concat(res.tempFilePaths);
        },
      })
    },
    //反馈类型的选择时间
    selectType(index){
      this.currentTypeIndex = index;
    }
  },
  //加载时请求反馈类型数据
  onLoad(){
    this.getFeedbackType();
  },
  updated() {

  }
}
</script>

<style lang="scss">
page {
  letter-spacing: 2rpx;
  background: #f1f1f1;
}
/deep/ .placeholder{
  line-height: 32.6rpx;
  font-size: 13px;
  color: #cfcfcf;
}
.header-line{
  font-weight: 600;
  font-size: 30rpx;
  margin: 40rpx 40rpx 20rpx 40rpx;
}
.upload-title{
  font-weight: 600;
  font-size: 30rpx;
  margin: 40rpx 40rpx 20rpx 60rpx;
}
.upload-content{
  display: grid;
  margin: 20rpx 60rpx;
  grid-template-rows: repeat(4,120rpx);
  grid-template-columns: repeat(4,120rpx);
  grid-column-gap: 40rpx;
  grid-row-gap: 20rpx;
  .upload-button{
    height: 120rpx;
    width: 120rpx;
    .upload-button-tap{
      height: 120rpx;
      width: 120rpx;
    }
  }
  .imgItem{
    height: 120rpx;
    width: 120rpx;
    .imgItem-img {
      height: 120rpx;
      width: 120rpx;
    }
  }
}
.feedback-submit{
  position: fixed;
  bottom: 40rpx;
  margin: 0rpx 200rpx;
  width: -webkit-fill-available;
  .feedback-button{
    border-radius: 50rpx;
    align-content: center;
    background-color: rgba(3,68,98,1);
    color: white;
  }
}
.feedback-content{
  padding: 36.23rpx 36.23rpx;
  background: #ffffff;
  border-radius: 10rpx;
  margin: 43.47rpx 28.98rpx;
  box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
  .description{
    padding: 10rpx 0rpx;
    align-items: center;
    justify-content: space-between;
    border-bottom: solid 1px #ececec;
    text{
      line-height: 32.6rpx;
      font-size: 13px;
      text-align: left;
    }
    .label{
    }
    .title{
      padding: 100rpx 0rpx;
    }
    .type{
      align-items: center;
      .description-content{
        padding-left: 2rpx;
        width: 50vw;
        line-height: 32.6rpx;
        font-size: 13px;
        text-align: left;
      }
    }
  }
  .card{
    picker{
      padding-bottom: 8rpx;
      position: relative;
    }
    text,input {
      line-height: 32.6rpx;
      font-size: 13px;
      text-align: left;
    }
    .value {
      color: #cfcfcf;
      display: inline-block;
      width: 50vw;
      &.checked {
        color: #333333;
      }
    }
    .label {
      color: #000000;
    }
    border-bottom: solid 1px #ececec;
    height: 83.33rpx;
  }
}
</style>




