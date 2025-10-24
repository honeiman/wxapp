/*
* @Description: 	屏蔽设置页面
* @Version: 1.0.0
* 李松阳
*/
<template>
	<view class="search-join">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="隐私设置"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="join">
			<button type="default" class="block-btn" @tap="toBlock">已屏蔽企业</button>
			<view class="title"> 搜索企业屏蔽 </view>
			<view class="search-ipt flex between">
				<view class="search-out flex center-v">
					<color-view class="icon flex center" @tap="confirm">
						<i class="rdr rdrlinedesign-12" size="16"></i>
					</color-view>
					<input class="flex" type="text" confirm-type="search" :adjust-position="false" v-model="keyword" @confirm="confirm"
					 placeholder="请输入企业名称" />
				</view>
				<text class="cancel" @tap="confirm">搜索</text>
			</view>

			<view class="text-center" v-for="(item,index) in companylist" :key="index">
				<view class="item" :class="[item.check ? 'act' :'']" @tap="btn(index)">
					<view class="name">{{item.enterpriseName}}</view>
					<view class="number" :class="{isShield: item.isBlock}">{{item.isBlock ? '已设置屏蔽' : '未设置'}}</view>
				</view>
			</view>
			<no-data v-if="!companylist.length"></no-data>
			<view class="flex center submit-box">
				<view class="change-box">
					<bg-view>
						<button :loading="loading" @tap="submit" :style="{background:submitText === '取消屏蔽' ? '#d24630' : '#034462'}"> {{submitText}} </button>
					</bg-view>
				</view>
			</view>
      <view class="moreBtn flex right" v-if="showMore.companyMore"  @tap="navToCompanySet">
        更多 >
      </view>
		</view>
    <!-- 简历区域 -->
    <view class="join" v-if="resumeList.length">
      <view class="title"> 简历设置 </view>
      <view class="resume-info">
      	<view class="resume-info-item flex center between" v-for="(item,index) in resumeList" :key="item.resumeId"
      		:style="{right:'0'}">
      		<view class="flex">
      			<view class="resume-info-text">
      				<view :class="['resume-info-text-title',item.isDefault ? 'default-title':'']">{{item.resumeName}}.{{item.suffix}}</view>
      				<view :class="['resume-info-text-size']">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{{item.resumeUploadTime}}上传</view>
      			</view>
      		</view>
      		<view :class="['resume-btn flex center-v between']" @tap.stop="resumeSet(index)">
            {{item.privacyType}}
      		</view>
      	</view>
        <view class="moreBtn flex right" v-if="showMore.resumeMore" @tap="navToResumeSet">
          更多 >
        </view>
      </view>
      <!-- <no-data v-else></no-data> -->
    </view>
    <!-- 视频区域 -->
    <view class="join" v-if="videoList.length">
      <view class="title"> 视频设置 </view>
      <view class="video-info" style="padding-top: 36.23rpx;">
        <view class="video-card" v-for="(item,index) in videoList" :key="index">
        	<!-- <view class="video-top" v-if="item.isToped == 1 && isLoginUser">
        		<view class="top-icon iconfont icon-shipinzhidingbiaoji" style="font-size:31px;"></view>
        	</view> -->
        	<view class="gengduo" @tap="videoSet(item,index)">
        		<view class="click">{{item.permType}} ></view>
        	</view>
        	<view class="person-info flex">
        		<view class="avatar">
        			<image :src="item.avatar" mode="scaleToFill" />
        		</view>
        		<view class="name">
        			<view class="realName text-ellipsis" :class="personInfo.isEnterpriseFounder ? 'noPosition':''">{{item.realName || item.nickName}}</view>
        			<view class="postion flex" v-if="!personInfo.isEnterpriseFounder">
                <text class="text-ellipsis" v-if="item.jobTitle">{{ item.jobTitle}}</text>
                <text class="text-ellipsis" v-if="item.jobTitle && item.jobYear" style="margin: 0 10rpx">|</text>
                <text class="text-ellipsis" v-if="item.jobYear" >{{ item.jobYear }}</text>
                <text class="text-ellipsis" v-if="(item.jobTitle || item.jobYear) && item.degree" style="margin: 0 10rpx">|</text>
                <text class="text-ellipsis" v-if="item.degree">{{ item.degree }}</text>
                <text class="text-ellipsis" v-if="!item.jobYear && item.university" style="margin: 0 10rpx">|</text>
                <text class="text-ellipsis" v-if="!item.jobYear && item.university">{{ item.university }}</text>
        			</view>
        		</view>
        	</view>
        	<view v-if="item.videoUrl.length">
        	  <view class="video-box">
        	  	<image v-if="showVideo !== index" :src="item.videoCover | qiniuUrlDecrypt" class="cover" mode="widthFix" @tap.stop="play(index)"></image>
        	  	<image v-if="showVideo !== index" src="https://qiniu.chinardr.net/static/components/video/play.png" class="play" mode="aspectFit" @tap.stop="play(index)"></image>
        	  	<video v-if="showVideo == index" :src="item.videoUrl | qiniuUrlDecrypt" objectFit="contain" autoplay controls auto-pause-if-navigate auto-pause-if-open-native></video>
        	  </view>
        	  <view class="desc text-ellipsis">{{item.videoDesc}}</view>
        	  <view class="video-bottom flex center-v between">
        	  	<view class="position flex center-v">
        	  		<i class="rdr rdrweizhi"></i> {{item.location}}
        	  	</view>
        	  </view>
        	</view>
        </view>
        <view class="moreBtn flex right" v-if="showMore.videoMore" @tap="navToVideoSet">
          更多 >
        </view>
      </view>
    </view>
    <privacy-set :privacy="pannelData.showPrivacy" @handlePermSetShow="handlePermSetShow" :blackList="pannelData.blackList"
     @setPerm="setPerm" :permTypeNum="pannelData.permTypeNum" :objId="pannelData.objId" :objType="pannelData.objType"/>
	</view>
