/*
 * @Description: 	职业信息填写
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="job-seek-info">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="职业信息"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<loading class="loading-box flex center" v-model="loading" v-if="loading == 'loading'"></loading>
		<view class="title">
			<text>基本信息</text>
      <text class="advise">(必填信息)</text>
		</view>
		<view class="job-form flex column between">
			<view class="list">
				<view class="card flex between">
					<view class="flex center-v">
						<text class="label">姓名</text>
					</view>
					<view class="check flex center-v">
						 <input class="value checked" v-model = "realName" placeholder="请填写真实姓名" placeholder-class="placeholder" />
						 <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
					</view>
				</view>
        <view class="card flex between">
        	<view class="flex center-v">
        		<text class="label">性别</text>
        	</view>
        	<view class="check flex center-v">
        	   <radio-group @change="radioChange" class="value checked" style="font-size: 13px;">
                    <label class="radio"><radio style="zoom: 0.8;" :color="roleColor" value="1" :checked="sex == '1'" />男</label>
                    <label class="radio" style="margin-left: 15%;"><radio style="zoom: 0.8;" :color="roleColor" value="2" :checked="sex == '2'"/>女</label>
        		 </radio-group>
        		 <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
        	</view>
        </view>
        <view class="card flex between">
        	<view class="flex center-v">
        		<text class="label">电子邮箱</text>
        	</view>
        	<view class="check flex center-v">
        		 <input class="value checked" v-model = "email" placeholder="请填写邮箱地址" placeholder-class="placeholder" />
        		 <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
        	</view>
        </view>
				<view class="card flex between" style="width: 100%;">
					<view class="flex center-v">
						<text class="label">手机号码</text>
					</view>
					<view class="check flex between center-v" style="width: 70%;">
						<input class="text-center" v-model="phoneNumber" placeholder="授权手机号" placeholder-class="placeholder" disabled="disabled" />
						<button  class="phone" open-type="getPhoneNumber" :loading="loadingPhone" @getphonenumber="getPhoneNumber" >授权</button>
					</view>
				</view>
			</view>
		</view>

    <template>
      <view class="title">
        <text>教育经历</text>
        <text class="advise">(建议填写:从最近时间开始)</text>
        <view class="add-education" @tap="toEducation">
          <i class="iconfont icon-danchuqian"></i>
        </view>
      </view>
      <view class="job-form flex column between">
        <view class="list">
          <view class="card flex between">
            <view class="flex center-v">
              <text class="label">院校</text>
            </view>
            <view class="check flex center-v">
               <input class="value checked" v-model="university" placeholder="请填写" placeholder-class="placeholder" />
               <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
            </view>
          </view>
          <view class="card flex between">
            <view class="flex center-v">
              <text class="label">专业</text>
            </view>
            <view class="check flex center-v">
               <input class="value checked" v-model = "major" placeholder="请填写" placeholder-class="placeholder" />
               <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
            </view>
          </view>

          <view class="card flex between">
            <view class="flex center-v">
              <text class="label">学历</text>
            </view>
            <view class="check flex center-v">
              <picker @change="(v) => eduDegreeChange01(v)" :value="eduDegreeId" :range="eduDegreeList" range-key="name">
                <text :class="[eduDegree ? 'checked' : '', 'value']">{{eduDegree ? eduDegree.name : "请选择" }}</text>
                <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
              </picker>
            </view>
          </view>

          <view class="card flex between" style="border-bottom: none;">
            <view class="flex center-v">
              <text class="label">时间段</text>
            </view>
            <view class="check flex center-v">
              <picker mode="date" fields="month" :value="startEduDate" :start="startDate" :end="endDate"
                 @change="(v) => changeEduDateHandle01(v)">
                <text
                  :class="[startEduDate ? 'checked' : '', 'value']">{{startEduDate ? startEduDate : "入学时间"}}</text>
                <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
              </picker>
            </view>
          </view>

          <view class="card flex between">
            <view class="flex center-v">
              <text class="label"></text>
            </view>
            <view class="check flex center-v">
              <picker mode="date" fields="month" :value="endEduDate" :start="startDate" :end="endDate"
                @change="(v) => changeEduDateHandle02(v)">
                <text
                  :class="[endEduDate ? 'checked' : '', 'value']">{{endEduDate ? endEduDate : "毕业时间"}}</text>
                <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
              </picker>
            </view>
          </view>



        </view>
      </view>

      <template>
        <view v-for="(item, index) in eduExperience" :key="index">
          <view class="title">
            <view class="add-education" @tap="del_edu_Career(index)">
              <i class="iconfont icon-jianhao"></i>
            </view>
          </view>
          <view class="job-form flex column between">
            <view class="list">
              <view class="card flex between">
                <view class="flex center-v">
                  <text class="label">院校</text>
                </view>
                <view class="check flex center-v">
                   <input class="value checked" v-model="item.university" placeholder="请填写" placeholder-class="placeholder" />
                   <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
                </view>
              </view>
              <view class="card flex between">
                <view class="flex center-v">
                  <text class="label">专业</text>
                </view>
                <view class="check flex center-v">
                   <input class="value checked" v-model="item.major" placeholder="请填写" placeholder-class="placeholder" />
                   <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
                </view>
              </view>


              <view class="card flex between">
                <view class="flex center-v">
                  <text class="label">学历</text>
                </view>
                <view class="check flex center-v">
                  <picker @change="(v) => eduDegreeChange10(v, index)" :value="item.degreeId" :range="eduDegreeList" range-key="name">
                    <text class="value checked">{{ item.degree  }}</text>
                    <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                  </picker>
                </view>
              </view>

              <view class="card flex between" style="border-bottom: none;">
                <view class="flex center-v">
                  <text class="label">时间段</text>
                </view>
                <view class="check flex center-v">
                  <picker mode="date" fields="month" :value="item.startEduDate" :start="startDate" :end="endDate"
                     @change="(v) => changeEduDateHandle11(v, index)">
                    <text
                      :class="[item.startEduDate ? 'checked' : '', 'value']">{{item.startEduDate ? item.startEduDate : "入学时间"}}</text>
                    <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                  </picker>
                </view>
              </view>

              <view class="card flex between">
                <view class="flex center-v">
                  <text class="label"></text>
                </view>
                <view class="check flex center-v">
                  <picker mode="date" fields="month" :value="item.endEduDate" :start="startDate" :end="endDate"
                    @change="(v) => changeEduDateHandle12(v, index)">
                    <text
                      :class="[item.endEduDate ? 'checked' : '', 'value']">{{item.endEduDate ? item.endEduDate : "毕业时间"}}</text>
                    <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                  </picker>
                </view>
              </view>



            </view>
          </view>
        </view>
      </template>
      <view class="title">
        <text>职业经历</text>
        <text class="advise">(建议填写:从最近时间开始)</text>
        <view class="add-jobs" @tap="toJobs">
          <i class="iconfont icon-danchuqian"></i>
        </view>
      </view>
      <view class="job-form flex column between">
        <view class="list">
          <view class="card flex between">
            <view class="flex center-v">
              <text class="label">单位</text>
            </view>
            <view class="check flex center-v">
              <input class="value checked" v-model="jobEnterprise" placeholder="请填写单位或者学校名称" placeholder-class="placeholder" />
              <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
            </view>
          </view>



          <view class="card flex between">
            <view class="flex center-v">
              <text class="label">职位</text>
            </view>
            <view class="check flex center-v" @tap="toDQPosts01">
              <text :class="[checkPostsList01 ? 'checked' : '', 'value text-ellipsis']">
                {{checkPostsList01 ? checkPostsList01.map(item => item.name).join(',') : '请选择'}}
              </text>
              <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
            </view>
          </view>


          <view class="card flex between">
            <view class="flex center-v">
              <text class="label">行业</text>
            </view>
            <view class="check flex center-v" @tap="toBusiness01">
              <text :class="[checkBusinessList01 ? 'checked' : '', 'value text-ellipsis']">
                {{checkBusinessList01 ? checkBusinessList01.map(item => item.value).join(',') : '请选择'}}
              </text>
              <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
            </view>
          </view>


          <view class="card flex between" style="border-bottom: none;">
            <view class="flex center-v">
              <text class="label">时间段</text>
            </view>
            <view class="check flex center-v">
              <picker mode="date" fields="month" :value="startJobDate" :start="startDate" :end="endDate"
                 @change="changeJobDateHandle01($event,index)">
                <text
                  :class="[startJobDate ? 'checked' : '', 'value']">{{startJobDate ? startJobDate : "开始时间"}}</text>
                <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
              </picker>
            </view>
          </view>

          <view class="card flex between">
            <view class="flex center-v">
              <text class="label"></text>
            </view>
            <view class="check flex center-v">
              <picker mode="date" fields="month" :value="endJobDate" :start="startDate" :end="endDate"
                 @change="changeJobDateHandle02($event,index)">
                <text
                  :class="[endJobDate ? 'checked' : '', 'value']">{{endJobDate ? endJobDate : "结束时间"}}</text>
                <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
              </picker>
            </view>
          </view>


        </view>
      </view>

      <template>
        <view v-for="(item, index) in jobExperience" :key="index">
          <view class="title">
            <view class="add-jobs" @tap="del_job_Career(index)">
              <i class="iconfont icon-jianhao"></i>
            </view>
          </view>
          <view class="job-form flex column between">
            <view class="list">
              <view class="card flex between">
                <view class="flex center-v">
                  <text class="label">单位</text>
                </view>
                <view class="check flex center-v">
                  <input class="value checked" v-model="item.jobEnterprise" placeholder="请填写单位或者学校名称" placeholder-class="placeholder" />
                  <uni-icons type="arrowright" color="#9b9b9b" size="18" class="visibility"></uni-icons>
                </view>
              </view>

              <view class="card flex between">
                <view class="flex center-v">
                  <text class="label">职位</text>
                </view>
                <view class="check flex center-v" @tap="toDQPosts11(index)">
                  <text :class="[item.jobTitle ? 'checked' : '', 'value text-ellipsis']">
                    {{item.jobTitle ? item.jobTitle : '请选择'}}
                  </text>
                  <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                </view>
              </view>


              <view class="card flex between">
                <view class="flex center-v">
                  <text class="label">行业</text>
                </view>
                <view class="check flex center-v" @tap="toBusiness11(index)">
                  <text :class="[item.jobIndustry ? 'checked' : '', 'value text-ellipsis']">
                    {{item.jobIndustry ? item.jobIndustry : '请选择'}}
                  </text>
                  <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                </view>
              </view>

              <view class="card flex between" style="border-bottom: none;">
                <view class="flex center-v">
                  <text class="label">时间段</text>
                </view>
                <view class="check flex center-v">
                  <picker mode="date" fields="month" :value="item.startJobDate" :start="startDate" :end="endDate"
                     @change="changeJobDateHandle11($event,index)">
                    <text
                      :class="[item.startJobDate ? 'checked' : '', 'value']">{{item.startJobDate ? item.startJobDate : "开始时间"}}</text>
                    <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                  </picker>
                </view>
              </view>

              <view class="card flex between">
                <view class="flex center-v">
                  <text class="label"></text>
                </view>
                <view class="check flex center-v">
                  <picker mode="date" fields="month" :value="item.endJobDate" :start="startDate" :end="endDate"
                     @change="changeJobDateHandle12($event,index)">
                    <text
                      :class="[item.endJobDate ? 'checked' : '', 'value']">{{item.endJobDate ? item.endJobDate : "结束时间"}}</text>
                    <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                  </picker>
                </view>
              </view>



            </view>
          </view>
        </view>
      </template>


      <view class="title" v-if="userRole == 1">
        <text>职发方向</text>
        <text class="advise">(建议填写:有利于精准推荐)</text>
      </view>
      <view class="job-form flex column between" v-if="userRole == 1">
        <view class="list">

          <view class="card flex between">
            <view class="flex center-v">
              <text class="label">求职状态</text>
            </view>
            <view class="check flex center-v">
                <picker @change="jobStatusChange" :value="jobStatusId" :range="jobStatusList" range-key="name">
                  <text :class="[jobStatus ? 'checked' : '', 'value']">{{jobStatus ? jobStatus.name : "请选择" }}</text>
                  <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                </picker>
            </view>
          </view>

          <view class="card flex between">
            <view class="flex center-v">
              <text class="label">意向职位</text>
            </view>
            <view class="check flex center-v" @tap="toYXPosts">
              <text :class="[checkPostsListYX ? 'checked' : '', 'value text-ellipsis']">
                {{checkPostsListYX ? checkPostsListYX.map(item => item.name).join(',') : '请选择'}}
              </text>
              <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
            </view>
          </view>


          <view class="card flex between">
            <view class="flex center-v">
              <text class="label">意向行业</text>
            </view>
            <view class="check flex center-v" @tap="toBusinessYX">
              <text :class="[checkBusinessListYX ? 'checked' : '', 'value text-ellipsis']">
                {{checkBusinessListYX ? checkBusinessListYX.map(item => item.value).join(',') : '请选择'}}
              </text>
              <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
            </view>
          </view>

          <view class="card flex between">
            <view class="flex center-v">
              <text class="label">意向工作地</text>
            </view>
            <view class="check flex center-v" @tap="toWorkPlaceYX">
              <text :class="[workPlaceYX ? 'checked' : '', 'value text-ellipsis']">{{workPlaceYX ? workPlaceYX.name : "请选择"}}</text>
              <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
            </view>
          </view>
          <!-- 意向薪资 -->
          <view class="card flex between">
            <view class="flex center-v">
              <text class="label">期望薪资</text>
            </view>
            <view class="check flex center-v">
              <!-- 意向薪资选择器 -->
              <picker mode="multiSelector" @change="changeSalary" @columnchange="multiPickerColumnChange" v-model="salaryHopeIdx"
               :range="salaryMultiArray">
                <text :class="[salaryHope ? 'checked' : '', 'value']">{{
                  salaryHope ? salaryHope : "请选择"
                }}</text>
                <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
              </picker>
            </view>
          </view>
        </view>
      </view>
    </template>
    <view class="agreement flex center" v-if="showAgreement" @tap.stop="agreementStatus = !agreementStatus">
      <uni-icons :type="agreementStatus ? 'checkbox-filled' : 'circle'" color="#5B5B5B" size="18"></uni-icons>
      <view style="margin-left: 9.05rpx;">
        我已阅读并同意<text @tap.stop="toAgreement(0)">《隐私政策》</text>和<text @tap.stop="toAgreement(1)">《用户协议》</text>
      </view>
    </view>
    <view class="btn">
      <bg-view class="btn-box">
        <button :loading="loadingBtn" :disabled="btnDisabled" @tap="saveJobSeekInfo">{{myJobSeekInfo._id ? '更新' : '提交'}}</button>
      </bg-view>
    </view>
    <uni-popup ref="popup" type="dialog">
      <uni-popup-dialog type="input" title="提示" :content="popupTitle" :duration="2000" :before-close="true" @close="closeConfirm"
       @confirm="popConfirm"></uni-popup-dialog>
    </uni-popup>
    <auth-popup></auth-popup>
	</view>
</template>

<script>
	import {
		get_job_status,
		get_job_degree,
		get_salary_hope
	} from "@/api/common";

	import {
		post_my_saveMyJobSeekInfo,
		post_getMyJobSeekInfo,
		get_wxAuth_getPhoneNumber
	} from "@/api/user";
	import {
		mapState
	} from "vuex";
	import wxauth from '@/utils/wxauth.js'
	export default {
		data() {
			//这里存放数据
			return {
				myJobSeekInfo: null, // 接收获取到的基本信息
				// 判断从哪个子页面跳转过来,教育经历？工作经历？
				edu: false,
				job: false,
				eduExperience: [],// 新增教育经历数组
				jobExperience: [],// 新增工作径路数组
				//基本信息
				realName:"", // 真实姓名
        email:"", // 真实姓名
				phoneNumber: "", //电话号码
        sex: "", //性别
        isEnterpriseFounder: false,
				//教育经历
				university:"",// 院校
				major:"",// 专业
				eduDegree: null, //学历数据
				eduDegreeId: 0,
				eduDegreeList: [],
        startEduDate:"",
        endEduDate:"",
				stop:true, // 敏感词检测
				//工作经历
				checkBusinessList01: null,//所属行业
        checkBusinessList11: null,//所属行业
				checkPostsList01: null,//当前职位
				startDate:"1949-01", //工作起始
				endDate:((new Date().getFullYear() + 10) + '-' + (new Date().getMonth() + 1)), //放开10年后可选
				startJobDate:"",
        endJobDate:"",
				jobEnterprise:"",//就职经历
				checkBusinessListYX: null,
				checkC1PostsList: null,
				jobStatus: null,//求职状态
				jobStatusId: 0,
				jobStatusList: [],// 意向薪资选中下标
				salaryHopeIdx: [],// 意向薪资列表 原始数据
				salaryHopeList: [],// 选择的薪资列表
				salaryList: [],// 封装后用来展示选择器的数据
				salaryMultiArray: [],//意向职位
				checkPostsListYX: null,//意向工作地
				workPlaceYX: null,// 选择的行业列表
				btnDisabled:false, // 提交按钮控制
				loadingBtn: false, // 提交的loading
				loading: 'loading',
				popupTitle:"您的文件简历尚未上传,是否前去上传", // 弹窗信息
        userRole:1,
				focus:false,// 首页跳转光标控制
				showAgreement: !uni.getStorageSync('privacyAuth'), // 是否展示用户协议勾选框
				agreementStatus: false, //用户协议勾选状态
			};
		},
		mounted() {
			//console.log(this.eduDegree)
		}
		,
		computed: {
			...mapState({
				role: (state) => state.user.role,
				roleColor: (state) => state.user.roleColor,
				businessList: state => state.common.businessList,
				postList: state => state.common.postList,
				placeList: state => state.common.placeList,
				userInfo: state => state.user.userInfo
			}),
			// 输入校验
			// 意向薪资
			salaryHope() {
				const {
					salaryHopeIdx,
					salaryHopeList
				} = this;
				if (salaryHopeIdx.length) {
					let a = salaryHopeIdx[0];
					let b = salaryHopeIdx[1];
					// 如果 a === 0 返回面议
					if (a === 0) {
						const id = salaryHopeList[0].salary.id
						const initailSalary = salaryHopeList[0].salary.initailSalary
						const did = salaryHopeList[a].salary.finalSalary[b].id
						const value = salaryHopeList[a].salary.finalSalary[b].value
						this.salaryList = [{
							id,
							initailSalary
						}, {
							id: did,
							initailSalary: value
						}];
						return "工资面议";
					} else {
						const cid = salaryHopeList[a].salary.id
						const initailSalary = salaryHopeList[a].salary.initailSalary
						const did = salaryHopeList[a].salary.finalSalary[b].id
						const value = salaryHopeList[a].salary.finalSalary[b].value
						this.salaryList = [{
							id: cid,
							initailSalary
						}, {
							id: did,
							initailSalary: value
						}]
						return (
							salaryHopeList[a].salary.initailSalary +
							"-" +
							salaryHopeList[a].salary.finalSalary[b].value
						);
					}
				} else {
					return null;
				}
			},
		},
		onLoad(e) {
			this.loadData();
			uni.$on('eduInfo',(edu_info)=>{
				this.eduExperience.push(edu_info)
			})
			uni.$on('jobInfo',(job_info)=>{
				this.jobExperience.push(job_info)
			})
			this.check(this.userInfo);

			// 首页跳转聚焦
			if(e.focus) {
				this.focus = true
			};
		},
		// 下拉刷新
		onPullDownRefresh() {
			uni.stopPullDownRefresh();
			this.loadData();
		},
		methods: {
      // 跳转用户协议
      toAgreement(type) {
        let url = ''
        if(type) {
          url = 'https://qiniu.chinardr.net/userPrivacyAgreement.html#user'
        }else {
          url = 'https://qiniu.chinardr.net/userPrivacyAgreement.html#pri'
        }
        uni.navigateTo({
          url:'about?url='+url
        })
      },
			// 控制授权弹窗
			del_edu_Career (idx) {
				this.eduExperience.splice(idx,1)
			},
			del_job_Career (idx) {
				this.jobExperience.splice(idx,1)
			},
			check (userInfo) {
				if (!userInfo){
					this.$store.commit('user/setTapPop',true)
				}
			},
			// 弹窗确认后跳转上传简历关闭弹窗
			popConfirm() {
				uni.navigateTo({
				    url:'/me-pages/upload-resume',
					success: () => {
						this.closeConfirm();
					}
				});
			},
			closeConfirm(){
				// 弹窗关闭
				this.$refs.popup.close();
			},
			// 获取手机号码
			getPhoneNumber(e) {
				const {
					code,
					errMsg
				} = e.detail
				//console.log('获取手机号', e)
				if (errMsg === 'getPhoneNumber:ok') {
					wxauth.checkToken().then(() => {
						this.loadingPhone = true
						get_wxAuth_getPhoneNumber({code})
            .then(res => {
							const {
								phoneNumber
							} = res
							uni.setStorageSync('phoneNumber', phoneNumber)
							this.phoneNumber = phoneNumber
						})
            .catch(err => {
              uni.setStorageSync('token',null)
              wxauth.checkToken().then(() => {
                get_wxAuth_getPhoneNumber({code})
                .then(res => {
                	const {
                		phoneNumber
                	} = res
                	uni.setStorageSync('phoneNumber', phoneNumber)
                	this.phoneNumber = phoneNumber
                })
              })
            })
            .finally(() => {
							this.loadingPhone = false
						})
					})
				}
			},
			// 意向薪资选择器 子项change事件
			multiPickerColumnChange(e) {
				const {
					column,
					value
				} = e.detail;
				if (column !== undefined && column === 0) {
					// 动态修改
					const {
						salaryHopeList
					} = this;
					const {
						arr,
						arr2
					} = this.getNewList(salaryHopeList, value);
					this.$set(this.salaryMultiArray, 1, arr2);
				}
			},
			// 获取更改后的意向薪资下标，根据下标确定选择的薪资
			changeSalary(e) {
				const {
					value
				} = e.detail
				if(!value[1])value[1] = 0
				this.salaryHopeIdx = value;
			},

			// 前往行业选择页面
			toBusiness01() {
				const {
					checkBusinessList01
				} = this
				this.getBusiness(checkBusinessList01,(list) => {
					this.checkBusinessList01 = list
				})
			},
			toBusiness11(index) {
				const {
					checkBusinessList11
				} = this
				this.getBusiness(checkBusinessList11,(list) => {
					this.jobExperience[index].jobIndustry = list[0].value;
					this.jobExperience[index].jobIndustryId = list[0].id;
				})
			},
			// 意向行业的选择
			toBusinessYX() {
				const {
					checkBusinessListYX
				} = this
				this.getBusinessYX(checkBusinessListYX,(list) => {
					this.checkBusinessListYX = list
				})
			},
			// 增加教育经历
			toEducation() {
				uni.navigateTo({
					url: './add-education'
				})
			},
			// 增加工作经历
			toJobs() {
				uni.navigateTo({
					url: './add-jobs'
				})
			},
			getBusiness(list,_call){
				// 传值给下一个页面
				uni.setStorageSync('checkBusinessList', JSON.stringify(list || []))
				const url = "/util_pages/business?single=true";
				uni.navigateTo({
					url,
					//  为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
					events: {
						postBusinessData: (res) => {
							_call? _call([res.data]):''
						},
					},
					fail(err) {
						console.log(err)
					}
				});
			},
			getBusinessYX(list,_call){
				// 传值给下一个页面
				uni.setStorageSync('checkBusinessList', JSON.stringify(list || []))
				const url = "/util_pages/business";
				uni.navigateTo({
					url,
					//  为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
					events: {
						postBusinessData: (res) => {
							_call? _call(res.data):''
						},
					},
					fail(err) {
						console.log(err)
					}
				});
			},
			// 根据下标，获取薪资待遇新数组
			getNewList(result, index = 0) {
				const arr2 = [];
				const arr = [];
				result.forEach((item, idx) => {
					arr.push(item.salary.initailSalary);
					if (item.salary.finalSalary.length) {
						item.salary.finalSalary.forEach((child, i) => {
							if (idx === index) {
								arr2.push(child.value);
							}
						});
					}
				});
				return {
					arr,
					arr2
				};
			},
			loadData(){
				this.loading = 'loading';
				post_getMyJobSeekInfo().then((res) => {
					if(res && res.realName){
						this.myJobSeekInfo = res;
					}
					else{
						this.loading = 'noMore';
					}
					Promise.all([
						this.$store.dispatch('common/get_business_list'),
						this.$store.dispatch('common/get_post_list'),
						this.$store.dispatch('common/get_place_list'),
						get_job_status(),
						get_job_degree()
					]).then((res) => {
						if(res && res[3]){
							this.jobStatusList = res[3];
						}
						if(res && res[4]){
							this.eduDegreeList = res[4];
						}
						this.myJobSeekInfo && this.setData();
					}).finally(() => {
						this.loading = 'noMore';
					});
				});
				// 获取意向薪资列表
				get_salary_hope().then((res) => {
					const list = [];
					// 缓存当前接口返回
					this.salaryHopeList = res;

					const {
						arr,
						arr2
					} = this.getNewList(res, 0);
					list.push(arr);
					list.push(arr2);
					this.salaryList = [{
						initailSalary: res[0].salary.initailSalary,
						id: res[0].salary.id
					}, {
						initailSalary: res[0].salary.finalSalary[0].value,
						id: res[0].salary.finalSalary[0].id
					}]
					this.salaryMultiArray = [...list];
				});
			},
			// 数据的回显
			setData(){
				if(!this.myJobSeekInfo || !this.myJobSeekInfo.realName){
					return;
				}
				let myJobSeekInfo = this.myJobSeekInfo;


        myJobSeekInfo.jobExperience = myJobSeekInfo.jobExperience || [];
        myJobSeekInfo.eduExperience = myJobSeekInfo.eduExperience || [];

        if(myJobSeekInfo.jobExperience && myJobSeekInfo.jobExperience.length){
          myJobSeekInfo.jobExperience.splice(0,1);
        }

        if(myJobSeekInfo.eduExperience && myJobSeekInfo.eduExperience.length){
           myJobSeekInfo.eduExperience.splice(0,1);
        }

				//还原已填表单
				this.realName = this.myJobSeekInfo.realName;
        this.email = this.myJobSeekInfo.email;
        this.sex = this.myJobSeekInfo.sex;
        this.phoneNumber = this.myJobSeekInfo.phoneNumber;
        this.userRole = this.myJobSeekInfo.userRole;
        this.isEnterpriseFounder = myJobSeekInfo.isEnterpriseFounder;

				this.university = this.myJobSeekInfo.university;
        this.major = this.myJobSeekInfo.major;
				this.startEduDate = this.myJobSeekInfo.startEduDate;
        this.endEduDate = this.myJobSeekInfo.endEduDate;
        // 遍历学历数据 还原数据
        if(this.myJobSeekInfo.degreeId){
        	this.eduDegreeList.forEach((item,idx) => {
        		if(item.id == this.myJobSeekInfo.degreeId){
        			this.eduDegree = item;
        			this.eduDegreeId = idx;
        		}
        	});
        }

        this.myJobSeekInfo.eduExperience.forEach(value => {
        	this.eduExperience.push({
        		university: value.university,
        		major: value.major,
            startEduDate: value.startEduDate,
            endEduDate: value.endEduDate,
        		degree: value.degree,
        		degreeId: value.degreeId,
        	})
        });


        this.jobEnterprise = this.myJobSeekInfo.jobEnterprise;
        this.startJobDate = this.myJobSeekInfo.startJobDate;
        this.endJobDate = this.myJobSeekInfo.endJobDate;


				this.myJobSeekInfo.jobExperience.forEach(value => {
					this.jobExperience.push({
            jobEnterprise: value.jobEnterprise,
						jobIndustry: value.jobIndustry,
						jobIndustryId: value.jobIndustryId,
						jobTitle: value.jobTitle,
						jobTitleId: value.jobTitleId,
						startJobDate: value.startJobDate,
            endJobDate: value.endJobDate
					})
				});

				if(this.myJobSeekInfo.jobIndustryId){
					const arr = [];
					// 遍历行业数据，根据id获取已选数据
					this.businessList.forEach(item => {
						item.industry.c.forEach(child => {
							if(child.id == this.myJobSeekInfo.jobIndustryId) {
								arr.push(child)
							}
						})

					});
					this.checkBusinessList01 = arr;
				}

				if(this.myJobSeekInfo.jobTitleId){
					const arr = []
					// 遍历行业数据，根据id获取已选数据
					this.postList.forEach(item => {
						item.position.forEach(child =>{
							child.c.forEach(a => {
								if(a.id == this.myJobSeekInfo.jobTitleId){
									arr.push(a);
								}
							})
						})
					})
					this.checkPostsList01 = arr;
				}


				if(this.myJobSeekInfo.intentionIndustry && this.myJobSeekInfo.intentionIndustry.length){
					const arr = []
					this.businessList.forEach(item => {
						item.industry.c.forEach(child => {
							this.myJobSeekInfo.intentionIndustry.forEach(a => {
								if (child.id === a.id) arr.push(child)
							})
						})

					})
					this.checkBusinessListYX = arr;
				}



				if(this.myJobSeekInfo.intentionSalary && this.myJobSeekInfo.intentionSalary.length){
					const arr4 = []
					const idxs = []
					// 分别遍历意向薪资的起始  确定已选数据
					this.salaryHopeList.forEach((item, idx) => {
						if (item.salary.id === this.myJobSeekInfo.intentionSalary[0].id) {
							arr4[0] = item
							idxs[0] = idx
						}
						item.salary.finalSalary.forEach((child, i) => {
							if (child.id === this.myJobSeekInfo.intentionSalary[1].id) {
								arr4[1] = child
								idxs[1] = i
							}
						})
					})
					const list2 = [];
					const newLList = this.getNewList(this.salaryHopeList, idxs[0]);
					list2.push(newLList.arr);
					list2.push(newLList.arr2);
					this.salaryMultiArray = [...list2];
					this.salaryList = arr4
					this.salaryHopeIdx = idxs
					this.$forceUpdate()
				}



				if(this.myJobSeekInfo.startJobDate){
					this.startJobDate= this.myJobSeekInfo.startJobDate;
				}
        if(this.myJobSeekInfo.endJobDate){
        	this.endJobDate= this.myJobSeekInfo.endJobDate;
        }


        if(this.myJobSeekInfo.startEduDate){
        	this.startEduDate= this.myJobSeekInfo.startEduDate;
        }
        if(this.myJobSeekInfo.endEduDate){
        	this.endEduDate= this.myJobSeekInfo.endEduDate;
        }

				// 遍历工作状态列表 还原工作状态
				if(this.myJobSeekInfo.jobStatusId){
					this.jobStatusList.forEach((item,idx) => {
						if(item.id == this.myJobSeekInfo.jobStatusId){
							this.jobStatus = item;
							this.jobStatusId = idx;
						}
					});
				}

				// 遍历工作地列表  还原已填写地址数据
				if(this.myJobSeekInfo.intentionWorkPlaceId){
					let obj = {}
					this.placeList.forEach(item => {
						item.c.forEach(child =>{
							if(child.id == this.myJobSeekInfo.intentionWorkPlaceId){
								obj = child;
							}
						})
					})
					this.workPlaceYX = obj;
				}

				if(this.myJobSeekInfo.intentionPosition.length){
					const arr = []
					this.postList.forEach(item => {
						item.position.forEach(child =>{
							child.c.forEach(a => {
								this.myJobSeekInfo.intentionPosition.forEach(c => {
									if(c.id === a.id){
										arr.push(a);
									}
								})
							})
						})
					})
					this.checkPostsListYX = arr;
				}


				this.$forceUpdate();
				if(this.myJobSeekInfo._id && !this.myJobSeekInfo.resumeUrl){
					this.$refs.popup.open();
				}
			},
			// 选择当前职位
			toDQPosts01() {
				const {checkPostsList01} = this
				uni.setStorageSync('checkPostsList',JSON.stringify(checkPostsList01))
				const url = "/util_pages/posts?single=true";
				uni.navigateTo({
					url,
					events: {
						postPostsData: (res) => {
							this.checkPostsList01 = [res.data];
						},
					},
					fail(err) {
						console.log(err)
					}
				});
			},
			toDQPosts11(index) {
				const {checkPostsList01} = this
				uni.setStorageSync('checkPostsList',JSON.stringify(checkPostsList01))
				const url = "/util_pages/posts?single=true";
				uni.navigateTo({
					url,
					events: {
						postPostsData: (res) => {
							this.jobExperience[index].jobTitle = res.data.name;
							this.jobExperience[index].jobTitleId = res.data.id;
						},
					},
					fail(err) {
						console.log(err)
					}
				});
			},
			// 选择意向职位
			toYXPosts() {
				const {checkPostsListYX} = this
				uni.setStorageSync('checkPostsList',JSON.stringify(checkPostsListYX))
				const url = "/util_pages/posts";
				uni.navigateTo({
					url,
					events: {
						postPostsData: (res) => {
							this.checkPostsListYX = res.data;
						},
					},
					fail(err) {
						console.log(err)
					}
				});
			},
			// 添加工作经历的职位选择
			toC1Posts() {
				const {checkC1PostsList} = this
				uni.setStorageSync('checkPostsList',JSON.stringify(checkC1PostsList))
				const url = "/util_pages/posts";
				uni.navigateTo({
					url,
					events: {
						postPostsData: (res) => {
							this.checkC1PostsList = res.data;
						},
					},
					fail(err) {
						console.log(err)
					}
				});
			},
			toC2Posts() {

			},
			// 意向工作地的选择
			toWorkPlaceYX() {
				const {workPlaceYX} = this;
				uni.setStorageSync('place',JSON.stringify(workPlaceYX));
				const url = "/util_pages/place_list";
				uni.navigateTo({
					url,
					//为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
					events: {
						postPlaceData: (res) => {
							this.workPlaceYX = res.data;
						},
					},
				});
			},
      changeEduDateHandle01: function($event) {
      	this.startEduDate = $event.target.value;
        this.endEduDate = "";
      },
      changeEduDateHandle02: function($event) {
        let endDate = $event.target.value || "0";
        endDate = Number(endDate.replace(/-/g, ''));

        let startDate = this.startEduDate || "0";
        startDate = Number(startDate.replace(/-/g, ''));

        if(!startDate){
          this.toast('开始时间需要选择');
          return;
        }

        if(endDate < startDate){
          this.endEduDate = "";
          this.toast('结束时间小于开始时间');
          return;
        }

        this.endEduDate = $event.target.value;
      },
      changeEduDateHandle11: function($event,idx) {
      	this.eduExperience[idx].startEduDate = $event.target.value;
        this.eduExperience[idx].endEduDate = "";
      },
      changeEduDateHandle12: function($event,idx) {
        let endDate = $event.target.value || "0";
        endDate = Number(endDate.replace(/-/g, ''));

        let startDate = this.eduExperience[idx].startEduDate || "0";
        startDate = Number(startDate.replace(/-/g, ''));

        if(!startDate){
          this.toast('开始时间需要选择');
          return;
        }

        if(endDate < startDate){
          this.eduExperience[idx].endEduDate = "";
          this.toast('结束时间小于开始时间');
          return;
        }

        this.eduExperience[idx].endEduDate = $event.target.value;
      },
      changeJobDateHandle01: function($event,idx) {
      	this.startJobDate = $event.target.value;
        this.endJobDate = "";
      },
      changeJobDateHandle02: function($event,idx) {
         let endDate =  $event.target.value || "0";
         endDate = Number(endDate.replace(/-/g, ''));

         let startDate = this.startJobDate || "0";
         startDate = Number(startDate.replace(/-/g, ''));

         if(!startDate){
           this.toast('开始时间需要选择');
           return;
         }

         if(endDate < startDate){
           this.endJobDate = "";
           this.toast('结束时间小于开始时间');
           return;
         }

         this.endJobDate = $event.target.value;
      },

			changeJobDateHandle11: function($event,idx) {
				this.jobExperience[idx].startJobDate = $event.target.value;
        this.jobExperience[idx].endJobDate = "";
			},
      changeJobDateHandle12: function($event,idx) {
        let endDate =  $event.target.value || "0";
        endDate = Number(endDate.replace(/-/g, ''));

        let startDate = this.jobExperience[idx].startJobDate || "0";
        startDate = Number(startDate.replace(/-/g, ''));

        if(!startDate){
          this.toast('开始时间需要选择');
          return;
        }

        if(endDate < startDate){
          this.jobExperience[idx].endJobDate = "";
          this.toast('结束时间小于开始时间');
          return;
        }

        this.jobExperience[idx].endJobDate = $event.target.value;
      },

			// 工作状态的更改
			jobStatusChange(v) {
				const {
					value
				} = v.detail;
				this.jobStatus = this.jobStatusList[Number(value)];
			},
			// 学历数据的更改
			eduDegreeChange01(v) {
				const {
					value
				} = v.detail;
				this.eduDegree = this.eduDegreeList[Number(value)];
			},
			eduDegreeChange10(v, index) {
				const {
					value
				} = v.detail;
				this.eduExperience[index].degree = this.eduDegreeList[Number(value)].name;
				this.eduExperience[index].degreeId = this.eduDegreeList[Number(value)].id;
			},
      radioChange(evt) {
        this.sex = evt.detail.value;
      },
			//系统推荐表单 保存填写的基础信息
			async saveJobSeekInfo() {
        if(this.showAgreement && !this.agreementStatus){
          this.toast('请认真阅读相关协议并勾选后提交')
          return
        }
				this.loadingBtn = true;
				this.btnDisabled = true;
				let {
          realName,
          email,
          sex,
          phoneNumber,

          university,
          major,
          startEduDate,
          endEduDate,
          eduDegree,

          jobEnterprise,
          checkBusinessList01,
          checkBusinessList11,

          checkPostsList01,
          startJobDate,
          endJobDate,

          jobStatus,

          salaryList,
          checkPostsListYX,
          workPlaceYX,
          checkBusinessListYX,
          checkC1PostsList,
          eduExperience,
          jobExperience
				} = this;

        realName = this.trimString(realName);
        if(realName.length<2) {
          this.toast('姓名至少需要两个字符！')
          this.loadingBtn = false
          this.btnDisabled = false
          return
        }

        email = this.trimString(email);
        if(!this.validateEmail(email)) {
          this.toast('邮箱地址填写有误！')
          this.loadingBtn = false
          this.btnDisabled = false
          return
        }

        if(sex !="1" && sex !="2" ) {
          this.toast('性别需要选择！')
          this.loadingBtn = false
          this.btnDisabled = false
          return
        }

				// 行业数据
				let jobIndustryId = "";
				let jobIndustry = "";
				if(checkBusinessList01 && checkBusinessList01.length){
					jobIndustryId = checkBusinessList01[0].id;
					jobIndustry = checkBusinessList01[0].value;
				}


				// 当前职位
				let jobTitleId = "";
				let jobTitle = "";
				if(checkPostsList01 && checkPostsList01.length){
					jobTitleId = checkPostsList01[0].id;
					jobTitle = checkPostsList01[0].name;
				}


				// 学历数据
				let degreeId = "";
				let degree = "";
				if(eduDegree && eduDegree.id){
					degreeId = eduDegree.id;
					degree = eduDegree.name;
				}




        // 求职状态
        let _jobStatusId = "";
        let _jobStatus = "";
        if(jobStatus && jobStatus.id){
        	_jobStatusId = jobStatus.id;
        	_jobStatus = jobStatus.name;
        }

        // 意向职位
        const intentionPosition = []
        if(checkPostsListYX && checkPostsListYX.length){
        	checkPostsListYX.forEach((item, idx) => {
        		intentionPosition.push({
        			name:item.name,
        			id:item.id
        		});
        	});
        }

        //意向工作地
        let intentionWorkPlaceId = "";
        let intentionWorkPlace = "";
        if(workPlaceYX && workPlaceYX.id){
        	intentionWorkPlaceId = workPlaceYX.id;
        	intentionWorkPlace = workPlaceYX.name;
        }

			  //意向行业
				const _intentionIndustry = []
				if (checkBusinessListYX && checkBusinessListYX.length) {
					checkBusinessListYX.forEach((item, idx) => {
						const {
							value,
							id
						} = item
						_intentionIndustry.push({
							name: value,
							id
						})
					})
				}


				let params = {
					realName,
          sex,
          email,
          phoneNumber,
          //学校
					university,
					major,
          startEduDate,
          endEduDate,
          degreeId,
          degree,
          //工作经历
					jobEnterprise,
          jobTitleId,
          jobTitle,
					jobIndustryId,
					jobIndustry,
					startJobDate,
          endJobDate,
          //意向
					jobStatusId:_jobStatusId,
					jobStatus:_jobStatus,
					intentionPosition: intentionPosition,
					intentionWorkPlaceId: intentionWorkPlaceId,
					intentionWorkPlace: intentionWorkPlace,
					intentionSalary: salaryList || [], // 期望薪资
					intentionIndustry: _intentionIndustry,
          jobExperience:jobExperience,
          eduExperience:eduExperience
				};
				const msg = [university,major,realName,jobEnterprise]
				eduExperience.forEach(value => {
					msg.push(value.university, value.major)
				})
				const msgs= msg.join("")
				if(realName == '') {
					this.toast('真实姓名未填写');
					this.loadingBtn = false;
					this.btnDisabled = false;
					return false;
				}
				await this.sensitiveDetection(msgs).then(res =>{
					this.stop = res
				} )
				 if(!this.stop){
					this.loadingBtn = false;
					this.btnDisabled = false;
				  return false;
				 }

				post_my_saveMyJobSeekInfo(params).then(res => {
					//this.toast('表单提交成功');
          if(this.showAgreement) {
            uni.setStorageSync('privacyAuth',true)
          }
          this.sub_wx_mpMsg()
          .catch(err => {
            uni.switchTab({
              url: '/tabBar/me/index'
            });
          })

					// uni.navigateBack();
				}).finally(() => {
					this.$store.commit('video/deleteAlluserParamsList')
					this.$store.commit('video/delete_all_userObj')
					this.loadingBtn = false;
					this.btnDisabled = false;
				});
			},
		}
	};
</script>
<style lang='scss' scoped>
	.job-seek-info {
		min-height: 100vh;
		padding-bottom: 90.57rpx;
		background-image: linear-gradient(to bottom, #f9f9f9, #f1f1f1);
		.loading-box {
			height: 80vh;
			margin-bottom:20vh;
			display: block;
		}
		.placeholder{
			line-height: 32.6rpx;
			font-size: 13px;
			color: #cfcfcf;
		}
		.visibility {
			visibility:hidden;
		}
		.title {
			position: relative;
			display: flex;
			flex-direction: row;
			padding: 0 30.79rpx;
			margin-top: 54.34rpx;

			text {
				font-size: 18px;
				font-weight: 600;
				color: #000000;
				line-height: 45.28rpx;
			}
			.add-education {
				display: flex;
				margin-left: auto;
				padding-top: 7.24rpx;
				width: 73.27rpx;
				height: 36.23rpx;
				.iconfont {
					line-height: 36.23rpx;
					font-size: 25px;
					color: #034462;
				}
        .icon-jianhao{
          font-size: initial;
        }
				/* text {
					text-align: right;
					font-size: 14px;
					color: #034462;
					font-weight: normal;
					line-height: 36.23rpx;
				} */
			}
			.add-jobs {
				@extend .add-education;
			}
			.advise {
				margin-left: 18.11rpx;
				font-size: 13px;
				font-weight: 600;
			}
		}

		.job-form {
			box-sizing: border-box;
			width: 688.4rpx;
			margin: 28.98rpx 30.79rpx 0;
			padding: 36.23rpx 23.55rpx 0rpx;
			border-radius: 9.05rpx;
			box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
			background-color: #ffffff;

			.list {
				margin-bottom: 54.34rpx;

				.card {
					height: 83.33rpx;
					border-bottom: solid 1px #ececec;

					text,input {
						line-height: 32.6rpx;
						font-size: 13px;
						text-align: left;
					}
					.label {
						color: #000000;
						margin-left: 28.98rpx;
					}
					.value {
						color: #cfcfcf;
						display: inline-block;
						width: 55vw;
						&.checked {
							color: #333333;
						}
					}
					.phone {
						height: 63rpx;
						width: 130rpx;
						line-height: 63rpx;
						margin-right: 9.05rpx;
						font-size: 12px;
						padding: 0;
						// z-index: 100;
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
		.btn {
			width: 471.01rpx;
			border-radius: 54.34rpx;
			overflow: hidden;
			margin: 54.34rpx auto;

			.btn-box {
				button {
					line-height: 72.46rpx;
					color: #fff;
					font-size: 16px;

				}
			}
		}

		.bg-view {
			view {
				padding: 0 18.11rpx;
				height: 100%;
				line-height: 25px;
				height: 25px;
				font-size: 12px;
			}
		}
	}
</style>
