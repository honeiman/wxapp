/**
 * @desc 技能点亮组件一
 * @date 2021/7/6
 */
<template>
	<view class="skill-card-component" :style="{'border-bottom':(showBorderBottom?'solid 1px #e9e9e9':'solid 1px transparent')}">
		<view class="skill-tip">点亮技能</view>
		<view class="skill-card">
			<view class="skill-item" v-for="(item,index) in skill" :key="index">
				<view  :class="[getSkillNameClass(item)]" @tap="toggleLight(item)">{{item.skillName}}</view>
				<view class="item-num" v-if="Number(item.amount) >0">x{{item.amount}}</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {mapState} from 'vuex'
	import {
		person_get_skillList,
		person_toggleLight
	} from "@/api/person";
	export default {
		name:"skill-card",
		props:{
			personid: {
				type: String,
			},
			// 技能列表
			skillList:{
			  type: Array,
			  default: () => []
			},
			showBorderBottom:{
			  type: Boolean,
			  default: true
			}
		},
		data() {
			return {
				skill: this.skillList
			}
		},
		computed:{
			...mapState({
				role: (state) => state.user.role,
			})
		},
		methods:{
			// 获取点亮结果
          getSkillNameClass(item){
			   let retValue = "";
			   
			   if(item.amount >0 && item.lighted){
				retValue = "mylighted";// 本人点亮
			   }
			   else if(item.amount >0 && !item.lighted){
				retValue = "lighted";// 他人点亮
			   }
			   else{
				retValue = "default";// 未点亮
			   }
			   return "item-name " + this.role + " " + retValue;
		  },
			toggleLight(item) {
				return person_toggleLight({
					// 获取技能id和名称
					skillid: item.skillid,
					skillName: item.skillName
				}).then(res => {
					if (res && res.lightedItem) {
						// 获取该技能点亮数，是否被点亮，点亮的用户信息
						item.amount = res.lightedItem.amount;
						item.lighted = res.lightedItem.lighted;
						item.userList = res.lightedItem.userList;
						
					}
					const myid = uni.getStorageSync('userid')
					if(this.personid == myid) { //如果是自己点亮则主页响应一下
						let myInfo = {}
						if(item.lighted){
							myInfo = item.userList.find(userInfo => userInfo.userid == myid)
						}else {
							myInfo = null
						}
						const skillInfo = {
							lighted: item.lighted,
							skillid: item.skillid,
							amount: item.amount,
							myInfo
						}
						this.$store.commit('user/setLightMySkill', skillInfo)
					}
				});
			}
		}
		
	}
</script>

<style lang="scss" scoped>
	.skill-card-component{
		display:block;
		width: 635.86rpx;
		height:auto;
		margin: 27.17rpx auto;
		.skill-tip {
			position: relative;
			text-align: center;
			color: #9b9b9b;
			height: 28.98rpx;
			line-height: 1;
			font-size: 19.92rpx;
			margin-bottom: -14.49rpx;
			&:after, &:before {
			    content: '';
			    display: block;
			    position: absolute;
			    top: 12.68rpx;
			    height: 1px;
				width: 235.5rpx;
			    background-color: #e9e9e9;
			}
			&:before{
				right: 0;
			}
			&:after{
				left: 0;
			}
		}
		.skill-card{
			display:flex;
			flex-flow: row wrap;
			justify-content: flex-start;
			padding-top:27.17rpx;
			.skill-item{
				margin: 5rpx 9.05rpx;
				.item-name{
					display: inline-block;
					line-height: 32.6rpx;
					font-size:19.92rpx;
					padding: 0 14.49rpx;
					border-radius: 9.05rpx;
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
					position:relative;
					top:9.05rpx;
					padding: 0 9.05rpx;
				}
				
				
				
				
				 
			}
		}
	}
</style>
