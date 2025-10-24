/*
* @Description:  人才订阅
* @Version: 1.0.4
* LYC
*/
<template>
  <view class="page">
    <uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="人才订阅"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
    <view class="content">
      <view class="title">
        订阅条件
      </view>
      <view class="filter-box">
        <view class="filter-item">
					<view class="item-container flex">
						<view class="item-title flex">
								<view>目标职位</view>
								<view class="required-index" style="color: red">*</view>
							</view>
							<view class="item-content flex center-v" @tap="toSelectPosition">
								<view class="text-ellipsis" :class="[checkedPosition[0]?'filter-content':'input']">
									{{checkedPosition.length?checkedPosition.join("  "):'请选择'}}
								</view>
								<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
							</view>
						</view>
					</view>
        <view class="filter-item">
					<view class="item-container flex">
						<view class="item-title flex">
							<view>工作地点</view>
							<view class="required-index" style="color: red">*</view>
						</view>
						<view class="item-content flex center-v" @tap="toSelectPlace">
							<view class="text-ellipsis" :class="[checkedPlace[0]?'filter-content':'input']">
								{{checkedPlace.length?checkedPlace.join("  "):'请选择'}}
							</view>
							<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
						</view>
					</view>
				</view>
        <view class="filter-item">
					<view class="item-container flex">
						<view class="item-title flex">
							<view>薪酬范围</view>
							<view class="required-index" style="color: red">*</view>
						</view>
						<view class="item-content flex center-v">
							<picker @change="salaryScalePickerChange" :value="salary"
											:range="salaryArray">
								<view class="text-ellipsis" :class="['uni-input', salary?'filter-content':'input']">
									{{salary ||'请选择'}}
								</view>
							</picker>
							<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
						</view>
					</view>
        </view>
				<view style="padding: 12rpx 20rpx 12rpx 30rpx; font-size: 12px; color: #737373;">提示: 必填项部分，3项必须全部填写</view>
      </view>
			<view class="filter-box" style="margin: 30rpx 0">
				<view class="filter-item">
					<view class="item-container flex">
						<view class="item-title">工作年限</view>
						<view class="item-content flex center-v">
							<picker @change="workingYearsChange" :value="workingYears" :range="workingYearsArray">
								<view class="text-ellipsis" :class="['uni-input', workingYears?'filter-content':'input']">
									{{workingYears||'请选择'}}
								</view>
							</picker>
							<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
						</view>
					</view>
				</view>
				<view class="filter-item">
					<view class="item-container flex">
						<view class="item-title">学历要求</view>
						<view class="item-content flex center-v">
							<picker @change="degreePickerChange" :value="degree" :range="degreeArray">
								<view class="text-ellipsis" :class="['uni-input', degree?'filter-content':'input']">
									{{degree||'请选择'}}
								</view>
							</picker>
							<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
						</view>
					</view>
				</view>
				<view class="filter-item">
					<view class="item-container flex">
						<view class="item-title">专业</view>
						<view class="item-content flex center-v">
							<!-- <view class="input text-ellipsis">请填写所学专业</view> -->
							<input v-model="major" class="text-ellipsis" placeholder="请填写所学专业" style="font-size: 14px">
						</view>
					</view>
				</view>
				<view style="padding: 12rpx 20rpx 12rpx 30rpx; font-size: 12px; color: #737373;">提示: 选填项部分，最多选2项进行填写</view>
			</view>
      <view class="filter-cycle-box">
        <view class="filter-item">
          <!-- <view class="item-container flex center-v" style="padding-bottom: 10rpx; border-bottom: 2rpx solid #E9E9E9 ;">
            <view class="item-title flex">
              <view>投递周期</view>
              <view style="color: red">*</view>
            </view>
            <view class="item-content flex center-v">
              <picker class="input" @change="autoPostCycleChange" :value="postCycle" :range="autoPostCycleArray">
                <view class="text-ellipsis" :class="['uni-input', postCycle?'filter-content':'input']">
                  {{postCycle||'请选择订阅投递的投递周期'}}
                </view>
              </picker>
              <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
            </view>
          </view> -->
					<view class="item-container flex center-v" style="margin-top: 10rpx">
						<view class="item-title flex">
							<view>结束时间</view>
							<view style="color: red">*</view>
						</view>
						<view class="item-content flex center-v">
							<picker @change="autoPostEndTimeChange" :value="endTime" mode="date">
								<view class="text-ellipsis" :class="['uni-input', endTime?'filter-content':'input']">
									{{endTime||'请选择收录简历的结束时间'}}
								</view>
							</picker>
							<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
						</view>
					</view>
				</view>
      </view>
      <view class="subscribe-box">
        <view class="subscribe-desc">每天免费用户单职位订阅10份简历,全部职位总共可订阅30份简历</view>
        <view class="subscribe-desc">每天已付费用户单职位订阅20份简历，全部职位总共可订阅60份简历</view>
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
import { applet_jdBoard_hrSubscribe, applet_jdBoard_hrCancelSubscribe,applet_jdBoard_hrSubscribeInfo } from '@/api/jdboard'

