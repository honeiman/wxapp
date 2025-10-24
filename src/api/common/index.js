/*
 * @Description: 公共模块后端api接口
 * @Version: 1.0.0
 * mikahuang
 */
import api from '@/api/'

/*
* 人才快速注册
* params object params
*
*/
export const create_talent_fast = (params) => {
    return api.post('applet/fastReg/fastCreateTalent',params)
}

/*
* Hr快速注册
* params object params
*
*/
export const create_hr_fast = (params) => {
    return api.post('applet/fastReg/fastCreateHr',params)
}

/*
* 快速注册更新职业信息
* params object params
*
*/
export const update_career_info = (params) => {
    return api.post('applet/fastReg/fastUpdateCareerInfo',params)
}

/*
* 快速注册企业
* params object params
*
*/
export const create_enterprise_fast = (params) => {
    return api.post('applet/fastReg/fastCreateEnterprise',params)
}

/*
* 获取行业数据
*/
export const get_business_list = () => {
    return api.post('applet/industry/list',{})
}


/*
* 获取职位数据
*/
export const get_post_list = () => {
	return api.post('applet/industryPosition/getIndustryPostion',{})
}


/*
* 获取parter职位数据
*/
export const get_post_parter_list = () => {
	return api.post('applet/industryPosition/getParterIndustryPostion',{})
}

/*
* 获取地区数据
*/
export const get_place_list = () => {
    return api.post('applet/place/getProvinceCity', {})
}


 /*
 * 获取求职状态数据
 */
export const get_job_status = () => {
    return api.post('applet/job/statusList', {})
}

/*
* 获取学历数据
*/
export const get_job_degree = () => {
	return api.post('applet/pplParameter/list', {type: "edu_degree"})
}


/*
* 获取期望薪资
*/
export const get_salary_hope = () => {
    return api.post('applet/job/salaryHope', {})
}


/*
* 视频类型列表
*/
export const get_video_type_list = (params) => {
	return api.post('applet/video/getVideoTypeListByUserId', params)
}

 /*
 * 首页视频列表顶部tabs
 */
export const get_topbar_list = () => {
    return api.post('applet/topbar/list', {})
}


/*
* 行业职位等级
*/
export const get_systemRecommendSetting_list = () => {
    return api.post('applet/systemRecommendSetting/list', {})
}

/*
* 获取公司规模
*/
export const get_companyGM_list = () => {
	return api.post('applet/pplParameter/list', {type: "enterprise_scale"})
}

/*
* 获取意向职位,作废
*/
// export const post_systemRecommendSetting_personalIntentionPositionList = (params) => {
//     return api.post('applet/systemRecommendSetting/personalIntentionPositionList', {})
// }


/*
* 下拉列表数据
*/
export const applet_pplParameter_list = (params) => {
    return api.post('applet/pplParameter/list', params)
}

/*
* 上传
*/
export const applet_upload = (params) => {
    return api.post('/applet/upload/upload', params)
}


/*
* 意向职位筛选
*/
export const applet_intentionPosition_filterList = (params) => {
    return api.post('applet/intentionPosition/filterList', params)
}

/*
* 获取福利列表
*/
export const applet_welfare_list = (params) => {
    return api.post('applet/welfare/list', params)
}

/*
* 获取是否授权手机号
*/
export const applet_wxAuth_checkLoginUserAuthInfo = (params) => {
	return api.post('applet/wxAuth/checkLoginUserAuthInfo',params)
}

/*
* 获取经纬度反解析地址信息
*/
export const applet_qqMap_getMapGeocoder = (params) => {
	return api.post('applet/qqMap/getMapGeocoder',params)
}


/*
* 根据id获取视频、简历、留言板信息
*/
export const applet_getTranslateInfoById = (params) => {
	return api.post('applet/video/getTranslateInfoById',params)
}


/*
* 新活动列表
*/
export const get_activity = (params) => {
	return api.post('applet/activity/getList',params)
}

/*
* 活动分享到校友圈
*/
export const shareToFriendCircle = (params) => {
	return api.post('applet/activity/shareToFriendCircle',params)
}

