/*
 * @Description: 企业模块后端api接口
 * @Version: 1.0.0
 * mikahuang
 */

import api from '@/api/'


/*
 * 企业主页-企业信息
 * params object params { enterpriseid}
 *
 */
export const enterprise_get_personInfo = (params = {}) => {
    return api.post('applet/person/personInfo',params)
}



/*
 * 企业主页-简历列表
 * params object params { enterpriseid}
 *
 */
// export const enterprise_get_videoList = (params = {}) => {
//     return api.post('applet/person/videoList',params)
// }





/*
* 企业主页-切换关注
* params object params { enterpriseid}
*
*/
export const enterprise_get_togglefans = (params = {}) => {
    return api.post('applet/fans/togglefans',params)
}



/*
* 创建企业 STEP1
* params object params { enterpriseid}
*
*/
export const applet_enterprise_createEnterpriseStep1 = (params = {}) => {
    return api.post('applet/enterprise/createEnterpriseStep1',params)
}


/*
* 修改企业 STEP1
* params object params { enterpriseid}
*
*/
export const applet_enterprise_editEnterpriseStep1 = (params = {}) => {
    return api.post('applet/enterprise/editEnterpriseStep1',params)
}


/*
* 创建企业 STEP2
* params object params
*
*/
export const applet_enterprise_createEnterpriseStep2 = (params = {}) => {
    return api.post('applet/enterprise/createEnterpriseStep2',params)
}


/*
* 修改企业 STEP2
* params object params
*
*/
export const applet_enterprise_editEnterpriseStep2 = (params = {}) => {
    return api.post('applet/enterprise/editEnterpriseStep2',params)
}


/*
 * 视频-评论列表
 * params object
 *
 */
export const applet_enterprise_getCertTypeList = (params = {}) => {
	return api.post('applet/pplParameter/list', {type: "cert_type"})
}

/*
 * 获取第一步的数据
 * params object
 *
 */
export const applet_enterprise_getDataByStep1 = (params = {}) => {
    return api.post('applet/enterprise/getDataByStep1',params)
}


/*
 * 获取第二步的数据
 * params object
 *
 */
export const applet_enterprise_getDataByStep2 = (params = {}) => {
    return api.post('applet/enterprise/getDataByStep2',params)
}



/*
* 查询企业
* params object
*
*/
export const applet_enterprise_searchEnterprise = (params = {}) => {
    return api.post('applet/enterprise/searchEnterprise',params)
}



/*
 * 用户申请加入企业
 * params object
 *
 */
export const applet_enterprise_applyToJoinEnterprise = (params = {}) => {
    return api.post('applet/enterprise/applyToJoinEnterprise',params)
}

/*
 * 获取一个企业所有管理员
 * params object
 *
 */
export const applet_enterprise_getEnterpriseAdminList = (params = {}) => {
    return api.post('applet/enterprise/getEnterpriseAdminList',params)
}

/*
 * 变更管理员
 * params object
 *
 */
export const applet_enterprise_addEnterpriseAdmin = (params = {}) => {
    return api.post('applet/enterprise/addEnterpriseAdmin',params)
}

/*
 * 获取一个企业所有的hr人员
 * params object
 *
 */
export const applet_enterprise_getHrListByEnterpriseId = (params = {}) => {
    return api.post('applet/enterprise/getHrListByEnterpriseId',params)
}


/*
 * 批量变更管理员
 * params object
 *
 */
export const applet_enterprise_alterEnterpriseAdminByBatch = (params = {}) => {
    return api.post('applet/enterprise/alterEnterpriseAdminByBatch',params)
}

/*
 * 获取hr加入企业的审批列表
 * params object
 *
 */
export const applet_enterprise_getApproveListForHrJoinEnterprise = (params = {}) => {
    return api.post('applet/enterprise/getApproveListForHrJoinEnterprise',params)
}

/*
 * 审批企业HR
 * params object
 *
 */
export const applet_enterprise_approveJoinEnterprise = (params = {}) => {
    return api.post('applet/enterprise/approveJoinEnterprise',params)
}

/*
 * 提交职位内容
 * params object
 *
 */