</template>

<script>
	import {
		applet_enterprise_block,
		applet_enterprise_likeSearch,
		applet_enterprise_cancelBlock,
		applet_enterprise_blockList
	} from '@/api/enterprise/index.js'
  import {
    applet_resume_List,
    applet_resume_setPerm,
    applet_video_setPerm,
    get_my_videoList
  } from '@/api/user'
	export default {
		data() {
			return {
				submitText: '屏蔽',
				companylist: [],//公司列表
				keyword: '',//搜索关键词
				loading: false,//加载显示控制
				params: {//请求数据分页参数
					currentPage: 1,
					pageSize: 10
				},
        // 视频列表
        videoList:[],
        // 播放视频index
        showVideo:null,
        // 简历列表
        resumeList:[],
        // 简历隐私权限映射
        permList: [
          ['1', '仅自己可见'],
          ['2', '所有雇主可见'],
          ['5', '仅认证雇主可见'],
          ['3', '仅粉丝可见'],
          ['4', '仅我关注可见'],
          ['0', '所有人可见']
        ],
        userid:uni.getStorageSync('userid'),
        // 隐私设置面板组件数据
        pannelData: {
          objId:'',
          objType:'video',
          showPrivacy:false,
          blackList:[],
          permTypeNum:null
        },
        showMore: {
          companyMore:false,
          resumeMore:false,
          videoMore:false
        }
			}
		},
		onLoad(){
			uni.$on('unblock-company', enterpriseId => {  //从屏蔽页面相应的监听，改变公司屏蔽状态
				const company = this.companylist.find( item => item.enterpriseId == enterpriseId )
				company.isBlock = false
				if(company.check) {  //从解除屏蔽页面返回如果当前解除的是选中企业，则改变submitText
					this.submitText = "屏蔽"
				}
			})
      this.getResumeList()
      this.getVideoList()
		},
		methods: {
		  //跳转到屏蔽页面
			toBlock(){
				uni.navigateTo({
					url:'/me-pages/privacy-block'
				})
			},
      //点击选中某一个公司
			btn(idx) {
				let {
					companylist
				} = this
				companylist.forEach((item, idx) => {
					item.check = false
				})
				companylist[idx].check = !companylist[idx].check
				if(companylist[idx].isBlock) {
					this.submitText = '取消屏蔽'
				}else {
					this.submitText = '屏蔽'
				}
				this.companylist = companylist
			},
      //点击确认请求加载公司列表
			confirm() {
				this.params.currentPage = 1
				this.getList().then(list => this.companylist = list)
			},
      //搜索关键词，请求搜索后的列表
			getList() {
				const {
					keyword
				} = this
        //向后台请求搜索数据
				return applet_enterprise_likeSearch({
					keyword,
					...this.params
				}).then(({
					list
				}) => {
				  //遍历列表，如果index为0则设置其check为true否则设置false
					list.forEach((item, idx) => {
						if (idx === 0) {
							item.check = true
							if(item.isBlock) {
								this.submitText = '取消屏蔽'
							}
						} else {
							item.check = false
						}
					})
          if(list.length > 2) {
            this.showMore.companyMore = true
            return list.slice(0,2)
          }
          this.showMore.companyMore = false
					return list
				})
			},
      //提交职位屏蔽数据
			submit() {
				const company = this.companylist.find(item => item.check)
				if(!company) {
					uni.showToast({
						title: '未选中任何企业',
						icon: 'error'
					})
					return
				}
				const {enterpriseId, enterpriseName} = company
				this.loading = true
				uni.showLoading({
					title: '加载中'
				})
				if(this.submitText == '屏蔽') {
					//向后台发送公司屏蔽请求
					applet_enterprise_block({
						enterpriseId,
						enterpriseName
					}).then(res => {
						uni.showLoading({
							title: '屏蔽成功'
						})
						//从公司列表中找到该公司并改变状态
						let idx = this.companylist.findIndex(item => item.enterpriseId === enterpriseId)
						this.companylist[idx].isBlock = !this.companylist[idx].isBlock
					}).finally(() => {
						this.loading = false
						this.submitText = '取消屏蔽'
						uni.hideLoading()
					})
				}else {
					//向后台发送接触屏蔽请求
					applet_enterprise_cancelBlock({
						enterpriseId
					}).then(res => {
						uni.showLoading({
							title: '取消屏蔽'
						})
						//从公司列表中找到该公司并改变状态
						let idx = this.companylist.findIndex(item => item.enterpriseId === enterpriseId)
						this.companylist[idx].isBlock = !this.companylist[idx].isBlock
					}).finally(() => {
						this.loading = false
						this.submitText = '屏蔽'
						uni.hideLoading()
					})
				}
			},
      // 前往屏蔽企业并监听数据更改
      navToCompanySet() {
        uni.navigateTo({
          url:`shield-page/shield-enterprises?searchKey=${this.keyword}`,
          events:{
            refreshCompany: (e) => {
              // console.log(e);
              this.confirm()
            }
          }
        })
      },
      // 获取简历列表
      getResumeList() {
        let privacyMap = new Map(this.permList)
        let params = {
          personid: uni.getStorageSync('userid')
        }
        applet_resume_List(params).then(res => {
          this.resumeList = res.length > 2 ? res.slice(0,2) : res
          if(res.length > 2) {
            this.showMore.resumeMore = true
          }
          if (res.length) {
            // 获取文件后缀名
            this.resumeList.map((item, index) => {
              let minSuffix = item.resumeUrl.slice(item.resumeUrl.length - 6, item.resumeUrl.length)
              item.suffix = minSuffix.slice(minSuffix.search(/\./) + 1, minSuffix.length)
              item.privacyType = privacyMap.get(String(item.permSet))
            })
          }
        })
      },
      // 简历隐私设置
      resumeSet(index) {
        let item = this.resumeList[index]
        this.pannelData = {
          objId: item.resumeId,
          objType:'resume',
          showPrivacy:true,
          blackList:item.blackList,
          permTypeNum:item.permSet
        }
      },
      // 前往简历权限设置
      navToResumeSet() {
        uni.navigateTo({
          url:`resume-set?personid=${uni.getStorageSync('userid')}`,
          events: {
            refreshResume:() =>{
              this.getResumeList()
            }
          }
        })
      },
      // 视频权限设置
      videoSet(item,index) {
        this.pannelData = {
          objId: item.videoId,
          objType:'video',
          showPrivacy:true,
          blackList:item.blackList,
          permTypeNum:item.permSet
        }
      },
      // 关闭权限设置pannel
      handlePermSetShow(e) {
        this.pannelData = {
          objId: '',
          objType:'video',
          showPrivacy:false,
          blackList:[],
          permTypeNum:null
        }
      },
      // 设置隐私
      setPerm(e) {
        if(this.pannelData.objType == 'video') {
          let params = {
            videoId: e.objId,
            permSet: e.currentPerm.value,
            blackList: e.blackList
          }
          applet_video_setPerm(params)
          .then(res => {
            let calcBlackList = e.blackList.map(item => {
              return {text:item}
            })
            const userid = uni.getStorageSync('userid')
            uni.$emit('setVideoPrivacy',{
              videoId:e.objId,
              permSet:e.currentPerm.value,
              blackList:calcBlackList
            })
            // 设置本地数据
            let setPermItem = this.videoList.filter(item => {
              return item.videoId == e.objId
            })[0]
            setPermItem.permType = e.currentPerm.name
            setPermItem.permSet = e.currentPerm.value
            setPermItem.blackList = e.blackList.map(item => {
              return {text:item}
            })
            // this.currentVideoPrivacy = e.currentPerm.value
            this.$store.commit('video/setVideoPrivacy',{
              userid:uni.getStorageSync('userid'),
              videoId:e.objId,
              privacyType:e.currentPerm.value,
              blackList:calcBlackList
            })
          },
          err => {
           //console.log(err);
          })
        }else {
          let params = {
            resumeId: e.objId,
            permSet: e.currentPerm.value,
            blackList: e.blackList,
          }
          applet_resume_setPerm(params).then((res) => {
            let setPermItem = this.resumeList.filter(item => {
              return item.resumeId == e.objId
            })[0]
            setPermItem.privacyType = e.currentPerm.name
            setPermItem.permSet = e.currentPerm.value
            setPermItem.blackList = e.blackList.map(item => {
              return {text:item}
            })
            return uni.showToast({
              title: '设置成功',
              icon: 'success',
              duration: 2000
            })
          });
        }
      },
      // 获取视频列表
      getVideoList() {
        let reqFlag = 'video/get_myVideoList'
        const params = {  // 请求接口参数
					currentPage: 1,
					pageSize: 6,
					videoType: "tadezhuye",
          personid:uni.getStorageSync('userid')
				}
        return get_my_videoList(params).then((res) => {
          let privacyMap = new Map(this.permList)
          let list
          if(res.list.length > 2) {
            this.showMore.videoMore = true
            list = res.list.slice(0,2)
          }else {
            this.showMore.videoMore = false
            list = res.list
          }
          list.map(item => {
            item.permType = privacyMap.get(String(item.permSet))
          })
          this.videoList = list
        })
      },
      // 播放视频
      play(idx) {
        this.showVideo = idx
      },
      // 前往视频隐私设置并监听数据变化
      navToVideoSet() {
       uni.navigateTo({
         url:`shield-page/shield-video?userid=${uni.getStorageSync('userid')}`,
         events:{
           refreshVideo:() => {
             this.getVideoList()
           }
         }
       })
      }
    },
	}
