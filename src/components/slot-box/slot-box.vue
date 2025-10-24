/**
 * @desc 显示组件
 * @date 2021/7/6
 */
<template>
  <view class="slot-box" v-show="isShow">
	 <slot></slot>
  </view>
</template>

<script>
export default {
  name: "slot-box",
	data() {
		return {
			// 初始为显示
			isShow: true
		};
	},
	methods:{
		// 显示
		show(){
			this.isShow = true;
		},
		//不显示
		hide(){
		  this.isShow = false;
		}
	}
};
</script>

<style>
.slot-box {
	width:100%;
	height:100%;
}

</style>