export const applet_enterpriseJd_publish = (params = {}) => {
    return api.post('applet/enterpriseJd/publish',params)
}

/*
 * 获取hr发布的视频列表
 * params object
 *
 */
export const applet_enterprise_getApproveListForEnterpriseVideoPublic = (params = {}) => {
    return api.post('applet/enterprise/getApproveListForEnterpriseVideoPublic',params)
}

/*
 * 审核HR发布的视频
 * params object
 *
 */
export const applet_enterprise_approveEnterpriseVideo = (params = {}) => {
    return api.post('applet/enterprise/approveEnterpriseVideo',params)
}



/*
 * 根据id查询发布过的职位
 * params object
 *
 */
export const applet_enterpriseJd_info = (params = {}) => {
    return api.post('applet/enterpriseJd/info',params)
}


/*
 * 更新职位信息
 * params object {enterpriseJdId }
 *
 */
export const applet_enterpriseJd_update = (params = {}) => {
    return api.post('applet/enterpriseJd/update',params)
}

/*
 * 企业Hr 发布过的职位列表
 * params object
 *
 */
export const applet_enterpriseHrJd_list = (params = {}) => {
    return api.post('applet/enterpriseHrJd/list',params)
}


/*
 * 关闭职位
 * params object {enterpriseJdId}
 *
 */
export const applet_enterpriseJd_switch = (params = {}) => {
    return api.post('applet/enterpriseJd/switch',params)
}


/*
 * 删除职位
 * params object {enterpriseJdId}
 *
 */
export const applet_enterpriseJd_delete = (params = {}) => {
    return api.post('applet/enterpriseJd/delete',params)
}

 /*
  * 提交合伙人认证
  * params object
  *
  */
export const applet_partner_submitProve = (params) => {
    return api.post('applet/partner/submitProve',params)
}

/*
 * 提交招募合伙人
 * params object
 *
 */
export const applet_partnerJd_publish = (params) => {
    return api.post('applet/enterpriseJd/publish',params)
}

/*
 * 更新合伙人
 * params object
 *
 */
export const applet_partnerJd_update = (params) => {
    return api.post('applet/partnerJd/update',params)
}

/*
 * 打开关闭合伙人
 * params object
 *
 */
export const applet_partnerJd_switch = (params) => {
    return api.post('applet/partnerJd/switch',params)
}

/*
 * 删除合伙人
 * params object
 *
 */
export const applet_partnerJd_delete = (params) => {
    return api.post('applet/partnerJd/delete',params)
}

/*
 * 合伙人发布招募合伙人职位的列表
 * params object
 *
 */
export const applet_partnerJd_list = (params) => {
    return api.post('applet/partnerJd/editPositionList',params)
}

/*
 * 查询合伙人职位信息
 * params object
 *
 */
export const applet_partnerJd_info = (params) => {
    return api.post('applet/partnerJd/info',params)
}

/*
 * 模糊查询企业列表
 * params object
 *
 */
export const applet_enterprise_likeSearch = (params) => {
    return api.post('applet/enterprise/likeSearch',params)
}

 /*
  * 屏蔽企业
  * params object
  *
  */
export const applet_enterprise_block = (params) => {
    return api.post('applet/enterprise/block',params)
}

/*
 * 查询屏蔽企业
 * params object
 *
 */
export const applet_enterprise_blockList = (params) => {
    return api.post('applet/enterprise/blockList',params)
}


/*
 * 取消屏蔽
 * params object
 *
 */
export const applet_enterprise_cancelBlock = (params) => {
    return api.post('applet/enterprise/cancelBlock',params)
}


/*
 * 保存企业名片信息
 * params object
 *
 */
export const applet_enterprise_saveEnterpriseExtInfo = (params) => {
    return api.post('applet/enterprise/saveEnterpriseExtInfo',params)
}


/*
 * 获取企业名片基本信息
 * params object
 *
 */
export const applet_enterprise_getEnterpriseExtInfo = (params) => {
	return api.post('applet/enterprise/getEnterpriseExtInfo',params)
}

/*
 *  获取企业主页信息
 * params object
 *
 */
