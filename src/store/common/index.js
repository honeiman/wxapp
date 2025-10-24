/*
 * @Description: 公共模块store对象
 * @Version: 1.0.0
 * mikahuang
 */

import {
  get_business_list,
  get_post_list,
  get_post_parter_list,
  get_place_list,
  applet_welfare_list
} from "@/api/common";

import {
  modelList
} from '@/utils/const.js'

// 默认访问模式
const model = 'swiper'

//导出对象
export default {
  state: {
    // 系统信息
    systemInfo: {},
    // 福利数据列表
    welfareList: [],
    // 行业职位数据列表
    businessList: [],
    //选中行业职位数据列表
    businessCheckList: [],
    // 职位数据列表
    postList: [],
    //合伙人职位列表
    postParterList: [],
    // 地区
    placeList: [],
    // 访问模式  swiper 滑块/list 列表
    model: uni.getStorageSync('model') || modelList[model],
    // ios底部安全区域提升的高度
    iostabbarHeight: 0,
    // 活动跳转信息
    ActInformation: null,
    //報名信息
    UserSignUpInfo: null,
    isChangeModel: false,
    //转发得到的只为详情，目的是返回到公益招聘筛选职位
    screenJobDetail: null,
    // 相册信息，用于相册编辑
    albumDetail: {},
    // 授权系统消息订阅标识，避免多次弹出
    systemSubMsg: false,
    // 留言板数据刷新标识
    bbsUpdateFlag: {
      type: '',
      bbsOwner: '',
      isChanged: false
    },
    // 企业留言板更新标识
    eBbsUpdateFlag: false,
    // 收藏简历列表，用于主页简历状态更改
    cancelCollectResume: null,
    // 搜索页留言板
    searchBbsUpdateFlag: {
      type: Number,
      // 是否点赞
      isMyLike: Boolean,
      // 点赞数
      likeCount: Number,
      // 评论数
      commentCount: Number,
      // 是否收藏
      isMyFavorite: Boolean,
      // 收藏数
      favoriteCount: Number,
    },
    // 搜索页校友圈
    searchCircleUpdateFlag: {
      // 是否点赞
      isMyLike: Boolean,
      // 点赞数
      likeCount: Number,
      // 评论数
      talkCount: Number,
      // 是否收藏
      isMyFavorite: Boolean,
      // 收藏数
      favoriteCount: Number,
    }
  },
  mutations: {
    // 同步搜索页校友圈数据
    setSearchCircleUpdateFlag(state, item) {
      state.searchCircleUpdateFlag.isMyLike = item.isMyLike
      state.searchCircleUpdateFlag.likeCount = item.likeCount
      state.searchCircleUpdateFlag.talkCount = item.talkCount
      state.searchCircleUpdateFlag.isMyFavorite = item.isMyFavorite
      state.searchCircleUpdateFlag.favoriteCount = item.favoriteCount
      // console.log('setSearchCircleUpdateFlag',state.searchCircleUpdateFlag);
    },
    // 同步搜索页留言板数据
    setSearchBbsUpdateFlag(state, item) {
      state.searchBbsUpdateFlag.type = item.type
      state.searchBbsUpdateFlag.isMyLike = item.isMyLike
      state.searchBbsUpdateFlag.likeCount = item.likeCount
      state.searchBbsUpdateFlag.commentCount = item.commentCount
      state.searchBbsUpdateFlag.isMyFavorite = item.isMyFavorite
      state.searchBbsUpdateFlag.favoriteCount = item.favoriteCount
      // console.log('setSearchBbsUpdateFlag',state.searchBbsUpdateFlag);
    },
    // 设置相册的数据，用于编辑相册
    setAlbumDetail(state, item) {
      state.albumDetail = item
    },
    // 设置收藏简历列表
    setCollectForResume(state, item) {
      state.cancelCollectResume = item
    },
    setScreenJobDetail(state, detail) {
      state.screenJobDetail = detail
    },
    setChangeModelStatus(state, status) {
      state.isChangeModel = status
    },
    // 设置选中的活动信息
    setAct(state, data) {
      state.ActInformation = data
    },
    // 设置活動用戶信息
    setUserSignUp(state, data) {
      state.UserSignUpInfo = data
    },
    //设置选中行业职位数据列表
    change_business_checkList(state, data) {
      state.businessCheckList = data.list;
    },
    //设置iostabbarHeight
    update_systemInfo(state, info) {
      state.systemInfo = info

      const {
        screenHeight,
        safeArea
      } = info
      state.iostabbarHeight = screenHeight - safeArea.bottom
      console.log('安全区域', state.iostabbarHeight);
    },
    //设置企业福利
    update_welfare_list(state, list) {
      state.welfareList = list
    },
    //设置行业
    update_business_list(state, list) {
      state.businessList = list
    },
    //设置职位
    update_post_list(state, list) {
      state.postList = list;
    },
    //设置合伙人职位
    update_post_parter_list(state, list) {
      state.postParterList = list;
    },
    //设置地区
    update_places_list(state, list) {
      state.placeList = list;
    },
    //切换首页视频模式
    update_listModel(state) {
      const {
        model
      } = state;
      //视频模式
      if (model.model === 'swiper') {
        uni.setStorageSync('model', modelList['list'])
        state.model = modelList['list']
      } else {
        //图文模式
        uni.setStorageSync('model', modelList['swiper'])
        state.model = modelList['swiper']
      }
    }

  },
  getters: {

  },
  actions: {
    //获取微信getSystemInfo
    async get_systemInfo({
      commit
    }) {
      return wx.getSystemInfo().then(res => {
        commit('update_systemInfo', res)
        return res
      })
    },
    // 获取福利数据
    applet_welfare_list({
      commit
    }, _call) {

      // 从缓存拿 没有则从后台
      const data = uni.getStorageSync('welfare_list');
      const list = data ? JSON.parse(data) : [];
      _call ? _call(list) : '';
      //第一次无数据的情况
      if (!list.length) {
        return applet_welfare_list().then(res => {
          commit('update_welfare_list', res);
          // 存储到本地
          uni.setStorage({
            key: "welfare_list",
            data: JSON.stringify(res),
          });
        })
      } else {
        commit('update_welfare_list', list);
        return new Promise((resolve, reject) => {
          resolve(list)
        })
      }

    },
    // 选择行业数据接口
    get_business_list({
      commit
    }, _call) {

      // 从缓存拿 没有则从后台
      const data = uni.getStorageSync('business_list');
      const list = data ? JSON.parse(data) : [];
      _call ? _call(list) : '';
      //第一次无数据的情况
      if (!list.length) {
        return get_business_list().then(res => {
          commit('update_business_list', res);
          // 存储到本地
          uni.setStorage({
            key: "business_list",
            data: JSON.stringify(res),
          });
        })
      } else {
        commit('update_business_list', list);
        return new Promise((resolve, reject) => {
          resolve(list)
        })
      }

    },
    // 获取职位数据列表
    get_post_list({
      commit
    }, _call) {
      // 从缓存拿 没有则从后台
      const data = uni.getStorageSync('posts_list');
      const list = data ? JSON.parse(data) : [];
      _call ? _call(list) : '';
      //第一次无数据的情况
      if (!list.length) {
        return get_post_list().then(res => {
          commit('update_post_list', res);
          // 存储到本地
          uni.setStorage({
            key: "posts_list",
            data: JSON.stringify(res),
          });
        })
      } else {
        commit('update_post_list', list);
        return new Promise((resolve, reject) => {
          resolve(list)
        })
      }

    },
    // 获取职位数据列表
    get_post_parter_list({
      commit
    }, _call) {
      // 从缓存拿 没有则从后台
      const data = uni.getStorageSync('posts_parter_list');
      const list = data ? JSON.parse(data) : [];
      _call ? _call(list) : '';
      //第一次无数据的情况
      if (!list.length) {
        return get_post_parter_list().then(res => {
          commit('update_post_parter_list', res);
          // 存储到本地
          uni.setStorage({
            key: "posts_parter_list",
            data: JSON.stringify(res),
          });
        })
      } else {
        commit('update_post_parter_list', list);
        return new Promise((resolve, reject) => {
          resolve(list)
        })
      }

    },
    // 获取地区数据列表
    get_place_list({
      commit
    }, _call) {
      // 从缓存拿 没有则从后台
      const data = uni.getStorageSync('places_list');
      const list = data ? JSON.parse(data) : [];
      _call ? _call(list) : '';
      //第一次无数据的情况
      if (!list.length) {
        return get_place_list().then(res => {
          let obj = {
            name: '直辖市',
            c: []
          }
          res.forEach((item, idx) => {
            if (item.name === '上海' || item.name === '北京' || item.name === '重庆' || item.name === '天津') {
              obj['c'].push({
                ...item
              })
              res.splice(idx, 1)
            }
          })
          const list = [obj, ...res]
          commit('update_places_list', list);
          // 存储到本地
          uni.setStorage({
            key: "places_list",
            data: JSON.stringify(list),
          });
        })
      } else {
        commit('update_places_list', list);
        return new Promise((resolve, reject) => {
          resolve(list)
        })
      }
    },
    // 切换访问模式
    toggleListModel({
      commit,
      state
    }) {
      //更新store
      commit('update_listModel')
      return new Promise((resolve, reject) => {
        resolve(state.model)
      })
    }

  },
  namespaced: true

}
