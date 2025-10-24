/*
 * @Description: vuex store模块
 * @Version: 1.0.0
 * mikahuang
 */

import Vue from 'vue'
import Vuex from 'vuex'
import common from './common'
import user from './user'
import components from './components'
import video from './video'
//启用vuex插件
Vue.use(Vuex)
//实例store对象,单实例
const store = new Vuex.Store({
    modules:{
      common,
      user,
      video,
	  components
    }
})

//挂载到wx全局变量上
wx.globalData = {
	store
}
export default store
