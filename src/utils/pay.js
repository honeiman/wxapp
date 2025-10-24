/**
 * goods = [
 *         {
 *           goodsId: '6220667e0ccef436d86b71b3',
 *           quantity: 1
 *         },
 *       ]
 * pay.createOrder(goods).then(res => {
 *         pay.wepay(res.orderNo).then(res2 => {
 *           pay.checkOrder(res.orderNo).then(res3 => {
 *            //console.log(res3)
 *           })
 *         })
 *       })
 */
import {createOrder, wxPreOrder, getOrder} from '@/api/order';

class Pay {
  constructor() {
    this.appid = uni.getAccountInfoSync().miniProgram.appId
  }

  /**
   * 下单
   * @param goods
   * @returns {Promise<unknown>}
   */
  createOrder(goods) {
    return new Promise(function (resolve, reject) {
      createOrder({goods: goods}).then(res => {
        if (res.result.err) {
          reject(res)
        }
        resolve({orderId: res.result})
      }).catch(err => {
        reject(err)
      })
    })
  }

  /**
   * 订单支付
   * @param orderNo
   * @returns {Promise<unknown>}
   */
  wepay(orderId) {
    return new Promise(function (resolve, reject) {
      wxPreOrder({orderId: orderId}).then(res => {
        const data = res.data
        data.success = function (res) {
          resolve(res)
        }
        data.fail = function (res) {
          reject(res)
        }
        wx.requestPayment(data)
      })
    })
  }

  /**
   * 查询订单信息
   * @param orderNo
   * @returns {Promise<unknown>}
   */
  checkOrder(orderId) {
    return new Promise(function (resolve, reject) {
      let i = 0;
      const fun = function (condition) {
        getOrder(condition).then(res => {
          if (res.orderStatus == 1 && res.paymentStatus == 2) {
            clearInterval(timer)
            resolve('ok')
          } else if (res.orderStatus != 1) {
            clearInterval(timer)
            reject()
          }
          if (i++ >= 5) {
            clearInterval(timer)
            reject()
          }
        })
      }
      let timer = setInterval(fun, 2000,{orderId: orderId})
    })
  }
}

module.exports = new Pay()
