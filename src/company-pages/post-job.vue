/**
 * @author 钟洋
 * @desc 发布职位
 * @date 2021/7/22
 */
<template>
	<view class="post-job">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" :leftText="role == 'talents'?'职位推荐':'发布职位'"
				@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="loading-box" v-if="pageloading === 'loading'">
			<loading v-model="pageloading"></loading>
		</view>
		<view class="post-detail" v-if="pageloading === 'more'">
			<view class="title"> 请提供职位内容，以及相关视频 </view>
			<view class="form-con">

				<view class="flex card center-v">
					<view class="label"> 职位名称 </view>
					<view class="info flex center-v" @tap="toPostJob">
            <text :class="[jdPositionName ? 'checked' : '', 'value text-ellipsis']">
            	{{jdPositionName || '请选择'}}
            </text>
            <!-- <input class="value checked" v-model = "jdPositionName" placeholder="请选择或输入" placeholder-class="placeholder" /> -->
						<uni-icons type="arrowright" color="#9b9b9b" size="18" style="padding-left:20px"></uni-icons>
					</view>
				</view>


        <view class="flex card center-v">
        	<view class="label"> 所属行业 </view>
        	<view class="info flex center-v" @tap="toBusiness">
        		<text :class="[jdIndustryName ? 'checked' : '', 'value text-ellipsis']">
        			{{jdIndustryName || '请选择'}}
        		</text>
           <!-- <input class="value checked" v-model = "jdIndustryName" placeholder="请选择或输入" placeholder-class="placeholder" /> -->
        		<uni-icons type="arrowright" color="#9b9b9b" size="18" style="padding-left:20px" @click="toBusiness"></uni-icons>
        	</view>
        </view>

				<view class="flex card center-v">
					<view class="label"> 工作地点 </view>
					<view class="info flex center-v" @tap="toPlace">

						<text :class="[params.jdPlace ? 'checked' : '', 'value text-ellipsis']">

							{{params.jdPlace || '请选择'}}
						</text>
						<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
					</view>
				</view>

				<view class="flex card center-v">
					<view class="label"> 工作年限 </view>
					<picker @change="jobYearChange" :value="jobYearIdx" :range="jobYearList" range-key="name">
						<view class="info flex center-v">

							<text :class="[params.jdYear ? 'checked' : '', 'value text-ellipsis']">

								{{params.jdYear || '请选择'}}
							</text>
							<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
						</view>
					</picker>
				</view>

				<view class="flex card center-v">
					<view class="label"> 学历要求 </view>
					<picker @change="jobDegreeChange" :value="jobDegreeIdx" :range="jobDegreeList" range-key="name">
						<view class="info flex center-v">

							<text :class="[params.jdDegree ? 'checked' : '', 'value text-ellipsis']">

								{{params.jdDegree || '请选择'}}
							</text>
							<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
						</view>
					</picker>
				</view>

				<view class="flex card center-v">
					<view class="label"> 意向薪资 </view>
					<picker mode="multiSelector" @change="changeSalary" @columnchange="multiPickerColumnChange" v-model="salaryHopeIdx" :range="salaryMultiArray">
						<view class="info flex center-v">

							<text :class="[salaryHope ? 'checked' : '', 'value text-ellipsis']">

								{{salaryHope || '请选择'}}
							</text>
							<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
						</view>
					</picker>

				</view>

				<view class="flex card center-v">
					<view class="label"> 工作类型 </view>
					<picker mode="selector" @change="changeJobType" v-model="selectTypeIdx" :range="positionType">
						<view class="info flex center-v">
							<text :class="[selectType ? 'checked' : '', 'value text-ellipsis']">
								{{selectType.name || '请选择'}}
							</text>
							<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
						</view>
					</picker>
				</view>

				<view class="flex card center-v">
					<view class="label"> 职位有效天数 </view>
					<view class="info flex center-h">
						<input  class="resetTextareaStyle" type="number" v-model="jobValidity" placeholder="请输入职位有效期天数,例如30" placeholder-style="color:#cfcfcf;"></input>
					</view>
				</view>
				<view class="flex card center-v">
					<view class="label"> 招聘人数 </view>
					<view class="info flex center-h">
						<input  class="resetTextareaStyle" type="number" v-model="recruitsNum" placeholder="请输入招聘人数,例如1" placeholder-style="color:#cfcfcf;"></input>
					</view>
				</view>

				<view class="flex card center-v" style="height: 100rpx;">
					<view class="label"> 收件邮箱 </view>
					<view class="info flex center-h">
						<textarea  :class="{resetTextareaStyle:resetTextareaStyleStatus}" v-model="email" placeholder="请输入邮箱，便于收简历" placeholder-style="color:#cfcfcf;" auto-height></textarea>
					</view>
				</view>
				<view class="flex card center-v" style="height: 100rpx;" v-if="role === 'talents'">
					<view class="label"> 公司名称 </view>
					<view class="info flex center-h">
						<textarea :class="{resetTextareaStyle:resetTextareaStyleStatus}" v-model="params.enterpriseName" placeholder="请输入" placeholder-style="color:#cfcfcf;" auto-height></textarea>
					</view>
				</view>
				<view class="flex card center-v">
					<view class="label" style="padding: 90.57rpx 0;"> 工作职责 </view>
					<view class="info flex center-h">
						<textarea :class="{resetTextareaStyle:resetTextareaStyleStatus}" v-model="params.jdDuty" placeholder="请输入岗位职责" placeholder-style="color:#cfcfcf;" auto-height maxlength = "-1"></textarea>
					</view>
				</view>

				<view class="flex card center-v">
					<view class="label" style="padding: 90.57rpx 0;"> 岗位要求 </view>
					<view class="info flex center-h">
						<textarea :class="{resetTextareaStyle:resetTextareaStyleStatus}" v-model="params.jdRequirements" placeholder="请输入岗位要求" placeholder-style="color:#cfcfcf;" auto-height maxlength = "-1"></textarea>
					</view>
				</view>

        <view class="flex card center-v">
        	<view class="label" style="padding: 90.57rpx 0;"> 其他 </view>
        	<view class="info flex center-h">
        		<textarea :class="{resetTextareaStyle:resetTextareaStyleStatus}" v-model="params.jdOtherInfo" placeholder="请输入职位补充信息" placeholder-style="color:#cfcfcf;" auto-height maxlength = "-1"></textarea>
        	</view>
        </view>

				<view class="suggest flex center">
					<view> 建议您提供该职位相关视频介绍，更容易得到平台推荐 </view>

				</view>

				<view class="submit-box">
					<bg-view>
						<button @tap="submit" :loading="loading" :disabled="disabled">{{enterpriseJdId ? '更新' : '提交'}}</button>
					</bg-view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		get_job_status,
		get_job_degree,
		applet_pplParameter_list,
		get_salary_hope
	} from "@/api/common";
	import {
		applet_enterpriseJd_publish,
		applet_enterpriseJd_info,
		applet_enterpriseJd_update
	} from '@/api/enterprise/index.js'
	import {mapState} from 'vuex'
	export default {
		data() {
			return {
				disabled: false,
				resetTextareaStyleStatus: false,  //ios设备状态
				publishesJobNumber1: 0,
				stop:true,
				//提交按钮loading
				loading: false,
				pageloading: 'loading',
				enterpriseId: null,// 发布职位时使用
				enterpriseJdId :null, // 更新简历时使用
				params: {
					enterpriseId: '', //企业id
					jdPlace: '', //工作地
					jdYear: '', //工作年限
					jdDegree: '', //学历要求
					jdDuty: '', //工作职责
					jdRequirements: '', //岗位要求
					enterpriseName:'' ,// 公司名称
          // 岗位补充信息
          jdOtherInfo:''
				},

				jdIndustry: null, // 所属行业
				// 选择的职位
				jdPosition: null,
        jdIndustryName: '', //所属行业
        jdPositionName: '', //职位名称
				// 选择的工作地点
				jdPlace: null,
				// 学历要求
				jobDegreeIdx: 0,
				jobDegreeList: [],
				jdDegree: null,
				// 工作年限列表
				jobYearList: [],
				jobYearIdx: 0,
				jdYear: null, //工作年限
        //职位类型后端'1全职,2兼职,3实习'
        //默认前端对应0,1,2有问题
        positionType:['全职','兼职','实习'],
        // 选中职位类型
        selectType:null,
        // 职位有效期
        jobValidity:null,
        // 招聘人数
        recruitsNum:null,
				jdSalary: null,
				salaryHopeList: [],
				// 意向薪资选中下标
				salaryHopeIdx: [],
				salaryMultiArray: [],
				selectTypeIdx: [],
				isRecommend:0,
				email: ''
			};
		},
    onShow(){
        if ( !this.userCenterInfo.myOptions )
        {
          var _that = this
          this.$store.dispatch("user/get_userCenterInfo").then((res) => {
              if(!_that.userCenterInfo.myOptions?.isEnterpriseEnabled && _that.role!="talents"){
               _that.toast("企业功能已被禁用,请到客服中心联系客服处理");
                _that.disabled = true;
                return;
              }

              if(_that.userCenterInfo.myOptions?.isEnterpriseCerted){
                //todo
              }
              else{
                let unCertStatMaxJdCount = _that.userCenterInfo.myOptions?.unCertStatMaxJdCount;
                if(_that.userCenterInfo.myOptions?.enterpriseJdAllCount >= unCertStatMaxJdCount){
                  _that.toast("未认证的企业目前只能发布" + unCertStatMaxJdCount + "个职位,请认证企业");
                  _that.disabled = true;
                  return;
                }
              }

           })
           return
        }
        else
        {

        if(!this.userCenterInfo.myOptions?.isEnterpriseEnabled && this.role!="talents"){
         this.toast("企业功能已被禁用,请到客服中心联系客服处理");
          this.disabled = true;
          return;
        }

        if(this.userCenterInfo.myOptions?.isEnterpriseCerted){
          //todo
        }
        else{
          let unCertStatMaxJdCount = this.userCenterInfo.myOptions?.unCertStatMaxJdCount;
          if(this.userCenterInfo.myOptions?.enterpriseJdAllCount >= unCertStatMaxJdCount){
            this.toast("未认证的企业目前只能发布" + unCertStatMaxJdCount + "个职位,请认证企业");
            this.disabled = true;
            return;
          }
        }
        }
    },
    async onLoad({
			enterpriseId,
			enterpriseJdId,
			isRecommend,
			email
		}) {
      if(uni.getStorageSync('jdCach') && !enterpriseJdId){
        let cachData = uni.getStorageSync('jdCach')
        for (let key in cachData) {
          this.$data[key] = cachData[key]
        }
      }
			enterpriseJdId ? this.enterpriseJdId = enterpriseJdId : '';
			enterpriseId ? this.enterpriseId = enterpriseId : '';
			isRecommend ? this.isRecommend = Number(isRecommend) : '';
			this.email = email ? email : '';
			// 获取意向薪资列表
			await get_salary_hope().then((res) => {
				const list = [];
				// 缓存当前接口返回
				this.salaryHopeList = res;

				const {
					arr,
					arr2
				} = this.getNewList(res, 0);
				list.push(arr);
				list.push(arr2);
				//console.log("list", list);

				this.salaryList = [{
					initailSalary: res[0].salary.initailSalary,
					id: res[0].salary.id
				}, {
					initailSalary: res[0].salary.finalSalary[0].value,
					id: res[0].salary.finalSalary[0].id
				}]
				this.salaryMultiArray = [...list];
			});
			// 获取学历列表
			try {
				this.jobDegreeList = await get_job_degree()
			} catch (err) {
				console.log(err)
			}
			// 获取工作年限列表
			try {
				this.jobYearList = await applet_pplParameter_list({
					type: 'job_year'
				})
			} catch (err) {
				console.log(err)
			}
			// 获取已填写内容回显，编辑已发布职位使用
			try{
				if(enterpriseJdId){
					this.getJobInfo().then(res => {
						//TODO
						let {
							enterpriseName,
							jdDegree,
							jdDuty,
							jdIndustry,
							jdPlace,
							jdPosition,
							jdRequirements,
							jdSalary,
							jdYear,
              jdEmail,
              jdWorkType,
              jdEffectDay,
              jdRequireCount,
              otherInfo
						} = res
						this.jdIndustry = jdIndustry
						this.jdPosition = jdPosition
            this.jdIndustryName = jdIndustry.name
						this.jdPositionName = jdPosition.name
            this.params.enterpriseName = enterpriseName
						this.jdPlace = jdPlace
						this.params.jdPlace = jdPlace.name
						this.jdYear = jdYear
						this.params.jdYear = jdYear.name
						this.jdDegree = jdDegree
						this.params.jdDegree = jdDegree.name
            this.email = jdEmail
            //后端'1全职,2兼职,3实习'
            //默认前端对应0,1,2有问题
            jdWorkType = Number(jdWorkType) -1;
            if(jdWorkType<0) jdWorkType = 0;
            this.selectType = {
              name: this.positionType[jdWorkType],
              value: jdWorkType
            }
            this.jobValidity = jdEffectDay
            this.recruitsNum = jdRequireCount
						let s1 = jdSalary[0]
						let s2 = jdSalary[1]
						const idxs = []
						this.salaryHopeList.forEach((item,idx) =>{
							if(item.salary.id === s1.id){
								idxs.push(idx)
							}
							item.salary.finalSalary.forEach((child,i) => {
								if(child.id === s2.id){
									idxs.push(i)
								}
							})
						})
						this.salaryHopeIdx = idxs
						const {
							arr,
							arr2
						} = this.getNewList(this.salaryHopeList, idxs[0]);
						this.$set(this.salaryMultiArray, 1, arr2);
						this.params.jdDuty = jdDuty
						this.params.jdRequirements = jdRequirements
            this.params.jdOtherInfo = otherInfo
					})
				}

			} catch(err){
				console.log(err)
			}
			this.pageloading = 'more'
		},
		mounted(){
			const PhoneModel = uni.getSystemInfoSync().platform //获取手机型号，如果是ios动态添加负外边距与上下标齐
			if(PhoneModel == 'ios') {
				this.resetTextareaStyleStatus = true
			}
		},
		watch:{
			publishesJobNumber: {
				handler(n) {
					this.publishesJobNumber1 = n
				},
				immediate: true
			},
      // jdIndustryName: {
      // 	handler(n) {
      //     //没选择,赋值输入的值
      //     if(!this.jdIndustry && this.jdIndustryName){
      //       this.jdIndustry = {id:'',name:this.jdIndustryName}
      //     }
      //     //修改后的职位,去输入的值
      //     if(this.jdIndustry && this.jdIndustryName){
      //       if(this.jdIndustry.name != this.jdIndustryName){
      //         this.jdIndustry = {id:'', name:this.jdIndustryName}
      //       }
      //     }
      // 	}
      // },
      jdPositionName: {
      	handler(n) {
          //没选择,赋值输入的值
          if(!this.jdPosition && this.jdPositionName){
             this.jdPosition = {id:'', name:this.jdPositionName}
          }
          //修改后的职位,去输入的值
          if(this.jdPosition && this.jdPositionName){
             if(this.jdPosition.name != this.jdPositionName){
               this.jdPosition = {id:'', name:this.jdPositionName}
             }
          }
      	}
      }
		},
		computed: {
			...mapState({
				role:state => state.user.role, // 当前用户角色
				publishesJobNumber: state => state.user.publishesJobNumber,//发布职位的数量
        userCenterInfo:state => state.user.userCenterInfo  // 个人中心数据
			}),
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
						const id = salaryHopeList[0].salary.id;
						const initailSalary = salaryHopeList[0].salary.initailSalary;
						const did = salaryHopeList[a].salary.finalSalary[b].id;
						const value = salaryHopeList[a].salary.finalSalary[b].value;
						this.salaryList = [{
							id,
							initailSalary
						}, {
							id: did,
							initailSalary: value
						}];
						return "工资面议";
					} else {
						const cid = salaryHopeList[a].salary.id;
						const initailSalary = salaryHopeList[a].salary.initailSalary;
						const did = salaryHopeList[a].salary.finalSalary[b].id;
						const value = salaryHopeList[a].salary.finalSalary[b].value;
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
      cachJobData() {
        return this.$data
      }
		},
    beforeDestroy() {
      if(!this.enterpriseJdId && !this.isPosted) {
        uni.setStorageSync('jdCach',this.cachJobData)
      }
    },
    onHide() {
      if(!this.enterpriseJdId && !this.isPosted) {
        uni.setStorageSync('jdCach',this.cachJobData)
      }
    },
		methods: {
      changeJobType(e) {
        this.selectType = {
          name:this.positionType[e.detail.value],
          value:e.detail.value
        }
        //console.log(this.selectType)
      },
			// 获取意向薪资选择的idx数组
			// 查询修改职位信息
			getJobInfo(){
				const {enterpriseJdId} = this;
				return applet_enterpriseJd_info({enterpriseJdId});
			},
			// 获取更改后的薪资数据
			changeSalary(e){
				const {value} = e.detail;
				this.salaryHopeIdx = value;
			},
			// 前往行业选择页面，并监听返回数据
			toBusiness() {
				const url = "/util_pages/business?single=true";
				uni.navigateTo({
					url,
					//  为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
					events: {
						postBusinessData: (res) => {
              //修复name为空,后台已能返回name,前端也修复下
              if(!res.data.name){res.data.name = res.data.value;}

							this.jdIndustry = res.data;
              this.jdIndustryName = res.data.name;
						},
					},
					fail(err) {
						// console.log(err)
					}
				});
			},
			// 意向薪资选择器 子项change事件
			multiPickerColumnChange(e) {
				// console.log('eeee', e)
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
			// 提交按钮
			async submit() {
				let {
					jdDuty, //工作职责
					jdRequirements, //岗位要求
					enterpriseName,  //公司名称
          // 职位补充信息
          jdOtherInfo
				} = this.params
				let {
					jdYear, //工作年限
					jdPlace, //工作地点
					jdDegree, //学历要求
					jdIndustry, //所属行业
          jdPosition, //职位名称
					jdSalary,
					enterpriseId,
					enterpriseJdId,
					isRecommend,
					email, //邮箱
          jobValidity,
          recruitsNum,
          selectType
				} = this;
        if(!jobValidity) {
          return this.toast('职位有效期未填写')
        }
        if(!recruitsNum) {
          return this.toast('招聘人数未填写')
        }


				let {salaryHopeIdx} = this
				if(salaryHopeIdx.length == 0) {
					salaryHopeIdx = null
				}
				//判断是否为空
				const obj = {
					jdIndustry,//所属行业
					jdPosition, //职位名称
					jdPlace,//工作地点
					jdYear, //工作年限
					jdDegree, //学历要求
					salaryHopeIdx, //薪水标识
          selectType,
					email, //收件邮件
					enterpriseName, //公司名称
					jdDuty, //工作职责
					jdRequirements, //岗位要求
				}
				for(let key in 	obj) {
					if(!obj[key]) {
						if(key == 'jdIndustry') {
							uni.showToast({
								icon: 'none',
								title: '所属行业未选择',
								duration: 1000
							})
							return
						}
						if(key == 'jdPosition') {
							uni.showToast({
								icon: 'none',
								title: '职位名称未选择',
								duration: 1000
							})
							return
						}
						if(key == 'jdPlace') {
							uni.showToast({
								icon: 'none',
								title: '工作地点未选择',
								duration: 1000
							})
							return
						}
						if(key == 'jdYear') {
							uni.showToast({
								icon: 'none',
								title: '工作年限未选择',
								duration: 1000
							})
							return
						}
						if(key == 'jdDegree') {
							uni.showToast({
								icon: 'none',
								title: '学历要求未选择',
								duration: 1000
							})
							return
						}
						if(key == 'salaryHopeIdx') {
							uni.showToast({
								icon: 'none',
								title: '意向薪资未选择',
								duration: 1000
							})
							return
						}
            if(key == 'selectType') {
            	uni.showToast({
            		icon: 'none',
            		title: '工作类型未选择',
            		duration: 1000
            	})
            	return
            }
						if(key == 'email') {
							uni.showToast({
								icon: 'none',
								title: '收件邮箱未填写',
								duration: 1000
							})
							return
						}
						if(key == 'enterpriseName' && this.role == "talents") {
							uni.showToast({
								icon: 'none',
								title: '公司名称未填写',
								duration: 1000
							})
							return
						}
						if(key == 'jdDuty') {
							uni.showToast({
								icon: 'none',
								title: '工作职责未填写',
								duration: 1000
							})
							return
						}
						if(key == 'jdRequirements') {
							uni.showToast({
								icon: 'none',
								title: '岗位要求未填写',
								duration: 1000
							})
							return
						}
					}
				}
        if(!this.validateEmail(email)) {
          uni.showToast({
          	icon: 'none',
          	title: '邮箱地址填写有误',
          	duration: 1000
          })
          return;
        }
				const item1 = this.salaryHopeList[salaryHopeIdx[0]].salary;
				item1.name = item1.initailSalary;
				const item2 = this.salaryHopeList[salaryHopeIdx[0]].salary.finalSalary[salaryHopeIdx[1]];
				item2.name = item2.value;
				const list = [{id:item1.id,name:item1.name}, {id:item2.id,name:item2.name}]; //意向薪资

				const opt = {
					jdPlace, //工作地
					jdYear, //工作年限
					jdDegree, //学历要求
					jdPosition, //职位
					jdIndustry, //行业
					enterpriseName // 公司名称
				};
				let p = {};
				Object.keys(opt).forEach(key => {
					p[key] = {}
					Object.keys(opt[key]).forEach(child => {
						if(child === 'id' || child === 'name'){
							p[key][child] = opt[key][child]
						}
					})
				})
				// 敏感词验证
        const msg = [jdDuty, jdRequirements, jdIndustry.name, jdPosition.name,jdOtherInfo];
				const msgs= msg.join("")
				this.loading = true;

				await this.sensitiveDetection(msgs).then(res =>{
					this.stop = res
				} )
				 if(!this.stop){
					 this.loading = false
					 return false;
				 }

        this.disabled = true
        jobValidity = parseInt(jobValidity) || 30;
        recruitsNum = parseInt(recruitsNum) || 1;

				if(enterpriseJdId){
					// 更新职位信息
					applet_enterpriseJd_update({...p,enterpriseId, enterpriseJdId,jdSalary:list,jdDuty,jdRequirements,enterpriseName, jdEmail: email,
          jdWorkType:(Number(selectType.value)+1),jdEffectDay:jobValidity,jdRequireCount:recruitsNum,otherInfo:jdOtherInfo}).then(({
						_id
					}) => {
						// uni.switchTab({
						// 	url:'/tabBar/me/index'
						// })
						this.back()
					}).finally(() => {
					  this.loading = false;
             this.disabled = false;
            uni.$emit('refreshBoardJdList');})
				} else {
					// 提交职位内容
					applet_enterpriseJd_publish({...p,enterpriseId,jdSalary:list,jdDuty,jdRequirements,isRecommend,enterpriseName, jdEmail: email,
          jdWorkType:(Number(selectType.value)+1),jdEffectDay:jobValidity,jdRequireCount:recruitsNum,otherInfo:jdOtherInfo}).then(res => {
            this.jobId = res.retData?._id || res._id
						this.$store.commit('user/setPublishesJobNumber',++this.publishesJobNumber1) //发布数量+1
            this.isPosted = true
            uni.removeStorageSync('jdCach')
            uni.showModal({
              title:'提示',
              content:'职位发布成功,是否立即绑定作品？',
              success: (e) => {
                if(e.confirm) {
                  this.confirm()
                }else {
                  this.back()
                }
              }
            })
					}).catch(
						res => { console.log(res)
					}).finally(() => {
            this.loading = false;
            this.disabled = false;
            uni.$emit('refreshBoardJdList');})
				}

			},

			// 前往选择职位页面，并添加监听返回数据
			toPostJob() {
				const url = "/util_pages/posts?single=true";
				uni.navigateTo({
					url,
					//  为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
					events: {
						postPostsData: (res) => {
							this.jdPosition = res.data;
							this.jdPositionName = res.data.name;
						},
					},
					fail(err) {
						console.log(err)
					}
				});
			},
			// 前往选择工作地页面，并添加监听返回数据
			toPlace() {
				const url = "/util_pages/place_list";
				uni.navigateTo({
					url,
					//  为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
					events: {
						postPlaceData: (res) => {
							this.jdPlace = res.data;
							this.params.jdPlace = res.data.name
						},
					},
				});
			},
			// 学历要求
			jobDegreeChange(v) {
				const {
					value
				} = v.detail;
				const data = this.jobDegreeList[Number(value)]
				this.jdDegree = data;
				this.params.jdDegree = data.name
			},
			// 工作年限
			jobYearChange(e) {
				let idx = Number(e.detail.value)
				const year = this.jobYearList[idx]
				this.jdYear = year
				this.params.jdYear = year.name
			},
			/**
			 * 点击确认按钮触发
			 * @param {Object} done
			 * @param {Object} value
			 */
			confirm(done, value) {
				const jdPosition = this.jdPosition
				const jobId = this.jobId
				// done()
				uni.redirectTo({
					url: '/me-pages/userUploadVideo?jdPositionname=' + jdPosition.name + '&jdPositionid=' + jdPosition.id + '&jdId=' + jobId
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.post-job {
		min-height: 100vh;
		background: #f1f1f1;
		padding-bottom: 126.81rpx;
    .placeholder{
    	line-height: 32.6rpx;
    	font-size: 13px;
    	color: #cfcfcf;
    }

		.post-detail {
			padding: 0 28.98rpx;

			.title {
				line-height: 45.28rpx;
				font-size: 18px;
				font-weight: 600;
				margin: 0 0 30.79rpx;
				padding-top: 41.66rpx;
			}

			.form-con {
				width: 693.84rpx;
				height: auto;
				box-sizing: border-box;
				padding: 36.23rpx 50.72rpx 36.23rpx;
				border-radius: 9.05rpx;
				background-color: #ffffff;
				margin-top: 38.04rpx;

				.card {
					padding: 15px 0;
					border-bottom: 1px solid #ececec;
				}

				.label {
					width: 197.46rpx;
					font-size: 13px;

					line-height: 18px;
					font-weight: 600;
					color: #4a4a4a;
				}

				.info {
					width: 391.3rpx;
					textarea,input {
						width: 100%;
						line-height: 18px;
						font-size: 13px;
						// color: #cfcfcf;
						// text-align: right;
					}
					.resetTextareaStyle {
						margin-left: -12rpx;
					}
					text {
						width: 100%;
						line-height: 18px;
						font-size: 13px;
						// text-align: right;
					}

					.value {
						color: #cfcfcf;
						display: inline-block;
						width: 55vw;
						&.checked {
							color: #333333;
						}
					}
				}

				.suggest {
					margin-top: 27.17rpx;
					font-size: 13px;
					font-weight: 600;
					color: #5a5a5a;
				}

				.submit-box {
					width: 471.01rpx;
					margin: 67.02rpx auto 0;
					border-radius: 36.23rpx;
					overflow: hidden;

					button {
						line-height: 72.46rpx;
						font-size: 16px;
						font-weight: 500;
					}
				}
			}
		}

	}
</style>
