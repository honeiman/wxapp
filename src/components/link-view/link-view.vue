/*
 * @Description: 	根据角色生成对应的字体颜色
 * @Version: 1.0.0
 * LYW
 */
<template>
   <view :class="[role + '-link',click ? 'active' : '','link-view text-ellipsis', bg ? 'bg':'', theme]">
       <slot></slot>
   </view>
</template>

<script>
import { mapState } from "vuex";

export default {
   name:'link-view',
   computed: {
    ...mapState({
      role: (state) => state.user.role // 用户角色
    }),
   },
   props:{
     theme:{  // 主题
       type: String,
       default: '',
     },
	click:{  // 点击改变显示样式
		type:Boolean,
		default: false
     },
     bg:{ // 背景色
       type:Boolean,
       default:false
     }
   }
}
</script>
<style lang='scss'>
.link-view {
    width: 100%;
    height: 100%;
}
.position-filter.active{
  background-color: #034462;
  color: #FFFFFF;
}
</style>