</script>

<style lang="scss">
  .moreBtn {
    color: #034462;
    line-height: 54.34rpx;
    margin-top: 27.17rpx;
  }
	.search-join {
		min-height: 100vh;
		box-sizing: border-box;
		background: #f1f1f1;
		padding-bottom: 181.15rpx;

		.block-btn {
			position: absolute;
			right: 36.23rpx;
			top: 32.11rpx;
			font-size: 12px;
		}
		.join {
			padding: 0 28.98rpx 36.23rpx;
			position: relative;
      background-color: #FFF;
      width: 95%;
      margin: auto;
      margin-top: 36.23rpx;
      box-sizing: border-box;
      border-radius: 18.11rpx;
      box-shadow: 0px 3px 8px 0px #E9E9E9;
			.title {
				line-height: 45.28rpx;
				font-size: 18px;
				font-weight: 600;
        padding: 41.66rpx 0 18.11rpx;
        border-bottom: 1.81rpx solid #efefef;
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
					margin:0 9.05rpx ;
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
          &.isShield {
            color: #d24630;
          }
				}
			}

			.submit-box {
				margin-top: 36.23rpx;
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

			.search-ipt {
				padding: 17px 0 17px 0rpx;
				box-sizing: border-box;
				margin-bottom: 21.73rpx;

				.search-out {
					width: 90%;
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
					font-size: 13px;
					font-weight: 600;
					line-height: 54.34rpx;
					// padding: 0 28.98rpx;
				}
			}

		}
    .video-card {
    	padding: 0 30rpx;
    	padding-top: 26rpx;
    	margin-bottom: 26rpx;
    	padding-bottom: 26rpx;
    	background: #FFFFFF;
    	box-shadow: 0px 0px 4px 0px #E9E9E9;
    	border-radius: 18.11rpx;
    	// overflow: hidden;
    	position: relative;
    	.video-top {
    		position: absolute;
    		top: -1.7rpx;
    		left: 0;
    		.top-icon {
    			color: #034462;
    		}
    	}
    	.gengduo {
    		font-size: 13px;
    		position: absolute;
    		// top: 0rpx;
    		right: 34rpx;
    		z-index: 100;
    	}
    	.person-info {
    		position: relative;
    		.avatar {
    			width: 68.84rpx;
    			height: 68.84rpx;
    			border-radius: 50%;
    			background-color: #CCCCCC;
    			font-size: 22px;
    			margin-right: 27.17rpx;
    			overflow: hidden;
    			image {
    				width: 100%;
    				height: 100%;
    			}
    		}
    		.name {
    			width: 362.31rpx;
          height: 100%;
    			.realName {
    				font-size: 14px;
    				color: #000;
            font-weight: bold;
    				line-height: 32.6rpx;
    				height: 32.6rpx;
    				margin-bottom: 9.05rpx;
            &.noPosition {
              line-height: 65.2rpx;
              height: 65.2rpx;
            }
    			}
    		}
    		.postion {
    			font-size: 12px;
    			color: #5a5a5a;
    			font-weight: bold;
    			height: 32.6rpx;
    			line-height: 32.6rpx;
    		}
    	}
    	.video-box {
    		margin-top: 27.17rpx;
    		border-top-left-radius: 5px;
    		border-top-right-radius: 5px;
    		position: relative;
    		overflow: hidden;
    		height: 80%;
    		background-color: #fff;
    		video {
    			width: 100%;
          height: 362.31rpx;
    		}
    		.cover {
    			margin: auto;
    			display: block;
    			// height: 100%;
    			width: 100%;
    		}
    		.play {
    			width:110rpx;
    			height: 110rpx;
    			position: absolute;
    			left: 50%;
    			top: 50%;
    			margin-left: -55rpx;
    			margin-top: -55rpx;
    		}
    	}
    	.desc {
    		margin-top: 14rpx;
    		font-size: 13px;
    		line-height: 34.42rpx;
    		color: #5a5a5a;
    		width: 100%;
    	}
    	.position {
    		color: #8a8a8a;
    		font-size: 13px;
        margin-top: 27.17rpx;
    		.rdrweizhi {
    			font-size: 18px !important;
    		}
    	}
    }
    .resume-info {
      width: 100%;
      .resume-info-item {
        width: 100%;
        min-height: 160rpx;
        box-sizing: border-box;
        border-bottom: 1.81rpx solid #efefef;
        position: relative;
        .resume-info-img {
          font-size: 100.46rpx;
          margin-right: 10.23rpx;
        }
        .resume-info-text {
          line-height: 100%;
          width: 50vw;
          word-break: break-all;
          padding-top: 9.05rpx;
          .resume-info-text-size {
            font-size: 12px;
            color: #5A5A5A;
            margin-top: 36.23rpx;
          }
        }
        .resume-btn {
          color: #5A5A5A;
          max-width: 30vw;
          font-size: 28.36rpx;
          &::after {
            content: ">";
            margin-left: 9.05rpx;
          }
        }
      }
    }
  }
</style>
