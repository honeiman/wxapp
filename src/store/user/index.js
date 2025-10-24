/*
 * @Description: 用户相关模块store对象
 * @Version: 1.0.0
 * mikahuang
 */
import {
	// 关注/取消关注
	applet_follow_toggleFollow,
	//获取已关注用户list
	get_follow_followedUseridList,
	//我主页视频list
	get_my_videoList,
	//首页topbarlist
	get_my_topBarList,
	//获取hr已经加入的企业
	applet_enterprise_getEnterpriseListByHrJoined,
	//获取个人中心数据
	get_my_centre,
	//获取个人基本组合数据
	get_my_cardInfo,
	//获取他的主页信息
	get_person_personInfo
} from '@/api/user'

import {
	roleColors,
	roles
} from '@/utils/const.js'
import wxAuth from '@/utils/wxauth'
import socketConn from "@/utils/socket.js";
import store from '@/store'

// 默认角色
const roleName = 'talents'

function getRoleColor(roleName, opacity = 1) {
	return `rgba(${roleColors[roleName]},${opacity})`
}

//导出对象
export default {
	state: {
		//地图职位列表
		mapJdList: [],
		//职位列表
		jdInfoList: [],
		//是否已登录
		hasLogin: uni.getStorageSync('openid') ? true : false,
		//loginProvider
		loginProvider: "",
		//是否已经授权
		hasAuth: uni.getStorageSync('hasAuth') || false,
		//微信openid
		openid: null,
		//微信unionid
		unionid: null,
		//testvuex
		testvuex: false,
		//color索引
		colorIndex: 0,
		//用户角色背景色
		colorList: ['#FF0000', '#00FF00', '#0000FF'],
		//授权弹窗
		showAuthPop: false,
		showMapAuthPop: false,
		/**
		 *  角色名
		 *  招聘者recruiter / 人才talents
		 */
		role: roles.find(item => item.name === roleName).name,
		roleValue: 1,
		// 当前角色主题色
		roleColor: getRoleColor(roleName),
		//用户信息
		userInfo: uni.getStorageSync('userInfo') || '',
		//登录用户userid
		userid: uni.getStorageSync('userid') || '',
		// 关注所有用户列表
		followUserList: [],
		// 更多作品视频列表
		moreVideoList: [],
		// 用于排序
		moreVideoListDb: [],
		//moreVideoParams
		moreVideoParams: {
			currentPage: 1,
			pageSize: 6,
			videoType: '5fbf82ab06399a225d37ea41',
			finished: false
		},
		// 绑定的企业列表
		enterpriseList: [],
		// 个人中心数据
		userCenterInfo: {},
		// 个人组合数据
		userCardInfo: {},
		//用户信息
		personInfo: null,
		userAvatarFlag: false,
		// 更新校友圈具体内容
		CircleUpdateMsg: {},
		//上传简历的数量
		resumeNumber: 0,
		updateResumeInfo: { //上传简历页面重命名简历名称信息
			idx: 0,
			resumeName: ""
		},
		isEnterpriseFounder: false,
		isEnterpriseCerted: false,
		isEnterpriseEnabled: false,
		isEnterpriseAdmin: false,
		isEnterpriseHr: false,
		isRealNameAuth: false,
		haveCareer: false,
		//雇主发布且用户可查看的职位数量
		publishesJobNumber: 0,
		lightMySkill: {},
		//消息发送简历
		myResumeList: {
			traditionalList: [],
			videoList: []
		},
		// 基础信息授权情况
		authInfo: {},
		// 注册弹窗展示（每次启动期间关闭后不再展示）
		regPopChanged: false,
		showRegPop: false,
		goJobMap: null,
		exitMap: null,
		isFromApp: false,
		mapShow: true,
	},
	mutations: {
		// 设置授权信息
		setAuthInfo(state, info) {
			state.authInfo = info
			if (!info.careerAuth && !state.regPopChanged) {
				state.showRegPop = true
				state.regPopChanged = true
			}
		},
		//设置消息发送简历
		setMyResumeList(state, {
			list,
			type
		}) {
			if (type == 1) {
				state.myResumeList.traditionalList = list
			} else {
				state.myResumeList.videoList = list
			}
		},
		//设置自我的点亮技能，用于在页面中刷到自己的视频给自己点亮
		setLightMySkill(state, skillInfo) {
			state.lightMySkill = skillInfo
		},
		//设置简历重命名
		setResumeInfo(state, renameInfo) {
			state.updateResumeInfo = renameInfo
		},
		//上传简历的数量动态监听
		setPublishesJobNumber(state, n) {
			state.publishesJobNumber = n
		},
		//上传简历的数量，用于动态监听上传并从后台获取数据
		setResumeNumber(state, n) {
			state.resumeNumber = n
		},
		setAvatar(state, userAvatarFlag) {
			state.userAvatarFlag = userAvatarFlag;
		},
		//设置jd是否已经投递
		changeJdInfoList(state, item) {
			if (item) {
				state.jdInfoList[item.index].isPosted = item.isPosted;
				state.jdInfoList[item.index].postedTime = item.time;
				state.jdInfoList[item.index].postedType = item.postedType;
			}
		},
		//设置mapJd是否已经投递
		changeMapJdInfoList(state, item) {
			console.log(item)
			if (item) {
				state.mapJdList[item.index].isPosted = item.isPosted;
				state.mapJdList[item.index].postedTime = item.time;
				state.mapJdList[item.index].postedType = item.postedType;
			}
		},
		//设置setJdInfoList
		setJdInfoList(state, jdInfoList) {
			state.jdInfoList = jdInfoList;
		},
		//设置setMapJdInfoList
		setMapJdInfoList(state, mapJdList) {
			state.mapJdList = mapJdList;
		},
		//设置授权弹窗参数值
		setTapPop(state, popValue) {
			state.showAuthPop = popValue
		},
		setMapTapPop(state, popValue) {
			state.showMapAuthPop = popValue
		},
		//设置login时参数值
		login(state, provider) {
			state.hasLogin = true;
			state.loginProvider = provider;
		},
		//设置logout时参数值
		logout(state) {
			state.hasLogin = false;
			state.openid = null;
			state.unionid = null;
			uni.removeStorageSync("token");
		},
		//设置hasAuth是否已经授权
		setHasAuth(state, hasAuth) {
			state.hasAuth = hasAuth
			uni.setStorageSync('hasAuth', hasAuth)
		},
		//设置openid
		setOpenid(state, openid) {
			state.openid = openid
		},
		//设置unionid
		setUnionid(state, unionid) {
			state.unionid = unionid
		},
		//设置testvuex
		setTestTrue(state) {
			state.testvuex = true
		},
		setGoJobMap(state, index) {
			state.goJobMap = index
		},
		setFromApp(state, index) {
			state.isFromApp = index
		},
		setExitMap(state, index) {
			state.exitMap = index
		},
		//设置testvuex
		setTestFalse(state) {
			state.testvuex = false
		},
		//设置user角色ColorIndex
		setColorIndex(state, index) {
			state.colorIndex = index
		},
		//设置user角色
		setRole(state, v) {
			state.role = v
			uni.setStorageSync('role', v)
		},
		//设置user角色
		setRoleValue(state, v) {
			state.roleValue = v
			uni.setStorageSync('roleValue', v)
		},
		//设置user角色颜色
		setRoleColor(state, v) {
			state.roleColor = v;
			wx.setNavigationBarColor({
				//设置导航栏颜色
				backgroundColor: v,
				frontColor: '#ffffff'
			});
		},
		//设置userInfo
		setUserInfo(state, info) {
			state.userInfo = info;
			uni.setStorageSync('userInfo', info);
		},
		//设置userid
		setUserid(state, id) {
			state.userid = id;
			uni.setStorageSync('userid', id)
		},
		setMapShow(state, bool) {
			state.mapShow = bool;
		},
		//设置首页已关注用户
		updateFollowUserList(state, list) {
			state.followUserList = list
		},
		//设置首页topbarList
		update_topbar_list(state, list) {
			state.topbarList = list
		},
		//设置moreVideoList对象
		update_moreVideoList(state, {
			list,
			regain
		}) {
			if (regain) {
				state.moreVideoList = []
			} else {
				state.moreVideoList = [...state.moreVideoList, ...list]
			}
		},
		//设置moreVideoListDb对象
		update_moreVideoListDb(state, list) {
			state.moreVideoListDb = list
		},
		//设置moreVideoParams对象
		update_moreVideoParams(state, params) {
			state.moreVideoParams = {
				...state.moreVideoParams,
				...params
			}
		},
		//设置enterpriseList对象
		update_enterpriseList(state, list) {
			list.forEach((item, idx) => {
				if (idx === 0) {
					item.check = true
				} else {
					item.check = false
				}
			})
			state.enterpriseList = list
		},
		//设置userCenterInfo对象
		update_userCenterInfo(state, info) {
			state.userCenterInfo = info
		},
		//设置userCardInfo对象
		update_userCardInfo(state, info) {
			state.userCardInfo = info
		},
		//设置personInfo
		update_personInfo(state, info) {
			state.personInfo = info
		},
		update_isEnterpriseFounder(state, info) {
			state.isEnterpriseFounder = info
		},
		update_isEnterpriseCerted(state, info) {
			state.isEnterpriseCerted = info
		},
		update_isEnterpriseEnabled(state, info) {
			state.isEnterpriseEnabled = info
		},
		update_isRealNameAuth(state, info) {
			state.isRealNameAuth = info
		},
		update_haveCareer(state, info) {
			state.haveCareer = info
		},
		update_isEnterpriseAdmin(state, info) {
			state.isEnterpriseAdmin = info
		},
		update_isEnterpriseHr(state, info) {
			state.isEnterpriseHr = info
		},
		set_friCircleUpdate(state, info) {
			state.CircleUpdateMsg = info
			//console.log('store',state.CircleUpdateMsg)
		}
	},
	getters: {
		//getter当前用户角色
		currentColor(state) {
			return state.colorList[state.colorIndex];
		},
		//getter用户角色颜色
		resRoleColor(state) {
			if (state.roleColor == state.talentsColor) {
				return state.recruiterColor;
			} else {
				return state.talentsColor;
			}
		},
		//getter用户角色
		role(state) {
			return state.role;
		},
		//getter用户角色颜色
		roleColor: (state) => (opacity = 1) => {
			const role = state.role;
			return getRoleColor(role, opacity)
		}
	},
	actions: {
		// lazy loading openid
		//checkToken,每次启动小程序检查token状态
		checkToken: ({
			commit,
			state
		}) => {
			return new Promise((resolve, reject) => {
				wxAuth.checkToken().then(res => {
						const {
							userid,
							openid,
							unionid,
							session_key
						} = res;
						uni.setStorageSync('userid', userid);
						uni.setStorageSync('openid', openid);
						uni.setStorageSync('unionid', unionid || "");
						uni.setStorageSync('session_key', session_key);
						commit('setUserid', userid)
						commit('setOpenid', openid);
						commit('setUnionid', unionid);
						commit('login');
						//socketConn();
						let logTrack = getApp().logTrack;
						//logTrack埋点初始化
						if (logTrack && !logTrack._my_app_init) {
							logTrack.login(userid);
							logTrack.setOpenid(openid);
							logTrack.registerApp({
								userid: userid
							});
							logTrack.init();
							logTrack._my_app_init = true;
						}
						resolve({
							userid,
							openid,
							unionid,
							session_key
						});
					},
					err => {
						uni.setStorageSync("token", "");
						reject(err);
					}
				);
			});
		},
		// 设置角色  默认人才
		setRole({
			commit,
			state
		}, val = 1) {
			return new Promise((resolve) => {
				const {
					value,
					name
				} = roles.find(item => item.value === val)
				const roleColor = getRoleColor(name)
				commit('setRole', name)
				commit('setRoleValue', val)
				commit('setRoleColor', roleColor)
				resolve({
					value,
					name
				})
			})
		},
		//更新用户信息
		updateUserInfo({
			commit,
			state
		}, userInfo = {}) {
			return new Promise((resolve, reject) => {
				userInfo.userid = state.userid;
				userInfo.openid = state.openid;
				userInfo.unionid = state.unionid;
				wxAuth.updateUserInfo(userInfo).then(res => {
						commit('setUserInfo', res);
						commit('setHasAuth', true);
						resolve(res);
					},
					err => {
						reject(err);
					});
			});
		},
		// 关注/取消关注
		/**
		 * 根据params userid 手动修改视频列表的 关注字段
		 */
		toggleFollow({
			commit,
			state
		}, {
			followid,
			videoId = ''
		}) {
			return applet_follow_toggleFollow({
				followid
			}).then(res => {
				const {
					flag
				} = res;
				//console.log('store', store)
				store.commit('video/update_videoList_card', {
					followid,
					flag
				})



				// 返回修改过的当前视频数据
				if (videoId) {
					// 通过传过来的video 去视频列表查找，返回新的video数据给组件
					return store.getters['video/get_video_by_id'](videoId);
				}
			})
		},
		//关注企业
		toggleBusinessFollow({
			commit,
			state
		}, {
			followid,
			videoId = '',
			followedUserType
		}) {
			return applet_follow_toggleFollow({
				followid,
				followedUserType
			}).then(res => {
				//console.log(res)
				const {
					flag
				} = res;
				//console.log('store', store)
				store.commit('video/update_videoList_card', {
					followid,
					flag
				})



				// 返回修改过的当前视频数据
				if (videoId) {
					// 通过传过来的video 去视频列表查找，返回新的video数据给组件
					return store.getters['video/get_video_by_id'](videoId);
				}
			})
		},
		// 关注用户列表
		get_followUserList({
			commit,
			state
		}) {
			return get_follow_followedUseridList({}).then(res => {
				commit('updateFollowUserList', res)
			})
		},
		// 获取用户头部topbarlist
		get_my_topBarList({
			commit
		}) {
			return get_my_topBarList({}).then(res => {
				res.forEach((item, idx) => {
					item.title = item.videoTypeName;
				})
				commit('update_topbar_list', res)
			})
		},
		// 个人主页获取列表数据接口
		get_my_videoList({
			commit,
			state
		}, params) {
			return get_my_videoList(params)
		},
		// 更多作品视频列表
		get_person_videoList({
			commit,
			state
		}, opt) {
			const params = {
				regain: false,
				...opt
			}
			const {
				regain
			} = params;
			const {
				finished
			} = state.moreVideoParams;
			//regain有值时
			if (regain) {
				commit('update_moreVideoParams', {
					currentPage: 1,
					finished: false
				})
				commit('update_moreVideoList', {
					list,
					regain
				})
			}
			//无完成的情况finished
			if (!finished) {
				return get_my_videoList({
					...state.moreVideoParams,
					...params
				}).then(res => {
					const {
						list
					} = res;
					list.forEach(item => {
						//let date = new Date(item.cTime);
						//fix ios bug
						let date = new Date(Date.parse(item.cTime.replace(/-/g, '/')));
						item.year = date.getFullYear();
						item.month = date.getMonth() + 1;
						item.day = date.getDate();
					});
					//list有数据时,更新state
					if (list.length) {
						commit('update_moreVideoList', {
							list,
							regain
						})
					} else {
						commit('update_moreVideoParams', {
							finished: true
						})
					}
					//regain不为空时
					if (!regain) {
						let {
							moreVideoParams: {
								currentPage
							}
						} = state;
						currentPage = ++currentPage
						commit('update_moreVideoParams', {
							currentPage
						})
					}
				})
			} else {
				return new Promise((resolve) => {
					resolve();
				});
			}
		},
		// 获取绑定的企业列表
		get_enterpriseList({
			commit
		}) {
			return applet_enterprise_getEnterpriseListByHrJoined().then(res => {
				commit('update_enterpriseList', res)
				return res
			})
		},
		// 获取登录用户数据
		get_userCardInfo({
			commit
		}) {
			const userid = uni.getStorageSync('userid')
			//userid为空直接返回
			if (!userid) return;
			return get_my_cardInfo().then(res => {
				res = res || {
					myCardInfo: {
						userRole: 1
					}
				};
				const {
					myCardInfo: {
						userRole
					}
				} = res;
				let __myCardInfo = getApp().globalData.myUserInfo;
				if (__myCardInfo && __myCardInfo.myCardInfo) {
					getApp().globalData.myUserInfo.myCardInfo = res.myCardInfo;
				} else {
					getApp().globalData.myUserInfo = res;
				}
				store.dispatch('user/setRole', userRole);
				commit('update_isEnterpriseFounder', !!res.myCardInfo.isEnterpriseFounder);
				commit('update_isEnterpriseCerted', !!res.myCardInfo.isEnterpriseCerted);
				commit('update_isEnterpriseEnabled', !!res.myCardInfo.isEnterpriseEnabled);
				commit('update_isEnterpriseAdmin', !!res.myCardInfo.isEnterpriseAdmin);
				commit('update_isEnterpriseHr', !!res.myCardInfo.isEnterpriseHr);

				//实名认证
				if (res.myCardInfo && res.myCardInfo.realAuth) {
					let isRealNameAuth = res.myCardInfo.realAuth.idCard || res.myCardInfo.realAuth.pay || false;
					commit('update_isRealNameAuth', isRealNameAuth);
				}
				if (res.myCardInfo && res.myCardInfo.authInfo) {
					let baseAuth = res.myCardInfo.authInfo.baseAuth || false;
					commit('setHasAuth', baseAuth);
				}
				if (res.myCardInfo && res.myCardInfo.isCoaccount) {
					store.state.common.systemSubMsg = true
				}
				//是否填写个人信息
				commit('update_haveCareer', !!res.myCardInfo.haveCareer);


				commit('setUserInfo', {
					userid: res.myCardInfo.userid,
					avatar: res.myCardInfo.avatar,
					avatarUrl: res.myCardInfo.avatar,
					city: res.myCardInfo.city,
					country: res.myCardInfo.country,
					gender: res.myCardInfo.gender,
					language: res.myCardInfo.language,
					nickName: res.myCardInfo.nickName,
					province: res.myCardInfo.province,
					openid: res.myCardInfo.openid,
					unionid: res.myCardInfo.unionid,
				});
				commit('update_userCardInfo', res);

				return res;
			})
		},
		// 获取个人中心数据
		get_userCenterInfo({
			commit
		}) {
			const userid = uni.getStorageSync('userid')
			//userid为空直接返回
			if (!userid) return;
			return get_my_centre().then(res => {
				res = res || {
					myCardInfo: {
						userRole: 1
					}
				};
				const {
					myCardInfo: {
						userRole
					}
				} = res;
				getApp().globalData.myUserInfo = res;
				store.dispatch('user/setRole', userRole);
				commit('update_isEnterpriseFounder', !!res.myCardInfo.isEnterpriseFounder);
				commit('update_isEnterpriseCerted', !!res.myCardInfo.isEnterpriseCerted);
				commit('update_isEnterpriseEnabled', !!res.myCardInfo.isEnterpriseEnabled);
				commit('update_isEnterpriseAdmin', !!res.myCardInfo.isEnterpriseAdmin);
				commit('update_isEnterpriseHr', !!res.myCardInfo.isEnterpriseHr);

				//实名认证
				if (res.myCardInfo && res.myCardInfo.realAuth) {
					let isRealNameAuth = res.myCardInfo.realAuth.idCard || res.myCardInfo.realAuth.pay || false;
					commit('update_isRealNameAuth', isRealNameAuth);
				}

				//是否填写个人信息
				commit('update_haveCareer', !!res.myCardInfo.haveCareer);


				commit('setUserInfo', {
					userid: res.myCardInfo.userid,
					avatar: res.myCardInfo.avatar,
					avatarUrl: res.myCardInfo.avatar,
					city: res.myCardInfo.city,
					country: res.myCardInfo.country,
					gender: res.myCardInfo.gender,
					language: res.myCardInfo.language,
					nickName: res.myCardInfo.nickName,
					province: res.myCardInfo.province,
					openid: res.myCardInfo.openid,
					unionid: res.myCardInfo.unionid,
				});
				commit('update_userCenterInfo', res);
				let __myCardInfo = {
					myCardInfo: res.myCardInfo
				};
				commit('update_userCardInfo', __myCardInfo);

				return res;
			})
		},
		// 获取其他用户的个人资料
		get_personInfo({
			commit
		}, params) {
			return get_person_personInfo(params).then(({
				userCardInfo
			}) => {
				commit('update_personInfo', userCardInfo)
				return userCardInfo
			})
		}
	},
	namespaced: true

}