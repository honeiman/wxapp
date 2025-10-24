 /*
  * @Description: 公司招聘职位
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view class="user-nav-postJob-component">
    <view class="flex">
      <view class="search-ipt flex">
        <view class="search-out flex center-v">
          <color-view class="icon flex center" @tap="tapSearch">
            <i class="iconfont icon-sousuodianjihou" size="16"></i>
          </color-view>
          <input class="flex-1" type="text" :focus="focus" confirm-type="search" :adjust-position="false" @confirm="tapSearch"
            placeholder="搜职位" maxlength="15" v-model="searchKey" />
          <i class="iconfont icon-danchuhou" @tap="clearSearch" v-if="searchKey"></i>
        </view>
      </view>
     </view>
		<view class="jdbox" v-if="list.length">
			<view :class="[item.openStatus === 1 ?'mask':'','form-con']" v-for="(item,idx) in list" :key="idx" @tap="toJd(idx)">
				<view class="card flex between">
					<view class="left">
						<view class="zw">{{item.jdPosition}}</view>
						<!-- <view class="company flex center-v">
							{{item.enterpriseName}}
						</view> -->
						<view class="flex">
							<view class="welfare" v-if="isEmpty(item.jobPlace)"><text class="welfarestyle">{{item.jobPlace}}</text></view>
							<view class="welfare"><text class="welfarestyle">{{item.jobYear}}</text></view>
							<view class="welfare"><text class="welfarestyle">{{item.positionDegree}}</text></view>
              <view class="welfare"><text class="welfarestyle">{{item.jdWorkType}}</text></view>
						</view>
					</view>
					<view class="right">
						<text>{{item.positionSalary}}</text>
					</view>
				</view>
        <view v-if="isEnterpriseAdmin" style="text-align: right;" @tap="navtoEditJob(item.enterpriseId, item.enterpriseJdId)">
           <i class="iconfont icon-bianji" style="font-size: 22px; color: #9b9b9b;"></i>
        </view>
			<!-- 	<view class="zw-detail">
					<view class="title">职位详情</view>
					<view class="pay">
						<view class="pay-title">【工作职责】</view>
						<text>{{item.jobDuty}}</text>
					</view>
					<view class="pay">
						<view class="pay-title">【岗位要求】</view>
						<text>{{item.jdRequirements}}</text>
					</view>
				</view> -->
			</view>

		</view>
		<view class="no-data flex center" v-if="!list.length" style="height: 50vh;">
			<no-data></no-data>
		</view>
	</view>
</template>

<script>
	Component({

	});
	import {
		applet_enterpriseJd_jdlist,
	} from '@/api/enterprise'
	export default {
		data() {
			return {
				list: [],              //职位列表
				params: {             //刷新传值
					pageSize: 6,
          searchKey:"",
					currentPage: 1,
					enterpriseId:''
				},
        // 搜索关键词
        searchKey: '',
        // 焦点设置
        focus: false,
			};
		},
	 props: {
 //父级传值获取公司ID
		enterpriseId: {
			type: String,
		},
    isEnterpriseAdmin: {
     type:Boolean,
     default:false
    },
	 },
	 mounted() {
	 	this.getData()
	 },
		methods: {
			//判断字段值是否为空
			isEmpty(str){
				if (!str) {
					return false
				}else if (!str.trim()){
					return false
				}else {
					return true
				}
			},
			//点击职位跳转职位详情功能
			toJd(idx){
        //debugger;
				const enterpriseJdId = this.list[idx].enterpriseJdId
				// const userid = this.list[idx].hrUserId
				// const type = this.list[idx].type
				// const jdPubType = this.list[idx].jdPubType
				    //开放跳转次数限制
					this.$store.commit('update_toUserFlag',true)
					uni.navigateTo({
						url: '/pages/enterprise/jd?enterpriseJdId=' + enterpriseJdId
					})
			},
      // 前往编辑职位并传入企业id
      navtoEditJob(enterpriseId,jdId){
      	uni.navigateTo({
      		url: '/company-pages/edit-position?enterpriseId='+enterpriseId + '&jdId=' + jdId
      	})
      },
			//获取职位列表  判断加调用
			getData(){
				this.getList()
			},
			//获取职位列表
			getList() {
				// const roleInfo = uni.getStorageSync('roleInfo')
				const {params,enterpriseId,searchKey} = this
				//调用公司招聘职位列表
				params.enterpriseId = enterpriseId;
        params.searchKey = searchKey;
				return applet_enterpriseJd_jdlist(params).then((res) => {
          if(params.currentPage == 1) {
             	this.list = [];
          }
					if(res.list && res.list.length) {
						this.list.push(...res.list)
						params.currentPage++
					}
					return res
				})
			},
      // 搜索列表
      tapSearch() {
        this.params.currentPage = 1;
        this.getList();
      },
      // 取消搜索
      clearSearch() {
        this.focus = false;
        uni.hideKeyboard();
        this.searchKey = ''
      }
		}
	}
</script>

<style lang="scss">
	.user-nav-postJob-component {
		background: #f1f1f1;
		min-height: 100%;
			// overflow-y: scroll;
		.no-data {
			width: 100%;
		}
    .search-ipt {
      margin: 40rpx 25rpx;
      box-sizing: border-box;
      width: 700rpx;
      .search-out {
        width: 100%;
        box-sizing: border-box;
        height: 40px;
        border-radius: 18px;
        border: solid 1px #f1f1f1;
        background-color: #ffffff;
        padding: 0 12.68rpx;

        i {
          font-size: 24px !important;
        }

        .icon {
          height: 30px;

          i {
            line-height: 30px;
            font-size: 20px;
          }
        }

        input {
          line-height: 54.34rpx;
          font-size: 14px;
          color: #9b9b9b;
          margin-left: 18.11rpx;
        }
      }

      .cancel {
        color: #5a5a5a;
        font-size: 13px;
        line-height: 60rpx;
        // padding: 0 20.98rpx;
        flex-wrap: nowrap;
      }
    }
		.jdbox {
			padding: 0 25rpx 40rpx 25rpx;
			.form-con {
				width: 700rpx;
				height: auto;
				box-sizing: border-box;
				padding: 25rpx;
				border-radius: 9.05rpx;
				background-color: #ffffff;
				margin-bottom: 40rpx;
				position: relative;

				&.mask:after {
					position: absolute;
					left: 0;
					right: 0;
					bottom: 0;
					top: 0;
					background: rgba($color: #000000, $alpha: .5);
					content: '';
					display: block;
					border-radius: 9.05rpx;
				}

				&.mask {
					.submit {
						z-index: 1000;
						position: absolute;
						left: 0;
						right: 0;
						bottom: 18.11rpx;
					}
				}

				.card {
					// margin-bottom: 32.6rpx;

					.left {
            max-width: 85%;
						.zw {
							font-size: 15px;
							font-weight: bold;
							color: #000000;
							margin-bottom: 30rpx;
						}

						.company {
							font-size: 13px;
							color: #5A5A5A;
							margin-bottom: 18.11rpx;
						}

						.welfare{
							display: inline-flex;
							margin: 0 20rpx 10rpx 0;
							border-radius: 10%;
							background-color: #e9e9e9;
							.welfarestyle{
								font-size: 22rpx;
								margin: 10rpx 15rpx;
								color: #5f5f5f;
								text-align: center;
							}
						}
					}

					.right {
						text {
							font-size: 15px;
							font-weight: bold;
							color: #D81A00;
						}
					}
				}

				.zw-detail {
					.title {
						font-weight: 600;
						color: #5A5A5A;
					}

					.pay {
						margin: 27.17rpx auto;

						.pay-title {
							font-size: 13px;
							font-weight: 600;
							color: #000000;
						}

						text {
							font-size: 13px;
							color: #5A5A5A;
						}
					}

					.video {
						view {
							font-size: 13px;
							color: #5A5A5A;
						}
					}

					.video-czbox {
						margin-top: 18.11rpx;
						font-size: 13px;
						color: #8A8A8A;

						.share {
							margin: auto 27.17rpx;
						}
					}
				}

				.submit {
					margin: 97.82rpx 41.66rpx auto;

					.submit-box {
						width: 271.73rpx;
						margin: 9.05rpx auto 0;
						border-radius: 36.23rpx;
						overflow: hidden;

						.open-job {
							background-color: #F9DEBD;
						}

						button {
							line-height: 72.46rpx;
							font-size: 16px;
							font-weight: 600;
						}
					}

					.submit-box2 {
						margin-top: 25.36rpx;
					}

					.del {
						margin-top: 27.17rpx;
						font-size: 16px;
						font-weight: 600;
						color: #BBBABB;
					}
				}
			}
		}
	}
</style>

