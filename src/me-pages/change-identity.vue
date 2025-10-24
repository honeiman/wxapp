/*
 * @Description: 	转换角色
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="change-identity">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="转换身份"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="change">
      <view class="title"  v-if="role == 'talents'">选择并转换到招聘企业主体</view>
			<view class="title"  v-if="role == 'recruiter'">{{companyList.length > 1  ? '选择并转换到其他招聘企业主体' : '转换为人才身份'}}  </view>
      <template>
        <view class="text-center" v-for="(item,index) in companyList"  :key="item.enterpriseId" >
          <!-- <bg-view> -->
          <view class="item" :class="[item.check ? 'act' :'']" @click="btn(item,index)">
            <view class="name">{{item.enterpriseName}}</view>
            <view class="number">已有<text>{{item.hrCount}}</text>人加入</view>
            <view class="isactive" v-if="item.isActive && role == 'recruiter'">当前已激活的企业</view>
          </view>
          <!-- </bg-view> -->
        </view>
      </template>

			<view class="submit-box2 flex center" v-if="role == 'talents'">
				<view class="change-box">
					<bg-view isreversal>
						<button @tap="submit1" :loading="loading">{{'转换为雇主代表'}}</button>
					</bg-view>
				</view>
			</view>
      <view class="submit-box flex center" v-if="role == 'recruiter'">
      	<view class="change-box">
      		<bg-view isreversal>
            <button @tap="submit2" :loading="loading">{{'转换为雇主代表'}}</button>
      		</bg-view>
      	</view>
      </view>

      <view class="submit-box2 flex center" v-if="role == 'recruiter'">
      	<view class="change-box">
      		<bg-view isreversal>
            <button @tap="submit3" :loading="loading3">{{'转换为人才身份'}}</button>
      		</bg-view>
      	</view>
      </view>

		</view>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex'
	import {
		applet_enterprise_switchToEnterprise,
		applet_my_changeUserRole
	} from '@/api/user/index.js'
	export default {
		data() {
			return {
				// isact: false,
				companyList: [], // 公司列表
				loading: false   ,// 控制loading按钮
        loading3: false   ,// 控制loading按钮
        role:"talents",
			}
		},
		computed: {
			...mapState({  // 用户的公司列表
				enterpriseList: state => state.user.enterpriseList,
				//role: state => state.user.role // 用户的角色
			})
		},
		watch: {
			enterpriseList: { // 监听公司列表数据更新
				handler(n, o) {
					this.companyList = [...n]
				},
				immediate: true,
			}
		},
    onLoad() {
      this.role = this.$store.state.user.role;
    },
		methods: {
			// 根据传入的index更新选中的item下标
			btn(item, index) {
				let {
					companyList
				} = this
				companyList.forEach((item, idx) => {
					item.check = false
				})
				companyList[index].check = !companyList[index].check
				//
				this.companyList = companyList
			},
			// 转为招聘者
			submit1() {
				// 转为招聘者
				this.loading = true
	      const {
	      	enterpriseId
	      } = this.companyList.find(item => item.check === true)
	      uni.setStorageSync('enterpriseId',enterpriseId)
	      applet_enterprise_switchToEnterprise({
	      	enterpriseId
	      }).then(res => {
	      	this.$store.dispatch('user/setRole',2).then(res => {
	      		this.toast('转换为雇主代表成功')
            this.$store.commit('video/deleteAlluserParamsList')
            this.$store.commit('video/delete_all_userObj')
            setTimeout(() => {
              uni.switchTab({
              	url:'/tabBar/me/index'
              })
            },500);
	      	})
	      }).finally(() => {
	      	this.loading = false
	      })
			},
      // 转为另一个企业的招聘者
      submit2() {
      	const {
      		enterpriseId,isActive
      	} = this.companyList.find(item => item.check === true);
        if(isActive){
          this.toast('已经切换到该企业,无需再次切换')
          return;
        }
        // 转为另一个企业的招聘者
        this.loading = true
      	uni.setStorageSync('enterpriseId',enterpriseId)
      	applet_enterprise_switchToEnterprise({
      		enterpriseId
      	}).then(res => {
      		this.$store.dispatch('user/setRole',2).then(res => {
      			this.toast('转换为雇主代表成功')
            this.$store.commit('video/deleteAlluserParamsList')
            this.$store.commit('video/delete_all_userObj')
      			setTimeout(() => {
      			  uni.switchTab({
      			  	url:'/tabBar/me/index'
      			  })
      			},500);
      		})
      	}).finally(() => {
      		this.loading = false

      	})
      },
      //转化为人才
      submit3() {
      	this.loading3 = true
        applet_my_changeUserRole({
        	userRole:1
        }).then(res => {
        	this.$store.dispatch('user/setRole',1).then(res => {
        		this.toast('转换为人才身份成功')
            this.$store.commit('video/deleteAlluserParamsList')
            this.$store.commit('video/delete_all_userObj')
        		setTimeout(() => {
        		  uni.switchTab({
        		  	url:'/tabBar/me/index'
        		  })
        		},500);
        	})
        }).finally(() => {
        	this.loading3 = false

        })
      }
		}
	}
</script>

<style lang="scss">
	.change-identity {
		min-height: 100vh;
		background: #f1f1f1;
		.change {
			padding: 0 28.98rpx;

			.title {
				line-height: 45.28rpx;
				font-size: 18px;

				font-weight: 600;
				margin: 0 0 30.79rpx;
				padding-top: 41.66rpx;
			}

			.item {
				width: 100%;
				height: 144.92rpx;
				margin: 0 0 36.23rpx;
				padding-top: 32.6rpx;
				border-radius: 9.05rpx;
				box-shadow: 0 3.62rpx 7.24rpx 0 #cfcfcf;
				color: #FFFFFF;
				background-color: #bbbabb;

				text {
					color: #f8e78c;
				}

				&.act {
					background-color: #034462;
				}

				.name {
					font-size: 18px;
				}

				.number {
					font-size: 12px;
					margin-top: 9.05rpx;
				}
        .isactive {
          color: #f8e78c;
        	font-size: 12px;
        	margin-top: 9.05rpx;
        }
			}

			.submit-box {
				// position: fixed;
				// bottom: 50px;
				// left: 0;
				// right: 0;
        margin:50rpx 0;
			}

      .submit-box2 {
      	// position: fixed;
      	// bottom: 100px;
      	// left: 0;
      	// right: 0;
        margin:50rpx 0;
        padding-bottom:100rpx;
      }

			.change-box {
				width: 452.89rpx;
				height: 72.46rpx;
				border-radius: 54.34rpx;
				overflow: hidden;

				button {
					font-size: 15px;
					line-height: 72.46rpx;
				}
			}
		}
	}
</style>
