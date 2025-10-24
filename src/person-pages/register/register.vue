/*
* @Description: 考研落地报名页
* @Version: 1.0.0
* QWJ
*/
<template>
  <view class="register">
    <uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft"
                 @clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
    <image src='https://qiniu.chinardr.net/602fa314f08eca5187c8efd8_20210926141337.png' class="register-image"/>
    <view class="register-title">立即报名</view>
    <view class="register-info">
      <view class="register-info-title">请填写报名信息</view>
      <view class="register-info-subject">
        <view class="subject-left">
          <view class="subject-left-item">线上100元/门</view>
          <view class="subject-left-item">线下300元/门</view>
        </view>
        <view class="subject-right">
          <checkbox-group @change="selectSubject">
            <label>
              <view  class="subject-checkbox">政治<checkbox value="政治-线上" :checked="subjectChecked1" class="check-box"/></view>
            </label>
            <label>
              <view  class="subject-checkbox">英语<checkbox value="英语-线上" :checked="subjectChecked2" class="check-box"/></view>
            </label>
            <label>
              <view  class="subject-checkbox">数学<checkbox value="数学-线上" :checked="subjectChecked3" class="check-box"/></view>
            </label>
            <label>
              <view  class="subject-checkbox">政治<checkbox value="政治-线下" :checked="subjectChecked4" class="check-box"/></view>
            </label>
            <label>
              <view  class="subject-checkbox">英语<checkbox value="英语-线下" :checked="subjectChecked5" class="check-box"/></view>
            </label>
            <label>
              <view  class="subject-checkbox">数学<checkbox value="数学-线下" :checked="subjectChecked6" class="check-box"/></view>
            </label>
          </checkbox-group>
        </view>
      </view>
      <view class="register-info-person">
        <view class="person-info">
          姓&nbsp;&nbsp;&nbsp;名<span class="required">*</span>
          <input class="person-info-input" v-model="personInfo.realName"/>
        </view>
        <view class="person-info">
          手机号<span class="required">*</span>
          <input class="person-info-input" v-model="personInfo.phoneNumber"/>
        </view>
        <view class="person-info">
          微 信 号
          <input class="person-info-input" v-model="personInfo.wechatNumber"/>
        </view>
        <view class="person-info">
          毕业时间
          <input class="person-info-input" v-model="personInfo.graduateTime"/>
        </view>
      </view>
    </view>
    <view class="line"></view>
    <view class="register-type">
      <view class="register-type-title">选择报考类型<span class="required">*</span></view>
      <view class="type-select">
        <checkbox-group @change="selectType">
          <label>
            <view  class="subject-checkbox1">全日制&nbsp;&nbsp;<checkbox value="全日制" :disabled="typeSelect1" :checked="universityChecked1" class="check-box"/></view>
          </label>
          <label>
            <view  class="subject-checkbox1">非全日制&nbsp;&nbsp;<checkbox value="非全日制" :disabled="typeSelect2" :checked="universityChecked2" class="check-box"/></view>
          </label>
        </checkbox-group>
      </view>
      <view class="register-type-info">
        <view class="person-info">
          报考院校
          <input class="person-info-input" v-model="personInfo.university"/>
        </view>
        <view class="person-info">
          报考专业
          <input class="person-info-input" v-model="personInfo.major"/>
        </view>
        <view class="person-info">
          推荐人姓名
          <input class="person-info-input" v-model="personInfo.referrer"/>
          <view class="no-referrer">(没有推荐人请填写无)</view>
        </view>
        <view class="person-info">
          推荐人手机号
          <input class="person-info-input" v-model="personInfo.referrerPhoneNumber"/>
        </view>
      </view>
    </view>
    <view class="register-submit" @tap="submit" :style="{backgroundColor:btnColor()}">{{btnText()}}</view>
    <view class="register-tip"><view class="required">*&nbsp;&nbsp;如需修改报名信息,请修改后重新提交,覆盖原报名信息。</br>如果您之前有重复订单,请走线下退费流程。</view></view>
    <image src='https://qiniu.chinardr.net/60d2a591cc989628f8bbe8b9_20210823121724.png' class="register-image-teacher" v-if="ifSubmit"/>
    <image src='https://qiniu.chinardr.net/602fa314f08eca5187c8efd8_20210926144640.png' class="register-image-bottom"/>
  </view>
