import api from '@/api/'

/*
 * 设置地图锚点接口
 * params object params
 *
 */
export const applet_mapAncho2_createAncho = (params = {}) => {
	return api.post('rdrapp/mapAncho2/createAncho', params)
}

/*
 * 获取锚点周围职位接口
 * params object params
 *
 */
export const applet_mapAncho2_createCoordinates = (params = {}) => {
	return api.post('rdrapp/mapAncho2/list', params)
}

/*
 * 获取设置的锚点
 * params object params
 *
 */
export const applet_mapAncho2_getAncho = (params = {}) => {
	return api.post('rdrapp/mapAncho2/getAncho', params)
}

//清除求职锚点
export const delAncho = (params = {}) => {
	return api.post('rdrapp/mapAncho2/delAncho', params)
}
//创建地址搜索历史记录
export const createNameAncho = (params = {}) => {
	return api.post('rdrapp/mapAncho2/createNameAncho', params)
}
//获取地址搜索历史记录
export const getUserInfo = (params = {}) => {
	return api.post('rdrapp/mapAncho2/getUserInfo', params)
}
//清空地址搜索历史记录
export const delUserInfo = (params = {}) => {
	return api.post('rdrapp/mapAncho2/delUserInfo', params)
}