export const applet_enterprise_getEnterpriseMainPageInfo = (params) => {
	return api.post('applet/enterprise/getEnterpriseMainPageInfo',params)
}


/*
 * 获取企业所有招聘的职位后台管理
 * params object
 *
 */
export const applet_enterpriseJd_editPositionList = (params = {}) => {
    return api.post('applet/enterpriseJd/editPositionList',params)
}


/*
 * 获取企业所有招聘的职位
 * params object
 *
 */
export const applet_enterpriseJd_jdlist = (params = {}) => {
    return api.post('applet/enterpriseJd/jdlist',params)
}

/*
 * 保存企业hr邮箱
 * params object
 *
 */
export const applet_enterprise_saveEnterpriseHrEmail = (params = {}) => {
    return api.post('applet/enterprise/saveEnterpriseHrEmail',params)
}

/*
 * 企业主页-企业视频介绍列表
 * params object params { enterpriseid}
 *
 */
export const get_enterprise_introduce = (params = {}) => {
    return api.post('applet/enterprise/getProfileVideoListByEnterprisePage',params)
}

/*
* 企业主页视频列表
* params object params
*
*/
export const get_enterprise_videoList = (params = {}) => {
    return api.post('applet/enterprise/getVideoListByEnterprisePage', params)
}

/*
* 企业打款凭证保存
* params object params
*
*/
export const save_enterprise_payCert = (params = {}) => {
    return api.post('applet/enterprise/saveEnterprisePayCert', params)
}

/*
* 获取企业打款凭证信息
* params object params
*
*/
export const get_enterprise_payCert = (params = {}) => {
    return api.post('applet/enterprise/getEnterprisePayCert', params)
}

/*
* 获取用户在当前企业角色
* params object params
*
*/
export const check_user_enterpriseRole = (params = {}) => {
    return api.post('applet/enterprise/checkUserIsActiveEnterpriseRole', params)
}

/*
* 创建企业相册
* params object params
*
*/
export const enterprise_album_create = (params = {}) => {
    return api.post('applet/photoAlbum/createEnterpriseAlbum', params)
}

/*
* 获取企业相册列表
* params object params
*
*/
export const enterprise_album_get = (params = {}) => {
    return api.post('applet/photoAlbum/getEnterpriseAlbumList', params)
}

/*
* 设置企业相册精选
* params object params
*
*/
export const enterprise_albumFeature_set = (params = {}) => {
    return api.post('applet/photoAlbum/setEnterpriseAlbumFeature', params)
}

/*
* 获取企业相册精选
* params object params
*
*/
export const enterprise_albumFeature_get = (params = {}) => {
    return api.post('applet/photoAlbum/getEnterpriseAlbumFeature', params)
}

/*
* 删除企业相册图片
* params object params
*
*/
export const enterprise_album_delete = (params = {}) => {
    return api.post('applet/photoAlbum/deleteEnterpriseAlbum', params)
}


/*
* 获取hr职位列表来绑定上传视频
* params object params
*
*/
export const enterprise_getJdListForBindVideo = (params = {}) => {
    return api.post('applet/enterpriseHrJd/getJdListForBindVideo', params)
}

/*
* 获取待认领视频列表
* params object params
*
*/
export const enterprise_getTransferVideoList = (params = {}) => {
    return api.post('applet/video/getTransferVideoListForEnterpriseAccount', params)
}

/*
* 转移个人视频到企业账号
* params object params
*
*/
export const enterprise_transferVideo = (params = {}) => {
    return api.post('applet/video/transferVideoToEnterpriseAccount', params)
}

/*
* 创建企业附件
* params object params
*
*/
export const enterprise_appendixCreate = (params = {}) => {
    return api.post('applet/fileAlbum/createEnterpriseAlbum', params)
}

/*
* 删除企业附件
* params object params
*
*/
export const enterprise_appendixDelete = (params = {}) => {
    return api.post('applet/fileAlbum/deleteEnterpriseAlbum', params)
}

/*
* 获取企业附件列表
* params object params
*
*/
export const enterprise_getAppendixList = (params = {}) => {
    return api.post('applet/fileAlbum/getEnterpriseAlbumList', params)
}