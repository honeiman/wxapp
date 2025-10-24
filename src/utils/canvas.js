/**
 * @description: 绘制正方形（可以定义圆角），并且有图片地址的话填充图片
 * @param {CanvasContext} ctx canvas上下文
 * @param {number} x 圆角矩形选区的左上角 x坐标
 * @param {number} y 圆角矩形选区的左上角 y坐标
 * @param {number} w 圆角矩形选区的宽度
 * @param {number} h 圆角矩形选区的高度
 * @param {number} r 圆角的半径
 * @param {String} url 图片的url地址
 */
export function drawSquarePic(ctx, x, y, w, h, r, url) {
    ctx.save()
    ctx.beginPath()
    // 绘制左上角圆弧
    ctx.arc(x + r, y + r, r, Math.PI, Math.PI * 1.5)
    // 绘制border-top
    // 画一条线 x终点、y终点
    ctx.lineTo(x + w - r, y)
    // 绘制右上角圆弧
    ctx.arc(x + w - r, y + r, r, Math.PI * 1.5, Math.PI * 2)
    // 绘制border-right
    ctx.lineTo(x + w, y + h - r)
    // 绘制右下角圆弧
    ctx.arc(x + w - r, y + h - r, r, 0, Math.PI * 0.5)
    // 绘制左下角圆弧
    ctx.arc(x + r, y + h - r, r, Math.PI * 0.5, Math.PI)
    // 绘制border-left
    ctx.lineTo(x, y + r)
    // 填充颜色(需要可以自行修改)
    ctx.setFillStyle('#ffffff')
    ctx.fill()
    // 剪切，剪切之后的绘画绘制剪切区域内进行，需要save与restore 这个很重要 不然没办法保存
    ctx.clip()

    // 绘制图片
    return new Promise((resolve, reject) => {
        if (url) {
            wx.getImageInfo({
                src: url,
                success(res) {
                    ctx.drawImage(res.path, x, y, w, h)
                    ctx.restore() //恢复之前被切割的canvas，否则切割之外的就没办法用
                    ctx.draw(true,()=>{ resolve() });
                },
                fail(res) {
                   //console.log('fail -> res', res)
                    uni.showToast({
                        title: '图片下载异常',
                        duration: 2000,
                        icon: 'none'
                    })
                }
            })
        } else {
           //console.log("url异常", url)
            ctx.draw(true)
            resolve()
        }
    })
}



/**
 * @description: 获取设备信息
 * @param {type}
 * @return {type}
 * @author: hch
 */
export function getSystem() {
    let system = wx.getSystemInfoSync()
    let scale = system.windowWidth / 375 //按照苹果留 375*667比例 其他型号手机等比例缩放 显示
    return { w: system.windowWidth, h: system.windowHeight, scale: scale }
}

/**
 * @description: 绘制文本时文本的总体高度
 * @param {Object} ctx canvas上下文
 * @param {String} text 需要输入的文本
 * @param {Number} x X轴起始位置
 * @param {Number} y Y轴起始位置
 * @param {Number} maxWidth 单行最大宽度
 * @param {Number} fontSize 字体大小
 * @param {String} color 字体颜色
 * @param {Number} lineHeight 行高
 * @param {String} textAlign 字体对齐方式
 */
export function drawTextReturnH(
    ctx,
    text,
    x,
    y,
    maxWidth = 375,
    fontSize = 14,
    color = '#000',
    lineHeight = 30,
    callback,
) {
    let arrText = text.split('')
    let line = ''
    for (let n = 0; n < arrText.length; n++) {
        let testLine = line + arrText[n]
        ctx.font = fontSize + 'px sans-serif' //设置字体大小，注意：百度小程序 用ctx.setFontSize设置字体大小后，计算字体宽度会无效
        ctx.setFillStyle(color) //设置字体颜色
        let metrics = ctx.measureText(testLine) //measureText() 方法返回包含一个对象，该对象包含以像素计的指定字体宽度。
        let testWidth = metrics.width
        if (testWidth > maxWidth && n > 0) {
            ctx.fillText(line, x, y)
            line = arrText[n]
            y += lineHeight
        } else {
            line = testLine
        }
    }
    ctx.fillText(line, x, y)
    return new Promise((resolve, reject)=>{
        ctx.draw(true, setTimeout(()=>{ resolve(); }, 100)) //本次绘制是否接着上一次绘制。即 reserve 参数为 false，则在本次调用绘制之前 native 层会先清空画布再继续绘制；若 reserve 参数为 true，则保留当前画布上的内容，本次调用 drawCanvas 绘制的内容覆盖在上面，默认 false。
    })
}

/**
 * @description: 绘制分享图
 * @param {Object} canvasId 页面canvasid
 * @param {String} personInfo 页面用户信息用于信息填充
 */
