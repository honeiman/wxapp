<template>
  <view class="init" v-if="startImage">
    <image  mode="aspectFill" :src="startImage"></image>
  </view>
</template>

<script>
  import {
    applet_getStartPage
  } from '@/api/user'
  export default {
    data() {
      return {
        startImage: '',
        isOpen: 'true'
      }
    },
    onLoad() {
      applet_getStartPage({
        code: "StartPage"
      }).then(res => {
        //console.log(res)
        try{
          if ( res.retValue.value.isShow == 1) {
            uni.switchTab({
              url: '../../tabBar/home/index'
            })
          } else {
            this.startImage = res.retValue.value.images
            setTimeout(() => {
              uni.switchTab({
                url: '../../tabBar/home/index'
              })
            }, res.retValue.value.duration * 1000)
          }
        }
        catch(ex){
          uni.switchTab({
            url: '../../tabBar/home/index'
          })
        }

      }).catch(()=>{
        uni.switchTab({
          url: '../../tabBar/home/index'
        })
      })
    }
  }
</script>

<style lang="scss">
  .init {
    width: 100vw;
    width: 100vh;

    image {
      width: 100vw;
      height: 100vh;
    }
  }
</style>
