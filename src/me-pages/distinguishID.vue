/*
 * @Description: 实名认证
 * @Version: 2.0.0
 * 刘蕴超
 */
<template>
	<view class="distinguishID">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="实名认证"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<loading class="loading-box flex center" v-model="loading" v-if="loading == 'loading'"></loading>
		<view class="distinguishID-form">
			<form class="form">
				<view class="title">
					身份证验证
				</view>
				<view class="statement">
					认证信息将用于开播、上传视频等、与账号唯一绑定，我们会对信息进行严格保密
				</view>
				<view class="table">
					<view class="realName flex center-v">
						<text class="fontSize17">真实姓名</text>
						<input type="text" placeholder="请输入您的真实姓名" @input="chnangeColorAndHideTip" @blur="checkName" :class="{blackColor: colorFlag}" v-model="realName">
					</view>
					<view class="tips" v-if="nameFlag">请输入有效中文名，不包括英文字母及特殊符号</view>
					<view class="ID flex center-v">
						<text class="fontSize17">证件号码</text>
						<input type="text" placeholder="请输入证件号码" @input="chnangeColorAndHideTip" @blur="checkID" :class="{blackColor: colorFlag}"  v-model="IDcard">
					</view>
					<view class="tips" v-if="IDFlag">请输入有效的身份证号码</view>
				</view>
				<view class="requirements" v-for="(item,index) in requirements" :key="index">
					<view>{{item.title}}</view>
					<view>
						<view v-for="(item,index) in item.notices" :key="index">{{item}}</view>
					</view>
				</view>
				<view class="btn">
					<bg-view class="btn-box">
						<button :loading="loadingBtn" :disabled="btnDisabled" @tap="subIDform">提交</button>
					</bg-view>
				</view>
			</form>
		</view>
	</view>
</template>

<script>
  import {
    applet_realAuth_idCard
  } from '../api/user/index.js'
	export default {
		data() {
			return {
				IDcard:'',		//身份证号码
				realName:'',	//姓名
				colorFlag: false, //颜色控制
				totalFlag:[],	//判断身份证号码及姓名是否都输入正确
				nameFlag: false,	//姓名提示状态
				IDFlag: false,		//身份证提示状态
				requirements: [		//要求
					{
						title:'注意事项',
						notices: [
							'1.每个证件只能绑定一个账号',
							'2.您提供的证件信息将受到严格保护，仅用于身份验证,未经本人许可不会用于其他用途'
						]
					}
				]
			}
		},
		methods: {
			chnangeColorAndHideTip(){		//输入显示黑色字体，输入框为空则取消提示状态
				this.colorFlag = true;		//控制颜色的布尔值
				if(this.realName !== "" && this.IDcard !== "")	//姓名或者身份证栏都不为空则
					return
				if(!this.realName) {
					this.nameFlag = false;
				}
				if(!this.IDcard){
					this.IDFlag = false;
				}
			},
			subIDform(){	//表单提交最终状态
				let IDflag = this.totalFlag.every(flag=>flag);	//遍历totalFlag数组(身份证和姓名的正确状态)，都为true则返回true，一个为false则返回false
				if(!IDflag){	//当picFlag为true，IDflag为false的时候提示用户输入信息
					uni.showModal({
						content: '请完善信息重新输入',
						showCancel: false, // 不显示取消按钮
					})
				}else{
          const eventChannel = this.getOpenerEventChannel();
          return applet_realAuth_idCard({
            name:this.realName,
            number:this.IDcard
          }).then(res => {
           //console.log(res);
            if(res.realAuth) {
              uni.showModal({
              	content: '认证成功！',
              	showCancel: false, // 不显示取消按钮
              	success() {
                  eventChannel.emit('authData', {idAuth: true});
                  uni.navigateBack()
              	}
              })
            }else {
              uni.showModal({
              	content: '认证失败，请核对信息后重试',
              	showCancel: false, // 不显示取消按钮
              })
            }

          })
          .catch(err => {
           //console.log(err);
          })
				}
			},
			checkID(){	//身份证的正则表达式，失去焦点触发，用于触发提示栏
				let card = this.IDcard;	//获取用户输入的身份证的值
				if(card == '')	//为空则不显示提示栏
					return
				let reg = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/;	//身份证的正则
				if (reg.test(card) === false) {	//判断正则
					this.$set(this.totalFlag,0,false)	//当失去焦点判断不满足则将false状态放入到totalFlag数组中
					return this.IDFlag = true;	//不满足条件则让IDflag控制提示栏的显示
				 }
				this.$set(this.totalFlag,0,true) //当失去焦点判断满足则将true状态放入到totalFlag数组中
				return this.IDFlag = false;	//满足则关闭提示状态栏
			},
			checkName(){	//姓名的正则表达式，失去焦点触发，用于触发提示栏
				let name = this.realName; //获取值
				if(name == '')	//为空则不显示
					return
				let reg =/^[\u4e00-\u9fa5]{2,4}$/;  //姓名的正则
				if (reg.test(name) === false) {	//判断正则
					this.$set(this.totalFlag,1,false) //当失去焦点判断不满足则将false状态放入到totalFlag数组中
					return this.nameFlag = true; //不满足条件则让nameFlag控制提示栏的显示
				}
				this.$set(this.totalFlag,1,true) //当失去焦点判断满足则将true状态放入到totalFlag数组中
				return this.nameFlag = false;	//满足则关闭提示状态栏
			}
		}
	}
</script>

<style lang="scss">
	.table {
		background-color: #fff;
		padding: 13px;
		border-radius: 5px;
		height: 96px;
	}
	.distinguishID {
		min-height: 100vh;
		background-color: #F3F3F3;
		.fontSize17 {
			// margin-right: 24px;
      width: 30%;
			font-size: 28.99rpx;
			font-weight: bold;
			color: #040000;
		}
		.distinguishID-form {
			padding: 38rpx 47rpx;
			.form {
				.tips {
					font-size: 12px;
					color: #973c3f;
					margin-top: -30rpx;
				}
				.btn {
					border-radius: 54.34rpx;
					overflow: hidden;
					margin: 44.34rpx auto;
					.btn-box {
						button {
							line-height: 75.46rpx;
							color: #fff;
							font-size: 20px;
						}
					}
				}
				.title {
					font-size: 16px;
					font-weight: bold;
					color: #040000;
					line-height: 61.59rpx
				}
				.statement {
					font-size: 14px;
					font-weight: bold;
					color: #040000;
					padding: 8.36rpx 94rpx 50rpx 0;
				}
				.realName,.ID {
					border-bottom: 1px solid #EEEDEC;
					height: 50%;
					input {
						color: #040000;
						font-size: 14px;
						color: #999999;
						width: 70%;
					}
					.blackColor {
						color: black;
					}
				}
				.requirements {
					padding-right: 40rpx;
					margin-top: 20px;
					>view:nth-child(1) {
							font-size: 16px;
							font-weight: bold;
							color: #040000;
							line-height: 36.23rpx;
					}
					>view:nth-child(2) {
						font-size: 14px;
						color: #999999;
						padding: 27.17rpx 18.11rpx auto 0;
						view {
							padding-top: 10rpx;
						}
					}
				}
			}
		}
	}
</style>
