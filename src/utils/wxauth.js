/*
 * @Description: 微信登录验证模块
 * @Version: 1.0.0
 * mikahuang
 */


import {baseURL, mpEnvVersion,ImSdkAppId} from '@/utils/const';
import { setTokenStorage } from  '@/utils/token';
const { getTokenStorage } = require('@/utils/token.js');
/*
 * token验证头
 * params null
 */
function __buildAuthHeaders() {
	let headers = {};
	// let token = 'Bearer ' + uni.getStorageSync("token");
	// headers['authorization'] = token;
	let token = uni.getStorageSync("token");
	//后端验证使用
	headers['token'] = token;
	return headers;
}



/*
 * 每次启动小程序调用,检测token是否过期
 * params null
 */
function checkToken() {
    return new Promise((resolve, reject) => {
    let token = uni.getStorageSync("token");
    //是否需要刷新token标记
    let needRefreshToken = uni.getStorageSync("needRefreshToken");
    if(needRefreshToken == "true"){
      //清除token,重新获取
      token = "";
      uni.setStorageSync("needRefreshToken", "false");
    }
    //有token,已登录过
    if(token){
			//session ok
			checkSession().then(
			res =>  {
					let token = uni.getStorageSync("token");
					var header = {};
					const postdata = {token};
          let app = getApp();
          if(app.globalData.onLaunchFlag_token){
            postdata.onLaunchFlag = true;
            app.globalData.onLaunchFlag_token = false;
          }
					wx.request({
						url:  baseURL + "applet/wxAuth/checkToken",
						header: header,
						method: 'post',
						data: postdata,
						success: function(res) {
							//token ok
							if (res.data && res.data.result && res.data.result.isPass) {
								let tokenInfo = uni.getStorageSync("tokenInfo");
								let roleInfo = uni.getStorageSync("roleInfo");
                if(!(getApp().globalData.imLoginStatus)){
                  imLogin({userid:tokenInfo.userid,imUserSig:roleInfo.imUserSig});
                }
								resolve({...tokenInfo,...roleInfo});
							}
							else {
								//token fail,重新login
								login().then(
									res => {resolve(res);},
									err => {reject(err);}
								);
							}
						}
					});
			},
			err =>  {
				//失败重新登录
				login().then(
					res => {resolve(res);},
					err => {reject(err);}
				);
			});
		}
		else{
			//过期重新登录
			login().then(
				res => {resolve(res);},
				err => {reject(err);}
			);
		}
    });
}


/*
 * im登录
 * params null
 */
function imLogin({userid,imUserSig}) {
	return new Promise((resolve,reject)=>{
	  const userID= userid;
    const app = getApp();
	  if (userID)
	  {
        app.globalData.imUserInfo = {};
        app.globalData.imUserInfo.userID = userID;

        if(imUserSig){
          app.globalData.imUserInfo.imUserSig = imUserSig;
        }

        if(!imUserSig && app.globalData.imUserInfo.imUserSig){
          imUserSig = app.globalData.imUserInfo.imUserSig;
        }

        const SDKAppID = ImSdkAppId;
        const userSig = imUserSig;
        app.globalData.imUserInfo = {
          userSig,
          userID
        };
        setTokenStorage({
          imUserInfo: app.globalData.imUserInfo
        });

        wx.setStorageSync(`TIM_${SDKAppID}_isTUIKit`, true);

        //im登录
        uni.$TUIKit.login({
          userID: userID,
          userSig: userSig
        }).then(
              res => {
                app.globalData.imLoginStatus = true;
                resolve(res);
              },
              err => {
                app.globalData.imLoginStatus = false;
                reject(err);
              }
            );
	  }
	})
}

/*
 * im更新头像昵称
 * params null
 */
function imUpdateProfile({userid, nickName, realName, avatarUrl}){
    try{
      let nick = realName || nickName || "";
      let avatar = avatarUrl || "https://qiniu.chinardr.net/wx_logo.jpg";
      if(!nick){
        return;
      }
      const app = getApp();
      if(!app.globalData.userProfile || !app.globalData.userProfile.nick){
         uni.$TUIKit.getMyProfile().then(imResponse => {
          app.globalData.userProfile = {
            nick:imResponse.data.nick,
            avatar:imResponse.data.avatar
          };
          if (imResponse.data.nick != nick || imResponse.data.avatar != avatar) {
            let myProfile = {};
            if(nick){
         	   myProfile.nick = nick;
            }
            if(avatar){
         	   myProfile.avatar = avatar;
            }
            if(myProfile.nick || myProfile.avatar){
         	   uni.$TUIKit.updateMyProfile(myProfile);
            }
         }
         }).catch(imError => {
         		console.log('getMyProfile error:', imError); // 获取个人资料失败的相关信息
         });
      }
      else{
        if (app.globalData.userProfile.nick != nick || app.globalData.userProfile.avatar != avatar) {
           let myProfile = {};
           if(nick){
        	   myProfile.nick = nick;
           }
           if(avatar){
        	   myProfile.avatar = avatar;
           }
           if(myProfile.nick || myProfile.avatar){
        	   uni.$TUIKit.updateMyProfile(myProfile);
           }
        }
      }
    }
    catch(ex){}
}

