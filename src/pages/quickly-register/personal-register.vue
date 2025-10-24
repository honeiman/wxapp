/*
* @Description: 个人/HR 快速注册
* @Version: 1.0.0
* LYW
*/
<template>
  <view class="personal-register">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="快速注册" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <navigator url="enterprise-register?from=hrReg">
      <view class="navFlag">
        发布内推岗位或雇主招聘注册请点击>>
      </view>
    </navigator>
    <view class="collapse-box">
      <collapse ref="collapse" class="collapse" :accordion="true" v-model="openIndex">
        <collapse-item border="false" title-border="none" :open="openIndex == '0'">
          <template v-slot:title>
            <view class="collapse-title" style="margin: 27.17rpx 0;">
              人才身份注册
            </view>
            <view class="tips">
              *仅身份为人才的用户需要填写
            </view>
          </template>
          <view class="content">
            <view class="title">
              <text>基本信息</text>
             <text class="advise" style="color:red">(必填信息)</text>
            </view>
            <view class="form flex column between">
              <view class="list">
                <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label">真实姓名</text>
                  </view>
                  <view class="check flex center-v">
                    <input class="value checked" v-model.trim="realName" placeholder="请填写真实姓名" placeholder-class="placeholder" />
                    <uni-icons type="arrowright" color="transparent" size="18" class="visibility"></uni-icons>
                  </view>
                </view>
                <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label">性别</text>
                  </view>
                  <view class="check flex center-v">
                    <radio-group @change="radioChange" class="value checked" style="font-size: 13px;">
                      <label class="radio">
                        <radio style="zoom: 0.8;" :color="roleColor" value="1" :checked="sex == '1'" />男
                      </label>
                      <label class="radio" style="margin-left: 15%;">
                        <radio style="zoom: 0.8;" :color="roleColor" value="2" :checked="sex == '2'" />女
                      </label>
                    </radio-group>
                    <uni-icons type="arrowright" color="transparent" size="18" class="visibility"></uni-icons>
                  </view>
                </view>

                <view class="card flex between" style="width: 100%;">
                  <view class="flex center-v">
                    <text class="label">手机号码</text>
                  </view>
                  <view class="check flex between center-v" style="width: 70%;">
                    <input class="text-center" v-model="phoneNumber" placeholder="授权手机号" placeholder-class="placeholder"
                      disabled="disabled" />
                    <button class="phone" open-type="getPhoneNumber" :loading="loadingPhone"
                      @getphonenumber="getPhoneNumber">授权</button>
                  </view>
                </view>
                <!-- <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label">邮箱</text>
                  </view>
                  <view class="check flex center-v">
                    <input class="value checked" v-model.trim="email" placeholder="请填写邮箱地址" placeholder-class="placeholder" />
                    <uni-icons type="arrowright" color="transparent" size="18" class="visibility"></uni-icons>
                  </view>
                </view> -->
              </view>
            </view>

            <!-- 新增简历视频上传接口 -->
            <view class="title" style="display: block;">
              <text>补充信息</text>
              <text class="advise">(选填信息)</text>
              <view class="tips">
                *尽快上传视频与简历，可提高人才曝光率，获得更多面试机会，提高竞争力！
              </view>
            </view>

            <view class="form flex column between">
              <view class="list">
                <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label">邮箱</text>
                  </view>
                  <view class="check flex center-v">
                    <input class="value checked" v-model.trim="email" placeholder="请填写邮箱地址" placeholder-class="placeholder" />
                    <uni-icons type="arrowright" color="transparent" size="18" class="visibility"></uni-icons>
                  </view>
                </view>
                <view class="card flex between" style="width: 100%;">
                  <view class="flex center-v">
                    <text class="label">简历</text>
                  </view>
                  <view class="check flex between center-v" style="width: 70%;">
                    <input class="text-center" :placeholder="isUploaded.resume ? '已上传' :'未上传'" placeholder-class="placeholder"
                      disabled="disabled" />
                    <button class="phone" @tap="uploadResume">上传简历</button>
                  </view>
                </view>
                <view class="card flex between" style="width: 100%;">
                  <view class="flex center-v">
                    <text class="label">视频</text>
                  </view>
                  <view class="check flex between center-v" style="width: 70%;">
                    <input class="text-center" :placeholder="isUploaded.video ? '已上传' :'未上传'" placeholder-class="placeholder"
                      disabled="disabled" />
                    <button class="phone" @tap="uploadVideo">上传视频</button>
                  </view>
                </view>
                <text class="tips" style="margin-top: 27.17rpx;display: inline-block;">
                  *完善传统简历与视频简历，后续可在"我的-上传视频/上传简历"进行管理。
                  公益招聘中海量热招职位，可直接投递，获取更多机会
                </text>
              </view>
            </view>
            <bg-view class="quick-reg">
              <button type="default" :loading="talentsRegControl.subLoading" :disabled="talentsRegControl.subBtn" @tap="talentsReg">
                {{talentsRegControl.subBtn ? "注册成功！":"快速注册"}}
              </button>
            </bg-view>
          </view>
        </collapse-item>
        <collapse-item border="false" title-border="none" :open="openIndex == '1'">
          <template v-slot:title>
            <view class="collapse-title">
              HR身份注册
            </view>
            <view class="tips">
              *仅身份为HR或招聘面试参与者的用户需要填写
            </view>
          </template>
          <view class="content">
            <view class="real-authen">
              <view class="step-tip">
                stpe1:填写基本信息
                <text class="advise" style="color:red">(必填信息)</text>
              </view>
              <view class="form flex column between real-form">
                <view class="list">
                  <view class="card flex between">
                    <view class="flex center-v">
                      <text class="label">真实姓名</text>
                    </view>
                    <view class="check flex center-v">
                      <input class="value checked" v-model.trim="realName" placeholder="请填写真实姓名"
                        placeholder-class="placeholder" />
                      <uni-icons type="arrowright" color="transparent" size="18" class="visibility"></uni-icons>
                    </view>
                  </view>
                  <view class="card flex between">
                    <view class="flex center-v">
                      <text class="label">身份证号</text>
                    </view>
                    <view class="check flex center-v">
                      <input class="value checked" v-model.trim="idNumber" type="idcard" placeholder="请填写身份证号"
                        placeholder-class="placeholder"/>
                      <uni-icons type="arrowright" color="transparent" size="18" class="visibility"></uni-icons>
                    </view>
                  </view>
                  <view class="card flex between">
                    <view class="flex center-v">
                      <text class="label">性别</text>
                    </view>
                    <view class="check flex center-v">
                      <radio-group @change="radioChange" class="value checked" style="font-size: 13px;">
                        <label class="radio">
                          <radio style="zoom: 0.8;" :color="roleColor" value="1" :checked="sex == '1'" />男
                        </label>
                        <label class="radio" style="margin-left: 15%;">
                          <radio style="zoom: 0.8;" :color="roleColor" value="2" :checked="sex == '2'" />女
                        </label>
                      </radio-group>
                      <uni-icons type="arrowright" color="transparent" size="18" class="visibility"></uni-icons>
                    </view>
                  </view>
                  <view class="card flex between">
                    <view class="flex center-v">
                      <text class="label">邮箱</text>
                    </view>
                    <view class="check flex center-v">
                      <input class="value checked" v-model.trim="email" placeholder="请填写邮箱地址" placeholder-class="placeholder" />
                      <uni-icons type="arrowright" color="transparent" size="18" class="visibility"></uni-icons>
                    </view>
                  </view>
                  <view class="card flex between" style="width: 100%;">
                    <view class="flex center-v">
                      <text class="label">手机号码</text>
                    </view>
                    <view class="check flex between center-v" style="width: 70%;">
                      <input class="text-center" v-model="phoneNumber" placeholder="授权手机号" placeholder-class="placeholder"
                        disabled="disabled" />
                      <button class="phone" open-type="getPhoneNumber" :loading="loadingPhone"
                        @getphonenumber="getPhoneNumber">授权</button>
                    </view>
                  </view>
                </view>
              </view>
            </view>
            <view class="join-company">
              <view class="step-tip">
                step2:搜索并加入企业
                <text class="advise" style="color:red">(必选)</text>
              </view>
              <view class="join">
                <view class="search-ipt flex between center-v">
                  <view class="search-out flex center-v">
                    <color-view class="icon flex center" @tap="confirm">
                      <i class="rdr rdrlinedesign-12" size="16"></i>
                    </color-view>
                    <input class="flex" type="text" confirm-type="search" v-model="keyword"
                      @confirm="confirm" placeholder="请输入企业名称" />
                  </view>
                  <text class="cancel" @tap="confirm">搜索</text>
                </view>
                <view class="text-center" v-if="companylist.length" style="max-height: 40vh;overflow-y: scroll;">
                  <view class="item" v-for="(item,index) in companylist"
                  :key="item.enterpriseId" :class="[item.check ? 'act' :'']" @tap="checkedCompany(index)">
                    <view class="name text-ellipsis">{{item.enterpriseName}}</view>
                    <view class="number">{{item.certStatus || ""}}
                      已有<text>{{item.hrCount}}</text>人加入,<text>{{item.jdCount}}</text>个职位</view>
                    <view class="number"><text>{{item.approveStatus}}</text></view>
                  </view>
                </view>
                <no-data v-if="!companylist.length"></no-data>
              </view>
            </view>
            <bg-view class="flex center submit-box">
              <button :loading="hrRegControl.subLoading" :disabled="hrRegControl.subBtn" @tap="hrReg">
                {{hrRegControl.subBtn ? "注册成功！":"快速注册"}}
              </button>
            </bg-view>
          </view>
        </collapse-item>
        <collapse-item border="false" title-border="none" :open="openIndex == '2'">
          <template v-slot:title>
            <view class="collapse-title">
              完善职发信息
            </view>
            <view class="tips">
              *完善个人信息，让雇主更好的了解你
            </view>
          </template>
          <view class="content">
            <!-- 教育经历 -->
            <view class="title">
              <text>教育经历</text>
              <text class="advise">(建议填写:从最近时间开始)</text>
            </view>
            <view class="form flex column between">
              <view class="list">
                <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label">院校</text>
                  </view>
                  <view class="check flex center-v">
                    <input class="value checked" v-model="educationalExp.university" placeholder="请填写"
                      placeholder-class="placeholder" />
                    <uni-icons type="arrowright" color="transparent" size="18" class="visibility"></uni-icons>
                  </view>
                </view>
                <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label">专业</text>
                  </view>
                  <view class="check flex center-v">
                    <input class="value checked" v-model="educationalExp.major" placeholder="请填写"
                      placeholder-class="placeholder" />
                    <uni-icons type="arrowright" color="transparent" size="18" class="visibility"></uni-icons>
                  </view>
                </view>
                <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label">学历</text>
                  </view>
                  <view class="check flex center-v">
                    <picker @change="(v) => eduDegreeChange(v)" :value="educationalExp.degreeId" :range="eduDegreeList"
                      range-key="name">
                      <text :class="[educationalExp.degreeId ? 'checked' : '', 'value']">{{ educationalExp.degree ? educationalExp.degree : "请选择"}}</text>
                      <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                    </picker>
                  </view>
                </view>
                <view class="card flex between" style="border-bottom: none;">
                  <view class="flex center-v">
                    <text class="label">时间段</text>
                  </view>
                  <view class="check flex center-v">
                    <picker mode="date" fields="month" :value="educationalExp.startEduDate" :start="startDate" :end="endDate"
                      @change="(v) => changeEduDateStart(v)">
                      <text
                        :class="[educationalExp.startEduDate ? 'checked' : '', 'value']">{{educationalExp.startEduDate ? educationalExp.startEduDate : "入学时间"}}</text>
                      <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                    </picker>
                  </view>
                </view>
                <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label"></text>
                  </view>
                  <view class="check flex center-v">
                    <picker mode="date" fields="month" :value="educationalExp.endEduDate" :start="startDate" :end="endDate"
                      @change="(v) => changeEduDateEnd(v)">
                      <text
                        :class="[educationalExp.endEduDate ? 'checked' : '', 'value']">{{educationalExp.endEduDate ? educationalExp.endEduDate : "毕业时间"}}</text>
                      <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                    </picker>
                  </view>
                </view>
              </view>
            </view>
            <!-- 职业经历 -->
            <view class="title">
              <text>职业经历</text>
              <text class="advise">(建议填写:从最近时间开始)</text>
            </view>
            <view class="form flex column between">
              <view class="list">
                <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label">单位</text>
                  </view>
                  <view class="check flex center-v">
                    <input class="value checked" v-model="professionalExp.jobEnterprise" placeholder="请填写单位或者学校名称"
                      placeholder-class="placeholder" />
                    <uni-icons type="arrowright" color="transparent" size="18" class="visibility"></uni-icons>
                  </view>
                </view>
                <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label">职位</text>
                  </view>
                  <view class="check flex center-v" @tap="toDQPosts">
                    <text :class="[professionalExp.jobTitle ? 'checked' : '', 'value text-ellipsis']">
                      {{professionalExp.jobTitle ? professionalExp.jobTitle : '请选择'}}
                    </text>
                    <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                  </view>
                </view>
                <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label">行业</text>
                  </view>
                  <view class="check flex center-v" @tap="toDQBusiness">
                    <text :class="[professionalExp.jobIndustry ? 'checked' : '', 'value text-ellipsis']">
                      {{professionalExp.jobIndustry ? professionalExp.jobIndustry : '请选择'}}
                    </text>
                    <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                  </view>
                </view>
                <view class="card flex between" style="border-bottom: none;">
                  <view class="flex center-v">
                    <text class="label">时间段</text>
                  </view>
                  <view class="check flex center-v">
                    <picker mode="date" fields="month" :value="professionalExp.startJobDate" :start="startDate" :end="endDate"
                      @change="changeJobDateStart">
                      <text
                        :class="[professionalExp.startJobDate ? 'checked' : '', 'value']">{{professionalExp.startJobDate ? professionalExp.startJobDate : "开始时间"}}</text>
                      <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                    </picker>
                  </view>
                </view>
                <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label"></text>
                  </view>
                  <view class="check flex center-v">
                    <picker mode="date" fields="month" :value="professionalExp.endJobDate" :start="startDate" :end="endDate"
                      @change="changeJobDateEnd">
                      <text :class="[professionalExp.endJobDate ? 'checked' : '', 'value']">{{professionalExp.endJobDate ? professionalExp.endJobDate : "结束时间"}}</text>
                      <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                    </picker>
                  </view>
                </view>
              </view>
            </view>
            <!-- 职发方向 -->
            <view class="title">
              <text>职发方向</text>
              <text class="advise">(建议填写:有利于精准匹配)</text>
            </view>
            <view class="form flex column between">
              <view class="list">
                <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label">求职状态</text>
                  </view>
                  <view class="check flex center-v">
                    <picker @change="jobStatusChange" :value="careerDev.jobStatusId" :range="jobStatusList" range-key="name">
                      <text
                        :class="[careerDev.jobStatus ? 'checked' : '', 'value']">{{careerDev.jobStatus ? careerDev.jobStatus : "请选择" }}</text>
                      <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                    </picker>
                  </view>
                </view>
                <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label">意向职位</text>
                  </view>
                  <view class="check flex center-v" @tap="toYXPosts">
                    <text :class="[careerDev.intentionPosition[0] ? 'checked' : '', 'value text-ellipsis']">
                      {{careerDev.intentionPosition.length ? careerDev.intentionPosition.map(item => item.name).join(',') : '请选择'}}
                    </text>
                    <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                  </view>
                </view>
                <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label">意向行业</text>
                  </view>
                  <view class="check flex center-v" @tap="toYXBusiness">
                    <text :class="[careerDev.intentionIndustry[0] ? 'checked' : '', 'value text-ellipsis']">
                      {{careerDev.intentionIndustry.length ? careerDev.intentionIndustry.map(item => item.value).join(',') : '请选择'}}
                    </text>
                    <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                  </view>
                </view>
                <view class="card flex between">
                  <view class="flex center-v">
                    <text class="label">意向工作地</text>
                  </view>
                  <view class="check flex center-v" @tap="toWorkPlaceYX">
                    <text
                      :class="[careerDev.intentionWorkPlace ? 'checked' : '', 'value text-ellipsis']">{{careerDev.intentionWorkPlace ? careerDev.intentionWorkPlace : "请选择"}}</text>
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
                    <picker mode="multiSelector" @change="changeSalary" @columnchange="multiPickerColumnChange"
                      :value="[salaryListIdx,salaryListCidx]" :range="salaryMultiArray">
                      <text :class="[careerDev.intentionSalary[0] ? 'checked' : '', 'value']">{{
                        careerDev.intentionSalary.length ? salaryForDisplay : "请选择"
                      }}</text>
                      <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
                    </picker>
                  </view>
                </view>
              </view>
            </view>
            <bg-view class="quick-reg">
              <button type="default" @tap='subCareer'>完善信息</button>
            </bg-view>
          </view>
        </collapse-item>
      </collapse>
    </view>
  </view>
