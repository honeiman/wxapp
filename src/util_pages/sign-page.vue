<!-- 签到页面 -->
<template>
	<view>
<uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" title="签到"  @clickLeft="goBack()"
      color="#ffffff" :border="false" :status-bar="true" />
      <!-- 课程封面 -->
      <view class="course_img">
        <image class="_img" show-menu-by-longpress mode="widthFix" :src="activity.posterCover"></image>
      </view>

      <view class="max_box">
       <view class="course_introduce">
       {{activity.courseName}}
       </view>

       <view style="display: flex;flex-direction: column;">
         <view class="particulars_item flex">
           <image class="_inco" src="https://qiniu.chinardr.net/photoalbum_63004e806e37904cf6c3514f_202212151242300.png" mode=""></image>
           <text
             class="mr-10">{{ activity.beginDate | formatTime('YYYY年MM月DD日 HH:mm')}}-{{activity.endDate | formatTime('YYYY年MM月DD日 HH:mm')}}</text>
         </view>
         <view class="particulars_item flex">
           <image class="_inco" src="https://qiniu.chinardr.net/photoalbum_63004e806e37904cf6c3514f_202212151246231.png" mode=""></image>
           <text class="mr-10">{{activity.classAddress}}</text>
         </view>
       </view>
       <view class="sign_box">
          <image class="sign_img" :src="istrue?'https://qiniu.chinardr.net/photoalbum_63004e806e37904cf6c3514f_202212231514170.png':'https://qiniu.chinardr.net/photoalbum_63004e806e37904cf6c3514f_202212231514171.png'"></image>
         <view style="font-size:54rpx;color: #187B2B;font-weight: 600;margin-bottom: 20rpx;":class="istrue?'':'sign_text'">{{istrue?'签到成功':'签到失败'}}</view>
         <view style="color: #999;">时间：{{nowdate| formatTime('YYYY年MM月DD日 HH:mm')}}</view>
         <view style="color: #999; margin-top: 10rpx;">{{copywriting}}</view>
       </view>
      </view>

	</view>
</template>

<script>
   import {get_LessonInfo,get_sign} from '../api/common/index.js'
	export default {
		data() {
			return {
      lessonId:'',//课程id
      activity:{},//详情
      istrue:true,//判断成功或者失败
      nowdate:'',//时间
      copywriting:'',//失败文案
      key:1
			}
		},
    onLoad(e) {

    let nowDate = new Date();
    this.nowdate=nowDate
    this.lessonId=e.lessonId
     //获取课程详情信息
     get_LessonInfo({
       lessonId:this.lessonId
     }).then(res=>{
       this.activity=res
     })

    //签到接口
     get_sign({
        lessonId:this.lessonId
     }).then(res=>{
        this.istrue=true
     }).catch(err=>{
       console.log(err,'123456');
       console.log(err.msg);
        this.istrue=false
        this.copywriting=err.msg
          // console.log( this.copywriting);
       uni.showToast({
       	title: err.msg,
       	icon: 'none',
       	duration: 2000
       })
     })
    },
    methods:{
      //返回到活动详情页
    goBack(){
        uni.navigateBack({
          fail:()=>{
            uni.redirectTo({
               url:'./apply-page?id='+this.lessonId
            })
          }
        })
      }
    }
	}
</script>

<style lang="scss" scoped>
.course_img {
    // height: 460rpx;
    width: 100%;
    ._img{
      width: 100%;
      height: 100%;
    }
  }

  .max_box{
    padding: 0 30rpx;
    // min-height: 100vh;

    .course_introduce {
      color: #666666;
      font-size: 43rpx;
     margin: 30rpx 0;
    }

    .particulars_item {
      color: #999;
      height: 80rpx;
      border-top: 2rpx solid #CCCCCC;

      .mr-10 {
        margin-left: 10rpx;
        font-size: 30rpx;
      }

      ._inco {
            height: 13.8px;
            width: 13px;
      }
    }
    .flex {
      display: flex;
      align-items: center;
    }

    .sign_box{
      width: 100%;
      height: 500rpx;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      .sign_img{
      width: 20vw;
      height: 20vw;
      margin-bottom: 20rpx;
      }
      .sign_text{
        color: #FD1918 !important;
      }
    }

  }

</style>
