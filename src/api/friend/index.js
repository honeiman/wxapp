import api from "@/api"

// 发布校友圈
export const post_friend_circle = (params = {}) => {
	return api.post('applet/friendCircle/createMessage', params)
}

// 获取校友圈列表
export const get_friend_circle = (params = {}) => {
	return api.post('applet/friendCircle/getMyTimeLine', params)
}

// 删除校友圈
export const delete_friend_circle = (params = {}) => {
	return api.post('applet/friendCircle/deleteMessage', params)
}

// 获取我的好友列表
export const get_friend_list = () => {
	return api.post('applet/friendCircle/getMyFriend')
}

// 添加评论
export const add_comment = (params) => {
	return api.post('applet/friendCircle/addTalk',params)
}

// 点赞
export const toggle_like = (params) => {
	return api.post('applet/like/toggleLike',params)
}


// 收藏
export const toggle_favorite = (params) => {
	return api.post('applet/favorite/toggleFavorite',params)
}

// 获取消息通知
export const get_notice_list = (params) => {
	return api.post('applet/friendCircle/getMyNoticeList',params)
}

// 清除消息通知
export const clear_notice_list = (params) => {
	return api.post('applet/friendCircle/clearMyNoticeByNoticeIdList',params)
}

// 获取消息通知数量
export const get_noticeCount = (params) => {
	return api.post('applet/friendCircle/getMyNoticeCount',params)
}

// 获取朋友新动态通知
export const getMyActivitySummary = (params) => {
	return api.post('applet/friendCircle/getMyActivitySummary',params)
}

// 获取朋友新动态列表
export const getMyActivityList = (params) => {
	return api.post('applet/friendCircle/getMyActivityList',params)
}

// 获取动态详情
export const getMessageById = (params) => {
	return api.post('applet/friendCircle/getMessageById',params)
}

// 获取校友圈封面
export const get_cover = (params) => {
	return api.post('applet/friendCircle/getCover',params)
}

// 设置校友圈封面
export const set_cover = (params) => {
	return api.post('applet/friendCircle/setCover',params)
}

// 检测是否是校友圈管理员，用于活动发布权限控制
export const isFriendCircleAdmin = (params) => {
	return api.post('applet/friendCircle/isFriendCircleAdmin',params)
}

// 校友圈评论删除
export const friendCircleTalk_delete = (params) => {
	return api.post('applet/friendCircle/deleteTalk',params)
}