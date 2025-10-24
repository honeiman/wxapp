/*
 * @Description: 封装微信request请求模块
 * @Version: 1.0.0
 * mikahuang
 */


//请求域名
import {baseURL} from '@/utils/const.js';

//opts参数
const opts = {
	//请求loading
	loading: false
}

//根据运行环境标记,自动配置连接地址
let accountInfo = wx.getAccountInfoSync();
//版本信息
let envVersion = accountInfo.miniProgram.envVersion;

//develop：开发版 trial：体验版 release：正式版

//Request类
class Request {
	//构造
	constructor(params) {
		this.withBaseURL = params.withBaseURL
		this.baseURL = params.baseURL
	}
	//get请求
	get(url, data) {
		return this.request('GET', url, data)
	}
	//post请求
	post(url, data) {
		return this.request('POST', url, data)
	}
	//put请求
	put(url, data) {
		return this.request('PUT', url, data)
	}
	//发送请求
	request(method, url, data) {
		const vm = this
		// 封装请求头
		const newUrl = vm.withBaseURL ? vm.baseURL + url : url;
		const token = uni.getStorageSync('token');
    //request 封装header token
    const header = {};
    if(token){
       header['token'] = token;
    }

		const _opts = {...opts,...data}
		// 判断loading 是否开启，如果没有，则开启
		if(_opts.loading){
			uni.showLoading();
			delete data.loading;
		}

		//封装Promise调用
		return new Promise((resolve, reject) => {
			uni.request({
				url: newUrl,
				data,
				method,
				header,
				success(res) {
          //解构参数
					const {data:{success, result, errMsg, errCode, needRefreshToken}} = res;
          //token快要过期前提醒(一般提前几小时),checkToken内需要刷新token值
          if(needRefreshToken){
            uni.setStorageSync("needRefreshToken", "true");
          }

					//成功
					if(success){
						resolve(result)
					}
          else {
            if(errCode == '401'){
            	//uni.clearStorage();
              reject({
              	data,
              	url: newUrl,
              	msg: ''
              })
              //检测token失效跳转首页login
              uni.reLaunch({
                url:'../home/index'
              })
              return;
            }
            if(envVersion != 'release') {
              uni.showToast({
              	title:`errCode: ${errCode},  ${errMsg}` ,
              	icon: 'none'
              })
            }
            else{
              if(errMsg) {
                uni.showToast({
                	title: errMsg,
                	icon: 'none'
                })
              }
            }
						reject({
							data,
							url: newUrl,
							msg: errMsg
						})
					}
				},
				fail(err) {
          if(envVersion != 'release') {
           //console.log(err)
          }
					reject({
						msg: '请求失败',
						url: newUrl,
						method,
						data,
						err
					})
				},
				complete(e) {
					if(_opts.loading){
						uni.hideLoading()
					}
				}
			})
		})
	}
}
//101.132.238.233:7001
const api = new Request({
	baseURL,
	withBaseURL: true
})

module.exports = api
