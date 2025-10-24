/*
* @Description: 	设置自动投递页面
* @Version: 1.0.0
* 李松阳
*/
<template>
  <view class="page">
    <uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="订阅投递"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
    <view class="content">
      <view class="title">
        订阅条件
      </view>
      <view class="filter-box">
        <view class="filter-item flex">
          <view class="item-title flex">
            <view>目标职位</view>
            <view class="required-index" style="color: red">*</view>
          </view>
          <view class="item-content flex center-v" @tap="toSelectPosition">
            <view :class="[checkedPosition[0]?'filter-content':'input']">
              {{checkedPosition.length?checkedPosition.join("  "):'请选择'}}
            </view>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="filter-item flex">
          <view class="item-title flex">
            <view>工作地点</view>
            <view class="required-index" style="color: red">*</view>
          </view>
          <view class="item-content flex center-v" @tap="toSelectPlace">
            <view :class="[checkedPlace[0]?'filter-content':'input']">
              {{checkedPlace.length?checkedPlace.join("  "):'请选择'}}
            </view>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="filter-item flex">
          <view class="item-title flex">
            <view>薪酬范围</view>
            <view class="required-index" style="color: red">*</view>
          </view>
          <view class="item-content">
            <picker class="input" @change="salaryScalePickerChange" :value="checkedSalary"
                    :range="salaryArray">
              <view :class="['uni-input', checkedSalary[1]?'filter-content':'input']">
                {{checkedSalary[0]===-1?"面议":(checkedSalary.join('--')||'请选择')}}
              </view>
            </picker>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
<!--        <view class="filter-item flex">-->
<!--          <view class="item-title">所属行业</view>-->
<!--          <view class="item-content" @tap="toSelectBusiness">-->
<!--            <view :class="['input', checkedBusiness[0]?'filter-content':'']">-->
<!--              {{checkedBusiness.length?checkedBusiness.join("  "):'请选择'}}-->
<!--            </view>-->
<!--            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>-->
<!--          </view>-->
<!--        </view>-->
        <view class="filter-item flex">
          <view class="item-title"> 学历要求</view>
          <view class="item-content">
            <picker class="input" @change="degreePickerChange" :value="degree" :range="degreeArray">
              <view :class="['uni-input', degree?'filter-content':'input']">
                {{degree||'请选择'}}
              </view>
            </picker>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="filter-item flex">
          <view class="item-title"> 公司规模</view>
          <view class="item-content">
            <picker class="input" @change="companyScalePickerChange" :value="companyScale"
                    :range="companyScaleArray">
              <view :class="['uni-input', companyScale[1]?'filter-content':'input']">
                {{companyScale.length?companyScale.join('--'):'请选择'}}
              </view>
            </picker>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
      </view>
      <view class="filter-cycle-box">
        <view class="filter-item flex">
          <view class="item-title flex">
            <view>投递周期</view>
            <view style="color: red">*</view>
          </view>
          <view class="item-content flex center-v" @tap="">
            <picker class="input" @change="autoPostCycleChange" :value="postCycle" :range="autoPostCycleArray">
              <view :class="['uni-input', postCycle?'':'filter-content']">
                {{postCycle||'请选择订阅投递的投递周期'}}
              </view>
            </picker>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
        <view class="filter-item flex">
          <view class="item-title flex">
            <view>结束时间</view>
            <view style="color: red">*</view>
          </view>
          <view class="item-content flex center-v" @tap="">
            <picker class="input" startTime="" @change="autoPostEndTimeChange" :value="endTime" mode="date">
              <view :class="['uni-input', endTime?'':'filter-content']">
                {{endTime||'请选择订阅投递的结束时间'}}
              </view>
            </picker>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>
      </view>

      <view class="filter-box" style="margin: 30rpx 0 10rpx; padding: 5rpx 30rpx;">
        <view class="filter-item flex">
          <view class="item-title flex">
            <view>屏蔽企业</view>

          </view>
          <view class="item-content flex center-v" @tap="navToCompanySet">
            <!-- <view :class="[checkedPosition[0]?'filter-content':'input']">
              {{checkedPosition.length?'已选择':'请选择'}}
            </view> -->
            <view v-if="companylist.length!=0" >
              已选择
            </view>
            <view class="input" v-else>
              请选择
            </view>
            <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
          </view>
        </view>

      </view>


      <view class="subscribe-box">
        <view class="title">订阅投递，系统将根据设置的订阅条件为您自动匹配响应的职位和企业投递简历</view>
        <view v-if="refreshFlag" class="flex refresh-box">
          <button class="refresh-button" @tap="submitAutoSet">确认修改</button>
          <button class="refresh-button" @tap="cancelAutoSet">取消订阅</button>
        </view>
        <view v-else class="sub-box flex">
          <button class="subscribe-button" @tap="submitAutoSet">订阅</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import {
  mapState
} from 'vuex';
import {applet_jdBoard_cancelSubscribe, applet_jdBoard_subscribe, applet_jdBoard_subscribeInfo} from "@/api/jdboard";
import { applet_resume_List, get_my_cardInfo } from '@/api/user';
import {
		applet_enterprise_blockList
	} from '@/api/enterprise/index.js'
