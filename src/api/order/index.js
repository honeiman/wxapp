import api from '@/api/'
export const createOrder = (params = {}) => {
  return api.post('order/create',params)
}

export const wxPreOrder = (params = {}) => {
  return api.post('wepay/create',params)
}

export const getOrder = (params = {}) => {
  return api.post('order/get',params)
}
