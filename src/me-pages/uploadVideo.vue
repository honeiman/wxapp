  /*
   * @Description: 视频上传页面
   * @Version: 1.0.0
   * mikahuang
   */
  <template>
	<view class="upload-page">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="上传视频作品"
			@clickLeft="backProc" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="upload-form">
			<view class="flex between tit center-v">
				<view class="title"> 请上传本地制作好的视频</view>

				<view class="auth_location" v-if="!auth">
					<button type="default" open-type="openSetting" bindopensetting="bindopensetting">去授权位置信息</button>
				</view>
			</view>

			<view class="form-con">
        <view class="card">
        	<view class="flex center-v">
        		<view class="label flex center-v">
        			<view>
        				<view>描</view>
        				<view>述</view>
        			</view>
        			<text class="Required">*</text>
        		</view>
        		<view class="info">
        			<textarea maxlength="100"  v-model="videoDesc" placeholder="写一段精彩的描述吧,100字内" auto-height :disabled="textareaDisabled">
        			</textarea>
        		</view>

        	</view>
        	<view class="flex tag_wrap" v-if="openType === 'upload'">
        		<!-- <view class="tag" v-for="(item,idx) in tag_array" :key="idx">
        			<text class="tagLength">{{tag_array[idx]}}</text>
        		</view> -->
        		<view class="tag" @tap="addTag" v-if="uploadResumeFlag">#标签</view>
        		<view class="tag" @tap="addqiuzhi" v-if="role!=='recruiter'?true: false">#求职</view>
        		<view class="tag" @tap="addzhaopin" v-else>#招聘</view>
        		<view class="tag" @tap="addzhishi" v-if="uploadResumeFlag">#知识分享</view>
        	</view>

        </view>
				<view class="flex card" style="flex-wrap: wrap;">
					<view class="label"> 选择视频 </view>
					<view class="info">
						<view :class="[loadingUpload ? 'actUpload' : 'upload-btn']">
							<bg-view>
								<button @tap="chooseVideo" :loading="loadingUpload" :disabled="loadingUpload || compression || openType !== 'upload'">
									{{loadingUpload ? '上传中' + progress + '%' : (compression ? '压缩中...' : '选择')}}
								</button>
							</bg-view>
						</view>
						<view class="video-box">
							<video v-if="uploadUrl" class="video-obj" objectFit="cover" :src="uploadUrl" @loadedmetadata="loadedmetadata"></video>
							<view v-if="isShowCover" class="video-cover"><image v-if="isShowCover" :src="videoCover" mode="aspectFill"></image></view>
							<bg-view v-if="uploadUrl" class="video-select">
                <button @tap="jumpToSelectVideoCover">选择视频封面</button>
                <image :src="shareCover" mode="widthFix" v-if="shareCover" style="width: 100%;margin-top: 18.11rpx;"></image>
                <button @tap="forwardCover" :style="{marginTop: shareCover ? '' : '10rpx'}">选择转发封面</button>
              </bg-view>
						</view>
					</view>
          <view class="toast">
            <text>• 视频大小不要超过100M</text>
            <text>• 一般视频简历或作品时长1-2min左右为佳</text>
            <text>• 如果您有更专业的干货分享，建议分段上传</text>
          </view>
				</view>

				<!-- <view class="flex card" v-if="isOfficialUser">
					<view class="label"> 手机号 </view>
					<view class="info flex between">
						<input type="number" v-model="phoneNumber" placeholder="请输入此视频需要绑定的手机号" />
					</view>
				</view> -->
				<view class="flex card" v-if="openType === 'upload'">
					<view class="label">
						<text class="videoType"> 视频类型 </text>
						<text class="Required">*</text>
					</view>
					<view class="info">
						<picker @change="videoTypeChange" :value="videoTypeIdx" :range="videoTypeList" range-key="name">
							<view class="flex right center-v check-box">
								<text :class="[videoType ? 'checked' : '', 'value']">{{videoType ? videoType.name : "请选择"}}</text>
								<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
							</view>
						</picker>
					</view>
				</view>

        <view class="flex card" v-if="isEnterpriseHr && jdTypeList.length>0 && openType==='upload' ">
        	<view class="label">
        		<text class="videoType"> 关联职位 </text>
        	</view>
        	<view class="info">
        		<picker @change="jdTypeChange" :value="jdTypeIdx" :range="jdTypeList" range-key="name">
        			<view class="flex right center-v check-box">
        				<text :class="[jdType ? 'checked' : '', 'value']">{{jdType ? jdType.name : "请选择"}}</text>
        				<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
        			</view>
        		</picker>
        	</view>
        </view>

				<view class="flex card" @tap="handlePermSetShow(true)" v-if="openType === 'upload'">
					<view class="label">
						<text>隐私设置</text>
					</view>
					<view class="info">
							<view class="flex right center-v check-box">
								<text :class="[privacyType ? 'checked' : '', 'value']">{{privacyType ? privacyType : "请选择"}}</text>
								<uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
							</view>
					</view>
				</view>

				<view class="city flex center-v" v-if="location">
					<i class="rdr rdrweizhi"></i> {{location}}
				</view>
        <view class="agreement flex center"  v-if="showAgreement" @tap.stop="agreementStatus = !agreementStatus">
          <uni-icons :type="agreementStatus ? 'checkbox-filled' : 'circle'" color="#5B5B5B" size="18"></uni-icons>
          <view style="margin-left: 9.05rpx;">
            我已阅读并同意<text @tap.stop="toAgreement(0)">《隐私政策》</text>和<text @tap.stop="toAgreement(1)">《用户协议》</text>
          </view>
        </view>
				<view class="submit-box">
					<bg-view>
						<!-- <button @tap="submit" type="default" :disabled="disabled">确认发布</button> -->
						<button @tap="submitToast" type="default"  :disabled="disabled">{{openType === 'edit' ? "确认更新" : "确认发布"}}</button>
					</bg-view>
				</view>
			</view>

			<uni-popup ref="popup" type="dialog">
				<uni-popup-dialog type="input" title="提示" :content="popupTitle" :duration="2000" :before-close="true" @close="close"
				 @confirm="confirm"></uni-popup-dialog>
			</uni-popup>

			<uni-popup ref="popup2" type="dialog">
				<uni-popup-dialog type="input" title="提示" :content="`您还未发布${videoTypeName}, 是否去发布${videoTypeName}？`" :duration="2000" :before-close="true" @close="close2"
				 @confirm="confirm"></uni-popup-dialog>
			</uni-popup>
		</view>
    <template v-if="preloadeCoverList.length">
      <image  v-for="(item,index) in preloadeCoverList" :key='index' :src="uploadUrl+'?vframe/jpg/offset/'+item+'&imageView2/2/q/50/interlace/1'" mode="aspectFill" style="opacity: 0;visibility: hidden;width: 0;height: 0;"></image>
    </template>
    <privacy-set :privacy="privacy" @handlePermSetShow="handlePermSetShow" :blackList="shield_array"
      @setPerm="handleSelectPrivacy" :permTypeNum="select_privacy_id" objType="video"/>
	</view>
