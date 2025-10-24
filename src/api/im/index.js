/*
 * @Description: 聊天模块后端api接口
 * @Version: 1.0.0
 */


import api from '@/api/'

/*
* 获取聊天会话列表
* params object params
*
*/
export const list_im_group = (params = {}) => {
	return api.get('im/group', params)
}

/*
* 获取会话用户列表
* params string groupid
*
*/
export const list_im_group_user = (groupid) => {
	return api.get(`im/group/${groupid}/user`)
}


/*
 * 获取发送给我的消息
 * params string groupid
 * params object params {userid}
 *
 */
export const list_im_group_content = (groupid, params = {}) => {
	return api.get(`im/group/${groupid}`, params)
}
/*
 * 获取发送给我的消息by time
 * params string groupid
 * params object params {userid}
 *
 */
export const list_im_group_content_bytime = (groupid, params = {}) => {
	return api.get(`im/group/${groupid}/time`, params)
}

/*
 * 获取发送给我的新消息
 * params string groupid
 * params object params {userid}
 *
 */
export const list_im_group_new_content = (groupid, params = {}) => {
	return api.get(`im/group/${groupid}/new`, params)
}

/*
 * 发送聊天消息
 * params object {groupId, toId, userid, msg}
 *
 */
export const send_msg = (body = {}) => {
	return api.post(`im/group/send`, body)
}


/*
* 检查群聊是否可以新建
* params object body{toId, userid}
*
*/
export const check_im_group =  (body = {}) => {
	return api.post(`im/group/check`, body)
}
/*
* 删除聊天记录
* params object body{groupid, userid}
*
*/
export const del_im_msg =  (body = {}) => {
	return api.post(`im/group/msg`, body)
}
/*
* 创建聊天会话
* params object body{toId, userid}
*
*/
export const create_im_group =  (body = {}) => {
	return api.post(`im/group`, body)
}

/*
* 删除聊天会话
* params object body{groupid, userid}
*
*/
export const del_im_group =  (body = {}) => {
	return api.post(`im/group/dg`, body)
}

// 发送消息到后端
export const send_allKindsOf_msg = (body={})=>{
	return api.post('im/sendAllKindsOfMsg', body)
}

// 发送职位消息到后端
export const send_job_msg = (body={})=>{
	return api.post('im/sendImNotificationsOnly', body)
}
	
/*
* 人才推荐
* params object body{userid}
*
*/
export const applet_jdBoard_impush = (body={})=>{
	return api.post('applet/jdBoard/impush', body)
}

/*
* 获取最新职位推送
* params object params
*
*/
export const applet_jdBoard_pushDetail = (params) => {
	return api.post('applet/jdBoard/pushDetail', params)
}
	
/*
* 删除openAI3.0全部历史记录
* params object body{userId}
*
*/
export const chatGPT_deleteHistoryAll = (body={})=>{
	return api.post('chatGPT/deleteHistoryAll', body)
}

/*
* 获取openAI3.5全部历史记录
* params object body{userId}
*
*/
export const chatGPT_historys= (body={})=>{
	return api.post('chatGPT/historys', body)
}

/*
* 获取openAI3.5消息
* params object body{userId, text}
*
*/
export const chatGPT_newsIM= (body={})=>{
	return api.post('chatGPT/newsIM', body)
}

/*
* 获取openAI3.5最后一条历史记录
* params object body{userId}
*
*/
export const chatGPT_lastHistory= (body={})=>{
	return api.post('chatGPT/lastHistory', body)
}

/*
* 删除openAI3.5历史记录
* params object body{userId}
*
*/
export const chatGPT_deleteHistory= (body={})=>{
	return api.post('chatGPT/deleteHistory', body)
}

/*
* 发送音频文件
* params object body{userId}
*
*/
export const chatGPTv2_textToSpeech= (body={})=>{
	return api.post('ai/voice/textToVoice', body)
}