export default {
  data() {
    return {
      major: '',//所学专业
			workingYears: "",
			workingYearsArray: ['不限','在校生','应届毕业生','1年内','1-2年','2-5年','5-10年','10年以上'],//工作年限
			salary: "", //薪资要求
      postCycle: '',//投递的周期
      checkedPosition: [],//选中的职位
      checkedPlace: [],//选中的地点
      checkedSalary: [],//选中的薪资
      checkedBusiness:[],//选中的行业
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
      companyScaleList: [[],[0,50],[50,150],[150,500],[500,1000],[1000,5000],[5000,10000]],
      autoPostCycleArray: ['每三天', '每周'],//自动投递周期的下拉选择数组
      autoPostCycleDays: NaN,//自动投递周期的后台请求参数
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
  },
  methods: {
    //设置自动投递周期的请求参数
    setAutoPostCycleDays(index){
      switch (index){
        case '0': this.autoPostCycleDays = 3; break;
        case '1': this.autoPostCycleDays = 7;
      }
    },
    //自动投递周期下拉的选择事件
    autoPostCycleChange(e){
      this.postCycle = this.autoPostCycleArray[e.target.value];
      this.setAutoPostCycleDays(e.target.value);
    },
    //筛选选填项
    checkOptionalField(){
      let num = 0
      if(this.workingYears) num++
      if(this.degree) num++
      if(this.major) num++
      if(num == 3) {
        return false
      }
      return true
    },
    //必选参数的合法性检查
    checkFilterField(){
      if(
				!this.checkedPosition.length ||
				!this.checkedPlace.length ||
				!this.salary ||
				!this.endTime
			) return false;
			return true
    },
    //取消自动投递
    cancelAutoSet(){
      return applet_jdBoard_hrCancelSubscribe()
          .then( res => {
            //取消后的显示和数据控制
            this.checkedPosition = [],
            this.checkedPlace = [],
            this.checkedSalary = [],
            this.salary = "", //薪资要求
            this.workingYears = '',
            this.degree = '',
            this.autoPostCycleDays = NaN,
            this.endTime = '',
            this.postCycle = ''
            this.refreshFlag = false
            uni.showToast({
              title: '取消成功',
              icon: "none",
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
      return applet_jdBoard_hrSubscribeInfo({
      }).then( res =>{
        //如果没有设置自动投递周期则说明没有设置自动投递
        if(!res.retData.id) return
        this.refreshFlag = true;
        //将后台保存的数据加载到页面现实中
        this.setDataToPage(res.retData);
      })
    },
    //自动投递设置的提交事件
    submitAutoSet(){
      let errcode
      //必选参数的检查
      if(!this.checkFilterField()){
        uni.showToast({
          title: '请选择必填项*',
          icon: 'none',
        })
        return;
      }
      if(!this.checkOptionalField()){
        uni.showToast({
          title: '最多筛选两项',
          icon: 'none',
        })
        return;
      }
      applet_jdBoard_hrSubscribe({
        major: this.major,
        position: this.checkedPosition,
        workplace: this.checkedPlace,
        salary: this.checkedSalary,
        jdYear: this.workingYears,
        degree: this.degree,
        postCycle: this.autoPostCycleDays,
        postEndtime: this.endTime
      }).then(res => {
        errcode = res.errCode
        if(res.errCode == -2) {
          uni.showToast({
            title: '请输入企业邮箱',
            icon: 'none'
          })
        }
        if(res.errCode == -1) {
          uni.showToast({
            title: 'HR人才订阅失败,请稍后再试',
            icon: 'none'
          })
        }
        if(res.errCode == 0) {
          uni.showToast({
            title: '人才订阅成功',
            icon: 'none'
          })
        }
      }).finally(()=>{
        setTimeout(()=>{
          if(errcode == 0){
            this.sub_wx_mpMsg().catch(err => {
              this.back()
            })
          }
          if(errcode == -2){
            uni.navigateTo({
              url: '/company-pages/HR-email?enterpriseId='+uni.getStorageSync('enterpriseId')
            })
          }
        }, 800)
      })
      //向后台提交自动投递参数
    },
    //页面控制回显，将传入的数据添加进页面状态中
    setDataToPage(data){
      const { major, jdYear, degree, industry, position, postCycle, postEndtime, salary, scale, workplace} = data;
      this.major = major;
      this.degree = degree;
      this.workingYears = jdYear;
      this.checkedPosition = position;
      this.checkedBusiness = industry;
      this.endTime = postEndtime?postEndtime.slice(0,10):'';
      this.checkedSalary = salary;
      this.checkedPlace = workplace;
      this.companyScale = scale;
      const salaryIdx = this.salaryList.findIndex(item => item[0] == salary[0])
      this.salary = this.salaryArray[salaryIdx]
      this.transformPostCycle(postCycle);
    },
    //根据自动投递周期的交互数据设置相应的请求参数
    transformPostCycle(postCycle){
      this.autoPostCycleDays = postCycle;
      switch (postCycle){
        case 1: this.postCycle = this.autoPostCycleArray[0]; break;
        case 3: this.postCycle = this.autoPostCycleArray[1]; break;
        case 7: this.postCycle = this.autoPostCycleArray[2];
      }
    },
    //薪资下拉的选择事件
    salaryScalePickerChange(e){
      this.checkedSalary = this.salaryList[e.target.value];
			this.salary = this.salaryArray[e.target.value]
    },
    //自动投递结束下拉的选择事件
    autoPostEndTimeChange(e){
      this.endTime = e.target.value;
    },
    //学历下拉的选择事件
    degreePickerChange(e) {
      this.degree = e.target.value==='0'?'':this.degreeArray[e.target.value];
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
		//选择工作年限
		workingYearsChange(e) {
			this.workingYears = this.workingYearsArray[e.detail.value]
		}
  }
};
</script>

<style lang="scss">
.page{
  height: 100vh;
  .title{
    padding:30rpx 0;
    font-size: 14px;
		color: #000;
		font-weight: bold;
  }
  .content{
    padding: 0 30rpx 30rpx;
    height: 100%;
    background: #F3F3F3;
    .filter-box{
      padding:10rpx 23rpx;
      background-color: #fff;
      // margin: 30rpx 0 60rpx;
      border-radius: 15rpx;
      .filter-item{
        padding: 15px 0px;
        border-bottom: #E9E9E9 2rpx solid;
				.item-container {
					padding: 0 30rpx;
				}
        .item-title{
          font-size: 14px;
          line-height: 52rpx;
          width: 206rpx;
          .required-index{
						margin-left: 10rpx;
            color: red;
          }
        }
        .item-content{
          display: flex;
          justify-content: space-between;
          .input{
						box-sizing: border-box;
            width: 344rpx;
            font-size: 14px;
            line-height: 52rpx;
            color: grey;
          }
          .filter-content{
						width: 344rpx;
            font-size: 14px;
            color: #000;
          }
        }
      }
    }
    .filter-cycle-box{
      border-radius: 15rpx;
      background-color: #FFFFFF;
      padding: 20rpx 23rpx;
      .filter-item{
				.item-container {
					padding: 0 30rpx;
				}
        .item-title{
          font-size: 14px;
          line-height: 52rpx;
          width: 240rpx;
          .required-index{
						margin-left: 10rpx;
            color: red;
          }
        }
        .item-content{
          display: flex;
          .filter-content{
						width: 344rpx;
            color: #000;
          }
          .input{
						box-sizing: border-box;
            width: 344rpx;
            font-size: 14px;
            line-height: 52rpx;
						color: grey;
          }
        }
      }
    }
    .subscribe-box{
      padding: 30rpx;
      height: 200rpx;
      text-align: center;
      .subscribe-desc{
				padding: 10rpx 0;
        font-size: 10px;
				color:#a5a5a5;
      }
      .refresh-box{
        margin-top: 38rpx;
        .refresh-button{
          line-height: 66rpx;
          width: 240rpx;
          height: 66rpx;
          font-size: 14px;
          background-color: #034462;
          color: #FFFFFF;
        }
      }
      .sub-box{
        margin-top: 38rpx;
        .subscribe-button{
          line-height: 66rpx;
          width: 240rpx;
          height: 66rpx;
          font-size: 14px;
          background-color: #034462;
          color: #FFFFFF;
        }
      }
    }
  }

}
</style>