</template>

<script>
	import {
		mapState
	} from "vuex";
	import {
		get_video_type_list,
    applet_qqMap_getMapGeocoder
	} from "@/api/common";
	import {
		applet_video_publish2,
		applet_video_upload2,
    applet_video_update2
	} from "@/api/video";
	import {
		check_user_isOfficalUser
	} from '@/api/user';
  import {
  	enterprise_getJdListForBindVideo
  } from '@/api/enterprise';
	import {
		baseURL
	} from '@/utils/const.js';
	import wxauth from '@/utils/wxauth.js'
	import qiniuUploader from "@/utils/qiniuUploader";
	import dayjs from 'dayjs';

	export default {
		data() {
			return {
				uploadResumeFlag: true,
				// shield:'',         //屏蔽框输入内容
				shield_array:[] ,     //屏蔽框输入内容的数组
				privacy: false,    //隐私设置窗口的开关
				title: '',         //标题
        disabled: false,
				textareaDisabled:'',//隐私设置时禁止输入框
				tag_array : [],  //标签数组
				stop:true,             //敏感词检测
				privacyType:'',  //隐私设置类型(name)
				select_privacy_id: '0' ,   //屏蔽选择列表的id
				//check表单填写合法性
				check: false,
				//上传loading
				loadingUpload: false,
				//视频类型列表
				videoTypeList: [],
				//选择的视频类型
				videoType: null,
				// 当前选择视频类型的下标
				videoTypeIdx: 0,
        // {"id":"637b4b2fb9b7305ae935a8db","name":"产品经理"},{"id":"634906f7148f57d1b2998b8c","name":"总裁/总经理/CEO"},{"id":"634907e4ec694cd1c0b81334","name":"高级管理职位"}

        //视频类型列表
        jdTypeList: [],
        //选择的视频类型
        jdType: null,
        // 当前选择视频类型的下标
        jdTypeIdx: 0,
				//上传url
				uploadUrl: "",
				//视频id
				videoId: null,
				//视频封面
				videoCover:"",
        // 视频转发封面
        shareCover:'',
				//视频宽度
				videoWidth:0,
				//视频高度
				videoHeight:0,
				//视频时长
				videoDuration:0,
				videoSize:0,
				//是否显示封面
				isShowCover:false,
				// 描述
				videoDesc: '',
				//是否有授权设置
				auth: true,
				//上传进度
				progress: 0,
				//地理位置
				location: '',
				//手机号码
				phoneNumber: '',
				//手机号按钮loading
				loadingPhone: false,
				//info
				info:{},
				//弹窗标题
				popupTitle:'弹窗标题',
				//用于生成第二个弹窗的content
				videoTypeName:'',
				//是否有填写基础信息
				flag: true,
				//人大人官方账号标识，默认值为false
				// isOfficialUser: false,
				compression: false,
				userCurrentTabchoose: 0,
        showAgreement: !uni.getStorageSync('privacyAuth'), // 是否展示用户协议勾选框
        agreementStatus: false, //用户协议勾选状态
        // 是否编辑模式 默认上传
        openType:'upload',
        // 上级页面标识，用于快速注册跳转去除相关验证
        fromPath:''
			};
		},
		computed: {
			...mapState({
				role: state => state.user.role,
				isEnterpriseHr: state => state.user.isEnterpriseHr,
				isEnterpriseFounder: state => state.user.isEnterpriseFounder,
				token: state => state.user.token,
				hasAuth: state => state.user.hasAuth,
				userCardInfo: state => state.user.userCardInfo
			}),
			getTags(){
        //挑出写的标签存入数组
				let zzz = this.videoDesc + " ";
				zzz = zzz.match(/#(\S*)/g);
				this.tag_array = zzz;
				// console.log(this.tag_array)
			},
      // 封面图预加载
      preloadeCoverList() {
        if(this.uploadUrl && this.videoDuration > 20) {
          let listRange = parseInt(this.videoDuration * 0.6)
          let coverList = Array(listRange).fill().map((item,index) => {
            return index
          })
          return coverList
        }
        return []
      }
		},
		//onLoad事件
		onLoad(opt) {
      this.userCurrentTabchoose = parseInt(opt.userCurrentTab) || 0;
      this.fromPath = opt?.place || ''
      // console.log(opt);
      if(opt && opt.openType) {
        this.openType = opt.openType
        const eventChannel = this.getOpenerEventChannel();
        eventChannel.on('acceptDataFromOpenerPage', (data)=> {
          this.videoId = data.videoId
          this.uploadUrl = this.qiniuUrlDecrypt(data.videoUrl)
          // 兼容部分后台上传，以及旧视频无视频时长
          if(data.videoDuration < 10) {
            uni.showLoading({
              mask: true
            })
          }else {
            this.videoDuration = data.videoDuration
          }
          this.videoDesc = data.videoDesc
        })
      }
			// this.checkOfficialUser();
			if(this.videoTypeList.length == 0){
				//获取视频类型
				get_video_type_list().then(res => {
					let videoTypeArr = []
					if(this.role == 'recruiter') {
						this.videoTypeList = res
					}
					else {
						if(this.userCurrentTabchoose == 1){
							//人才简历视频
							videoTypeArr = [res.find(o => o.id === '5fbf82ab06399a225d37ea42')]
							this.uploadResumeFlag = false
						}
						else {
							videoTypeArr = res
						}
						this.videoTypeList = videoTypeArr
					}
				})
			}

			//获取hr发布的职位
			if(this.isEnterpriseHr){
				if(this.jdTypeList.length == 0){
					let hrUserId = this.userCardInfo.myCardInfo.userid;
					let enterpriseId = this.userCardInfo.myCardInfo.enterpriseId;
					//获取jd列表
					enterprise_getJdListForBindVideo({hrUserId,enterpriseId}).then(res => {
					   this.jdTypeList = res.list || [];
					});
					// //暂时关闭功能
					// this.jdTypeList = [];
				}
			}
			else{
				this.jdTypeList = [];
			}


			//获取地址位置
			uni.getSetting({
				success: (res) => {
					if (!res.authSetting['scope.userLocation']) {
						this.auth = false
						wx.authorize({
							scope: 'scope.userLocation',
							success: () => {
								this.auth = true

								this.getLocation()
							}
						})
					} else {
						this.auth = true
						this.getLocation()
					}
				},
				fail: () => {
					this.auth = false
				}
			})
		},
		//onShow事件
		onShow() {
			qiniuUploader.initQiniu(baseURL);
			// uni.showLoading({
			// 	title:'加载中'
			// })
			// 判断是否填写基础信息，如果没有则弹窗提示， 发布按钮状态也需要根据基础信息填写情况控制禁用状态
      let res = this.userCardInfo || {};
      const{haveCareer,userRole} = res.myCardInfo;
      if(userRole && (userRole === 1 || userRole === 2) && !this.fromPath.length){
        if(!haveCareer){
          if(userRole === 1){
            this.popupTitle = '您还未填写求职信息，请先完善求职信息'
            this.$refs.popup.open()
          } else {
            this.popupTitle = '您还未填写基础信息，请先完善基础信息'
            this.$refs.popup.open()
          }
          this.flag = false
        }
      }


		if(userRole == 2){
			if(!this.userCardInfo.myCardInfo.isEnterpriseEnabled){
			  this.toast("企业功能已被禁用,请到客服中心联系客服处理");
			  this.disabled = true;
			  return;
			}
		}
	},
	methods: {
    backProc() {
      if(this.uploadUrl && this.openType === 'upload') {
        uni.showModal({
          title:'提示',
          content:'您的视频还未发布，是否继续发布?'
        })
        .then(res => {
          if(res[1].cancel) {
            this.back()
          }
        })
      }else {
        this.back()
      }
    },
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
      // 控制隐私设置弹窗显示
      handlePermSetShow(status) {
        this.privacy = status
      },
      handleSelectPrivacy(e) {
        this.privacyType = e.currentPerm.name
        this.shield_array = e.blackList
        this.select_privacy_id = e.currentPerm.value
       //console.log(e);
      },
			//增加标签#
			addTag(){
				this.videoDesc = this.videoDesc + "#"
			},
			addqiuzhi(){
				this.videoDesc = this.videoDesc + "#" +"求职"+" "
			},
			addzhaopin(){
				this.videoDesc = this.videoDesc + "#" +"招聘"+" "
			},
			addzhishi(){
				this.videoDesc = this.videoDesc + "#" +"知识"+" "
			},

			//跳转选择视频封面
			jumpToSelectVideoCover() {
				let videoUrl = encodeURIComponent(this.uploadUrl);
				let duration = parseInt(this.videoDuration) || 10;
				const url = `/util_pages/select-video-cover?videoUrl=${videoUrl}&duration=${duration}`;
				uni.navigateTo({
					url,
					//  为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
					events: {
						backPostData: (res) => {
							this.videoCover = res.data.coverImage;
							if(this.videoCover) {
								this.isShowCover = true;
							}
						},
					},
					fail(err) {
						console.log(err)
					}
				});
			},
      forwardCover() {
        uni.navigateTo({
          url:'/util_pages/select-wxforward-cover',
          events: {
            postForwardCover:(res)=> {
              // console.log(res.url);
              this.shareCover = res.url || ''
            }
          },
          success: (res) => {
            res.eventChannel.emit('acceptDataFromOpenerPage', {
              videoUrl:this.uploadUrl,
              videoDuration:this.videoDuration
            })
          }
        })
      },
			//判断是否是人大人官方账号
			// checkOfficialUser() {
			// 	return check_user_isOfficalUser().then(res => {
			// 		this.isOfficialUser = res.isOfficialUser
			// 	})
			// },
      // 加载视频元数据，用于纠正部分视频时长错误问题
      loadedmetadata(e) {
        this.videoDuration = e.detail.duration
        uni.hideLoading()
      },
			//获取job信息
			getJobList(params){
				return 	[];
				// return 	post_my_getJobLink(params)
			},
			//弹窗成功事件
			confirm() {
				uni.switchTab({
					url:'/tabBar/me/index'
				})
			},
			//弹窗关闭
			close(){
				// 弹窗关闭
				this.$refs.popup.close()
				this.back()
			},
			//弹窗关闭popup2
			close2(){
				this.$refs.popup2.close()
			},
			//打开授权页面回调
			bindopensetting() {
			},
			// 获取定位
			getLocation(call) {
				uni.getLocation({
					success: (result) => {
						const {
							latitude,
							longitude
						} = result;
						//坐标反解析
            applet_qqMap_getMapGeocoder({lat:latitude,lng:longitude})
            .then(res => {
              this.location = res.geoInfo.city
              uni.setStorageSync('location', res.geoInfo)
            },
            err => {
             //console.log(err);
              //this.toast('拒绝授权获取位置信息可能导致无法发布视频')
              this.auth = false
            })
					},
					fail: err => {
						// 开启自定义授权
						this.auth = false
					}
				})
			},
			// 提交
			async submit(){
				const {
					videoType,
          jdType
				} = this;

				if (!this.uploadUrl){
					uni.showToast({
						icon:'none',
						title:"请先上传视频"
					})
					return false
				}

				if (!this.videoDesc){
					uni.showToast({
						icon:'none',
						title:"视频描述需要填写"
					})
					return false
				}
				if ( (videoType && !videoType.id) || !videoType){
					uni.showToast({
						icon:'none',
						title:"视频类型需要选择"
					})
					return false
				}
				//检测是否授权用户信息
				const {
					videoId,
					check,
					phoneNumber,
					location
				} = this;
				const videoDesc = (this.videoDesc || "").trim() //简介字符串去空
				if (!videoId || !videoType.id || !videoDesc) {
					this.toast('表单信息不能为空');
					return false;
				}

				const permSet = this.select_privacy_id
				//const videoTitle = this.title       //视频标题
				const videoTag = this.tag_array     //视频标签
				const blackList = this.shield_array  //视频黑名单
				let videoCover = this.videoCover;
        let jdId = "";
        if(jdType && jdType.id){
          jdId = jdType.id;
        }

				// 判断非空
				const params = {
					blackList,
					videoTag,
					videoId,
					videoCover,
					type: videoType.id,
					permSet,
					videoDesc,
					phoneNumber,
					jdId,
					location,
          shareCover: this.shareCover
				};
				const msg = videoDesc
				this.stop = await this.sensitiveDetection(msg)
				if(!this.stop){
					 return false;
				 }

				 let confirmContent = '确认要发布该视频?';
				 if(videoType.id == '604733e8e7a8545d9a2ca194'){
				    confirmContent = '合伙人视频需要后台审核后才能展示,确认要发布该视频?';
				 }

				 let pthis = this;
				 uni.showModal({
				     title: '提示',
				     content: confirmContent,
				     success: function (result) {
				         if (result.confirm) {
				            //发布视频
				            applet_video_publish2(params).then(res => {
				              if(pthis.showAgreement) {
				                uni.setStorageSync('privacyAuth',true)
				              }
				            	const userid = uni.getStorageSync('userid')
				            	pthis.$store.commit('video/delete_userVideoList',userid)
                      // 用于快速注册的上传状态更新
                      const channel = pthis.getOpenerEventChannel()
                      channel.emit('refreshUploaded')
				              uni.showModal({
				                showCancel:false,
				                content:'发布成功',
				              })
                      .then(res => {
                        return pthis.sub_wx_mpMsg()
                      }).catch(() => uni.navigateBack())
				            });
				         }
				         else if (result.cancel) {
				            //console.log('用户点击取消')
				             return
				         }
				     }
				 })
			},
			submitToast() {
        if(this.showAgreement && !this.agreementStatus){
          this.toast('请认真阅读相关协议并勾选后上传视频')
          return
        }
				const vm_this = this
				// 启用编辑/上传
        if(this.openType === 'edit') {
          vm_this.updateVideo();
        }else {
          vm_this.submit();
        }
			},
      // 更新视频信息
      async updateVideo() {
        const videoTag = this.tag_array     //视频标签
        const {
        	videoId,
        	videoCover,
        	videoDesc,
        	shareCover
        } = this;
        // 判断非空
        const params = {
        	// videoTag,
        	videoId,
        	videoCover,
        	videoDesc,
          shareCover
        };
				if(!videoDesc) {
					return this.toast('视频描述不能为空！')
				}
        const msg = videoDesc
        this.stop = await this.sensitiveDetection(msg)
        if(!this.stop){
          return false;
        }
        let confirmContent = '确认要更新该视频?';
        // if(videoType.id == '604733e8e7a8545d9a2ca194'){
        //    confirmContent = '合伙人视频类型,需要后台审核后才能展示,确认要发布该视频?';
        // }
        let pthis = this;
        uni.showModal({
          title: '提示',
          content: confirmContent,
          success: function (result) {
            if(result.confirm) {
              //发布视频
              applet_video_update2(params).then(res => {
                if(pthis.showAgreement) {
                  uni.setStorageSync('privacyAuth',true)
                }
                const userid = uni.getStorageSync('userid')
                pthis.$store.commit('video/delete_userVideoList',userid)
                // pthis.subMsg('wIxZlS0Q6WzPkwstUebWXtMmOY_szq4YPDP8IiZKFYM')
                uni.showModal({
                  showCancel:false,
                  content:'更新成功',
                  success() {
                    const eventChannel = pthis.getOpenerEventChannel()
                    eventChannel.emit('updateForEnterprise', {
                    	updated:true
                    });
                    uni.navigateBack()
                  }
                })
              });
            }
            else if (result.cancel) {
              return
            }
          }
        })
      },
			// //toggleCheck
			// toggleCheck() {
			// 	this.check = !this.check;
			// },
			// 选择视频类型
			videoTypeChange(e) {
				const {
					value
				} = e.detail
				this.videoType = this.videoTypeList[Number(value)];
			},
      // 选择视频类型
      jdTypeChange(e) {
      	const {
      		value
      	} = e.detail
      	this.jdType = this.jdTypeList[Number(value)];
      },
			// 选择视频上传
			chooseVideo() {
        qiniuUploader.initQiniu(baseURL);
				this.chooseUpload();
			},
			//前端直传视频到七牛云
			async uploadVideo(event, compressResult){
				let videoWidth = event.width || 1;
				let videoHeight = event.height || 1;
				let videoDuration = event.duration || 1;
				let videoSize = event.size || 1;
				let wxTempPathFileName = event.tempFilePath;
        //压缩成功的返回值
				if(compressResult && compressResult.size && compressResult.tempFilePath){
					videoSize = compressResult.size * 1024;
					wxTempPathFileName = compressResult.tempFilePath;
				}

        //微信临时文件地址无效
				if(!wxTempPathFileName){
					this.toast('上传失败,微信临时文件地址无效');
					this.progress = 0;
					this.loadingUpload = false;
					this.uploadUrl ="";
					this.isShowCover = false;
					getApp().logTrack.track('error',{errorType:'videoUpload',errorDesc:'微信临时文件地址无效',errorMsg:''});
					return;
				}


				let userid = uni.getStorageSync('userid');
				let _uploadFileNameKey = "video_" + userid + "_" + dayjs().format('YYYYMMDDHHmmss');
				let qiniuFileNameKey = _uploadFileNameKey + ".mp4";

        //第一次上传
        let uploadResult = await this.uploadVideoToQiniu(wxTempPathFileName, qiniuFileNameKey, 0);
        let fileURL = uploadResult.fileURL;
        //如果上传失败则开启重试机制
        //目前失败重试3次
        if(!fileURL){
            let tryTimes = 0;
            let maxTimes = 3;
            while(tryTimes<maxTimes){
                tryTimes++;
                this.toast(`上传失败,准备重试中,第${tryTimes}次...`);
                uploadResult = await this.uploadVideoToQiniu(wxTempPathFileName, qiniuFileNameKey, tryTimes);
                fileURL = uploadResult.fileURL;
                if(fileURL){
                  break;
                }
            }
        }

        if(!fileURL){
          this.toast('上传失败,网络连接异常,建议切换网络后重试');
          return;
        }

        //上传成功后信息保存后台
        if(fileURL){
         let videoName = qiniuFileNameKey;
         let videoUrl = fileURL;
         let videoCover = fileURL + "?vframe/jpg/offset/0";
         //上传七牛云后在插入上传记录
          applet_video_upload2({
           videoName,
           videoUrl,
           videoCover,
           videoWidth,
           videoHeight,
           videoDuration,
           videoSize
          }).then(res => {
           this.uploadUrl = res.videoUrl;
           this.videoId = res._id;
           this.videoCover = res.videoCover;
           this.videoWidth= res.videoWidth;
           this.videoHeight= res.videoHeight;
           this.videoDuration = res.videoDuration;
           this.videoSize = res.videoSize;
           this.loadingUpload = false;
           this.progress = 0;
           this.toast('上传成功');
          });
        }

			},
      //七牛前端直传
      uploadVideoToQiniu(wxTempPathFileName, qiniuFileNameKey, times){
        return new Promise((resolve,reject)=>{
            //有助于上传失败,重试的情况下增加成功率
            setTimeout(() => {
               //上传
               qiniuUploader.upload(wxTempPathFileName, (res) => {
                  if(!res || !res.fileURL || res.fileURL.indexOf("undefined") > -1){
                     this.progress = 0;
                     this.loadingUpload = false;
                     this.uploadUrl ="";
                     this.isShowCover = false;
                     console.log(res);
                     getApp().logTrack.track('error',{errorType:'videoUpload',errorDesc:'对象存储fileURL异常',errorMsg:JSON.stringify(res)});
                     resolve({fileURL:""});
                     return;
                  }
                  resolve(res);
                },
                (error) => {
                  this.progress = 0;
                  this.loadingUpload = false;
                  this.uploadUrl ="";
                  this.isShowCover = false;
                  console.error('error: ' + JSON.stringify(error));
                  getApp().logTrack.track('error',{errorType:'videoUpload',errorDesc:'上传失败,网络连接异常',errorMsg:JSON.stringify(error)});
                  resolve({fileURL:""});
                },
                {
                  key: qiniuFileNameKey
                },
                (progress) => {
                  this.progress = progress.progress;
                  //console.log('上传进度', progress.progress);
                  //console.log('已经上传的数据长度', progress.totalBytesSent);
                  //console.log('预期需要上传的数据总长度', progress.totalBytesExpectedToSend);
                },
                // cancelTask => {
                // 	//that.setData({ cancelTask })
                // }
               );


            },times*1000);

        });

      },
			//选择视频文件
			chooseUpload() {
				//console.log('333')
				const _this = this
				uni.showLoading({
					title:'请稍等片刻',
					mask: true
				});
				//选择视频
				uni.chooseVideo({
					// 默认从相册选择视频
					// 此处参数为数组
					sourceType: ["album"],
					// 不压缩,质量差,容易失败
					compressed: false,
					success: (e) => {
            try{
              let self = this;
              let _event = {tempFilePath : e.tempFilePath, width: e.width, height: e.height, duration: e.duration, size: e.size};
              let {duration,tempFilePath,size} = e;
              uni.hideLoading();
              //获取文件扩展名称
              let extFileType = tempFilePath.split(".").pop().toLowerCase();
              if(extFileType != "mp4") {
                wx.showToast({
                  icon:'none',
                  title: '请选择mp4格式的视频',
                  duration: 3000
                })
              	return;
              }

              if(size > 1024*1024*100) {
                 wx.showToast({
                  icon:'none',
                  title: '视频文件过大',
                  duration: 3000
                 })
              	return
              }

              //视频大于10m压缩上传
              if(size > 1024*1024*10){
              	//压缩
              	this.compressVideo(tempFilePath,
              		function(compressResult){
              			//size为kb,压缩后大小大于100M,拦截
              			// if(compressResult.size > 1024*100){
              			// 	self.toast('上传失败,视频压缩后仍然过大')
              			// 	getApp().logTrack.track('error',{errorType:'videoUpload',errorDesc:'压缩后视频过大,达到上传阈值',errorMsg:compressResult.size});
              			//   return;
                    //    }
              			self.loadingUpload = true;
              			self.uploadVideo(_event, compressResult);
              		},
              		function(){
              			// if(size > 1024*1024*100){
              			// 	self.toast('上传失败,视频过大');
                    //      getApp().logTrack.track('error',{errorType:'videoUpload',errorDesc:'无法压缩视频过大,达到上传阈值',errorMsg:compressResult.size});
              			// 	return;
              			// }
                    //压缩失败也上传
              			self.loadingUpload = true;
              			self.uploadVideo(_event);
              		}
              	);
              }
              else{
              	//视频小于10m直接上传
              	self.loadingUpload = true;
              	self.uploadVideo(_event);
              }
            }
            catch(e){
              console.log('选择压缩上传视频中出错', e);
              getApp().logTrack.track('error',{errorType:'chooseVideo',errorDesc:'选择压缩上传视频中出错',errorMsg:JSON.stringify(e)});
            }
					},
					fail: (e) => {
						uni.hideLoading()
						// console.log('微信选择视频失败,请重试', e)
						// getApp().logTrack.track('error',{errorType:'videoUpload',errorDesc:'微信选择视频失败',errorMsg:JSON.stringify(e)});
					}
				});
			},
			//微信sdk压缩视频
			compressVideo(url, okCallBack, errCallBack){
				uni.showLoading({
					title:'视频压缩中...',
					mask: true
				});
				this.compression = true;
				//前端压缩视频
				wx.compressVideo({
					src:url,
					quality:'high',
					// bitrate: 800,
					// fps:24,
					// resolution:1,
					success:(res) =>{
						//console.log('压缩成功',res);
            uni.hideLoading();
            this.compression = false;
						okCallBack && okCallBack(res);
					},
					fail:(err) => {
						//console.log('压缩失败',err);
            uni.hideLoading()
            this.compression = false;
						errCallBack && errCallBack(err);
						getApp().logTrack.track('error',{errorType:'compressVideo',errorDesc:'视频压缩错误',errorMsg:JSON.stringify(err)});
					},
					complete:({errMsg}) => {
           //此处显示错误,上传中的状态还是线上压缩中
						// console.log('压缩结束');
						// if(errMsg.indexOf('ok') > -1){
						// 	uni.hideLoading()
      //         this.compression = false
						// }
						// this.compression = false
					}
				})
			}
		},
	};
</script>

<style lang="scss">
	.tag_wrap{
		margin-top: 57.97rpx;
		flex-wrap: wrap;

	}
	.tagLength{
		max-width: 494.56rpx;
		word-break: break-all;
	}
	.tag{
		border: 1.81rpx solid #034462;
		border-radius: 9.05rpx;
		padding: 9.05rpx 12.68rpx;
		font-size: 14px;
		color: #034462;
		margin: 18.11rpx 18.11rpx 0 0 ;
	}
	.Required {
		margin-left: 9.05rpx;
		color: red;
		padding-top: 7.24rpx;
	}
	.upload-page {
		min-height: 100vh;
		background: #f1f1f1;

		.auth_location {
			// position: fixed;
			// top: 80px;
			// right: 10px;

			button {
				font-size: 12px;
				background: none;
				border: none;
			}
		}

		.city {
			margin-top: 20px;
			height: 24px;

			.rdr {
				font-size: 14px;
			}

			font-size: 12px;
		}

		.upload-form {
			padding: 0 28.98rpx;
			.tit {
				padding-top: 41.66rpx;
				margin-bottom: 36.23rpx;
			}
			.title {
				line-height: 45.28rpx;
				font-size: 18px;
				font-weight: bold;
			}

			.form-con {
				width: 693.84rpx;
				height: auto;
				box-sizing: border-box;
				padding: 36.23rpx 50.72rpx 36.23rpx;
				border-radius: 9.05rpx;
				background-color: #ffffff;

				.video-box {
					margin-top: 36.23rpx;
					position: relative;
					.video-obj{
						width: 100%;
						height: 225px;
					}

					.video-cover {
						width: 100%;
						height: 225px;
						position: absolute;
						left: 0;
						top: 0;
						background-color: #000;
					}
					.video-cover image {
						width: 100%;
						height: 225px;
						display: block;
						margin:0 auto;
					}

					.video-select  button {
						line-height: 30px;
						font-size: 13px;
						font-weight: 600;
					}
				}

				.card {
					padding: 15px 0;
					border-bottom: 1px solid #ececec;
          flex-wrap: warp;
          .toast {
            color: #5a5a5a;
            font-size: 12px;
            margin-top: 27.17rpx;
            text {
              display: block;
              line-height: 54.34rpx;
            }
          }
				}

				.label {
					.videoType {
						width: 136rpx;
					}
					view{
						&:first-child  {
							display: flex;
							justify-content: space-between;
							width: 136rpx;
						}
					}
					width: 210rpx;
					font-size: 17px;
					line-height: 18px;
					font-weight: bold;
					color: #4a4a4a;
				}

				.info {
					width: 391.3rpx;
          flex: 1;
					textarea {
						width: 100%;
						line-height: 18px;
						font-size: 13px;
					}

					.phone {
						width: 100rpx;
						line-height: 54.34rpx;
						font-size: 12px;
						padding: 0 9.05rpx;
					}

					input {
						font-size: 13px;
						width: inherit;
					}

					.check-box {
						height: 32rpx;
					}

					.value {
						font-size: 13px;
						height: 18px;
						line-height: 18px;
						color: #cfcfcf;

						&.checked {
							color: #000;
						}
					}

					.upload-btn,.actUpload {
						width: 181.15rpx;
						height: 30px;
						border-radius: 9.05rpx;
						// overflow: hidden;
						&.actUpload {
							width: 100%;
						}
						button {
							line-height: 30px;
							font-size: 13px;
							font-weight: 600;

						}
					}
				}
			}

			.privacy-setting {
				margin-top: 27.17rpx;
				color: #666;
				font-size: 14px;

				.check {
					margin-left: 18.11rpx;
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
			.submit-box {
				width: 326.08rpx;
				margin: 83.33rpx auto 0;
				border-radius: 36.23rpx;
				overflow: hidden;

				button {
					line-height: 72.46rpx;
					font-size: 16px;

				}
			}
		}
	}
</style>
