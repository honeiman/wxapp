/*
 * @Description: 直播模块后端api接口
 * @Version: 1.0.0
 * zhangkai
 */


import api from '@/api/'

/*
 * 上传创建直播间的详细信息接口
 * params object params
 *
 */
export const applet_live_setLive = (params = {}) => {
  return api.post('live/setLive', params)
}
/*
 * 直播间开播更新信息接口
 * params object params
 *
 */
export const applet_live_generateLive = (params = {}) => {
  return api.post('live/generateLive', params)
}
/*
 * 获取直播间列表接口
 * params object params
 *
 */
export const applet_live_getLive = (params = {}) => {
  return api.post('live/getLive', params)
}
/*
 * 获取直播间详细信息
 * params object params
 *
 */
export const applet_live_detailed = (params = {}) => {
  return api.post('live/detailed', params)
}
/*
 * 预约修改直播间信息接口
 * params object params
 *
 */
export const applet_live_modifyLive = (params = {}) => {
  return api.post('live/modifyLive', params)
}
/*
 * 观众获取直播间信息接口
 * params object params
 *
 */
export const applet_live_detailedAudience = (params = {}) => {
  return api.post('live/detailedAudience', params)
}
/*
 * 观众预约直播间接口
 * params object params
 *
 */
export const applet_live_reservation = (params = {}) => {
  return api.post('live/reservation', params)
}
