import api from '@/api/'
/*
 * 获取消息列表
 * params object params {id}
 *
 */
export const applet_notify_get = (params = {}) => {
  return api.post('applet/notify/get',params)
}

export const applet_notify_getLast = () => {
  return api.post('applet/notify/getLast')
}
/*
 * 删除消息
 * params object params {notifyId}
 *
 */
export const applet_notify_del = (params = {}) => {
  return api.post('applet/notify/del', params)
}