export function drawShareImg(canvasId,canvasInfo) {
  return new Promise((resolve, reject) => {
    // uni.showLoading({
    //   mask:true,
    //   title:'请稍候!'
    // })
    let ctx = uni.createCanvasContext(canvasId)
    let bgcUrl = 'https://qiniu.chinardr.net/60347c5ad754736721e4c691_20211206142541.png'
    getImageInfo(bgcUrl)
    .then(res => {
      // 绘制背景图
      ctx.drawImage(res, 0, 0, 400, 320)
      // 保存当前绘制上下文
      ctx.save()
      // 绘制圆形背景板
      ctx.beginPath()
      ctx.arc(200, 98, 57, 0, 2 * Math.PI)
      ctx.clip()
      ctx.setFillStyle('#EEEEEE')
      ctx.fill()
      ctx.closePath()
      return getImageInfo(canvasInfo.avatar)
    })
    .then(res=> {
      ctx.beginPath()
      // 绘制头像区域
      ctx.arc(200, 98, 53, 0, 2 * Math.PI)
      ctx.clip()
      ctx.setFillStyle('#000')
      ctx.fill()
      ctx.closePath()
      ctx.drawImage(res, 145, 45, 110, 110)
      // 恢复绘制上下文，绘制个人信息
      ctx.beginPath()
      ctx.restore()
      let type = canvasInfo?.isEnterpriseFounder ? 'enterprise' : 'person'
      let infoList = wordProcess(canvasInfo,type)
      // 设置文字居中对齐
      ctx.setTextAlign('center')
      ctx.setFillStyle("#000")
      // 循环填充文字信息
      let x = 200,y = 190
      for(var i=0;i<infoList.length;i++) {
        if(infoList[i] && infoList[i].length) {
          if(i == 0) {
            ctx.setFontSize(26)
            let maxTitleLength = parseInt(400/26)
            if(ctx.measureText(infoList[i]).width > 400) {
              infoList[i] = infoList[i].slice(0,maxTitleLength-3)+'...'
            }
          }else {
            ctx.setFontSize(22)
            ctx.setFillStyle('#202020')
          }
          ctx.fillText(infoList[i], x, y)
          y += 40
        }
      }
      ctx.draw(false, () => {
        // 将绘制的图片导出
        uni.canvasToTempFilePath({
          canvasId,
          success: (e) => {
            ctx = null
            resolve(e)
          }
        })
      })
    })
    .then(res => {
      return
    })
    .catch(err => {
      console.log(err)
      reject(err)
    })
    .finally(()=> {
      // uni.hideLoading()
    })
  })
}

// 获取照片信息，下载到本地以供绘制
function getImageInfo(url) {
  return new Promise((resolve,reject) => [
    wx.getImageInfo({
      src:url,
      success:(e) => {
        resolve(e.path)
      },
      fail: (e) => {
        reject(e)
      }
    })
  ])
}

// 文字信息处理
function wordProcess(info,shareType) {
  let line1,line2,line3
  if (shareType == 'person') {
    line1 = info.realName || info.nickName || ''
    let arr = [info.jobTitle,info.jobYear,info.degree]
    // 处理工作信息
    let list = arr.filter((item) => {
      return item&&item.length
    })
    for(var i=0;i<list.length;i++) {
      if(list[i] && list[i+1]) {
        i == 0 ? line2 = list[i]+"|" : line2 += list[i]+"|"
      }else {
        i == 0 ? line2 = list[i] : line2 += list[i]
      }
    }
    if(info.jobExperience && info.jobExperience.length) {
      line3 = info.jobExperience[0].jobEnterprise
    }else {
      line3 = '让人生增值 !'
    }
    return [line1,line2,line3]
  }else {
    try{
      line1 = info.enterpriseInfo?.enterpriseName || info.enterpriseName
      line2 = info.enterpriseInfo.addressArea+'|'+info.enterpriseInfo.industry+'|'+info.enterpriseInfo.scale
    }catch(e){
      //TODO handle the exception
      return [line1,'让人生增值 !']
    }
    line3 = '让人生增值 !'
    return [line1,line2,line3]
  }
}

// 绘制圆角矩形，可以绘制圆形头像
function roundRect(ctx, x, y, w, h, r) {
    ctx.save();
    if (w < 2 * r) {
      r = w / 2;
    }
    if (h < 2 * r) {
      r = h / 2;
    }
    ctx.beginPath();
    ctx.setStrokeStyle('red');
    ctx.setFillStyle('red')
    // ctx.setLineWidth(4);
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.stroke();
    ctx.clip()
    // ctx.closePath();
    // ctx.draw(true);
}
