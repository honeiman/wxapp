/*
 * @Description: 弹窗组件模块store对象
 * @Version: 1.0.0
 * mikahuang
 */
export default {
  state: {
    // 从底部弹出模板弹窗
    sliderBottomPannal: {
      show: null,
      loading: true,
	  title:''
    },
	//从底部弹出企业账号跳转弹窗
	gotoEnterprisePannel:{
		show: false
	},
  //从底部弹出企业视频职位发布弹窗
  gotoEnterprisePublishPannel:{
		show: false
	},
	shareBottomPannal:{
	  show: null,
	  videoId:null,
	  add:true
	},
	//上一次观看的视频信息
	prevideo: {},
	//用于判断当前视频列表页面点击用户icon是否能继续跳转
	toUserFlag: true,
	//组件地区FilterSelect
    placeFilterSelect: '',
	//组件地区index
    placeTagIndex: NaN,
  },
  mutations: {
		setGotoEnterprisePannel(state, statusInfo) {
			state.gotoEnterprisePannel = statusInfo
		},
		setGotoEnterprisePublishPannel(state, statusInfo) {
			state.gotoEnterprisePublishPannel = statusInfo
		},
	//设置组件地区index
    update_placeTagIndex(state, index){
        state.placeTagIndex = index;
    },
     //设置组件地区FilterSelect
    confirm_place(state, placeName){
      state.placeFilterSelect = placeName;
    },
	//设置UserFlag
	update_toUserFlag(state, bool){
		state.toUserFlag = bool
	},
	//设置弹框显示隐藏
    update_sliderBottomPannal_value(state, bool) {
      state.sliderBottomPannal.show = bool
    },
	//设置从底部弹窗loading状态
    update_sliderBottomPannal_loading(state, bool) {
      state.sliderBottomPannal.loading = bool
    },
	//设置从底部弹窗
	update_sliderBottomPannal(state, opt) {
		state.sliderBottomPannal = opt
	},
	//设置prevideo
	update_prevideo(state, data){
		state.prevideo = data
	},
	//设置弹框title
	update_title(state, title){
		state.sliderBottomPannal.title = title
	},
	//设置弹框显示隐藏
	update_shareBottomPannal(state,show){
		state.shareBottomPannal.show = show.show
	},
	//设置分享数量
	update_transpondCount(state,videoId){
		state.shareBottomPannal.videoId = videoId
		state.shareBottomPannal.add = !state.shareBottomPannal.add
	}
  },
  getters: {},
  actions: {
    //打开评论弹窗
    openPannal({ commit,state  }, _opt = {}) {
      commit('update_sliderBottomPannal', {...state.sliderBottomPannal, ..._opt, show: true});
      return new Promise((resolve) => {
        resolve({ commit,state  })
      })
    },
	//打开分享下弹弹窗
	openShare({commit},show) {
      commit('update_shareBottomPannal',{show:true});
    },
	//关闭分享下弹弹窗
	closeShare({commit},show) {
	  commit('update_shareBottomPannal',{show:false});
	},
	//分享数量
	transpondVideoId({commit},videoId){
	  commit('update_transpondCount',videoId);
	},
  //关闭评论弹窗
  closePannal({ commit,state}, bool = false) {
      commit('update_sliderBottomPannal_value', false);
      let time = setTimeout(() => {
        // 关闭弹窗时,动画结束后，重置loading 为true
        commit('update_sliderBottomPannal_loading', true)
        commit('update_sliderBottomPannal_value', null)
        clearTimeout(time)
      },300)
      return new Promise((resolve) => {
        resolve(bool,{ commit,state})
      })
    },
  },
  namespaced: true
}
