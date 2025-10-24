/*
 * @Description: 首页视频模块store对象
 * @Version: 1.0.0
 * mikahuang
 */
import {
	get_my_videoList,
	get_person_videoList
} from '@/api/user'
import {
	//评论列表接口
	get_comment_list,
	//主页推荐视频接口
	get_home_recommend,
	//主页关注视频数据接口
	applet_home_recommendByFollow,
	//评论获取接口
	applet_videoComment_getCommentReplyList,
	//主页推荐视频接口
	applet_home_index,
	//主页图文列表接口
	applet_home_indexListMode
} from "@/api/video";
import {
	get_topbar_list
} from '@/api/common'
import {
	tabListDefault
} from '@/utils/const.js'
import store from '@/store'

import {
	defaultParams
} from '@/utils/const.js'
import Vue from 'vue';

export default {
	state: {
		// 首页tabs数据
		tabList: [],
		// 上一次请求的评论列表
		talkList: [],
		//评论数量
		talkTotalInfo: {},
		//评论列表是否加载完成
		talkListFinished: false,
		//发送评论接口参数
		talkListParams: {
			pageSize: 10,
			currentPage: 1
		},
		// 推荐视频列表
		all_resumeList: [],
		//当前推荐视频列表index
		resumeCurrent: 1,
		// 关注视频列表
		all_attentionList: [],
		//当前关注视频列表index
		attentionCurrent: 1,
		// 人才
		all_talentsList: [],
		//当前人才视频index
		talentsCurrent: 1,
		//雇主视频list
		all_recruiterList: [],
		//当前雇主视频列表index
		recruiterCurrent: 1,
		//合伙人视频list
		all_partnerList: [],
		//当前合伙人视频列表index
		partnerCurrent: 1,
		//个人主页
		all_personPageList: [],
		//个人主页视频pageindex
		personPageCurrent: 1,
        //首页视频顶部5个tab的索引
		currentOutIndex: tabListDefault,
		// 当前正在播放视频的数据
		playingVideoData: null,
		//所有点击用户的视频信息集合
		allUserVideoList: {},
		//个人主页删除的视频id
		deletedMyVideoId:'',
		//点击视频的视频信息
		currentClickVideo: {},
		//分享的视频信息
		listShareItem: null,
		//用户的视频请求参数
		userParamsList:{},
		//当前点赞用户的视频id，是否点赞
		currentUserVideoLikeInfo: null,
		//跳转的当前视频
		navToVideoId:'',
    // 主页整页删除视频标记,防止删除整页视频后不会触发重载
    delAllPageVideoFlag:{
      userid:'',
      flag:false
    }
	},
	getters: {
		get_videoList_by_id: (state) => (id) => {
			let arr = []
			Object.keys(state.allUserVideoList).forEach((userid) => {
				if(userid == id) {
					arr = state.allUserVideoList[id]
				}
	 		});
			return arr
		},
		//根据videoId 获取 video 数据
		get_video_by_id: (state) => (id) => {
			const {
				currentOutIndex
			} = state;
			//人才
			if (currentOutIndex === 0) {
				return state.all_talentsList.find(item => item.videoId === id);
			}
			//雇主
			else if (currentOutIndex === 1) {
				return state.all_recruiterList.find(item => item.videoId === id);
			}
			//合伙人
			else if(currentOutIndex === 2) {
				return state.all_partnerList.find(item => item.videoId === id);
			}
			//推荐
			else if(currentOutIndex === 3) {
				return state.all_resumeList.find(item => item.videoId === id);
			}
			//关注
			else if(currentOutIndex === 4) {
				return state.all_attentionList.find(item => item.videoId === id);
			}
			//个人主页
			else if(currentOutIndex === 5) {
				return state.all_personPageList.find(item => item.videoId === id);
			}
		}
	},
	mutations: {
		//跳转当前点击的视频
		setNavToVideoId(state, id) {
			state.navToVideoId = id
		},
		//视频置顶
		topVideo(state,{userid, videoId}) {
			let topVideo,i
			state.allUserVideoList[userid].map( (item,index) => {
				if(item.videoId == videoId) {
					i = index
					topVideo = item //找到这个要置顶或者取消置顶的视频
				}
			})
			if(topVideo.isToped == 1) { //置顶取消置顶
				topVideo.isToped = 0 //设置状态
				const arr = [...state.allUserVideoList[userid]]
				const firstIdx = arr
					.reverse()
					.findIndex( item => item.isToped == 1)
				if(firstIdx < 0) {
					return
				}
				const lastIdx = arr.length - firstIdx - 1
				if(i-1 == lastIdx) {
					return
				}
				state.allUserVideoList[userid].splice(i,1) //裁切出去这个视频
				state.allUserVideoList[userid].splice(lastIdx,0,topVideo)
			}else { //非置顶去置顶
				state.allUserVideoList[userid].splice(i,1) //裁切出去这个视频
				topVideo.isToped = 1
				state.allUserVideoList[userid].unshift(topVideo) //向头部添加这个置定视频
			}

		},
		//设置视频隐私
		setVideoPrivacy(state,{userid, videoId, privacyType,blackList}) {
			if(!state.allUserVideoList[userid]) {
				return
			}
			state.allUserVideoList[userid].map((item,index) => {
				if(item.videoId == videoId) {
          state.allUserVideoList[userid][index].permSet = privacyType
          state.allUserVideoList[userid][index].blackList = blackList
				}
			})
		},
		//点赞用户的视频点赞信息
		setCurrentUserVideoLikeInfo(state,info) {
      state.currentUserVideoLikeInfo = info
		},
		//设置点击用户主页的请求视频参数
		setUserParamsList(state,{params,personid}){
			Vue.set(state.userParamsList,personid,params)
		},
		//清空所有请求用户页面的列表参数
		deleteAlluserParamsList(state) {
			state.userParamsList = {}
		},
		setListShareItem(state, videoInfo) {
			state.listShareItem = videoInfo
		},
		//清空当前点击视频的对象
		deleteCurrentClickVideo(state) {
			state.currentClickVideo = {}
		},
		//当前点击视频的videoid，userid
		setCurrentClickVideo(state, obj) {
			state.currentClickVideo = obj
		},
		//更新评论点赞
		updateTalkCardFond(state,{isDigged,diggCount,id}) {
			state.talkList.forEach(item => {
				if (item.commentId == id) {
					item.isDigged = isDigged;
					item.diggCount = isDigged? ++item.diggCount : --item.diggCount
				}else if(item.children){
					item.children.forEach(item => {
						if (item.commentId == id) {
							item.isDigged = isDigged;
							item.diggCount = isDigged? ++item.diggCount : --item.diggCount
						}
					})
				}
					// item.children.isFonded = isFonded;
					// item.children.fondedCount = fondedCount
			})
		},
		//删除主页用户视频集合的所有视频
		delete_all_userObj(state) {
			state.allUserVideoList = {}
		},
		//每次退出用户主页清除用户的视频列表
		delete_userVideoList(state,personid) {
			Vue.delete(state.allUserVideoList, personid)
			Vue.delete(state.userParamsList, personid)
		},
		//删除个人主页视频
		delete_videolist(state,{videoId,userid}){
			const idx = state.allUserVideoList[userid].findIndex( item => item.videoId == videoId)
			state.deletedMyVideoId = state.allUserVideoList[userid][idx].videoId
			state.allUserVideoList[userid].splice(idx, 1)
      if(!state.allUserVideoList[userid].length) {
        state.delAllPageVideoFlag = {
          userid,
          flag:true
        }
      }
		},
		//获取主页视频列表
		set_videoList(state, list) {
			const id = list[0].userid
			let userVideoList = []
			if(state.allUserVideoList[id]) {
				userVideoList = [...state.allUserVideoList[id]]
			}
			userVideoList = userVideoList.concat(list)
			Vue.set( state.allUserVideoList, id, userVideoList)
		},
		//设置首页tabList
		update_tabList(state, list) {
			state.tabList = list
		},
		//根据id动态修改技能列表数据
		set_lightSkill_by_id(state, item) {
			const {
				id,
				lighted,
				amount,
				skillid,
				res
			} = item
			//查询当前列表内的skillid 列表
			const {
				currentOutIndex
			} = state
			const {
				all_talentsList,
				all_recruiterList,
				all_partnerList,
				all_resumeList,
				all_attentionList,
				all_personPageList,
			} = state
			switch (currentOutIndex) {
				case 0:
					setItem(all_talentsList, id)
					break;
				case 1:
					setItem(all_recruiterList, id)
					break;
				case 2:
					setItem(all_partnerList, id)
					break;
				case 3:
					setItem(all_resumeList, id)
					break;
				case 4:
					setItem(all_attentionList, id)
					break;
				case 5:
					setItem(all_personPageList, id)
					break;
			}
            //设置点亮技能
			function setItem(list, id) {
				if (list.length) {
					let arr = getItem(list, id)
					if (arr.length) {
						arr.forEach( data =>{
							data.lightSkill.forEach((child, idx) => {
								//点亮技能
								if (child.skillid === skillid) {
									const {
										amount,
										lighted,
										userList
									} = res.lightedItem
									Vue.set(child,'amount',amount)
									Vue.set(child,'lighted',lighted)
									Vue.set(child,'userList',userList)
								}
							})
						})
					}
				}
			}
		},
		//清除原来的列表数据
		clear_listData(state, current) {
			if (current != undefined) {
				switch (current) {
					case 0:
						// 人才
						state.all_talentsList = []
						state.talentsCurrent = 1
						break
					case 1:
						// 雇主
						state.all_recruiterList = []
						state.recruiterCurrent = 1
						break
					case 2:
						// 合伙人
						state.all_partnerList = []
						state.partnerCurrent = 1
						break
					case 3:
						// 推荐视频列表
						state.all_resumeList = []
						state.resumeCurrent = 1
						break
					case 4:
						// 关注视频列表
						state.all_attentionList = []
						state.attentionCurrent = 1
						break
					case 5:
						// 个人主页列表
						state.all_personPageList = []
						state.personPageCurrent = 1
						break
				}
			}
			else {
				state.all_attentionList = []
				state.attentionCurrent = 1
				state.all_resumeList = []
				state.resumeCurrent = 1
				state.all_partnerList = []
				state.partnerCurrent = 1
				state.all_recruiterList = []
				state.recruiterCurrent = 1
				state.all_talentsList = []
				state.talentsCurrent = 1
				state.all_personPageList = []
				state.personPageCurrent = 1
			}

		},
		//更新视频列表的分享数据
		update_share_num_byId(state, {id,videoId}){
			state.all_resumeList.forEach(item => {
				if (item.videoId === videoId) {
					++item.transpondCount
				}
			})
			state.all_talentsList.forEach(item => {
				if (item.videoId === videoId) {
					++item.transpondCount
				}
			})
			state.all_recruiterList.forEach(item => {
				if (item.videoId === videoId) {
					++item.transpondCount
				}
			})
			state.all_partnerList.forEach(item => {
				if (item.videoId === videoId) {
					++item.transpondCount
				}
			})
			state.all_attentionList.forEach(item => {
				if (item.videoId === videoId) {
					++item.transpondCount
				}
			})
			state.all_personPageList.forEach(item => {
				if (item.videoId === videoId) {
					++item.transpondCount
				}
			})
			Object.keys(state.allUserVideoList).forEach( userid => {
				if(id == userid) {
					state.allUserVideoList[id].forEach(item => {
						if (item.videoId == videoId) {
							++item.transpondCount
						}
					})
				}
			})
		},
		//更新列表模式视频列表的 点赞数据
		update_list_like_byId(state, {id, videoId,isFonded,fondedCount}){
			// 根据userid 修改 视频列表里面的数据
			// 取消关注
			state.all_resumeList.forEach(item => {
				if (item.videoId == videoId) {
					item.isFonded = isFonded;
					item.fondedCount = fondedCount
				}
			})
			state.all_talentsList.forEach(item => {
				if (item.videoId == videoId) {
					item.isFonded = isFonded;
					item.fondedCount = fondedCount
				}
			})
			state.all_recruiterList.forEach(item => {
				if (item.videoId == videoId) {
					item.isFonded = isFonded;
					item.fondedCount = fondedCount
				}
			})
			state.all_partnerList.forEach(item => {
				if (item.videoId == videoId) {
					item.isFonded = isFonded;
					item.fondedCount = fondedCount
				}
			})
			state.all_attentionList.forEach(item => {
				if (item.videoId == videoId) {
					item.isFonded = isFonded;
					item.fondedCount = fondedCount
				}
			})
			state.all_personPageList.forEach(item => {
				if (item.videoId == videoId) {
					item.isFonded = isFonded;
					item.fondedCount = fondedCount
				}
			})
			Object.keys(state.allUserVideoList).forEach( userid => {
				if(id == userid) {
					state.allUserVideoList[id].forEach(item => {
						if (item.videoId == videoId) {
							item.isFonded = isFonded;
							item.fondedCount = fondedCount
						}
					})
				}
			})
		},
    //更新列表模式视频列表的 收藏数据
    update_list_collect_byId(state, {id, videoId,isFavorited,favoriteCount}){
    	// 根据userid 修改 视频列表里面的数据
    	// 取消关注
    	state.all_resumeList.forEach(item => {
    		if (item.videoId == videoId) {
    			item.isFavorited = isFavorited;
    			item.favoriteCount = favoriteCount || --item.favoriteCount
    		}
    	})
    	state.all_talentsList.forEach(item => {
    		if (item.videoId == videoId) {
    			item.isFavorited = isFavorited;
    			item.favoriteCount = favoriteCount || --item.favoriteCount
    		}
    	})
    	state.all_recruiterList.forEach(item => {
    		if (item.videoId == videoId) {
    			item.isFavorited = isFavorited;
    			item.favoriteCount = favoriteCount || --item.favoriteCount
    		}
    	})
    	state.all_partnerList.forEach(item => {
    		if (item.videoId == videoId) {
    			item.isFavorited = isFavorited;
    			item.favoriteCount = favoriteCount || --item.favoriteCount
    		}
    	})
    	state.all_attentionList.forEach(item => {
    		if (item.videoId == videoId) {
    			item.isFavorited = isFavorited;
    			item.favoriteCount = favoriteCount || --item.favoriteCount
    		}
    	})
    	state.all_personPageList.forEach(item => {
    		if (item.videoId == videoId) {
    			item.isFavorited = isFavorited;
    			item.favoriteCount = favoriteCount || --item.favoriteCount
    		}
    	})
    	Object.keys(state.allUserVideoList).forEach( userid => {
    		if(id == userid) {
    			state.allUserVideoList[id].forEach(item => {
    				if (item.videoId == videoId) {
    					item.isFavorited = isFavorited;
    					item.favoriteCount = favoriteCount || --item.favoriteCount
    				}
    			})
    		}
    	})
    },
		//更新视频列表里面的 关注信息
		/**
		 * @param {resumeList,attentionList} state
		 * @param {followid,flag} params
		 * flag:0 关注
		 * flag:1 取消关注
		 */
		update_videoList_card(state, {
			followid,
			flag,
		}) {

			// 根据userid 修改 视频列表里面的数据
			// 取消关注
			state.all_resumeList.forEach(item => {
				if (item.userid === followid) {
					item.isFollowed = !flag;
				}
			})
			state.all_talentsList.forEach(item => {
				if (item.userid === followid) {
					item.isFollowed = !flag;
				}
			})
			state.all_recruiterList.forEach(item => {
				if (item.userid === followid) {
					item.isFollowed = !flag;
				}
			})
			state.all_partnerList.forEach(item => {
				if (item.userid === followid) {
					item.isFollowed = !flag;
				}
			})
			state.all_personPageList.forEach(item => {
				if (item.userid === followid) {
					item.isFollowed = !flag;
				}
			})
			Object.keys(state.allUserVideoList).forEach( userid => {
				if(followid == userid) {
					state.allUserVideoList[followid].forEach(item => {
						if (item.userid === followid) {
							item.isFollowed = !flag;
						}
					})
				}
			})
		},
		//设置当前播放视频数据
		update_playingVideoData(state, data) {
			state.playingVideoData = data;
		},
		//设置talkListParams参数
		update_talkListParams(state, params) {
			state.talkListParams = params;
		},
		//设置talkListFinished参数
		update_talkListFinished(state, bool) {
			state.talkListFinished = bool;
		},
		//设置评论列表数据
		update_talkList(state, {
			list,
			params: {
				type
			},
			totalInfo
		}) {
			// 添加多个评论（分页加载更多时使用）
			state.talkTotalInfo = totalInfo;
			//判断list为数组
			if ((list) instanceof Array) {
				list.forEach(item => {
					item.params = { ...defaultParams
					}
				})
				if (type === 'add') {
					state.talkList = [...state.talkList, ...list]
				} else if (type === 'update') {
					state.talkList = list;
				}
				return false;
			}

			// 点击评论按钮时使用，添加一个评论追加到原有评论列表
			if ((list) instanceof Object && !(list).length) {
				list.params = { ...defaultParams
				}
				list.children = [];
				let obj = {}
				state.talkList.map(item => (item.videoId !== list.videoId))
				state.talkList = [list, ...state.talkList];
			}
		},
		//更新子评论列表
		update_child_talkList(state, {
			list,
			commentId,
			totalPage
		}) {
			const {
				talkList
			} = state;
			state.talkList.forEach((item, idx) => {
				if (item.commentId === commentId) {
					item.params.currentPage = ++item.params.currentPage;
					// 判断item.children 里面是否 跟当前的list重复,如果有重复的则过滤掉
					let arr = [...item.children, ...list];
					removeDuplicates(arr) //查重
					item.children = [...arr]
					if (totalPage < item.params.currentPage) {
						item.params.finished = true;
					}
				}
			})
			function removeDuplicates(list) {
				for(let i =0;i< list.length;i++){
						for(let j=i+1;j<list.length; j++){
								if(list[i].commentId == list[j].commentId){
										list.splice(j,1);
										j--;
								}
						}
				}
			}
		},
		//更新子评论
		update_child_talk(state, {
			rootCommentId,
			data
		}) {
			data.children = [];
			state.talkList.forEach((item, idx) => {
				console.log(item, item.children, data)
				if (item.commentId === rootCommentId) {
					let arr = [];
					if (item.children.length) {
						item.children.forEach(c => {
							if (c.commentId !== data.commentId) {
								arr.push(c)
							}
						})
					}
					item.children = [data, ...arr]
					// 增加 总条数
          item.replyCount++
					item.replayTotal = ++item.replayTotal;
					if(item.replayTotal == item.children.length) {
						item.params.finished = true  //我真的聪明-_-!
					}
				}
			})

		},
		//更新评论回复总数
		update_talk_replayTotal(state, {
			videoId,
			id,
			type,
			count
		}) {
			const {
				currentOutIndex
			} = state;
			const {
				model
			} = store.state.common.model
			//debugger
			// 根据videoId 更新 评论总条数，然后更新 sliderBottomPannal的title
			if (currentOutIndex === 0) {
				//视频模式
				if (model === 'swiper') {

					state.all_talentsList.forEach(item => {
						if (item.videoId === videoId) {
							if(type == 'del') {
								item.commentCount = item.commentCount - count
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}else {
								item.commentCount = ++item.commentCount;
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}
						}
					})
				}
				//图文模式
				if (model === 'list') {
					state.all_talentsList.forEach(item => {
						if (item.videoId === videoId) {
							if(type == 'del') {
								item.commentCount = item.commentCount - count
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}else {
								item.commentCount = ++item.commentCount;
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}
						}
					})
				}

			}
			//雇主
			if (currentOutIndex === 1) {
				if (model === 'swiper') {
					state.all_recruiterList.forEach(item => {
						if (item.videoId === videoId) {
							if(type == 'del') {
								item.commentCount = item.commentCount - count
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}else {
								item.commentCount = ++item.commentCount;
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}
						}
					})
				}
				if (model === 'list') {
					state.all_recruiterList.forEach(item => {
						if (item.videoId === videoId) {
							if(type == 'del') {
								item.commentCount = item.commentCount - count
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}else {
								item.commentCount = ++item.commentCount;
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}
						}
					})
				}
			}
			//合伙人
			if (currentOutIndex === 2) {
				if (model === 'swiper') {
					state.all_partnerList.forEach(item => {
						if (item.videoId === videoId) {
							if(type == 'del') {
								item.commentCount = item.commentCount - count
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}else {
								item.commentCount = ++item.commentCount;
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}
						}
					})
				}
				if (model === 'list') {
					state.all_partnerList.forEach(item => {
						if (item.videoId === videoId) {
							if(type == 'del') {
								item.commentCount = item.commentCount - count
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}else {
								item.commentCount = ++item.commentCount;
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}
						}
					})
				}
			}
            //推荐
			if (currentOutIndex === 3) {
				if (model === 'swiper') {
					// 解决评论数不更新但是列表过长可能会产生性能问题 resumeList
					state.all_resumeList.forEach(item => {
						if (item.videoId === videoId) {
							if(type == 'del') {
								item.commentCount = item.commentCount - count
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}else {
								item.commentCount = ++item.commentCount;
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}
						}
					})
				}
				if (model === 'list') {
					state.all_resumeList.forEach(item => {
						if (item.videoId === videoId) {
							if(type == 'del') {
								item.commentCount = item.commentCount - count
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}else {
								item.commentCount = ++item.commentCount;
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}
						}
					})
				}
			}
            //关注
			if (currentOutIndex === 4) {
				if (model === 'swiper') {
					state.all_attentionList.forEach(item => {
						if (item.videoId === videoId) {
							if(type == 'del') {
								item.commentCount = item.commentCount - count
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}else {
								item.commentCount = ++item.commentCount;
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}
						}
					})
				}
				if (model === 'list') {
					state.all_attentionList.forEach(item => {
						if (item.videoId === videoId) {
							if(type == 'del') {
								item.commentCount = item.commentCount - count
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}else {
								item.commentCount = ++item.commentCount;
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}
						}
					})
				}
			}
			Object.keys(state.allUserVideoList).forEach( userid => {
				if(id == userid) {
					state.allUserVideoList[id].forEach(item => {
						if (item.videoId == videoId) {
							// if(total) {
							// 	item.commentCount = total;
							// 	store.commit('components/update_title', `${item.commentCount} 条评论`)
							// }else {
							if(type == 'del') {
								item.commentCount = item.commentCount - count
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}else {
								item.commentCount = ++item.commentCount;
								store.commit('components/update_title', `${item.commentCount} 条评论`)
							}
							// }
						}
					})
				}
			})
		},
		//更新当前推荐视频index
		update_resumeCurrent(state, current) {
			const idx = current ? current : ++state.resumeCurrent;
			state.resumeCurrent = idx;
		},
		//更新推荐视频列表
		update_resumeList(state, {
			list,
			regain
		}) {
			//判断list有值
			if (list.length) {
				const {
					all_resumeList
				} = state
				state.all_resumeList = [...all_resumeList, ...list]
			}

		},
		//更新关注视频列表
		update_attentionList(state, {
			list,
			regain
		}) {
			//判断list有值
			if (list.length) {
				const {
					all_attentionList
				} = state
				state.all_attentionList = [...all_attentionList, ...list]
			}
		},
		//更新关注视频当前index
		update_attentionCurrent(state, current) {
			state.attentionCurrent = current;
		},
		//更新顶部5个tabindex
		update_currentOutIndex(state, current) {
			state.currentOutIndex = current;
		},
		//更新当前推荐栏目的数据
		update_home_current(state, {
			current,
			topbarName,
			regain = false
		}) {
			//判断bar名称
			switch (topbarName) {
				case '人才':
					state.talentsCurrent = current
					if (regain) {
						state.all_talentsList = []
					}
					break
				case '雇主':
					state.recruiterCurrent = current
					if (regain) {
						state.all_recruiterList = []
					}
					break
				case '合伙人':
					state.partnerCurrent = current
					if (regain) {
						state.all_partnerList = []
					}
					break
				case '推荐':
					state.resumeCurrent = current
					if (regain) {
						state.all_resumeList = []
					}
					break
				case '关注':
					state.attentionCurrent = current
					if (regain) {
						state.all_attentionList = []
					}
					break
				default:
					uni.showToast({
						title: 'topbarName错误'
					})
					break;
			}
		},
		//获取主页推荐视频下一页数据
		update_home_videoList(state, {
			regain,
			topbarName,
			list
		}) {
			const {
				all_resumeList,
				all_attentionList,
				all_talentsList,
				all_recruiterList,
				all_partnerList
			} = state
			switch (topbarName) {
				case '人才':
					if (list.length) {
						regain ? state.all_talentsList = [...list] : state.all_talentsList = [...all_talentsList, ...list];
						// if(regain){
						// 	state.all_talentsList = [...list]
						// }
						// else{
						// 	if(list.length > 0 && all_talentsList.length > 0){
						// 		list[list.length - 1] = all_talentsList[all_talentsList.length - 1];
						// 		list[list.length - 2] = all_talentsList[all_talentsList.length - 2];
						// 		state.all_talentsList = [...list];
						// 	}
						// }
					}
					break
				case '雇主':
					if (list.length) {
						regain ? state.all_recruiterList = [...list] : state.all_recruiterList = [...all_recruiterList, ...list];
						// if(regain){
						// 	state.all_recruiterList = [...list]
						// }
						// else{
						// 	if(list.length > 0 && all_recruiterList.length > 0){
						// 		list[list.length - 1] = all_recruiterList[all_recruiterList.length - 1];
						// 		list[list.length - 2] = all_recruiterList[all_recruiterList.length - 2];
						// 		state.all_recruiterList = [...list];
						// 	}
						// }
					}
					break
				case '合伙人':
					if (list.length) {
						regain ? state.all_partnerList = [...list] : state.all_partnerList = [...all_partnerList, ...list];

						// if(regain){
						// 	state.all_partnerList = [...list]
						// }
						// else{
						// 	if(list.length > 0 && all_partnerList.length > 0){
						// 		list[list.length - 1] = all_partnerList[all_partnerList.length - 1];
						// 		list[list.length - 2] = all_partnerList[all_partnerList.length - 2];
						// 		state.all_partnerList = [...list];
						// 	}
						// }
					}
					break
				case '推荐':
					if (list.length) {
						regain ? state.all_resumeList = [...list] : state.all_resumeList = [...all_resumeList, ...list];

						// if(regain){
						// 	state.all_resumeList = [...list]
						// }
						// else{
						// 	if(list.length > 0 && all_resumeList.length > 0){
						// 		list[list.length - 1] = all_resumeList[all_resumeList.length - 1];
						// 		list[list.length - 2] = all_resumeList[all_resumeList.length - 2];
						// 		//list[list.length] = list[list.length - 1];
						// 		state.all_resumeList = [...list];
						// 	}
						// }

					}
					break
				case '关注':
					if (list.length) {
						regain ? state.all_attentionList = [...list] : state.all_attentionList = [...all_attentionList, ...list];

						// if(regain){
						// 	state.all_attentionList = [...list]
						// }
						// else{
						// 	if(list.length > 0 && all_attentionList.length > 0){
						// 		list[list.length - 1] = all_attentionList[all_attentionList.length - 1];
						// 		list[list.length - 2] = all_attentionList[all_attentionList.length - 2];
						// 		state.all_attentionList = [...list];
						// 	}
						// }
					}
					break
				default:
					uni.showToast({
						title: 'topbarName错误'
					})
					break;
			}
		}
	},
	actions: {
		//获取个人主页视频数据
		get_myVideoList({commit},params){
			return get_my_videoList(params).then( (res) => {
				const {list} = res
				if(list && list.length){
					commit('set_videoList', list)
				}
				return res
			})
		},
		get_personVideoList({commit},params){
			return get_person_videoList(params).then( (res) => {
				const {list} = res
				if(list && list.length){
					commit('set_videoList', list)
				}
				return res
			})
		},
		//获取当前tab
		get_tabList({
			commit
		}) {
      //首页减少请求
			// return get_topbar_list().then(tabs => {
			// 	tabs.map(item => (item.title = item.topbarName))
			// 	commit('update_tabList', tabs)
			// })
      
      return new Promise((resolve,reject) => {
        //固定的
        let tabs = [
          {"topBarId":"5fe009eeb92c6f6fb7bab188","topbarName":"人才"},
          {"topBarId":"5fe009eeb92c6f6fb7bab189","topbarName":"雇主"},
          {"topBarId":"5fe009eeb92c6f6fb7bab18a","topbarName":"合伙人"},
          {"topBarId":"5fe009eeb92c6f6fb7bab18b","topbarName":"推荐"},
          {"topBarId":"5fe009eeb92c6f6fb7bab18c","topbarName":"关注"},
          ];
        tabs.map(item => (item.title = item.topbarName))
        commit('update_tabList', tabs)
        resolve(tabs);
      });
		},
		//获取评论列表
		get_talkList({
			commit
		}, params) {
			if (params._call) params._call();
			// params.type ? delete params.type : '';
			return get_comment_list(params).then(res => {
				res.list.forEach(item => {
					if (!item.children) item.children = [];
				})

				// commit('update_talkList', {
				// 	list: res.list.reverse(),
				// 	params,
				// 	totalInfo: res.page
				// });

				commit('update_talkList', {
					list: res.list,
					params,
					totalInfo: res.page
				});
				return res;
			})
		},
		//获取推荐视频列表
		get_resumeList({
			commit,
			state
		}, params) {
			const {
				regain
			} = Object.assign({
				regain: false
			}, params);

			if (regain) {
				// 重置当前页码为1
				commit('update_resumeCurrent', 1);
			}
			let {
				resumeCurrent
			} = state
			let opt = { ...{
					currentPage: resumeCurrent,
					pageSize: 6
				},
				...params
			}
			const idx = params && params.currentPage ? params.currentPage : ++state.resumeCurrent;


			return get_home_recommend(opt).then(res => {
				commit('update_resumeList', {
					res,
					regain
				});

			})
		},
		//获取关注视频列表
		get_attentionList({
			commit,
			state
		}, params) {
			const {
				regain
			} = Object.assign({
				regain: false
			}, params); // 重新加载数据的标志，清除原来数据
			if (regain) {
				// 重置当前页码为1
				commit('update_attentionCurrent', 1);
			}
			let {
				attentionCurrent
			} = state
			let opt = { ...{
					currentPage: attentionCurrent,
					pageSize: 6,

				},
				...params
			}
			const idx = params && params.currentPage ? params.currentPage : ++state.attentionCurrent;
			return applet_home_recommendByFollow(opt).then(res => {
				commit('update_attentionList', {
					list: res,
					regain
				});

			})
		},
		//根据topbarId 获取 当前视频swiper的数据
		get_videoList({
			commit,
			state
		}, params) {
			const par = { ...{
					regain: false
				},
				...params
			};
			const {
				regain,
				topbarName,
				topBarId
			} = par

			if (regain) { // 重新加载数据的标志，清除原来数据
				// 重置当前页码为1
				commit('update_home_current', {
					current: 1,
					topbarName,
					regain
				});
			}


			let current
			//此处判断是请求什么数据
			switch (topbarName) {
				case '人才':
					current = state.talentsCurrent
					params && params.currentPage ? params.currentPage : ++state.talentsCurrent;
					break
				case '雇主':
					current = state.recruiterCurrent
					params && params.currentPage ? params.currentPage : ++state.recruiterCurrent;
					break
				case '合伙人':
					current = state.partnerCurrent
					params && params.currentPage ? params.currentPage : ++state.partnerCurrent;
					break
				case '推荐':
					current = state.resumeCurrent
					params && params.currentPage ? params.currentPage : ++state.resumeCurrent;
					break
				case '关注':
					current = state.attentionCurrent
					params && params.currentPage ? params.currentPage : ++state.attentionCurrent;
					break
				default:
					uni.showToast({
						title: 'topbarName错误'
					})
					break;
			}
			// let opt = { ...{
			// 		currentPage: current,
			// 		pageSize: 10,
			// 	},
			// 	...params
			// }

			let opt = {
				...params
			}

			// 根据当前播放模式
			const {
				model
			} = store.state.common.model
			if (model === 'list') {
				return applet_home_indexListMode(opt).then(res => {
					// res.forEach(item => {
					// 	item.type = 1
					// })
					return commit('update_home_videoList', {
						list: res,
						regain,
						topbarName
					});
				})
			} else {
				return applet_home_index(opt).then(res => {
					return commit('update_home_videoList', {
						list: res,
						regain,
						topbarName
					});

				})
			}
		},
		//更新评论列表的子评论
		set_child_talkList({
			commit,
			state
		}, params) {
			const {
				commentId
			} = params;
			return applet_videoComment_getCommentReplyList(params).then(res => {
				const {
					totalPage
				} = res.page;
				commit('update_child_talkList', {
					list: res.list,
					commentId,
					totalPage
				})
			})
		}
	},
	namespaced: true

}

//根据id返回list项的indexitem数据
function getItem(list, id) {
	//list有值
	if (list.length) {
		let arr = []
		arr = list.filter(item => {
			//找到id记录
			if (item.userid === id) {
				return item
			}
		})
		return arr
	}
	return null
}
