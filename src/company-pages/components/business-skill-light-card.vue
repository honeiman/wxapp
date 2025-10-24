 /*
  * @Description: 公司主页点亮技能页面中的技能展示组件
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view class="skill-light-card-component" :style="{'border-bottom':(showBorderBottom?'solid 1px #e9e9e9':'solid 1px transparent')}">
		<view class="skill-light-card" v-if="skillLightList.length">
			<view class="skill-item flex" v-for="(item,index) in skillLightList" :key="index">
				<view class="right">
					<view class="item-names">
						<view class="item-name" :class="[getSkillNameClass(item)]" @tap="toggleLight(item)">{{item.skillName}}</view>
						<view class="item-num" v-if="Number(item.amount) >0">x{{item.amount}}</view>
					</view>
				</view>
				<view class="left">
					<view class="item-photos" v-if="Number(item.amount) >0">
						<view class="icon" v-for="(item1,index1) in item.userList" :key="index1">
							<image :src="item1.avatar"></image>
						</view>
					</view>
					<view class="item-nolight" v-if="Number(item.amount) == 0">还未被点亮</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {mapState} from 'vuex'
	Component({
	
	});
	export default {
		name:"skill-card",	
		props:{
			loading:{
			  type: String,
			  default: "more"
			},
			//父级传值 技能列表
			skillLightList:{
			  type: Array,
			  default: () => []
			}
		},
		computed:{
			...mapState({
				role: (state) => state.user.role,   //获取个人角色模式 原本用来区分招聘者和人才点亮技能的不同颜色 现已弃用 
			})
		},
		methods:{
			//获取技能列表样式
      getSkillNameClass(item){
			let retValue = "";
			// 根据点亮状态显示不同样式
			if(item.amount >0 && item.lighted){
				retValue = "mylighted";
			}
			else if(item.amount >0 && !item.lighted){
				retValue = "lighted";
			}
			else{
				retValue = "default";
			}
			return "item-name " + this.role + " " + retValue;
		  },
		  //点亮技能
		  toggleLight(item){
			 this.$emit('toggleLight', item);
		  },
		}
		
	}
</script>

<style lang="scss" scoped>
	.skill-light-card-component{
		.no-data-page .no-data {
			height: 70vh;
		}
		.skill-light-card{
			.skill-item{
				display:flex;
				flex-flow: row nowrap;
				justify-content: flex-start;
				align-items: center;
				width: 688.4rpx;
				height: auto;
				margin:27.17rpx 0;
				box-sizing: border-box;
				padding: 0 27.17rpx;
				border-radius: 9.05rpx;
				background-color: #ffffff;
				.right{
					 width:35%;
				}
				.left{
					 width:50%;
				}
				.item-name{
					display: inline-block;
					line-height: 32.6rpx;
					font-size:11px;
					padding: 0 21.73rpx;
					border-radius: 9.05rpx;
					max-width: 120rpx;
					overflow: hidden;
					text-overflow: ellipsis;
					white-space: nowrap;
					text-align: center;
					position:relative;
					top:23.55rpx;
					&.talents{
						&.default {
							border: solid 1px #8a8a8a;
							color: #8a8a8a;
						}
						&.mylighted {
							border: solid 1px $rdr-color-talents;
							color: #fff;
							background-color: $rdr-color-talents;
						}
						&.lighted {
							border: solid 1px $rdr-color-talents;
							color: $rdr-color-talents;
						}
					}
					&.recruiter{
						&.default {
							border: solid 1px #8a8a8a;
							color: #8a8a8a;
						}
						&.mylighted {
							border: solid 1px $rdr-color-recruiter;
							color: #fff;
							background-color: $rdr-color-recruiter;
						}
						&.lighted {
							border: solid 1px $rdr-color-recruiter;
							color: $rdr-color-recruiter;
						}
					}
				}
				.item-num{
					display: inline-block;
					color: #8a8a8a;
					font-size: 21.73rpx;
					padding: 0 9.05rpx;
					position:relative;
					top:23.55rpx;
				}
				.item-names{
					height: 79.71rpx;
					box-sizing: border-box;
				}
				.item-nolight{
					color: #5a5a5a;
					font-size: 19.92rpx;
					height: 79.71rpx;
					line-height:  79.71rpx;
					box-sizing: border-box;
				}
				.item-photos{
					display:flex;
					flex-flow: row wrap;
					justify-content: flex-start;
					align-items: center;
				}
					 
			 .icon {
				width: 50.72rpx;
				height: 50.72rpx;
				border-radius: 50%;
				background: #cccccc;
				margin:14.49rpx;
				image{
					width: 100%;
					height: 100%;
					border-radius: 50%;
				}
			 }
			}
		}
	}
</style>