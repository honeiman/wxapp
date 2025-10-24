export const debounce = (() => {
  let timer = null
  return (callback, wait) => {
   //console.log(timer)
    clearTimeout(timer)
    timer = setTimeout(callback, wait)
  }
})()