export default {
  data() {
    return {
      hasResume: true, //是否传入简历
      companyScale: [],// 公司的规模
      postCycle: '',//投递的周期
      checkedPosition: [],//选中的职位
      checkedPlace: [],//选中的地点
      checkedSalary: [],//选中的薪资
      checkedBusiness:[],//选中的行业
      companylist: [], //公司列表
      //salaryArray用来控制显示,picker组件需要这种形式。
      salaryArray:['面议','2千以下','2－5千','5－8千','0.8－1万','1－1.5万','1.5－2万','2－3万','3－5万','5万以上'],
      //salaryList用来控制请求参数
      salaryList: [
        [-1,-1],[0,2000],[2000,5000],[5000,8000],[8000,10000],[10000,15000],
        [15000,20000],[20000,30000], [30000,50000],[50000]
      ],
      degree: '',//学历
      degreeArray: ['请选择','专科以下', '专科', '本科','硕士','博士'],//学历的下拉可选数组
      //companyScaleArray用来控制显示,picker组件需要这种形式
      companyScaleArray: ['请选择','少于50人','50-150人','150-500人','500-1000人','1000-5000人','5000-10000人'],
      //给后台的公司规模的参数列表
      companyScaleList: [[],[0,50],[50,150],[150,500],[500,1000],[1000,5000],[5000,10000]],
      autoPostCycleArray: ['每三天', '每周'],//自动投递周期的下拉选择数组
      autoPostCycleDays: NaN,//自动投递周期的后台请求参数p
      endTime: '',//自动投递结束时间
      refreshFlag: false,//自动投递按钮的显示控制
    };
  },
  computed: {
    ...mapState({
    })

  },
  onLoad() {//获取自动投递信息
    this.getAutoSetInfo();
    const personid = uni.getStorageSync('userid')
    applet_resume_List({personid}).then( res => {
      if(!res.length) {
        this.hasResume = false
      }
    })
    //自动获取意向地
    this.loadAllData()
  },
  onShow() {
    this.getList().then(res => {
      this.companylist = res
    })
  },
  onReady(){

  },
  mounted() {


  },
  methods: {
    //获取用户求职信息
    async get_my_cardInfo() {
    	//获取信息
      var _that = this
    	await get_my_cardInfo().then((res1) => {
          if (  res1.myCardInfo.initialWorkPlace && ( _that.checkedPlace.length == 0 ) )
          {
          _that.checkedPlace.push(res1.myCardInfo.initialWorkPlace)

          }
    	});
    },
    async loadAllData(){
      await this.get_my_cardInfo();
    },
    //获取是否存在屏蔽企业
    getList() {
    	return applet_enterprise_blockList().then(res => {
    		return res
    	})
    },
    //必选参数的合法性检查
    checkFilterField(){
      if(this.checkedPosition.length===0) return false;
      if(this.checkedPlace.length===0) return false;
      if(this.checkedSalary.length===0) return false;
      return this.endTime&&this.autoPostCycleDays;
    },
    // 前往屏蔽企业并监听数据更改
    navToCompanySet() {
      uni.navigateTo({
        url:`shield-page/shield-enterprises?searchKey=`,
        events:{
          refreshCompany: (e) => {
            this.confirm()
          }
        }
      })
    },
    //取消自动投递
    cancelAutoSet(){
      const self = this;
      return applet_jdBoard_cancelSubscribe()
          .then( res => {
            //取消后的显示和数据控制
            this.checkedPosition = [];
            this.checkedBusiness = [];
            this.endTime = '';
            this.degree = ''
            this.checkedSalary = [];
            this.checkedPlace = [];
            this.companyScale = [];
            this.postCycle = '';
            uni.showToast({
              title: '取消成功',
              icon: "none",
              success(){
                setTimeout(self.back,1000);
              }
            })
          }).catch( error =>
              uni.showToast({
                    title:'取消失败',
                    icon: 'none',
                  }
              ))
    },
    //获取自动投递信息
    getAutoSetInfo(){
      return applet_jdBoard_subscribeInfo({
        subscribeType: 1
      }).then( res =>{
        //如果没有设置自动投递周期则说明没有设置自动投递
        if(!res.postCycle) return ;
        this.refreshFlag = true;
        //将后台保存的数据加载到页面现实中
        this.setDataToPage(res);
      }).catch(error => console.log(error))
    },
    //计算非必选条件的设置数量
    // calculateNotRequiredField(){
    //   let count = 0;
    //   if(this.checkedBusiness.length!==0) count++;
    //   if(this.degree) count++;
    //   if(this.companyScale.length!==0) count++;
    //   return count;
    // },
    //设置自动投递周期的请求参数
    setAutoPostCycleDays(index){
      switch (index){
        case '0': this.autoPostCycleDays = 3; break;
        case '1': this.autoPostCycleDays = 7;
      }
    },
    //自动投递设置的提交事件
    submitAutoSet(){
      if(!this.hasResume) {
        uni.showToast({
          title: '还未上传简历',
          icon: 'none'
        })
        return
      }
      const self = this;
      //必选参数的检查
      if(!this.checkFilterField()){
        uni.showToast({
          title: '请选择必填项*',
          icon: 'none',
        })
        return;
      }
      //向后台提交自动投递参数
      return applet_jdBoard_subscribe({
        subscribeType: 1,
        degree: this.degree,
        position: this.checkedPosition,
        workplace: this.checkedPlace,
        salary: this.checkedSalary,
        industry: this.checkedBusiness,
        scale: this.companyScale,
        postCycle: this.autoPostCycleDays,
        postEndtime: this.endTime,
      }).then(res => {
        this.toast('自动投递设置成功')
        self.sub_wx_mpMsg('redirectTo')
        .catch(()=> {
          self.back()
        })
      }).catch(res => {
       //console.log("error:",res);
      })
    },
    //页面控制回显，将传入的数据添加进页面状态中
    setDataToPage(res){
      const { degree, industry, position, postCycle, postEndtime, salary, scale, workplace} = res;
      this.degree = degree;
      this.checkedPosition = position;
      this.checkedBusiness = industry;
      this.endTime = postEndtime?postEndtime.slice(0,10):'';
      this.checkedSalary = salary;
      this.checkedPlace = workplace;
      this.companyScale = scale;
      this.transformPostCycle(postCycle);
    },
    //根据自动投递周期的交互数据设置相应的请求参数
    transformPostCycle(postCycle){
      this.autoPostCycleDays = postCycle;
      switch (postCycle){
        case 3: this.postCycle = this.autoPostCycleArray[0]; break;
        case 7: this.postCycle = this.autoPostCycleArray[1];
      }
    },
    //薪资下拉的选择事件
    salaryScalePickerChange(e){
      this.checkedSalary = this.salaryList[e.target.value];
    },
    //自动投递周期下拉的选择事件
    autoPostCycleChange(e){
      this.postCycle = this.autoPostCycleArray[e.target.value];
      this.setAutoPostCycleDays(e.target.value);
    },
    //自动投递结束下拉的选择事件
    autoPostEndTimeChange(e){
      this.endTime = e.target.value;
    },
    //学历下拉的选择事件
    degreePickerChange(e) {
      // //选填只能选两项，如果选择已有两项且当前项没有备选才能触发相应的选择设置
      // if(this.calculateNotRequiredField()===2&&!this.degree){
      //   uni.showToast({
      //     title:'搜索条件最多选5项（3必选+2选填）',
      //     icon:'none',
      //   })
      //   return ;
      // }
      this.degree = e.target.value==='0'?'':this.degreeArray[e.target.value];
    },
    //公司下拉选择事件
    companyScalePickerChange(e){
      // //选填只能选两项，如果选择已有两项且当前项没有备选才能触发相应的选择设置
      // if(this.calculateNotRequiredField()===2&&!this.companyScale.length){
      //   uni.showToast({
      //     title:'搜索条件最多选5项（3必选+2选填）',
      //     icon:'none',
      //   })
      //   return ;
      // }
      this.companyScale = this.companyScaleList[e.target.value];
    },
    //职位选择事件
    toSelectPosition(){
      const self = this;
      const call = (selectPosition)=>{
        self.checkedPosition = selectPosition.map(item => item.name);
      }
      //跳转到职业选择组件
      uni.navigateTo({
        url: '../util_pages/posts',
        events: {
          postPostsData(res){
            call(res.data);
          },
        }
      })
    },
    //地点选择事件
    toSelectPlace(){
      const self = this;
      const call = (placeData)=>{
        self.checkedPlace = placeData.map(item=> item.name);
      }
      //跳转到地点选择组件
      uni.navigateTo({
        url: '../util_pages/place_list?multi=true',
        events: {
          postPlaceData(res){
            call(res.data);
          },
        }
      })
    },
    //行业选择事件
    toSelectBusiness(){
      //选填只能选两项，如果选择已有两项且当前项没有备选才能触发相应的选择设置
      if(this.calculateNotRequiredField()===2&&!this.checkedBusiness.length){
        uni.showToast({
          title:'搜索条件最多选5项（3必选+2选填）',
          icon:'none',
        })
        return ;
      }
      const self = this;
      //传递给选择组件的回调函数
      const call = (businessData)=>{
        self.checkedBusiness = businessData.map(item => item.value);
      }
      //跳转选择组件
      uni.navigateTo({
        url: '../util_pages/business?zero=true',
        events: {
          postBusinessData(res){
            call(res.data);
          },
        }
      })
    },
  },
};
</script>

