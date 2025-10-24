/*
 * @Description: vue全局过滤器模块
 * @Version: 1.0.0
 * mikahuang
 */


import helper from '@/utils/helper'


/*
 * 一年前展示年月日,一年内展示月日
 * params string str
 * params string fmt
 */
export const fixDate = (str,fmt = 'YYYY.MM.DD') => {
	return helper.formatOneYearDate(str,fmt);
}

/*
 * 格式化日期
 * params string str
 * params string fmt
 */
export const formatTime = (str,fmt = 'YYYY-MM-DD') => {
	return helper.formatDate(str,fmt)
}

/*
 * 格式化时间秒数
 * params string str
 * params string fmt
 */
export const formatTimeS = (str,fmt = 'YYYY-MM-DD HH:mm:ss') => {
	return helper.formatDate(str,fmt)
}


/*
 * 格式化日期字符显示多少秒之前
 * params string str
 * params string fmt
 */
export const getDateDiff = function(str){
	return helper.formatStrDateDiff(str);
}


/*
 * 格式化点赞数量
 * params string num
 */
export const formatDiggNumber = function(num){
	return helper.formatDiggNumber(num);
}


/*
 * 解密七牛url
 * params string qiniuUrl
 */
export const qiniuUrlDecrypt = function(qiniuUrl){
	return helper.qiniuUrlDecrypt(qiniuUrl);
}