</template>

<script>
import {applet_master_submitEnrollInfo,applet_master_getEnrollInfo} from "@/api/master/index.js";
import pay from '@/utils/pay.js'
export default{
  data(){
    return{
      //科目勾选状态
      subjectChecked1:false,
      subjectChecked2:false,
      subjectChecked3:false,
      subjectChecked4:false,
      subjectChecked5:false,
      subjectChecked6:false,
      //院校类型勾选状态
      universityChecked1:false,
      universityChecked2:false,
      //学校类型单选框禁用状态（复选框模拟单选框）
      typeSelect1:false,
      typeSelect2:false,
      //报名课程信息
      course:[],
      //报名人信息
      personInfo:{
        realName:'',
        phoneNumber:'',
        wechatNumber:'',
        graduateTime:'',
        enrollType:'',
        university:'',
        major:'',
        referrer:'',
        referrerPhoneNumber:'',
      },
      ifSubmit:false, //是否显示人大人联系方式
      oldDate:{}, //之前提交的数据
      ifChange:false, //控制提交按钮状态
      ifPersonInfoChange:false,  //个人信息是否已经改变
      ifCourseChange:false, //可选课程是否已经改变
      courseArr:[],  //已提交选择课程对应的数组
      subjectMap:new Map([['政治-线上','1'],['英语-线上','2'],['数学-线上','3'],
        ['政治-线下','4'],['英语-线下','5'],['数学-线下','6']]) //科目映射类型
    }
  },
  // 分享给好友
  onShareAppMessage(res) {
    if (res.from === 'button') { // 来自页面内分享按钮
    }
    let upid = uni.getStorageSync('userid');
    // 跳转到jump页面避免未授权用户无法查看数据
    let path = this.makeSharePath({jumpUrl:`/person-pages/register/register?upid=${upid}`, upchannel:"weixin_share" });
    return {
      title: '公益招聘平台-考研辅导报名',
      path: path,
      type: 1,
    }
  },
  onLoad(){

    //小程序直接跳转到内页需要先checktoken
    this.$store.dispatch('user/checkToken').then(result => {
      this.ifChange=false
      this.ifPersonInfoChange=false
      this.ifCourseChange=false
      applet_master_getEnrollInfo().then(res=>{
        if(res.course){
          this.oldDate=res
          this.ifSubmit=true
          this.course=res.course
          const {realName,phoneNumber,wechatNumber,graduateTime,enrollType,
            university,major,referrer,referrerPhoneNumber}=res
          this.personInfo={
            realName,
            phoneNumber,
            wechatNumber,
            graduateTime,
            enrollType,
            university,
            major,
            referrer,
            referrerPhoneNumber
          }
          this.course.map((item,index)=>{
            this[`subjectChecked${this.subjectMap.get(item)}`]=true
            this.courseArr[index]=this.subjectMap.get(item)

          })
          this.courseArr.sort((a,b)=>a-b)
          if(enrollType.indexOf('/')===-1){
            enrollType==='全日制' ? this.universityChecked1=true : this.universityChecked2=true;
          }else{
            this.universityChecked1=true
            this.universityChecked2=true;
          }

        }
      })
    });
  },
  methods:{
    onload(){

      this.courseArr=[]
      this.ifChange=false
      this.ifPersonInfoChange=false
      this.ifCourseChange=false
      applet_master_getEnrollInfo().then(res=>{
        if(res.course){
          this.oldDate=res
          this.ifSubmit=true
          this.course=res.course
          const {realName,phoneNumber,wechatNumber,graduateTime,enrollType,
            university,major,referrer,referrerPhoneNumber}=res
          this.personInfo={
            realName,
            phoneNumber,
            wechatNumber,
            graduateTime,
            enrollType,
            university,
            major,
            referrer,
            referrerPhoneNumber
          }
          this.course.map((item,index)=>{
            this[`subjectChecked${this.subjectMap.get(item)}`]=true
            this.courseArr[index]=this.subjectMap.get(item)
          })
          this.courseArr.sort((a,b)=>a-b)
          enrollType==='全日制' ? this.universityChecked1=true : this.universityChecked2=true;
        }
      })


    },
    btnColor(){
      return this.ifSubmit?(this.ifChange?'rgb(12, 63, 91)':'gray'):'rgb(12, 63, 91)'
    },
    btnText(){
      return this.ifSubmit?(this.ifChange?'本人同意退费须知规定，重新提交报名':'本人同意退费须知规定，已提交报名'):'本人同意退费须知规定，并提交报名'
    },
    //选择科目
    selectSubject(e){
      this.course=e.detail.value
    },
    //选择报名类型
    selectType(e){
      this.personInfo.enrollType=e.detail.value.join('/')
    },
    //手机号正则匹配
    phoneNumberCheck(phoneNumber){
      var reg=/^[1][3,4,5,7,8][0-9]{9}$/;
      if (!reg.test(phoneNumber)) {
        return false;
      } else {
        return true;
      }
    },
    //提交报名
    submit(){
      if(this.ifSubmit&&!this.ifChange){
        return
      }
      if(this.course.length===0||this.personInfo.enrollType.length===0||!this.personInfo.realName){
        uni.showToast({
          title: '必填项未填写完',
          duration: 2000,
          icon:'error'
        });
        return
      }
      if(this.personInfo.realName.length>5){
        uni.showToast({
          title: '姓名超出长度',
          duration: 2000,
          icon:'error'
        });
        return
      }
      if(Number(this.personInfo.referrerPhoneNumber)!==Number(this.personInfo.referrerPhoneNumber)||this.personInfo.referrerPhoneNumber===''){
        if(!this.phoneNumberCheck(Number(this.personInfo.phoneNumber))){
          uni.showToast({
            title: '手机号格式错误',
            duration: 2000,
            icon:'error'
          });
          return
        }
      }else{
        if(!this.phoneNumberCheck(Number(this.personInfo.phoneNumber))||!this.phoneNumberCheck(Number(this.personInfo.referrerPhoneNumber))){
          uni.showToast({
            title: '手机号格式错误',
            duration: 2000,
            icon:'error'
          });
          return
        }
      }

      const goods = {
        "政治-线上": "623c31b225938b47964f34c2",
        "英语-线上": "623c31fc25938b47964f34c7",
        "数学-线上": "623c320325938b47964f34c8",
        "政治-线下": "623c321b25938b47964f34c9",
        "英语-线下": "623c322425938b47964f34ca",
        "数学-线下": "623c323125938b47964f34cb",
      }

      const myPayGoods = []
      this.course.forEach(item => {
        myPayGoods.push({goodsId:goods[item], quantity:1})
      })

      pay.createOrder(myPayGoods).then(res => {
       //console.log(res)
        pay.wepay(res.orderId).then(res2 => {
          pay.checkOrder(res.orderId).then(res3 => {
            applet_master_submitEnrollInfo({
              course:this.course,
              ...this.personInfo
            }).then(
              res=>{
                this.ifSubmit=true
                uni.showToast({
                  title: '提交成功',
                  duration: 2000
                });
                this.onload()
              }
            )
          })
        })
      })
    }
  },
  watch:{
    personInfo:{
      handler(newValue,oldValue){
        for(let key in newValue){
          if(key==='enrollType'&&newValue[key].length!==this.oldDate[key].length){
            return this.ifChange=true,this.ifPersonInfoChange=true
          }
          if(key!=='enrollType'&&String(newValue[key])!==String(this.oldDate[key])){
            return this.ifChange=true,this.ifPersonInfoChange=true
          }
        }
        if(this.ifCourseChange){
          return this.ifChange=true,this.ifPersonInfoChange=false
        }
        return this.ifChange=false,this.ifPersonInfoChange=false
      },
      deep:true
    },
    course:{
      handler:function(newValue,oldValue){
        let courseArr=[]
        newValue.map((item,index)=>{
          courseArr[index]=this.subjectMap.get(item)
        })
        courseArr.sort((a,b)=>a-b)
        if(courseArr.length!==this.courseArr.length){
          return this.ifChange=true,this.ifCourseChange=true
        }else{
          if(this.courseArr.join('')!==courseArr.join('')){
            return this.ifChange=true,this.ifCourseChange=true
          }
          if(this.ifPersonInfoChange){
            return this.ifChange=true,this.ifCourseChange=false
          }
          return this.ifChange=false,this.ifCourseChange=false
        }
      },
    }
  }
}
</script>

