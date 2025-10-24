/*
 * @Description: 	根据角色生成对应的背景色
 * @Version: 1.0.0
 * LYW
 */

<template>
	<view :class="[background === 'inherit'  ?  roleName + '-bg' : '' ,'bg-view']" :style="{background: background === 'inherit' ? 'transpent' : background}">
		<slot class="bg-view-con"></slot>
	</view>
</template>

<script>
	import {
		mapState
	} from "vuex";

	export default {
		name: 'bg-view',
		computed: {
			...mapState({
				role: (state) => state.user.role  // 用户角色
			}),
			roleName(){ // 用户的角色名
				const {role,isreversal} = this
				if(isreversal){
					return role === 'talents' ? 'recruiter' : 'talents'
				} else {
					return role
				}
			}
		},
		props: {
			background: {  // 传入的背景色值
				type: String,
				default: 'inherit'
			},
			isreversal:{
				type:Boolean,
				default:false
			}
		}
	}
</script>
<style lang='scss'>
	.bg-view {
		width: 100%;
		height: 100%;
	}
</style>
