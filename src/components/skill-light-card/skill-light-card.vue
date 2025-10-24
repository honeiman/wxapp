/**
 * @desc 点亮技能组件二
 * @date 2021/7/6
 */
<template>
	<view class="skill-light-card-component" :style="{'border-bottom':(showBorderBottom?'solid 1px #e9e9e9':'solid 1px transparent')}">
		<view class="skill-light-card" v-if="skillLightList.length">
			<view class="skill-item flex" v-for="(item,index) in skillLightList" :key="index">
				<view class="left ">
					<view class="item-names flex center-v">
						<view class="item-name" :class="[getSkillNameClass(item)]" @tap="toggleLight(item)">{{item.skillName}}</view>
						<view class="item-num" v-if="Number(item.amount) >0">x{{item.amount}}</view>
					</view>
				</view>
				<view class="right">
					<view class="item-photos" v-if="Number(item.amount) >0">
						<view class="icon" v-for="(item1,index1) in item.userList.slice(0,18)" :key="index1">
							<image :src="item1.avatar"></image>
						</view>
						<view class="prompt-number" v-if="item.userList.length > 18">等{{item.userList.length}}人</view>
					</view>
					<view class="item-nolight" v-if="Number(item.amount) == 0">还未被点亮</view>
				</view>
				<view class="delete" v-if="showDel" style="font-size: 12px;color: #5A5A5A;" @tap="todelete(item)">删除</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {mapState} from 'vuex'

	export default {
		name:"skill-card",
		data() {
			return {
				// 是否显示删除键
				showDel:false,
				// 获取用户id
				userid:uni.getStorageSync('userid'),
				// 获取个人id
				personid:uni.getStorageSync('personid')
			};
		},
		props:{
			loading:{
			  type: String,
			  default: "more"
			},
			// 技能点亮列表
			skillLightList:{
			  type: Array,
			  default: () => []
			}
		},
		mounted() {
			// 在mounted组件后执行
			this.isshowDel()
		},
		computed:{
			...mapState({
				// 获取角色信息
				role: (state) => state.user.role,
			})
		},
		methods:{
			// 判断是否为本人
			isshowDel() {
				const personid = uni.getStorageSync('personid')
				const userid = uni.getStorageSync('userid')
				if(personid == userid) {
					this.showDel = true// 用户id为个人id时，则显示删除按钮
				}else{
					this.showDel = false
				}
			},
			// 判断点亮是否为本人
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
      //点击技能点亮
		  toggleLight(item){
			 this.$emit('toggleLight', item);
		  },
      //删除点亮技能
			todelete(item){
			 this.$emit('todelete', item);
			}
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
				margin:8rpx 0;
				box-sizing: border-box;
				padding: 20rpx 27.17rpx;
				border-radius: 9.05rpx;
				background-color: #ffffff;
				.right{
					 width:40%;
				}
				.left{
					 width:52%;
				}
				.item-name{
					width: 250rpx;
					display: inline-block;
					font-size: 12px;
					border-radius: 9.05rpx;
					white-space: wrap;
					text-align: center;
					padding: 8rpx;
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
					font-size: 12px;
					padding: 0 9.05rpx;
				}
				.item-names{
					box-sizing: border-box;
				}
				.item-nolight{
					padding-left: 14.49rpx;
					color: #5a5a5a;
					font-size: 12px;
					height: 40px;
					line-height: 40px;
					box-sizing: border-box;
				}
				.item-photos{
					position: relative;
					display:flex;
					flex-flow: row wrap;
					justify-content: flex-start;
					align-items: center;
					.prompt-number {
						color: #8a8a8a;
						position: absolute;
						font-size: 12px;
						bottom: 22rpx;
						right: -69rpx;
					}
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

