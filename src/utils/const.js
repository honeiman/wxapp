/*
 * @Description: 全局常量模块
 * @Version: 1.0.0
 * mikahuang
 */

//接口请求的域名
//测试环境
// const baseURL_DEV = 'http://192.168.1.114:7001/';
// const baseURL_DEV = 'http://127.0.0.1:7001/';
// const baseURL_DEV = 'http://192.168.1.211/';
// const baseURL_DEV = 'http://testapp.chinardr.net:21180/';
// const baseURL_DEV = 'http://testapp.chinardr.net:21480/';
const baseURL_DEV = 'https://wxapp.chinardr.net:50443/';
//体验环境
const baseURL_TRI = 'https://wxapp.chinardr.net:50443/';
//正式环境
const baseURL_REL = 'https://wxapp.chinardr.net/';

let _baseURL = "";
let envVersion = "";
try {
  //根据运行环境标记,自动配置连接地址
  let accountInfo = wx.getAccountInfoSync();
  //版本信息
  envVersion = accountInfo.miniProgram.envVersion;
  //develop：开发版 trial：体验版 release：正式版
  // 发版审核时envVersion值为develop，发版时注意更改
  //console.log("envVersion:"+envVersion)
  if (envVersion == "develop") {
    //测试版地址
    _baseURL = baseURL_DEV;
  } else if (envVersion == "trial") {
    //体验版地址
    _baseURL = baseURL_TRI;
  } else {
    _baseURL = baseURL_REL;
  }
} catch (ex) {
  _baseURL = baseURL_REL;
}

//接口域名地址
export const baseURL = _baseURL;
//mp运行版本
export const mpEnvVersion = envVersion;
//腾讯云ImSdkAppId
export const ImSdkAppId = 1400646113;

//发布新版本需要清除缓存时修改原来的值11
export const clearStorageVersionId = "1.12.95";

//评论card分页参数
export const defaultParams = {
  pageSize: 4,
  currentPage: 1,
  finished: false,
  loading: false
};

// 主页默认选中项目,推荐
export const tabListDefault = 3;

// 角色背景色默认设置
export const roleColors = {
  talents: '3,68,98',
  recruiter: '3,68,98'
};

// 角色默认值
export const roles = [
  //人才
  {
    value: 1,
    name: 'talents'
  },
  //hr
  {
    value: 2,
    name: 'recruiter'
  }
];

//首页访问模式
export const modelList = {
  //沉浸式
  swiper: {
    title: '列表模式',
    model: 'swiper'
  },
  //图文列表
  list: {
    title: '跳转视频模式',
    model: 'list'
  }
};