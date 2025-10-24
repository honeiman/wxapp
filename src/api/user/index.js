/*
 * @Description: 用户模块后端api接口
 * @Version: 1.0.0
 * mikahuang
 */


// user 模块
import api from '@/api/'


/*
* 判断是否是人大人官方账号
* params object params
*
*/
export const check_user_isOfficalUser = (params) => {
	return api.post('applet/isOfficial/user', params)
}

// 授权登录

/*
* 授权登录
* params object params
*
*/
export const applet_auth_code2Session = (params) => {
	return api.post('applet/auth/code2Session', params)
}

/*
*  提交用户userInfo 给后台
* params object params
*
*/
export const applet_user_addbaseinfo = (params) => {
	return api.post('applet/user/addbaseinfo', params)
}



/*
* 关注/取消关注
* params object params {followid}
*
*/
export const applet_follow_toggleFollow = (params) => {
	return api.post('applet/follow/toggleFollow', params)
}



/*
* 意向信息提交作废
* params object params
*
*/
// export const post_systemRecommendSetting_submitIntentionInfo = (params) => {
//     return api.post('applet/systemRecommendSetting/submitIntentionInfo',params)
// }


/*
* 职位等级提交,作废
* params object params
*
*/
// export const post_systemRecommendSetting_submitGrade = (params) => {
//     return api.post('applet/systemRecommendSetting/submitGrade', params)
// }



/*
* 获取填写的推荐设置信息,作废
* params object params
*
*/
// export const get_systemRecommendSetting_doubleList = () => {
//     return api.post('applet/systemRecommendSetting/doubleList', {})
// }


/*
* 查询关注用户列表
* params object params
*
*/
export const get_follow_followedUseridList = () => {
    return api.post('applet/follow/followedUseridList', {})
}


/*
* 我的主页视频列表
* params object params
*
*/
export const get_my_videoList = (params = {}) => {
    return api.post('applet/my/getVideoListByMyPage', params)
}



/*
* 他的主页视频列表
* params object params
*
*/
export const get_person_videoList = (params = {}) => {
    return api.post('applet/person/getVideoListByPersonPage', params)
}



/*
* 获取个人主页tabbar
* params object params
*
*/
export const get_my_topBarList = (params = {}) => {
    return api.post('applet/my/topBarList', params)
}


// /*
// * 个人作品视频列表
// * params object params
// *
// */
// export const get_person_videoList = (params = {}) => {
// 	return api.post('applet/person/videoList', params)
// }


// /*
// * 上传个人简历
// * params object params
// *
// */
// export const get_resume_upload2 = (params = {}) => {
// 	return api.post('applet/resume/upload2', params)
// }

/*
* 上传个人简历
* params object params
*
*/
export const resume_addResume2 = (params = {}) => {
	return api.post('applet/resume/addResume2', params)
}

/*
* 获取他人的个人信息
* params object params
*
*/
export const get_person_personInfo= (params = {}) => {
	return api.post('applet/person/personInfo', params)
}


/*
* 获取自己的个人信息
* params object params
*
*/
 export const get_my_centre= (params = {}) => {
 	return api.post('applet/my/centre', params)
 }


 /*
 * 获取自己的个人卡片信息
 * params object params
 *
 */
  export const get_my_cardInfo= (params = {}) => {
  	return api.post('applet/my/getMyCardInfo', params)
  }

	/*
	* 获取自己所在企业的招聘职位
	* params object params
	*
	*/
	 export const get_hr_positionUsers= (params = {}) => {
		 return api.post('applet/my/getHrPositionMatchUser', params)
	 }

	 /*
 	* 获取自己所在企业指定招聘职位的人才列表
 	* params object params
 	*
 	*/
 	 export const get_my_companyJobs= (params = {}) => {
 		 return api.post('applet/my/getMyCompanyPosition', params)
 	 }


