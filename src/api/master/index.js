/*
* 考研报名落地页
* params object params
*
*/


import api from '@/api/'


/*
* 立即报名-提交
* params object params
*
*/
export const applet_master_submitEnrollInfo = (params = {}) => {
  return api.post('applet/master/submitEnrollInfo',params)
}


/*
* 立即报名-获取报名信息
* params object params
*
*/
export const applet_master_getEnrollInfo = ()=>{
  return api.post('applet/master/getEnrollInfo')
}