</template>

<script>
  import {
    collapse
  } from '../components/collapse/collapse.vue'
  import {
    collapseItem
  } from '../components/collapse-item/collapse-item.vue'
  import {
  	get_wxAuth_getPhoneNumber
  } from "@/api/user";
  import {
  	applet_enterprise_searchEnterprise,
  	applet_enterprise_applyToJoinEnterprise
  } from '@/api/enterprise/index.js'
  import {
    applet_jdBoard_subscribe,
    applet_jdBoard_subscribeInfo
  } from '@/api/jdboard';
  import {
    create_talent_fast,
    create_hr_fast,
    update_career_info,
    get_job_status,
    get_job_degree,
    get_salary_hope
  } from '@/api/common/index.js'
  import wxauth from '@/utils/wxauth.js'
  import {
    isCardRule
  } from '@/utils/checkRules.js'
  export default {
    data() {
      return {
        // 真实姓名
        realName:'',
        // 性别
        sex: null,
        // 邮箱
        email:null,
        // 手机号码
        phoneNumber: '',
        // 手机号loading
        loadingPhone:false,
        // 身份证号码
        idNumber: '',
        //公司列表
        companylist: [],
        enterpriseInfo: null,
        //搜索关键词
        keyword: '',
        openIndex: '0',
        //注册加载的显示控制
        loading:false,
        // 求职状态列表
        jobStatusList:[],
        // 学历列表
        eduDegreeList:[],
        // 教育经历
        educationalExp: {
          // 院校
          university: '',
          // 专业
          major: '',
          // 学历数据
          degreeId: '',
          degree: '',
          // 入学时间
          startEduDate: '',
          // 毕业时间
          endEduDate: ''
        },
        // 职业经历
        professionalExp: {
          // 就职单位
          jobEnterprise:'',
          // 职位id
          jobTitleId:'',
          // 职位
          jobTitle:'',
          // 行业id
          jobIndustryId:'',
          // 行业
          jobIndustry:'',
          // 开始时间
          startJobDate:'',
          // 结束时间
          endJobDate:''
        },
        // 意向薪资列表
        salaryList:[],
        salaryListIdx:0,
        salaryListCidx:0,
        // 职发方向
        careerDev: {
          // 求职状态
          jobStatusId:'',
          jobStatus:'',
          // 意向职位
          intentionPosition:[],
          // 意向行业
          intentionIndustry:[],
          // 意向工作地
          intentionWorkPlaceId:'',
          intentionWorkPlace:'',
          // 意向薪资
          intentionSalary:[]
        },
        // 是否已经注册，用于完善信息时的注册验证
        isSubRegInfo: false,
        // 是否上传视频/简历 用于引导
        isUploaded:{
          video:false,
          resume:false
        },
        talentsRegControl:{
          subBtn:false,
          subLoading:false
        },
        hrRegControl:{
          subBtn:false,
          subLoading:false
        }
      };
    },
    computed: {
      // 薪资多选列表处理
      salaryMultiArray() {
        let arr1,arr2
        if(!this.salaryList.length) {
          return []
        }
        arr1 = this.salaryList.map(item => {
          return item.salary.initailSalary
        })
        let list = this.salaryList[this.salaryListIdx].salary.finalSalary
        arr2 = list.map(item => {
          return item.value
        })
        return [arr1,arr2]
      },
      // 意向薪资数据处理显示
      salaryForDisplay() {
        let salary = this.careerDev.intentionSalary
        if(!this.salaryListIdx) {
          return '薪资面议'
        }else {
          return `${salary[0]?.initailSalary}-${salary[1]?.initailSalary}`
        }
      },
      registerCachData() {
        const {
          realName,
          sex,
          phoneNumber,
          idNumber,
          email,
          careerDev,
          professionalExp,
          educationalExp
        } = this
        const cachData = {
          realName,
          sex,
          phoneNumber,
          idNumber,
          email,
          careerDev,
          professionalExp,
          educationalExp
        }
        return cachData
      }
    },
    components: {
      collapse,
      collapseItem
    },
    methods: {
      // 更改性别
      radioChange(evt) {
        this.sex = evt.detail.value;
      },
      // 上传视频监听
      uploadVideo() {
        uni.navigateTo({
          url:'/me-pages/uploadVideo?place=register',
          events:{
            refreshUploaded: res => {
              // 更新上传状态
              this.isUploaded.video = true
            }
          }
        })
      },
      // 上传简历监听
      uploadResume() {
        uni.navigateTo({
          url:'/me-pages/upload-resume?place=register',
          events:{
            refreshUploaded: res => {
              // 更新上传状态
              this.isUploaded.resume = true
            }
          }
        })
      },
      // 获取手机号码
      getPhoneNumber(e) {
      	const {
      		code,
      		errMsg
      	} = e.detail
      	// console.log('获取手机号', e)
      	if (errMsg === 'getPhoneNumber:ok') {
      		wxauth.checkToken().then(() => {
      			this.loadingPhone = true
      			get_wxAuth_getPhoneNumber({
      				code
      			})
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
                get_wxAuth_getPhoneNumber({
                	code
                })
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
      // 人才快速注册
      async talentsReg() {
        let {
          realName,
          sex,
          phoneNumber,
          email
        } = this
        if(!phoneNumber) {
          return this.toast('请授权手机号后重试')
        }
        // if(!realName || !sex || !email) {
        //   return this.toast('请完整填写后进行注册')
        // }
        if(!realName || !sex) {
          return this.toast('请完整填写后进行注册')
        }

        if(email && !this.validateEmail(email)) {
          return this.toast('邮箱地址填写有误！')
        }
        let checkMsg = await this.sensitiveDetection(realName)
        if(!checkMsg) return
        let params = {
          realName,
          sex,
          email
        }
        this.talentsRegControl.subLoading = true
        create_talent_fast(params)
        .then(res => {
          try{
            this.$store.state.user.authInfo.careerAuth = true
          }catch(e){
            //TODO handle the exception
          }
          // 注册完成，如果有数据缓存则清除
          if(uni.getStorageSync('regCachData')) {
            uni.removeStorageSync('regCachData')
          }
          this.isSubRegInfo = true
          this.talentsRegControl.subBtn = true
          uni.showModal({
            title:'快速注册成功！',
            content: '您已经成功完成注册！进一步完善职发信息可获得职位自动推荐。',
            confirmText:'完善信息',
            cancelText:'进入体验',
            success: (res) => {
              if(res.confirm) {
                this.openIndex = '2'
              }else {
                this.back()
              }
            }
          })
        })
        .finally(() => {
          this.talentsRegControl.subLoading = false
        })
        .catch(err => {
         //console.log(err);
        })
      },
      //点击搜索事件
      confirm() {
      	const {
      		keyword
      	} = this
        //向后台请求搜索的事件
      	applet_enterprise_searchEnterprise({
      		keyword
      	}).then(res => {
      	  //遍历返回的列表。如果为0则check为true
      		res.map((item, idx) => {
            item.check = false
      		})
      		this.companylist = res
          this.$nextTick(function(){
            this.$refs.collapse.resize()
          })
          if(!res.length) {
            return uni.showModal({
              title:'提示',
              confirmText:'前往创建',
              cancelText:'暂不创建',
              content:'暂未查询到该企业，请进行企业创建，发布岗位！'
            })
          }
      	})
        .then(res => {
          if(res && res.length) {
            if(res[1].confirm) {
              uni.navigateTo({
                url:'./enterprise-register?from=hrReg'
              })
            }
          }
        })
      },
      //公司列表的选中函数
      checkedCompany(idx) {
      	let {
      		companylist
      	} = this
        if(companylist[idx].check) {
          companylist[idx].check = false
          this.enterpriseInfo = null
          return
        }
        //清除列表的选中状态
      	companylist.map((item, idx) => {
      		item.check = false
      	})
        //取反该项的check状态
      	companylist[idx].check = !companylist[idx].check
        this.enterpriseInfo = {
          enterpriseId: companylist[idx].enterpriseId,
          enterpriseName: companylist[idx].enterpriseName
        }
      },
      // hr快速注册
      async hrReg() {
        let {
          realName,
          sex,
          idNumber,
          email,
          enterpriseInfo,
          phoneNumber
        } = this

        if(!phoneNumber) {
          return this.toast('请授权手机号后重试！')
        }
        if(!realName || !sex || !idNumber || !email) {
          return this.toast('请完整填写注册信息后重试！')
        }
        if(!enterpriseInfo?.enterpriseId) {
          return this.toast('请选择企业主体！')
        }
        if(!isCardRule.test(idNumber)) {
          return this.toast('身份证号填写有误！')
        }
        //let emailReg = new RegExp('^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$')
        if(!this.validateEmail(email)) {
          return this.toast('邮箱地址填写有误！')
        }
        let checkMsg = await this.sensitiveDetection(realName)
        if(!checkMsg) return
        let params = {
          realName,
          sex,
          email,
          idCard:idNumber,
          enterpriseId: enterpriseInfo?.enterpriseId
        }
        uni.showModal({
          content:`是否确认注册，并申请成为${enterpriseInfo.enterpriseName}的Hr身份？`,
          success: (e) => {
            this.isSubRegInfo = true
            this.hrRegControl.subLoading = true
            if(e.confirm) {
              create_hr_fast(params)
              .then(res => {
                try{
                  this.$store.state.user.authInfo.careerAuth = true
                }catch(e){
                  //TODO handle the exception
                }
                // 注册完成，如果有数据缓存则清除
                if(uni.getStorageSync('regCachData')) {
                  uni.removeStorageSync('regCachData')
                }
                this.hrRegControl.subBtn = true
                this.sub_wx_mpMsg(
                  'redirectTo',
                  {
                    title:'快速注册成功！',
                    content: '恭喜您注册成功！,企业管理员审核通过后可切换为雇主身份，是否关注公众号及时获取通知？',
                    confirmText:'前往关注',
                    cancelText:'暂不关注',
                  }
                )
                .catch(err => {
                  this.back()
                })
              })
              .finally(() => {
                this.hrRegControl.subLoading = false
              })
              .catch(err => {
               //console.log(err);
                return
              })
            }else {
              return
            }
          }
        })
      },
      // 工作状态的更改
      jobStatusChange(v) {
      	const {
      		value
      	} = v.detail;
      	this.careerDev.jobStatus = this.jobStatusList[Number(value)].name;
        this.careerDev.jobStatusId = this.jobStatusList[Number(value)].id;
      },
      // 学历数据的更改
      eduDegreeChange(v) {
      	const {
      		value
      	} = v.detail;
      	this.educationalExp.degree = this.eduDegreeList[value].name;
        this.educationalExp.degreeId = this.eduDegreeList[value].id;
      },
      // 毕业时间
      changeEduDateStart(e) {
      	this.educationalExp.startEduDate = e.target.value;
        this.educationalExp.endEduDate = "";
      },
      changeEduDateEnd(e) {
        let endDate = e.target.value || "0";
        endDate = Number(endDate.replace(/-/g, ''));

        let startDate = this.educationalExp.startEduDate || "0";
        startDate = Number(startDate.replace(/-/g, ''));

        if(!startDate){
          this.toast('开始时间需要选择');
          return;
        }

        if(endDate < startDate){
          this.educationalExp.endEduDate = "";
          this.toast('结束时间小于开始时间');
          return;
        }

        this.educationalExp.endEduDate = e.target.value;
      },
      // 工作结束时间
      changeJobDateStart(e) {
      	this.professionalExp.startJobDate = e.target.value;
        this.professionalExp.endJobDate = "";
      },
      changeJobDateEnd(e) {
         let endDate =  e.target.value || "0";
         endDate = Number(endDate.replace(/-/g, ''));
         let startDate = this.professionalExp.startJobDate || "0";
         startDate = Number(startDate.replace(/-/g, ''));
         if(!startDate){
           this.toast('开始时间需要选择');
           return;
         }

         if(endDate < startDate){
           this.professionalExp.endJobDate = "";
           this.toast('结束时间小于开始时间');
           return;
         }

         this.professionalExp.endJobDate = e.target.value;
      },
      // 选择当前职位
      toDQPosts() {
      	const url = "/util_pages/posts?single=true";
      	uni.navigateTo({
      		url,
      		events: {
      			postPostsData: (res) => {
              this.professionalExp.jobTitle = res.data.name
              this.professionalExp.jobTitleId = res.data.id
      			},
      		},
      		fail(err) {
      			console.log(err)
      		}
      	});
      },
      // 意向职位
      toYXPosts() {
      	const url = "/util_pages/posts";
      	uni.navigateTo({
      		url,
      		events: {
      			postPostsData: (res) => {
              this.careerDev.intentionPosition = res.data
      			},
      		},
      		fail(err) {
      			console.log(err)
      		}
      	});
      },
      // 选择当前行业
      toDQBusiness() {
        const url = "/util_pages/business?single=true";
        uni.navigateTo({
        	url,
        	//  为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
        	events: {
        		postBusinessData: (res) => {
        			this.professionalExp.jobIndustry = res.data.name
              this.professionalExp.jobIndustryId = res.data.id
        		},
        	},
        	fail(err) {
        		console.log(err)
        	}
        });
      },
      // 意向行业
      toYXBusiness() {
        const url = "/util_pages/business";
        uni.navigateTo({
        	url,
        	//  为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
        	events: {
        		postBusinessData: (res) => {
              this.careerDev.intentionIndustry = res.data
        		},
        	},
        	fail(err) {
        		console.log(err)
        	}
        });
      },
      // 意向工作地
      toWorkPlaceYX() {
      	const url = "/util_pages/place_list";
      	uni.navigateTo({
      		url,
      		//为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
      		events: {
      			postPlaceData: (res) => {
      				this.careerDev.intentionWorkPlace = res.data.name;
              this.careerDev.intentionWorkPlaceId = res.data.id
      			},
      		},
      	});
      },
      // 意向薪资选择器
      multiPickerColumnChange(e) {
      	const {
      		column,
      		value
      	} = e.detail;
        if(column == 0) {
          this.salaryListIdx = value
          this.salaryListCidx = 0
        }else {
          this.salaryListCidx = value
        }
      },
      // 对选中的薪资数据进行处理
      changeSalary(e) {
       //console.log(e);
        let {
          salaryListIdx,
          salaryListCidx,
          salaryList
        } = this
        salaryListIdx = e.detail.value[0]
        salaryListCidx = e.detail.value[1]
        let tempSalaryArr = salaryList[salaryListIdx].salary
        let arr1,arr2
        arr1 = {
          initailSalary: tempSalaryArr.initailSalary,
          id: tempSalaryArr.id
        }
        arr2 = {
          initailSalary: tempSalaryArr.finalSalary[salaryListCidx].value,
          id: tempSalaryArr.finalSalary[salaryListCidx].id
        }
        this.careerDev.intentionSalary = [arr1,arr2]
      },
      // 提交职业补充信息
      async subCareer() {
        if(!this.isSubRegInfo) {
          this.openIndex = '0'
          return this.toast('请先选择对应身份进行快速注册！')
        }
        let params = {
          ...this.educationalExp,
          ...this.careerDev,
          ...this.professionalExp
        }

        for(let item of Object.values(this.educationalExp)) {
          if(!item.length) {
            return this.toast('请完善教育信息！')
          }
        }

        for(let item of Object.values(this.professionalExp)) {
          if(!String(item).length) {
            console.log(item);
            return this.toast('请完善职业信息！')
          }
        }

        for(let item of Object.values(this.careerDev)) {
          if(!String(item).length) {
            return this.toast('请完善职发信息！')
          }
        }
        let word = this.educationalExp.major+this.educationalExp.university+this.professionalExp.jobEnterprise
        let checked = await this.sensitiveDetection(word)
        if(!checked) {
          return toast('不可包含违禁字符！')
        }
        return update_career_info(params)
        .then(res => {
          // this.setAutoPost()
          this.sub_wx_mpMsg(
            'redirectTo',
            {
              title:'完善信息成功！',
              content: '恭喜完善信息成功！,是否关注公众号及时获取小程序通知？',
              confirmText:'前往关注',
              cancelText:'暂不关注',
            }
          )
          .catch(err => {
            this.back()
          })
         //console.log(res);
        })
        .catch(err => {
         //console.log(err);
        })
      },
      setAutoPost() {
        let subSalary = this.careerDev.intentionSalary[0].initailSalary =='面议' ?
          [-1,-1] : [this.careerDev.intentionSalary[0].initailSalary,this.careerDev.intentionSalary[1].initailSalary]
        let subPosition = []
        this.careerDev.intentionPosition.forEach(item => {
          subPosition.push(item.name)
        })
        // 查询订阅信息
        return applet_jdBoard_subscribeInfo({
          subscribeType: 1
        }).then( res =>{
          //如果没有设置自动投递周期则说明没有设置自动投递
          if(!res.postCycle){
            return applet_jdBoard_subscribe({
              subscribeType: 1,
              degree: this.educationalExp.degree,
              position: subPosition,
              workplace: [this.careerDev.intentionWorkPlace],
              salary: subSalary,
              scale: [],
              postCycle: 7,
              postEndtime: '2099-01-01',
            })
          };
        }).catch(error => console.log(error))

      },
    },
    onShow() {
    },
    onLoad() {
      try{
        this.$store.dispatch("user/get_userCardInfo");
      }catch(e){
        //TODO handle the exception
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
      })
      // 获取意向薪资列表
      get_salary_hope().then((res) => {
        // 缓存当前接口返回薪资数据
        this.salaryList = res;
      });
      // 检测是否有未提交的注册内容，恢复到表单
      if(uni.getStorageSync('regCachData')) {
        let cachData = uni.getStorageSync('regCachData')
        for(let key in cachData) {
          this[key] = cachData[key]
        }
      }
    },
    onHide() {
      console.log('pagehide');
      // 未注册成功时销毁页面缓存已填写数据
      if(!this.isSubRegInfo) {
        uni.setStorageSync('regCachData',this.registerCachData)
      }
    },
    beforeDestroy() {
      // 未注册成功时销毁页面缓存已填写数据
      if(!this.isSubRegInfo) {
        uni.setStorageSync('regCachData',this.registerCachData)
      }
    }
  }
</script>

<style lang="scss">
  .personal-register {
    min-height: 100vh;
    padding-bottom: 50.57rpx;
    background-image: linear-gradient(to bottom, #f9f9f9, #f1f1f1);
    .navFlag {
      font-size: 36.23rpx;
      font-weight: bold;
      color: red;
      height: 108.69rpx;
      line-height: 72.46rpx;
      box-sizing: border-box;
      padding: 18.11rpx 36.23rpx;
      background-color: #f1f1f1;
    }
    .title {
      position: relative;
      display: flex;
      flex-direction: row;
      padding: 0 15.79rpx;
      margin-top: 24.34rpx;

      text {
        font-size: 18px;
        font-weight: 600;
        color: #000000;
        line-height: 45.28rpx;
      }

      .advise {
        margin-left: 18.11rpx;
        font-size: 13px;
        font-weight: 600;
      }
    }

    .form {
      box-sizing: border-box;
      // width: 688.4rpx;
      margin: 28.98rpx 0;
      padding: 36.23rpx 23.55rpx 0;
      border-radius: 9.05rpx;
      box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
      background-color: #ffffff;

      .list {
        margin-bottom: 54.34rpx;

        .card {
          height: 83.33rpx;
          border-bottom: solid 1px #ececec;

          text,
          input {
            line-height: 32.6rpx;
            font-size: 13px;
            text-align: left;
          }

          .label {
            color: #000000;
            margin-left: 28.98rpx;
          }

          .value {
            color: #7b7b7b;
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
            padding: 0;
            margin-right: 9.05rpx;
            font-size: 12px;
            color: #FFF;
            background-color: $rdr-color-talents;
          }
          button::after {
            border: none;
          }
        }
      }

      &.real-form {
        margin: 0;

        .list {
          margin-bottom: 18.11rpx;
        }
      }
    }

    .quick-reg {
      height: 66.23rpx;
      margin-top: 27.17rpx;
      button::after {
        padding: 0;
        border: none;
      }

      button {
        width: 70%;
        height: 66.23rpx;
        line-height: 66.23rpx;
        border-radius: 9.05rpx;
        font-size: 14px;
      }
    }

    .collapse-box {
      box-sizing: border-box;
      width: 92%;
      margin: auto;
      border-radius: 9.05rpx;
      box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;

      .collapse-title {
        margin: 27.17rpx 0 0;
        font-size: 18px;
        font-weight: bold;

        text {
          font-size: 14px;
        }
      }

      .tips {
        margin: 9.05rpx 0;
        font-size: 13px;
        color: #5a5a5a;
      }

      .content {
        padding-bottom: 94.34rpx;
        .step-tip {
          font-size: 14px;
          font-weight: bold;
          color: #000;
          margin: 27.17rpx 0;
        }

        .join {

          .item {
            width: 100%;
            height: 160.92rpx;
            margin: 0 0 36.23rpx;
            padding-top: 32.6rpx;
            border-radius: 9.05rpx;
            box-shadow: 0 3.62rpx 7.24rpx 0 #cfcfcf;
            color: #FFFFFF;
            background-color: #bbbabb;

            text {
              color: #f8e78c;
              margin: 0 9.05rpx
            }

            &.act {
              background-color: $rdr-color-talents;
            }

            .name {
              font-size: 16px;
            }

            .number {
              font-size: 12px;
              margin-top: 9.05rpx;
            }
          }

          .search-ipt {
            box-sizing: border-box;
            margin-bottom: 21.73rpx;

            .search-out {
              width: 612.31rpx;
              box-sizing: border-box;
              height: 30px;
              border-radius: 14px;
              border: solid 1px #f1f1f1;
              background-color: #ffffff;
              padding: 0 12.68rpx;

              .icon {
                height: 30px;
                width: 54.34rpx;

                i {
                  line-height: 30px;
                  font-size: 18px;
                }
              }

              input {
                width: 100%;
                line-height: 54.34rpx;
                font-size: 12px;
                color: #9b9b9b;
                margin-left: 18.11rpx;
              }
            }

            .cancel {
              color: #5a5a5a;
              font-size: 12px;
              font-weight: 600;
            }
          }

        }
        .submit-box {
          button::after {
            border: none;
            padding: 0;
            margin: 0;
          }

          button {
            width: 70%;
            height: 66.23rpx;
            line-height: 66.23rpx;
            border-radius: 9.05rpx;
            font-size: 14px;
            margin-top: 27.17rpx;
          }
        }
      }
    }
  }
</style>