/*
* 获取用户手机号
* params object params
*
*/
 export const get_wxAuth_getPhoneNumber= (params = {}) => {
 	return api.post('applet/wxAuth/getPhoneNumber', params)
 }


 /*
 * 保存我的求职信息
 * params object params
 *
 */
 export const post_my_saveMyJobSeekInfo = (params) => {
     return api.post('applet/my/saveMyJobSeekInfo', params);
 }


 /*
 * 获取我的求职信息
 * params object params
 *
 */
 export const post_getMyJobSeekInfo = (params) => {
     return api.post('applet/my/getMyJobSeekInfo', params);
 }


 // /*
 // * 获取关联职位信息
 // * params object params
 // *
 // */
 // export const post_my_getJobLink = (params) => {
 //     return api.post('applet/job/intentionPositionList', params);
 // }



 /*
 * 获取用户简历
 * params object params
 *
 */
 export const applet_resume_getUserResume = (params) => {
     return api.post('applet/resume/getUserResume', params);
 }


 /*
 * 获取用户有权限简历列表
 * params object params
 *
 */
 export const applet_resume_List = (params) => {
     //return api.post('applet/resume/List', params);
     return api.post('applet/resume/getResumeList', params);
 }


 /*
 * 获取用户所有的简历列表
 * params object params
 *
 */
 export const applet_all_resume_List = (params) => {
     return api.post('applet/resume/getAllResumeList', params);
 }

 /*
 * 修改简历名称
 * params object params
 *
 */
 export const applet_resume_updateName = (params) => {
     return api.post('applet/resume/updateName', params);
 }

      /*
 * 设置默认简历
 * params object params
 *
 */
  export const applet_resume_setDefault = (params) => {
    return api.post('applet/resume/setDefault', params);
}

      /*
 * 修改传统简历隐私
 * params object params
 *
 */
export const applet_resume_setPerm = (params) => {
	return api.post('applet/resume/setPerm', params);
}

/*
* 修改视频简历隐私
* params object params
*
*/
export const applet_video_setPerm = (params) => {
    return api.post('applet/video/setPerm', params);
}

      /*
 * 获取我的简历视频列表
 * params object params
 *
 */
      export const applet_resume_videoResumeList = (params) => {
        return api.post('applet/resume/videoResumeList', params);
    }

 /*
 * 删除简历
 * params object params
 *
 */
 export const applet_resume_delete = (params) => {
     return api.post('applet/resume/delete', params);
 }

 /*
 * 简历收藏/取消收藏
 * params object params
 *
 */
 export const applet_resume_collect = (params) => {
     return api.post('applet/resume/toggleFavoriteForResume', params);
 }

 /*
 * 获取一个Hr用户已经加入的企业列表
 * params object params
 *
 */
 export const applet_enterprise_getEnterpriseListByHrJoined = (params) => {
     return api.post('applet/enterprise/getEnterpriseListByHrJoined', params);
 }


 /*
 * 转换身份
 * params object params
 *
 */
 export const applet_my_changeUserRole = (params) => {
     return api.post('applet/my/changeUserRole', params);
 }


 /*
 * 根据字符串查询企业列表
 * params object params {personid}
 *
 */
 export const applet_enterprise_searchEnterprise = (params) => {
     return api.post('applet/enterprise/searchEnterprise', params);
 }


 /*
 * 切换企业招聘者
 * params object params {enterpriseId}
 *
 */
 export const applet_enterprise_switchToEnterprise = (params) => {
     return api.post('applet/enterprise/switchToEnterprise', params);
 }



 /*
 * 合伙人认证
 * params object params
 *
 */
 export const applet_partner_createPartner = (params) =>{
	 return api.post('applet/partner/createPartner',params)
 }


 /*
 * 合伙人认证
 * params object params
 *
 */
 export const applet_partner_getDataByStep1 = (params) =>{
 	 return api.post('applet/partner/getDataByStep1',params)
 }


 /*
 * 更新头像
 * params object params
 *
 */
 export const applet_wxAuth_updateUserAvatar = (params) =>{
 	 return api.post('applet/wxAuth/updateUserAvatar',params)
 }


/*
* 反馈提交
* params object params
*
*/
export const applet_feedback_add = (params) => {
    return api.post('applet/feedback/add',params)
}

//保存个人名片信息
export const applet_card_saveCardInfo = (params) =>{
    return api.post('applet/card/saveCardInfo', params)
}

//获取个人名片信息
export const applet_card_getCardInfo = (params)=>{
    return api.post('applet/card/getCardInfo', params);
}

//获取直播列表
export const getLiveRoom = (params)=>{
  return api.post('applet/wxAuth/getLiveRoomList', params);
}

