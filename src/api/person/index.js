/*
 * @Description: 我的主页/他的主页模块后端api接口
 * @Version: 1.0.0
 * mikahuang
 */


import api from '@/api/'

/*
* 获取个人主页personinfo
* params object params {personid}
*
*/
export const person_get_personInfo = (params = {}) => {
    return api.post('applet/person/personInfo',params)
}


// /*
// * 获取主页视频列表
// * params object params {personid}
// *
// */
// export const person_get_videoList = (params = {}) => {
//     return api.post('applet/person/videoList',params)
// }


// /*
// * 获取主页视频列表
// * params object params {personid}
// *
// */
// export const get_person_video = (params = {}) => {
// 	return api.post('applet/my/videoList',params)
// }



/*
* 添加/移动关注
* params object params {personid}
*
*/
export const person_get_toggleFollow = (params = {}) => {
    return api.post('applet/fans/toggleFollow',params)
}



/*
 * 获取粉丝列表
 * params object params {personid}
 *
 */
export const person_get_fansList = (params = {}) => {
    return api.post('applet/fans/fansList',params)
}


/*
 * 获取关注列表
 * params object params {personid}
 *
 */
export const person_get_followList = (params = {}) => {
    return api.post('applet/follow/followList',params)
}

/*
 * 添加技能项
 * params object params
 *
 */
export const person_add_skill = (params = {}) => {
    return api.post('applet/skill/add',params)
}


/*
 * 删除技能项
 * params object params
 *
 */
export const person_delete_skill = (params = {}) => {
    return api.post('applet/skill/delete',params)
}


/*
 * 获取技能列表
 * params object params
 *
 */
export const person_get_skillList = (params = {}) => {
    return api.post('applet/skill/list',params)
}


/*
 * 添加/移除技能点亮
 * params object params
 *
 */
export const person_toggleLight = (params = {}) => {
    return api.post('applet/skill/toggleLight',params)
}

/*
 * 创建相册
 * params object params
 *
 */
export const person_createAlbum = (params = {}) => {
    return api.post('applet/photoAlbum/createAlbum',params)
}

/*
 * 获取某个相册
 * params object params
 *
 */
export const person_getAlbum = (params = {}) => {
    return api.post('applet/photoAlbum/getAlbum',params)
}

/*
 * 删除某个相册
 * params object params
 *
 */
export const person_deleteAlbum = (params = {}) => {
    return api.post('applet/photoAlbum/deleteAlbum',params)
}

/*
 * 编辑某个相册
 * params object params
 *
 */
export const person_editAlbum = (params = {}) => {
    return api.post('applet/photoAlbum/editAlbum',params)
}

/*
 * 获取相册列表
 * params object params
 *
 */
export const person_getMyAlbumList = (params = {}) => {
    return api.post('applet/photoAlbum/getMyAlbumList',params)
}

/*
 * 获取他人相册列表
 * params object params
 *
 */
export const person_getPersonAlbumList = (params = {}) => {
    return api.post('applet/photoAlbum/getPersonAlbumList',params)
}

