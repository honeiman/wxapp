/*
 * @Description: vue全局mixin模块
 * @Version: 1.0.0
 * mikahuang
 */

import store from '@/store';
import helper from '@/utils/helper'
import qiniuUploader from "@/utils/qiniuUploader";
import {
  get_fond_click,
  get_video_collect
} from "@/api/video";
import {
  applet_wxAuth_msgSecCheck,
  applet_wxAuth_userNameCheck,
  logEnterUserHome
} from "@/api/common";
const {
	dispatch,
	commit,
	state
} = store
	import {
		EventBus
	} from '@/utils/event-bus.js';
export default {
	methods: {
		/*
		 * 设置tabbar的选中下标
		 * params int index
		 */
		setTabBarIndex(index) {
			//tabbar
			if (typeof this.$mp.page.getTabBar === 'function' && this.$mp.page.getTabBar()) {
				const vm = this.$mp.page.getTabBar()
				const {selected} = vm.data
				if(selected !== index){
					vm.setData({
						selected: index
					})
				}
			}
		},
		/*
		 * 设置tabbar的背景色
		 * params string str
		 */
		setTabBarBackGround(str) {
			//判断tabbar
			if (typeof this.$mp.page.getTabBar === 'function' && this.$mp.page.getTabBar()) {
				this.$mp.page.getTabBar().setData({
					backGroundColor: str
				})
			}
		},
		/*
		 * 返回上一页
		 * params null
		 */
		back() {
			let pages = getCurrentPages();
			let currPage = pages[pages.length - 1];   //当前页面
			let prevPage = pages[pages.length - 2];  //上一个页面
			if(prevPage && prevPage.route && prevPage.route.indexOf("/jump") != -1){
				uni.switchTab({
					url:'/tabBar/home/index'
				});
				return;
			}

			uni.navigateBack({
				success:() => {
					//console.log('success')
				},
				fail:() => {
					//console.log('fail')
					uni.switchTab({
						url:'/tabBar/home/index'
					})
				}
			})
		},

    /*
     * 活动特别要求的返回
     * params null
     */
    back2(fn,extra) {
      if(extra&&extra()){
        return
      }
      let pages = getCurrentPages();
      let currPage = pages[pages.length - 1];   //当前页面
      let prevPage = pages[pages.length - 2];  //上一个页面
      if(!prevPage){
        if(fn){
          return fn()
        }

        else{
          uni.switchTab({
          	url:'/tabBar/home/index'
          });
        }
      	return;
      }

      uni.navigateBack({
      	success:() => {
      		//console.log('success')
      	},
      	fail:() => {
      		//console.log('fail')

      		uni.switchTab({
      			url:'/tabBar/home/index'
      		})
      	}
      })
    },

		/*
		 * toast提示
		 * params object _opt
		 */
		toast(_opt) {
			//opt是对象时
			if (_opt instanceof Object && typeof(_opt) !== "string") {
				uni.showToast({
					icon: 'none',
          duration: 3500,
				}, ..._opt);
			}
			if (typeof(_opt) === "string") {
				uni.showToast({
					title: _opt,
          duration: 3500,
					icon: 'none'
				})
			}
		},
		/*
		 * 判断是否授权过
		 * params null
		 */
		checkAuth() {
			const {
				hasAuth
			} = store.state.user;
			console.log(' store.state', store.state)
			return new Promise((resolve, reject) => {
				//已验证
				if (hasAuth) {
					resolve()
				} else {
					// uni.navigateTo({
					// 	url:'/pages/auth/index'
					// })
					// const showpop = true
					commit('user/setTapPop', true)
				}
			})
		},
		/*
		 * 授权获取用户登录信息
		 * params null
		 */
		getAuthorization() {
			const {
				hasAuth
			} = store.state.user;
			// 先授权拉取用户信息
			// 先判断用户是否登录 未登录-去登陆注册
			return new Promise((resolve, reject) => {
				if (hasAuth) {
					// 已授权
					resolve({
						msg: '已授权'
					})
				} else {
					// 未授权
					wx.getUserProfile({
						desc: '用于完善用户资料',
						success: (data) => {
							const {
								userInfo
							} = data;
							dispatch('user/updateUserInfo', userInfo).then(()=>{
								resolve(data);
							});
						},
						fail: (error) => {
							console.warn(error)
							reject(error)
						}
					});
				}
			})

		},
		/*
		 * 打开分享下弹窗口
		 * params null
		 */
		openShare(item){
			dispatch('components/openShare',{item})
		},
		/*
		 * 打开评论窗口
		 * params null
		 */
		openTalk(item) {
			const {
				show
			} = store.state.components.sliderBottomPannal
			commit('video/update_playingVideoData', item)
			//已打开,则关闭
			if (show) {
				dispatch('components/closePannal')
			} else {
				//如果是视频简历的评论弹窗，则设置_id
				//if(item._id) uni.setStorageSync('videoResumeId',item._id)
				dispatch('components/openPannal', {
					title: item.commentCount + ' 条评论',
					item
				}).then(() => {
					// 判断当前视频的 id 是否与上一次的视频id相同，如果相同则不清除缓存数据，如果不相同，清除缓存数据，获取新数据
					const {
						prevideo
					} = store.state.components
					const videoId = item.videoId || item._id;
					const prevId = prevideo.videoId;
					if (prevId && videoId !== prevId || !prevId || item._id) {
						commit('video/update_talkListFinished', false);
						commit('video/update_talkListParams', {
							pageSize: 10,
							currentPage: 1,
							type: 'update'
						})
						// 请求新数据

						dispatch('video/get_talkList', {
							videoId,
							type: 'update'
						}).then(res => {
							// 关闭loading
							commit('components/update_sliderBottomPannal_loading', false);
							// 更新 上一个video的数据
							commit('components/update_prevideo', item);
						})
					} else {
						// 不做任何操作
						// 关闭loading
						commit('components/update_sliderBottomPannal_loading', false);
					}
				}).finally(() => {

				})
			}

		},
		/*
		 * 点赞功能
		 * params object item
		 * params boolean update
		 */
		like(item, update = true) {
			let app=getApp()
			app.globalData.isFonded=!app.globalData.isFonded
			let {
				videoId,
			} = item;
			// uni.showLoading({
			// 	title:'加载中'
			// })
			return get_fond_click({
				videoId
			}).then(res => {
				// //根据数据id更新store list的数据
				// if(update){
				// 	isFonded = !isFonded
				// 	isFonded ? ++fondedCount : --fondedCount
				// 	this.$store.commit('video/update_list_like_byId', {videoId,isFonded, fondedCount})
				// }

				item.isFonded = !item.isFonded;
				if(item.isFonded){
					item.fondedCount = item.fondedCount + 1;
				}
				else{
					item.fondedCount = item.fondedCount -1;
				}
				this.$store.commit('video/setCurrentUserVideoLikeInfo', {id: item.userid, videoId, isFonded: item.isFonded , fondedCount: item.fondedCount})
				this.$store.commit('video/update_playingVideoData', item);
				this.$store.commit('video/update_list_like_byId', {id: item.userid, videoId, isFonded: item.isFonded , fondedCount: item.fondedCount});
				return res;
			}).finally(() => uni.hideLoading())
		},
    // 视频收藏/取消收藏
    collectForVideo(item) {
      uni.showLoading({
        mask:true,
        title: '请稍候...'
      })
      // debugger
      let extData = {
        objectUserInfo:{
          userid:item.userid,
          realName:item.realName||'',
          nickName:item.nickName||''
        }
      }
      let params = {
        videoId: item.videoId,
        extData
      }
      return get_video_collect(params).then(res => {
        // console.log(res);
        item.isFavorited = !item.isFavorited;
        if(item.isFavorited){
        	item.favoriteCount++;
        }
        else{
        	item.favoriteCount--;
        }
        this.$store.commit('video/update_list_collect_byId', {id: item.userid, videoId:item.videoId, isFavorited: item.isFavorited , favoriteCount: item.favoriteCount});
        return res
      })
      .finally(()=> {
        uni.hideLoading()
      })
    },
		/*
		 * 关注/取消关注
		 * params object item
		 */
		toggleFollow(item) {
			let {
				userid,
				videoId
			} = item;
      if(item.type == 12 && item.applicantUserId) {
        userid = item.applicantUserId
      }
			// const {
			// 	topBarId,
			// 	topbarName
			// } = store.state.video.tabList.find(item => {
			// 	return item.topbarName === '关注'
			// })

			return dispatch('user/toggleFollow', {
				followid: userid,
				videoId
			}).then(res => {
				// 更新关注列表数据
				dispatch('user/get_followUserList')
				uni.setStorageSync('toggleFollow', true)
				EventBus.$emit('toggleFollow')
			})
		},
		/*
		 * 关注企业
		 * params object item
		 */
		toggleBusinessFollow(item) {
			const {
				enterpriseId,
				enterpriseFounderUserId,
				videoId,
				userid
			} = item;


			return dispatch('user/toggleBusinessFollow', {
				followid: (enterpriseFounderUserId ? enterpriseFounderUserId : userid),
			}).then(res => {
				// 更新关注列表数据
				dispatch('user/get_followUserList')
				uni.setStorageSync('toggleFollow', true)
				EventBus.$emit('toggleFollow')
			})
		},
		/*
		 * 打开文件
		 * params string url
		 */
		openDocument(url) {
			uni.showLoading({
					title: '打开文档中...'
			})
      let showMenu = this.getMyCardInfo().isEnterpriseCerted ? true : false
			uni.openDocument({
				filePath: url,
        showMenu,
				success: (e) => {
         //console.log(e);
				},
				fail: err => {
         //console.log(err);
				},
				complete: () => {
					uni.hideLoading()
				}
			})
		},
		/*
		 * 下载文件
		 * params string url
		 */
		downloadFile(url){
			 return new Promise((resolve, reject) => {
				 uni.showLoading({
				 		title: '下载文档中...'
				 });
         // 拼接文件名
         let path = wx.env.USER_DATA_PATH + "/" + url.split('/')[3]
				 uni.downloadFile({
				 	url,
          filePath: path,
				 	success: (res) => {
				 		resolve(res);
				 	},
				 	fail:(e) => {
				 		reject(e);
				 	},
				 	complete: () => {
				 		uni.hideLoading()
				 	}
				 })
			 });
		},
		/*
		 * 下载并打开文件
		 * params string url
		 */
		downloadAndOpenDocument(url) {
			this.downloadFile(url).then((res) => {
				res.filePath && this.openDocument(res.filePath);
			});
		},
		/*
		 * 跳转到个人主页
		 * params object item
		 */
		navToUser(item){
			let user = getCurrentPages()
			let isTabbar = user[user.length-1].route.indexOf('tabBar/upload/index')
			if(isTabbar !== -1 && item.userid == uni.getStorageSync('userid')) {
				return
			}
			let personid = item.userid;
			let userRole = item.userRole
      let avatar = item.avatar;
      let videoId = item.videoId || "";
			uni.setStorageSync('userAvatar', avatar);
      //添加个人主页访问记录
			logEnterUserHome({viewedUserid:personid});
			uni.navigateTo({
				url: `/person-pages/user?personid=${personid}&userRole=${userRole}&avatar=${avatar}&mainTopVideoId=${videoId}`
			});
		},
		navToEnterprise(item){
			let enterpriseId = item.enterpriseId;
			let applicantUserId = item.applicantUserId || item.enterpriseFounderUserId || '';
      let videoId = item.videoId || "";
			if ( applicantUserId == '')
			{
				 applicantUserId = item.userid || '';
			}
      //添加企业主页访问记录
			logEnterUserHome({viewedUserid:applicantUserId});
			uni.navigateTo({
				url: `/company-pages/business-mainpage?enterpriseId=${enterpriseId}&mainTopVideoId=${videoId}`
			})
		},
		navToAuto(item) {
			if(item.isEnterpriseFounder && item.enterpriseId){
				this.navToEnterprise(item);
			}
			else{
				this.navToUser(item)
			}
		},
		/*
		 * 跳转播放页面
		 * params number idx
		 */
		 toPlay(idx) {
			 // const list = [item]
			 // uni.setStorageSync('playList',list)
			 // uni.navigateTo({
			 // 	url:'/pages/play/index'
			 // })
			 EventBus.$emit('toPlay',idx)
		 },
		/*
		 * 防抖
		 * params function fn
		 * params number wait
		 */
		debounce(fn, wait = 1000) {
		    let timeout = null;
		    return function() {
		        if(timeout !== null)   clearTimeout(timeout);
		        timeout = setTimeout(fn, wait);
		    }
		},
		/*
		 * 节流
		 * params function fn
		 * params number wait
		 */
		throttle(func, delay = 1000) {
		　　var prev = Date.now();
		　　return function() {
		　　　　var context = this;
		　　　　var args = arguments;
		　　　　var now = Date.now();
		　　　　if (now - prev >= delay) {
		　　　　　　func.apply(context, args);
		　　　　　　prev = Date.now();
		　　　　}
		　　}
		},
		/*
		 * 获取查询字符串
		 * params string key
		 * params string url
		 */
		getQueryString(key, url) {
			//空值返回
		  if (!url) return "";
		  key = key.replace(/[\[]/, "\\\[").replace(/[\]]/, "\\\]");
		  var regexS = "[\\?&]" + key + "=([^&#]*)";
		  var regex = new RegExp(regexS,"i");
		  var results = regex.exec(url);
		  return results == null ? "" : results[1];
		},
		/*
		 * 获取globalData
		 */
		globalData() {
		  return getApp().globalData;
		},
		/*
		 * 获取MyCardInfo
		 */
		getMyCardInfo() {
       let myUserInfo = getApp().globalData.myUserInfo;
       //判断存在myCardInfo
       if(myUserInfo && myUserInfo.myCardInfo){
          return {...myUserInfo.myCardInfo};
       }
       else {
          return {};
       }
		},
		/*
		 * 组装微信分享url
		 * params object {jumpUrl, upid, upchannel, channel}
		 */
		makeSharePath({jumpUrl, upid, upchannel, channel}){
			let _jumpUrl = encodeURIComponent(jumpUrl);
			let _upid = upid || uni.getStorageSync('userid');
			let _upchannel = upchannel || channel || "weixin_share";
			let _path = `/util_pages/jump?upid=${_upid}&upchannel=${_upchannel}&jumpUrl=${_jumpUrl}`;
			return _path;
		},
		/*
		 * 敏感词检测
		 * params string text
		 */
		sensitiveDetection(text) {
			 const params = {
				msg:text
			 };
			 return	applet_wxAuth_msgSecCheck(params).then(res => {
				 //console.log(res)
				 //检测不成功
				 if(!res.isPass){
					 this.toast('输入文本包含敏感内容，请重新输入');
					 return false;
				 }
				 return true;
			 })
		},
    /*
     * 获取小程序运行时runtime
     */
    getMPEnvVersion() {
      try{
      	let accountInfo = wx.getAccountInfoSync();
      	//版本信息
      	let envVersion = accountInfo.miniProgram.envVersion;
      	//develop：开发版 trial：体验版 release：正式版
      	// 发版审核时envVersion值为develop，发版时注意更改
      	if(envVersion == "develop"){
      	  return envVersion;
      	}
      	else{
      	   return "release";
      	}
      }
      catch(ex){
      	return "release";
      }
    },
    /*
     * 检测用户名称是否存在
     * params string text
     */
    userNameCheck(text) {
    	 const params = {
    		msg:text
    	 };
    	 return	applet_wxAuth_userNameCheck(params).then(res => {
    		 //检测不成功
    		 if(!res.isPass){
    			 this.toast('输入企业名称或用户名称不存在');
    			 return false;
    		 }
    		 return true;
    	 })
    },
		/* 获取当前浏览用户id
		* params none
		*/
		getUserid(){
			const userid = uni.getStorageSync('userid')
			const personid = uni.getStorageSync('personid')
			if(userid == personid) {
				return userid
			}else {
				return personid
			}
		},

	//转义符换成普通字符
	escape2Html(str) {
		if (!str) return str;
		var arrEntities = {
			'lt': '<',
			'gt': '>',
			'nbsp': ' ',
			'amp': '&',
			'quot': '"'
		};
		return str.replace(/&(lt|gt|nbsp|amp|quot);/ig, function(all, t) {
			return arrEntities[t];
		});
	},
	//普通字符转换成转义符
	html2Escape(sHtml) {
		if (!sHtml) return sHtml;
		return sHtml.replace(/[<>&"]/g, function(c) {
			return {
				'<': '&lt;',
				'>': '&gt;',
				'&': '&amp;',
				'"': '&quot;'
			} [c];
		});
	},
	//setData polyfill 勿删!!!   (用于转换后的uniapp的项目能直接使用this.setData()函数)
	setData: function(obj, callback) {
		let that = this;
		const handleData = (tepData, tepKey, afterKey) => {
			var tepData2 = tepData;
			tepKey = tepKey.split('.');
			tepKey.forEach(item => {
				if (tepData[item] === null || tepData[item] === undefined) {
					let reg = /^[0-9]+$/;
					tepData[item] = reg.test(afterKey) ? [] : {};
					tepData2 = tepData[item];
				} else {
					tepData2 = tepData[item];
				}
			});
			return tepData2;
		};
		const isFn = function(value) {
			return typeof value == 'function' || false;
		};
		Object.keys(obj).forEach(function(key) {
			let val = obj[key];
			key = key.replace(/\]/g, '').replace(/\[/g, '.');
			let front, after;
			let index_after = key.lastIndexOf('.');
			if (index_after != -1) {
				after = key.slice(index_after + 1);
				front = handleData(that, key.slice(0, index_after), after);
			} else {
				after = key;
				front = that;
			}
			if (front.$data && front.$data[after] === undefined) {
				Object.defineProperty(front, after, {
					get() {
						return front.$data[after];
					},
					set(newValue) {
						front.$data[after] = newValue;
						that.hasOwnProperty("$forceUpdate") && that.$forceUpdate();
					},
					enumerable: true,
					configurable: true
				});
				front[after] = val;
			} else {
				that.$set(front, after, val);
			}
		});
		// this.$forceUpdate();
		isFn(callback) && this.$nextTick(callback);
    },
    /*
     * 解密七牛url
     * params string qiniuUrl
     */
    qiniuUrlDecrypt(qiniuDeUrl){
      return helper.qiniuUrlDecrypt(qiniuDeUrl);
    },
    validateEmail(email){
      return helper.validateEmail(email);
    },
    getDateDiff(str){
    	return helper.formatStrDateDiff(str);
    },
    /*
      * 去除字符串两边特定字符
      * @params string str 输入字符串
      * @params string flag 待去除特殊字符
      * @params string trimType l=左边,r=右边
      */
    trimString(str, flag, trimType){
    	return helper.trimString(str, flag, trimType);
    },
    /*
      * 消息订阅
      * @params array tmplId 订阅模板id
      */
    subMsg(tmplId) {
      uni.getSetting({
        withSubscriptions: true,
        success: (result) => {
          const subKey = tmplId
          // 是否开启消息通知开关
          if (result.subscriptionsSetting.mainSwitch) {
            let subSetting = result.subscriptionsSetting || {}
            // 未长期订阅唤起订阅通知
            uni.showModal({
              content: '订阅系统通知，重要信息及时推送',
              showCancel: false,
              confirmText: '前往订阅',
              success: (res) => {
                if (res.confirm) {
                  uni.requestSubscribeMessage({
                    tmplIds: [subKey],
                    success: (e) => {
                      if(e[subKey] == 'reject') {
                        this.toast('请前往小程序设置开启通知')
                      }else if(e[subKey] == 'accept') {
                        this.toast('订阅成功')
                      }
                    },
                    fail(err) {
                     console.error(err)
                    }
                  })
                }
              },
              fail: (err) => {
               //console.log(err);
              }
            })
          }else {
            // 通知未打开，提示前往打开
           //console.log('未开启消息通知');
            this.toast('请前往小程序设置开启通知')
          }
        }
      })
    },
    //
    /*
     * 订阅公众号通知
     * parms {
       modalObj
       navType
     }
     * modalObj同uni.modal
     * navtype类型navigateTo redirectTo switchTab
    */
    sub_wx_mpMsg(
      navType='redirectTo',
      modalObj
    ) {
			if(!modalObj) {
				modalObj = {
					title:'提示',
        	content:'关注公众号“RDR职业发展中心”，及时获取系统推送信息提醒！'
				}
			}
      return new Promise((resolve,reject) => {
        // 获取当前启动期间是否进行过订阅相关操作
        let subMsgAuth = state.common.systemSubMsg || false
        if(subMsgAuth) {
          reject()
        	return
        }
        uni.showModal(modalObj)
        .then(res => {
          if(res[1].confirm) {
            uni[navType]({
              url:'/me-pages/about?url=https://mp.weixin.qq.com/s/vAfeuap495F0Bd6pFztlSg',
              fail: (err) => {
                reject(err)
              }
            })
          }else if(res[1].cancel) {
            reject()
          }
        })
        .finally(()=> {
          state.common.systemSubMsg = true
        })
      })
    }
	}
}