//提交实名认证信息
export const applet_realAuth_idCard = (params)=>{
  return api.post('realAuth/idCard', params);
}

//留言板帖子发布
export const applet_bbs_createMessage = (params)=>{
  return api.post('applet/bbs/createMessage', params);
}

//企业留言板帖子发布
export const applet_bbs_createEnterpriseMessage = (params)=>{
  return api.post('applet/bbs/createEnterpriseBbsMessage', params);
}

//删除帖子
export const applet_bbs_deleteMessage = (params)=>{
  return api.post('applet/bbs/deleteMessage', params);
}

//置顶帖子
export const applet_bbs_setIsToped = (params)=>{
  return api.post('applet/bbs/setMessageToped', params);
}

//取消置顶帖子
export const applet_bbs_cancelMessageToped = (params)=>{
  return api.post('applet/bbs/cancelMessageToped', params);
}

//获取帖子详情
export const applet_bbs_getMessage = (params)=>{
  return api.post('applet/bbs/getMessage', params);
}

//获取我的帖子列表
export const applet_bbs_getMyBbsList = (params)=>{
  return api.post('applet/bbs/getMyBbsList', params);
}

//获取他人帖子列表
export const applet_bbs_getPersonBbsList = (params)=>{
  return api.post('applet/bbs/getPersonBbsList', params);
}

//获取企业帖子列表
export const applet_bbs_getEnterpriseBbsList = (params)=>{
  return api.post('applet/bbs/getEnterpriseBbsList', params);
}

//帖子收藏
export const bbs_toggleFavoriteForMessage = (params)=>{
  return api.post('applet/bbs/toggleFavoriteForMessage', params);
}

//帖子点赞
export const bbs_toggleLikeForMessage = (params)=>{
  return api.post('applet/bbs/toggleLikeForMessage', params);
}

//帖子分享
export const bbs_createForwardForMessage = (params)=>{
  return api.post('applet/bbs/createForwardForMessage', params);
}

//获取帖子评论列表
export const applet_bbs_getCommentList = (params)=>{
  return api.post('applet/bbs/getCommentList', params);
}

//获取帖子二级评论列表
export const applet_bbs_getCommentReplyList = (params)=>{
  return api.post('applet/bbs/getCommentReplyList', params);
}


//创建帖子评论
export const bbs_createComment = (params)=>{
  return api.post('applet/bbs/createComment', params);
}

//创建帖子评论回复(二级评论)
export const bbs_createCommentReply = (params)=>{
  return api.post('applet/bbs/createCommentReply', params);
}

//帖子评论点赞
export const bbs_toggleLikeForComment = (params)=>{
  return api.post('applet/bbs/toggleLikeForComment', params);
}

//删除评论
export const bbs_deleteComment = (params)=>{
  return api.post('applet/bbs/deleteComment', params);
}

//删除评论回复
export const bbs_deleteCommentReply = (params)=>{
  return api.post('applet/bbs/deleteCommentReply', params);
}


//清除登录用户缓存
export const applet_wxAuth_clearUserCache = (params)=>{
  return api.post('applet/wxAuth/clearUserCache', params);
}

//传入长链接字串生成短链slcode
export const applet_wxAuth_genShortLinkCode = (params)=>{
  return api.post('applet/wxAuth/genShortLinkCode', params);
}


//根据短链slcode获取微信菊花码地址
export const applet_wxAuth_getWxaCode = (params)=>{
  return api.post('applet/wxAuth/getWxaCode', params);
}

//根据长链接获取微信菊花码地址
export const applet_wxAuth_getWxaCodeByLongLink = (params)=>{
  return api.post('applet/wxAuth/getWxaCodeByLongLink', params);
}

//根据短链slcode获取长链信息
export const applet_wxAuth_getShortLinkInfo = (params)=>{
  return api.post('applet/wxAuth/getShortLinkInfo', params);
}

// 查询常用语
export const get_recommend = (params) =>{
	return api.post('im/imCommon/get', params);
}

// 添加常用语
export const set_recommend = (params) =>{
	return api.post('im/imCommon/set', params);
}

// 修改常用语
export const modify_recommend = (params) =>{
	return api.post('im/imCommon/modify', params);
}

// 获取开屏页
export const applet_getStartPage = (params) =>{
	return api.post('applet/home/start', params);
}