<style lang="scss">
.page{
  height: 100vh;
  .title{
    padding: 0 30rpx;
    font-size: 16px;
    font-weight: bold;
  }
  .content{
    padding: 30rpx;
    height: 100%;
    background: #E9E9E9;
    .filter-box{
      padding: 30rpx;
      background-color: #fff;
      margin: 30rpx 0 30rpx;
      border-radius: 15rpx;
      .filter-item{
        margin: 30rpx 0rpx;
        justify-content: space-between;
        .item-title{
          font-size: 16px;
          line-height: 52rpx;
          width: 240rpx;
          margin-right: 30rpx;
          .required-index{
            color: red;
          }
        }
        .item-content{
          display: flex;
          justify-content: space-between;
          width: 100%;
          .input{
            width: 100%;
            font-size: 16px;
            line-height: 52rpx;
            color: grey;
          }
          .filter-content{
            font-size: 16px;
            color: #000;
          }
        }
      }
    }
    .filter-cycle-box{
      border-radius: 15rpx;
      background-color: #FFFFFF;
      height: 200rpx;
      padding: 30rpx;
      .filter-item{
        margin-top: 30rpx;
        justify-content: space-between;
        border-bottom: #E9E9E9 2rpx solid;
        .item-title{
          font-size: 15px;
          line-height: 52rpx;
          width: 240rpx;
          margin-right: 30rpx;
          .required-index{
            color: red;
          }
        }
        .item-content{
          display: flex;
          justify-content: space-between;
          width: 100%;
          .filter-content{
            color: grey;
          }
          .input{
            width: 100%;
            font-size: 16px;
            line-height: 52rpx;
            color: black;
          }
        }
      }
    }
    .subscribe-box{
      padding: 30rpx;
      height: 200rpx;
      text-align: center;
      .title{
        font-size: 14px;
        font-weight: normal;
        color: grey;
      }
      .refresh-box{
        margin-top: 20rpx;
        .refresh-button{
          line-height: 66rpx;
          width: 240rpx;
          height: 66rpx;
          font-size: 16px;
          background-color: #034462;
          color: #FFFFFF;
        }
      }
      .sub-box{
        margin-top: 20rpx;
        .subscribe-button{
          line-height: 66rpx;
          width: 240rpx;
          height: 66rpx;
          font-size: 16px;
          background-color: #034462;
          color: #FFFFFF;
        }
      }
    }
  }

}
</style>
