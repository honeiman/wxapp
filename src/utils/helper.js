/*
 * @Description: 工具函数模块
 * @Version: 1.0.0
 * mikahuang
 */

import dayjs from 'dayjs'

export default {
     /*
    * 格式化日期时间
    * @params Date dateTime 输入字符串
    * @params string format 格式化
    */
    formatDate(dateTime, format = "YYYY-MM-DD HH:mm:ss"){
        return dayjs(dateTime).format(format);
    },
    /*
    * 格式化日期字符显示多少秒之前
    * @params string str 输入日期字符串
    */
    formatStrDateDiff(str){
      if(!str){
        return "";
      }
      let dDate = dayjs(str);
      if(!dDate || !dDate.$d){
        return "";
      }

      let now = new Date().getTime();
      let diffValue = now - dDate.$d.getTime();
      if(diffValue <= 0){
         return "刚刚";
      }



      let result = "";
    	let minute = 1000 * 60;
    	let hour = minute * 60;
    	//let day = hour * 24;
    	//let halfamonth = day * 15;
    	//let month = day * 30;
      //let year = day * 365;
     //  let yearC =diffValue/year;
    	// let monthC =diffValue/month;
    	// let weekC =diffValue/(7*day);
    	// let dayC =diffValue/day;
    	let hourC =diffValue/hour;
    	let minC =diffValue/minute;


      let year1 = dayjs(new Date()).year();
      let year2 = dDate.year();

      if(year1 > year2){
        result = dDate.format('YYYY-MM-DD HH:mm');
      }
      else if(hourC>=24){
      	//result = dDate.format('MM月DD日 HH:mm');
        result = dDate.format('YYYY-MM-DD HH:mm');
      }
      else if(hourC>=2){
        let date0 = dDate.format('YYYYMMDD');
        let date1 = dayjs(new Date()).subtract(1, 'day').format('YYYYMMDD');
        if(date0 == date1){
          result="昨天 " + dDate.format('HH:mm');
        }
        else{
          result=""+ Math.floor(hourC) +"小时前";
        }
      }
    	else if(hourC>=1){
    		result=""+ Math.floor(hourC) +"小时前";
    	}
    	else if(minC>=3){
    		result=""+ Math.floor(minC) +"分钟前";
    	}
      else{
        result="刚刚";
      }
    	return result;
    },
    /*
    * 格式化一年前的日期
    * @params Array arr 待过滤数组
    */
    formatOneYearDate(str,fmt = 'YYYY.MM.DD') {
    	const year = dayjs(new Date()).year();
    	const pyear = dayjs(str).year()
       //一年前
    	if(year > pyear){
    		return dayjs(str).format(fmt)
    	} else {
    		return dayjs(str).format('MM.DD')
    	}
    },
    /*
    * 数组去重
    * @params Array arr 待过滤数组
    */
    uniqueArray(arr) {
      return Array.from(new Set(arr));
    },
    /*
    * 字符串判断
    * @params object val 任意对象
    */
    isString(val) {
        return Object.prototype.toString.call(val) === '[object String]';
    },
    /*
    * 去除字符串两边特定字符,默认为空格
    * @params string str 输入字符串
    * @params string flag 待去除特殊字符
    * @params string trimType l=左边,r=右边
    */
    trimString(str, flag, trimType) {
        str = str || "";
        if(trimType == "l"){
          return str.replace(new RegExp("^" + (flag || " ") + "*"), "");
        }
        else if(trimType == "r"){
          return str.replace(new RegExp((flag || " ") + "*$"), "");
        }
        else{
          return str.replace(new RegExp("^" + (flag || " ") + "*"), "").replace(new RegExp((flag || " ") + "*$"), "");
        }
    },
    /*
    * 解密字符串sp1
    * @params String encryptedData 字符串
    */
    sp1Decrypt(encryptedData){
        try {
            let result = [];
            //偏移量(确保计算后是16字节,2位)
            let iv = 312;
            //输出为N进制,目前为26进制算法(2-36)
            let N = 26;
            let list = encryptedData.replace(/(.{2})/g, '$1$').replace(/(\$*$)/g, "").split("$");
            list.forEach(item => {
                let charValue = String.fromCharCode(parseInt(item, N) - iv);
                result.push(charValue);
            });
            return result.join("");
        }
        catch(ex) {
            return "";
        }
    },
    /*
    * 解密七牛地址
    * @params String qiniuEnUrl 加密的七牛url
    */
    qiniuUrlDecrypt(qiniuEnUrl){
      if(!qiniuEnUrl || !this.isString(qiniuEnUrl)){
        return qiniuEnUrl;
      }
      //七牛地址
      let domainUrl = "https://qiniu.chinardr.net/";
      //https://qiniu.chinardr.net/e2dofjfme4flfle0e0dpe0fne5fme1e5e5fjdnfnfkfoe3fmfhdodmdododme2dne4dne3dpe0dne5dkg5g8e0
      let qiniuUrlX = qiniuEnUrl.replace(new RegExp(domainUrl, "ig"), "");
      //加密后不会有.,有.可能是未加密url,原值返回输出
      if(qiniuUrlX.indexOf(".") > -1){
        return qiniuEnUrl;
      }
      //解码后输出
      return domainUrl + this.sp1Decrypt(qiniuUrlX);
    },
    /*
    * 格式点赞数量
    * @params string|number num
    */
    formatDiggNumber(num){
      let result = "0";
      num = Number(num || 0);
      if(!num){
        return result;
      }
      if(num>=100000000){
        result = (num/100000000).toFixed(1) + '亿';
      }
    	else if(num>=10000){
        result = (num/10000).toFixed(1) + 'w';
    	}
      else{
        result = num + "";
      }
    	return result;
    },
    /*
    * 格式化显示文件大小
    * @params Number calSize 文件大小字节
    */
    formatFileSize(calSize) {
        let sizeLevel = 0;
        while (calSize > 900) {
            sizeLevel++;
            calSize = calSize / 1024;
        }
        let strCalSize = calSize + "";
        strCalSize = strCalSize.substr(0, strCalSize.indexOf(".") > -1 ? strCalSize.indexOf(".") + 3 : strCalSize.length);
        //显示带小数点的大小
        //calSize = Math.floor(calSize);
        let retValue = "";
        switch (sizeLevel) {
            default:
            case 0: retValue = strCalSize + " Bytes"; break;
            case 1: retValue = strCalSize + " KB"; break;
            case 2: retValue = strCalSize + " MB"; break;
            case 3: retValue = strCalSize + " GB"; break;
            case 4: retValue = strCalSize + " TB"; break;
            case 5: retValue = strCalSize + " PB"; break;
            case 6: retValue = strCalSize + " EB"; break;
            case 7: retValue = strCalSize + " ZB"; break;
            case 8: retValue = strCalSize + " YB"; break;
            case 9: retValue = strCalSize + " BB"; break;
            case 10: retValue = strCalSize + " NB"; break;
            case 11: retValue = strCalSize + " DB"; break;
            case 12: retValue = strCalSize + " CB"; break;
        }
        return retValue;
    },
    validateEmail(email){
      if(!email || !this.isString(email)){
        return false;
      }
      try{
        const emailReg = /^[a-zA-Z0-9]+([-_.][a-zA-Z0-9]+)*@([a-zA-Z0-9]+[-.])+[a-zA-Z0-9]{2,5}$/;
        return emailReg.test(email);
      }
      catch(ex){
         return false;
      }
    }


}