/*
 * 检测微信session是否过期
 * params null
 */
function checkSession() {
    return new Promise((resolve, reject) => {
		//微信checkSession
        wx.checkSession({
            success: function(res) {
                resolve(res);
            },
            fail: function() {
                //过期重新登录
                login().then(
                	res => {resolve(res);},
                	err => {reject(err);}
                );
            }
        });
    });
}


/*
 * 登录或注册
 * params null
 */
function login() {
    return new Promise((resolve, reject) => {
		uni.removeStorageSync("token");
		uni.removeStorageSync("tokenInfo");
		uni.removeStorageSync("roleInfo");
        wx.login({
            success: function(res) {
                //login成功返回code
                if (res.code) {
                    let header = {};
                    let code = res.code;
                    let postdata = {code, mpEnvVersion};
                    let upid = uni.getStorageSync("upid") || "";
                    let upchannel = uni.getStorageSync("upchannel") || "weixin_qrcode";
                    let upthird = uni.getStorageSync('upthird') || "";
                    //如果存在推广员码
                    if(upid){
                      postdata.upid = upid;
                      postdata.upchannel = upchannel;
                      postdata.upthird = upthird
                      uni.removeStorageSync("upid");
                      uni.removeStorageSync("upchannel");
                      uni.removeStorageSync("upthird");
                    }
                    let app = getApp();
                    if(app.globalData.onLaunchFlag_login){
                      postdata.onLaunchFlag = true;
                      app.globalData.onLaunchFlag_login = false;
                    }
                    //后端登录获取token
                    wx.request({
                        url:  baseURL + "applet/wxAuth/login",
                        header: header,
                        method: 'post',
                        data: postdata,
                        success: function(res) {
                            //login成功获取token
                            if (res.data && res.data.result && res.data.result.token) {
                                uni.setStorageSync("needRefreshToken", "false");
                                uni.setStorageSync("token", res.data.result.token);
                                uni.setStorageSync("tokenInfo", res.data.result.tokenInfo);
                                uni.setStorageSync("roleInfo", res.data.result.roleInfo);
                                if(!(getApp().globalData.imLoginStatus)){
                                  imLogin({userid:res.data.result.tokenInfo.userid,imUserSig:res.data.result.roleInfo.imUserSig})
                                }
                                resolve({...res.data.result.tokenInfo,...res.data.result.roleInfo});
                            }
                            else {
                              if(res?.data?.result?.errCode == 1004) {
                                uni.showModal({
                                  content:'当前账号已被封禁！',
                                  showCancel:false,
                                  confirmText:'退出',
                                  success:(e)=> {
                                    wx.exitMiniProgram()
                                  }
                                })
                              }
                              reject(res);
                            }
                        }
                    });
                }
				else {
					reject(res.errMsg);
                }
            },
            fail: function(err) {
                reject(err);
            }
        });
    });
}


/*
 * 更新用户信息
 * params object userInfo 用户json
 */
function updateUserInfo (userInfo) {
    return new Promise((resolve, reject) => {
		//拼接token header
		let headers = __buildAuthHeaders();
		wx.request({
		    url: baseURL + 'applet/wxAuth/updateUserInfo',
		    method: 'post',
		    header: headers,
		    data: userInfo,
		    success: function(res) {
            //成功标记
		        if (res.data.success) {
					imUpdateProfile(res.data.result)
		            resolve(res.data.result);

		        }
				else {
		            reject(null);
		        }
		    }
		});
    });
}

// /*
//  * 获取手机号
//  * params object e
//  */
// function getPhoneNumber (e) {
// 	 return new Promise((resolve, reject) => {
// 		let headers = __buildAuthHeaders();
// 		wx.request({
// 		  url: baseURL + 'applet/wxAuth/getPhoneNumber',
// 		  method: 'post',
// 		  data: {
// 		    encryptedData: e.detail.encryptedData,
// 		    iv: e.detail.iv,
//         code: e.detail.code,
// 		  },
// 		  success: function (res) {
// 			  //成功标记
// 		    if (res.data.success) {
// 		        resolve(res.data.result);
// 		    }
// 		    else {
//           //验证失败,重新登录
//           login();
// 		      reject(false);
// 		    }
// 		  }
// 		})
// 	 });
// }


//对外api
let api = {
	checkToken,
	login,
	checkSession,
	updateUserInfo,
  imLogin,
  imUpdateProfile
};

//导出对象
export default api;