<style scoped lang="scss">
.check-box{
  margin-left: 15rpx;
}
.line{
  background-color: #888888;
  opacity: 0.4;
  height: 2rpx;
  margin: 60rpx auto;
  width: 710rpx;
}
.register{
  .register-type-info{
    .no-referrer{
      color:#888888;
      font-size: 12px;
      position: relative;
      top: 10rpx;
    }
  }
  .person-info{
    margin-bottom:30rpx;
    position: relative;
    .person-info-input{
      position: absolute;
      right: 0;
      display: inline-block;
      width: 450rpx;
      border-radius: 10rpx;
      background-color: #fff;
    }
  }
  .required{
    padding-left: 6rpx;
    color:rgb(186, 77, 76)
  }
  .register-image{
    width: 100%;
    height: 13235rpx;
  }
  .register-image-bottom{
    width: 100%;
    height: 1896rpx;
    position: relative;
    top: 80rpx;
  }
  .register-image-teacher{
    width: 100%;
    height: 534rpx;
  }
  width: 100%;
  background-color: rgb(253, 245, 232);
  .register-title{
    position: relative;
    bottom: 20rpx;
    text-align: center;
    font-size: 28px;
    color: rgb(12, 63, 91);
    font-weight: 700;
  }
  .register-info{
    padding: 0 40rpx;
    .register-info-title{
      margin: 16rpx 0;
      font-weight: 600;
      font-size: 18px;
      color:black;
      width: 100%;
    }
    .register-info-subject{
      display: flex;
      .subject-left{
        font-size: 15px;
        width:280rpx;
        .subject-left-item{
          padding: 10rpx 0;
        }
      }
      .subject-right{
        position: relative;
        left: 30rpx;
        width:650rpx;
        .subject-checkbox{
          font-size: 14px;
          width: 136rpx;
          display: inline-block;
          padding: 10rpx;
        }
      }
    }
  }
  .register-type{
    .type-select{
      margin-bottom: 20rpx;
    }
    .register-type-title{
      bottom: 10rpx;
      position: relative;
      font-weight: 600;
      font-size: 17px;
      margin-bottom: 20rpx;
    }
    padding: 0 40rpx;
    .subject-checkbox1{
      display: inline-block;
      width: 220rpx;
    }
  }
  .register-tip{
    position: relative;
    bottom: 20rpx;
    text-align: center;
    width: 100%;
    font-size: 14px;
  }
  .register-submit{
    width:700rpx;
    height: 100rpx;
    line-height: 100rpx;
    color:#fff;
    font-size: 18px;
    font-weight: 600;
    text-align: center;
    margin: 40rpx auto;
    border-radius: 10rpx;
  }
}
</style>
