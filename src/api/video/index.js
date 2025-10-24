/*
 * @Description: 视频模块后端api接口
 * @Version: 1.0.0
 * mikahuang
 */

import api from '@/api/'


/*
* 视频-推荐
* params object params {userid(用户id), pageSize(当前页数据量), currentPage（第几页） }
*
*/
export const get_home_recommend = (params = {}) => {
	return api.post('applet/home/recommend', {
		pageSize: 10,
		currentPage: 1,
		...params
	})
}


 /*
 * 视频-关注
 * params object params {userid(用户id), pageSize(当前页数据量), currentPage（第几页） }
 *
 */
export const applet_home_recommendByFollow = (params = {}) => {
	return api.post('applet/home/recommendByFollow', { ...params
	})
}



/*
* 视频-评论列表
* params object params {videoId(videoId), pageSize(当前页数据量), currentPage（第几页） }
*
*/
export const get_comment_list = (params = {}) => {
	return api.post('applet/videoComment/getCommentList', {
		pageSize: 10,
		currentPage: 1,
		...params
	})
}



/*
* 视频 点赞/取消 点赞
* params object params  {videoId, userid }
*
*/
export const get_fond_click = (params = {}) => {
	return api.post('applet/fond/click', { ...params
	})
}

/*
* 视频 收藏/取消收藏
* params object params  {videoId, userid }
*
*/
export const get_video_collect = (params = {}) => {
	return api.post('applet/video/toggleFavoriteForVideo', params)
}



// /*
// * 创建上传视频
// * params object params
// *
// */
// export const applet_video_upload = (params = {}) => {
// 	return api.post('applet/video/upload', { ...params});
// }


/*
* 创建视频2
* params object params
*
*/
export const applet_video_upload2 = (params = {}) => {
	return api.post('applet/video/upload2', { ...params});
}



/*
* 发布视频
* params object params
*
*/
export const applet_video_publish2 = (params = {}) => {
	return api.post('applet/video/publish2', { ...params});
}



/*
* 获取视频举报类型
* params object params
*
*/
export const report_video_type = (params = {}) => {
	return api.post('applet/pplParameter/list', {type: "bad_video_report"})
}


/*
* 视频举报
* params object params
*
*/
export const report_video = (params = {}) => {
	return api.post('applet/video/reportBadVideo', { ...params
	})
}



 /*
 * 发表评论
 */
export const applet_videoComment_createComment = (params = {}) => {
	return api.post('applet/videoComment/createComment', { ...params
	})
}


 /*
 * 删除评论
 */
export const applet_videoComment_deleteComment = (params = {}) => {
	return api.post('applet/videoComment/deleteComment', { ...params
	})
}


 /*
 * 评论回复
 */
export const applet_videoComment_createCommentReply = (params = {}) => {
	return api.post('applet/videoComment/createCommentReply', { ...params
	})
}


 /*
 * 删除评论回复
 */
export const applet_videoComment_deleteCommentReply = (params = {}) => {
	return api.post('applet/videoComment/deleteCommentReply', { ...params
	})
}




 /*
 * 评论回复点赞/取消点赞
 *
 */
export const applet_videoComment_toggleDigg = (params = {}) => {
	return api.post('applet/videoComment/toggleDigg', { ...params
	})
}



/*
* 查询子评论列表
* params object params  { "commentId": "5fc8a7e08969d9783f4ce9b9", "currentPage": 1, "pageSize": 10}
*
*/
export const applet_videoComment_getCommentReplyList = (opt) => {
	return api.post('applet/videoComment/getCommentReplyList', { ...opt})
}


/*
* 分享视频
* params object params
*
*/
export const applet_share_add = (params) => {
	return api.post('applet/share/add', params)
}



/*
* 首页：视频列表(五合一：人才、雇主、合伙人、推荐、关注)
* params object params {topBarId}
*
*/
export const applet_home_index = (params) => {
	return api.post('applet/home/index', params)
}

/*
* 首页：视频列表(五合一：人才、雇主、合伙人、推荐、关注),图文列表
* params object params {topBarId}
*
*/
export const applet_home_indexListMode = (params) => {
	//return api.post('applet/home/indexListMode', params)
	return api.post('applet/home/indexg', params)
}

// /*
//  * 列表模式详情页数据
//  * params object params
//  *
//  */
// export const applet_listMode_detail = (params) => {
// 	return api.post('applet/listMode/detail', params)
// }



/*
 * 列表模式详情页数据
 * params object params
 *
 */
export const applet_enterpriseJd_getEnterpriseJdInfoDetail = (params) => {
	return api.post('applet/enterpriseJd/getEnterpriseJdInfoDetail', params)
}


/*
* 视频置顶
* params object params
*
*/
export const applet_video_top = (params) => {
	return api.post('applet/my/topVideo', params)
}

/*
 * 锁定
 * params object params
 *
 */
export const applet_video_lock = (params) => {
	return api.post('applet/my/lockVideo', params)
}


/*
 * 删除视频
 * params object params
 *
 */
export const applet_video_delete = (params) => {
	return api.post('applet/my/deleteVideo', params)
}

/*
 * 分享页视频
 * params object params
 *
 */
export const get_share_video = (params = {}) => {
	return api.post('applet/home/detailIndex', {
		pageSize: 10,
		currentPage: 1,
		// videoId:'5ff6c46f4c37a70a12a17207'
		...params
	})
}


/*
 * 坐标解析城市
 * params object {lat, lng}
 *
 */
export const get_map_geocoder = (params = {}) => {
	return api.post('applet/qqMap/getMapGeocoder', {
		...params
	})
}

/*
 * 坐标解析城市
 * params object {}
 *
 */
export const applet_video_update2 = (params = {}) => {
	return api.post('applet/video/update2', {
		...params
	})
}