/*
* 获取活动详情
*/
export const get_actDetail = (params) => {
	return api.post('applet/activity/get',params)
}

/*
* 获取活动详情_迁移至小程序
*/
export const get_activity_local = (params) => {
	return api.post('applet/activity/getActivity',params)
}

/*
* 活动信息查看是否已经参加
*/
export const get_userSignUp = (params) => {
	return api.get('applet/activitySignUp/userSignUp',params)
}
/*
* 报名参加活动
*/
export const post_userSignUp = (params) => {
	return api.post('applet/activitySignUp/userSignUp',params)
}

/*
* 活动签到
*/
export const userSignIn = (params) => {
	return api.post('applet/activitySignUp/userSignIn',params)
}

/*
* 敏感词检测
*/
export const applet_wxAuth_msgSecCheck = (params) => {
	return api.post('applet/wxAuth/msgSecCheck',params)
}


/*
* 检测用户名是否存在
*/
export const applet_wxAuth_userNameCheck = (params) => {
	return api.post('applet/wxAuth/userNameCheck',params)
}




/*
* 获取企业hr邮箱
*/
export const getEnterpriseHrEmail = (params) => {
    return api.post('applet/enterprise/getEnterpriseHrEmail', params)
}

/*
* 增加一条访问个人首页的日志记录
*/
export const logEnterUserHome = (params) => {
    return api.post('applet/eventLogs/enterUserHome', params)
}

/*
* 获取看过我记录接口
*/
export const getVisitedMyList = (params) => {
    return api.post('applet/my/visitMyHomeList', params)
}

/*
* 收藏列表
* params object params
*
*/
export const get_favorite_favoriteList = (params) => {
    return api.post('applet/favorite/getFavoriteList',params)
}

/*
* 收藏列表设置置顶
* params object params
*
*/
export const set_favorite_toped = (params) => {
    return api.post('applet/favorite/setFavoriteToped',params)
}

/*
* 收藏列表取消置顶
* params object params
*
*/
export const set_favorite_cancelToped = (params) => {
    return api.post('applet/favorite/cancelFavoriteToped',params)
}

/*
* 收藏列表设置标记
* params object params
*
*/
export const set_favorite_redMark = (params) => {
    return api.post('applet/favorite/setFavoriteRedMark',params)
}

/*
* 收藏列表取消设置标记
* params object params
*
*/
export const set_favorite_cancelRedMark = (params) => {
    return api.post('applet/favorite/cancelFavoriteRedMark',params)
}

/*
* 收藏列表取消设置标记
* params object params
*
*/
export const set_favorite_cancelCollect = (params) => {
    return api.post('applet/favorite/cancelFavorite',params)
}

/*
* 检查收藏资源是否可用
* params object params
*
*/
export const check_favorite_available = (params) => {
    return api.post('applet/favorite/checkCanOpenFavorite',params)
}

// 获取课程列表
export const get_curriculum = (params) => {
	return api.post('applet/training/lessonList', params)
}

// 保存课程用户信息
export const conserve_curriculum = (params) => {
	return api.post('applet/training/signUp', params)
}

// 获取报名时默认的用户信息
export const get_curriculumUserInfo = (params) => {
	return api.post('applet/training/getUserInfo', params)
}


// 获取签到页课程详情信息
export const get_LessonInfo = (params) => {
	return api.post('applet/training/getLessonInfo', params)
}

//签到
export const get_sign = (params) => {
	return api.post('applet/training/sign', params)
}

//校友圈分享课程
export const createMessage = (params) => {
	return api.post('applet/friendCircle/createMessage', params)
}

//自定义行业类别
export const addCustomIndustry = (params) => {
	return api.post('applet/industryPosition/addCustomIndustry', params)
}

//自定义职位类别
export const addCustomIndustryPosition = (params) => {
	return api.post('applet/industryPosition/addCustomIndustryPosition', params)
}

//移除自定义行业类别
export const removeCustomIndustry = (params) => {
	return api.post('applet/industryPosition/removeCustomIndustry', params)
}

//自定义职位类别
export const removeCustomIndustryPosition = (params) => {
	return api.post('applet/industryPosition/removeCustomIndustryPosition', params)
}
