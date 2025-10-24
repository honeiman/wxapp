/*
 * @Description: 我搜索模块后端api接口
 * @Version: 1.0.0
 * mikahuang
 */


import api from '@/api/'



/*
 * 搜索列表
 *{
 *    "currentPage": 1,
 *    "pageSize": 10,
 *    "searchQuery": "产品经理a"
 *}
 */
export const get_elsearch_keywordList = params => {
	return api.post('applet/elsearch/keywordList',params)
}
/*
 * 搜索列表
 *{
 *    "currentPage": 1,
 *    "pageSize": 10,
 *    "keyWord": "名称"
 *}
 */
export const get_elsearch_imkeywordList = params => {
	return api.post('applet/elsearch/imsearch',params)
}

/*
 * 搜索推荐关键词
 * {
 *   "index": "upcsvhistory"
 *	}
 */
export const get_elsearch_index = params => {
	return api.post('applet/elsearch/index',params)
}


/*
* 搜索职位
* params object params {personid}
*
*/
export const get_search_jd = params => {
	return api.post('applet/search/jd',params)
}


/*
* 搜索结果列表
* params object params {personid}
*
*/
export const applet_elsearch_list = params => {
	return api.post('applet/elsearch/list',params)
}


/*
* 清空历史搜索关键词列表
* params object params {personid}
*
*/
export const empty_search_history = params => {
	return api.post('applet/elsearch/emptyHistoryKeyword', params)
}


/*
* 删除历史搜索关键词
* params object params {personid}
*
*/
export const delete_search_history = params => {
	return api.post('applet/elsearch/deleteHistoryKeyword', params)
}
