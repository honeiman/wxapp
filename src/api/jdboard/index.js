/*
 * @Description: 公益招聘模块后端api接口
 * @Version: 1.0.0
 * mikahuang
 */


import api from '@/api/'


/*
* 获取招聘公司列表
* params object params
*
*/
export const applet_jdboard_getCompanyInfoList = (params = {}) => {
    return api.post('applet/jdBoard/getCompanyInfoList',params)
}


/*
* 获取轮播图列表
*
*/
export const applet_jdBoard_getSwiper = (params = {}) => {
    return api.get('applet/jdBoard/swiperAd',params)
}


/*
* 获取职位详情
* params object params
*
*/
// export const applet_jdboard_getJdInfoList = (params = {}) => {
//     return api.post('applet/jdBoard/getJdInfoList', params)
// }

/*
* 切换投递
* params object params
*
*/
// export const applet_jdboard_togglePostJd = (params = {}) => {
//     return api.post('applet/jdBoard/togglePostJd', params)
// }

/*
* 获取自动投递设置
* params object params
*
*/
// export const applet_jdboard_autoPostJdSet = (params = {}) => {
//     return api.post('applet/jdBoard/autoPostJdSet', params)
// }

/*
* 获取自动投递设置
* params object params
*
*/
// export const applet_jdboard_getJdAutoPostSet = (params = {}) => {
//     return api.post('applet/jdBoard/getJdAutoPostSet', params)
// }

/*
* 保存自动投递设置
* params object params
*
*/
// export const applet_jdboard_saveJdAutoPostSet = (params = {}) => {
//     return api.post('applet/jdBoard/saveJdAutoPostSet', params)
// }


/*
* 一键快投
* params object params
*
*/
// export const applet_jdboard_saveJdOneKeyPost = (params = {}) => {
//     return api.post('applet/jdBoard/saveJdOneKeyPost', params)
// }


/*
* 职位详情
* params object params
*
*/
export const applet_jdBoard_detail = (params={}) => {
    return api.post('applet/jdBoard/detail',params)
}

/*
* 看板职位筛选
* params object params
*
*/
export const applet_jdBoard_positionList = (params) => {
    return api.post('applet/jdBoard/positionList',params)
}


/*
* 职位投递一键快投
* params object params
*
*/
export const applet_jdBoard_postPosition = (params) => {
    return api.post('applet/jdBoard/postPosition',params)
}


/*
* 自动投递
* params object params
*
*/
export const applet_jdBoard_subscribe = (params) => {
    return api.post('applet/jdBoard/subscribe',params)
}


/*
* 自动投递订阅
* params object params
*
*/
export const applet_jdBoard_subscribeInfo = (params) => {
    return api.post('applet/jdBoard/subscribeInfo',params)
}


/*
* 自动投递取消订阅
* params object params
*
*/
export const applet_jdBoard_cancelSubscribe = (params) => {
    return api.post('applet/jdBoard/cancelSubscribe',params)
}


export const applet_jdBoard_getPostedCount = (params) =>{
    return api.post('applet/jdBoard/getPostedCount', params);
}


/*
* hr人才订阅
* params object params
*
*/
export const applet_jdBoard_hrSubscribe = (params) =>{
    return api.post('applet/jdBoard/hrSubscribe', params);
}


/*
* hr取消人才订阅
* params none
*
*/
export const applet_jdBoard_hrCancelSubscribe = () =>{
    return api.post('applet/jdBoard/hrCancelSubscribe');
}

/*
* 获取hr人才订阅信息
* params none
*
*/
export const applet_jdBoard_hrSubscribeInfo = () =>{
    return api.post('applet/jdBoard/hrSubscribeInfo');
}

/*
* 职位收藏/取消收藏
* params object params
*
*/
export const applet_collectForJd = (params = {}) => {
    return api.post('applet/enterpriseJd/toggleFavoriteForJd',params)
}

/*
* 获取认证企业列表
* params object params
*
*/
export const getCertEnterpriseDetailList = (params = {}) => {
    return api.post('applet/jdBoard/getCertEnterpriseDetailList',params)
}