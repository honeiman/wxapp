//import logger from './logger';
const STORAGE_KEY = 'imtoken';
const VALID_SPAN = 30 * 24 * 3600 * 1000; // 有效期，默认30天

/**
 * 判断本地存储的 token 是否有效
 */

export function isTokenValided(expiresIn) {
  return Date.now() <= expiresIn;
}
/**
 * 保存 Token 到本地，默认保存有效期 30 天
 * @param {String} options.token
 * @param {String} options.phone
 * @returns {Promise}
 */

export function setTokenStorage(options) {
  //logger.log(`TUIKit | TUI-utils | setTokenStorage | options:${options}`);
  return new Promise((resolve, reject) => {
      const data = {
        expiresIn: Date.now() + VALID_SPAN,
        userInfo: {
          token: options.imUserInfo.token,
          phone: options.imUserInfo.phone,
          userID: options.imUserInfo.userID,
          userSig: options.imUserInfo.userSig
        }
      };

     wx.setStorageSync(
      STORAGE_KEY,
       data
     );
  });
}
export function getTokenStorage() {
 //console.log(STORAGE_KEY)
  let userinfo = null
  if (wx.getStorageSync(STORAGE_KEY)!='')
     userinfo = wx.getStorageSync(STORAGE_KEY)
  return userinfo;
}
export function removeTokenStorage() {
  return new Promise((resolve, reject) => {
    wx.removeStorageSync({
      key: STORAGE_KEY,
      success: resolve,
      fail: reject
    });
  });
}