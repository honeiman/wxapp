/*
 * @Description: 项目入口main文件,webpack内entry入口文件
 * @Version: 1.0.0
 * mikahuang
 */

import Vue from 'vue';
import App from './App';


// 引入布局scss
import '@/common/layout.scss';
// 引入iconfont 图标
// import '@/fonts/iconfont.css';
import '@/fonts/v1/iconfont.css';
import '@/fonts/v2/iconfont.css';
// import '@/fonts/v3/iconfont.css';
import '@/common/theme.scss';
import store from '@/store';
// import uniIcons from '@/components/uni-icons/uni-icons.vue';
import mixin from '@/utils/mixin.js';
//全局过滤器
import * as filtters from '@/utils/filtters.js';
//埋点
import logTrack from '@/utils/logTrack.js';
import {
	baseURL
} from '@/utils/const.js';

App.mpType = 'app';

// 全局混入
Vue.mixin(mixin);

//地图挂载
var amapFile = require('@/utils/amap-wx.130.js');
Vue.prototype.myAmapFun = new amapFile.AMapWX({
	key: '040cdeea959c0aba736f568181283bc1'
});
//全局过滤器
Object.keys(filtters).forEach(key => {
	Vue.filter(key, filtters[key])
});


//全局vue实例初始化
const app = new Vue({
	store,
	...App
});

//全局埋点参数设置
logTrack.setPara({
	name: 'logTrack',
	//后端接收接口地址
	server_url: baseURL + 'applet/wxAuth/saveLogTrack',
	//xhr发送超时时间
	send_timeout: 10000,
	//记录客户端时间
	use_client_time: true,
	//控制台是否显示log
	show_log: false,
	//5分钟发送一次或者10条记录发送一次
	batch_send: {
		send_timeout: 300000,
		max_length: 10
	},
	datasend_timeout: 10000,
	//允许类库修改分享路径
	allow_amend_share_path: false,
	//小程序启动,app显示,app隐藏,页面显示,分享等事件名称
	autoTrack: {
		appLaunch: true,
		appShow: true,
		appHide: true,
		pageShow: true,
		pageShare: true
	},
	//是否有插件
	is_plugin: false
});
// #ifndef H5
app.$mount(); //为了兼容小程序及app端必须这样写才有效果
// #endif