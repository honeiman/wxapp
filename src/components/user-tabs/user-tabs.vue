/*
 * @Description: 	个人主页tab组件
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="user-tabs-con" :style="{top: statusBarHeight + 43 + 'px'}">
		<scroll-view scroll-x class="user-tabs-box" scroll-with-animation="">
			<bg-view class="bg-view" :background="backgroundColor?backgroundColor:roleColor">
				<view class="user-tabs flex center-v">
					<view :class="[item.check ? 'active' : '', 'tab']" v-for="(item,idx) in tabsList" :key="idx" @tap="tabClick(item,idx)">
						<text>{{item.title}}</text>
					</view>
				<view v-show="current == 0" class="model-active flex center-v">
					<more-video-info></more-video-info>
				</view>
				</view>
			</bg-view>
		</scroll-view>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
	export default {
		data() {
			return {
				tabs:{
          //人才
          talents: [{
              title: 'TA的主页',
              value: 1,
              check: true
            },
            {
              title: 'TA的简历',
              value: 2,
              check: false
            },
            {
              title: '点亮技能',
              value: 3,
              check: false
            },
            {
              title: '留言板',
              value: 4,
              check: false
            }
          ],
          //招聘者
          recruiter: [{
              title: 'TA的主页',
              value: 1,
              check: true
            },
            {
              title: '点亮技能',
              value: 2,
              check: false
            },
            {
              title: '招聘职位',
              value: 3,
              check: false
            },
            {
              title: '留言板',
              value: 4,
              check: false
            }
          ]
        }, //tab数据
				tabList:[]  ,// 展示的tab
			}
		},
		props: {
			personid:{
				type:String,
				default:uni.getStorageSync('personid')
			},
			personRole: {
				type:String,
				default:''
			},
			list: {
				type:Array,
				default:() => []
			},
			backgroundColor: {  // 背景色
				type: String,
				default: ''
			},
			current: {  // tab下标
				type: String || Number,
				default: 0
			},
		},
	  beforeMount(){
	  },
	  beforeDestroy(){
		// this.resetTabs(0)

	  },
		watch:{
			personRole:{ //根据切换的角色来判定tab栏的显示
				handler(newValue){
					this.$emit('tabClick', {value: 1})
					this.resetTabs(0) //清空tab栏状态
				}
			}
		},
			mounted(){
				// this.updateTabs()
			},
		computed: {
			...mapState({
				roleColor: state => state.user.roleColor,  // 角色主题色
				statusBarHeight(state) {
					return state.common.systemInfo.statusBarHeight || 0; //状态栏高度
				},
				personInfo: state => state.user.personInfo, // 用户信息
				userid: state =>state.user.userid  // 用户id
			}),
			role() {
				const role = this.$store.state.user.role
				return role
			},  //用户角色
			tabsList() {
				let list = this.tabs[this.personRole];
			  this.tabList = list;
        if(!list) {
          return
        }
				this.resetTabs(0)
        //清空tab栏状态
				if(this.isLoginUser()){
          //本人主页显示
			    this.tabList[0].title = '我的主页'
					if(this.personRole == "recruiter") {
				    this.tabList[1].title = '点亮技能'
					}
          else {
				    this.tabList[1].title = '我的简历'
					}
					return list;
				}
        else{
          //他人主页显示以下
			    this.tabList[0].title = 'TA的主页'
					if(this.personRole == "recruiter") {
				    this.tabList[1].title = '点亮技能'
					}
          else {
					  this.tabList[1].title = 'TA的简历'
					}
					return list;
				}
			}
		},
		methods: {
			isLoginUser(){
				const personid = this.personid;
				const userid = uni.getStorageSync('userid');
				return personid == userid;
			},
			resetTabs(idx){  // 设置当前选中下标样式
				if(this.tabList?.length) {
					this.tabList.map(item => item.check = false)
					this.tabList[idx].check = true
				}
			},
			tabClick(e, idx) {  //tab点击事件，点击切换指定tab
				const personid = this.personid;
				if(!this.tabList[idx].check) {
					this.tabList.forEach(item => item.check = false)
					this.tabList[idx].check = true
					this.$emit('tabClick', e)
				}
				try{
					let tabName = this.tabList[idx].title;
					let personUserid = this.personInfo.userid;
					let personNickName = this.personInfo.nickName;
					let personRealName = this.personInfo.realName;
					if(this.isLoginUser()){
						//我的主页tab切换事件埋点
						getApp().logTrack.track('MyMainPageTabChange',{tabName,personUserid,personNickName,personRealName});
					}
					else{
						//他的主页tab切换事件埋点
						getApp().logTrack.track('PersonMainPageTabChange',{tabName,personUserid,personNickName,personRealName});
					}
				}
				catch(ex){}
			}
		}
	}
</script>



<style lang="scss">
	.user-tabs-con {
		white-space: nowrap;
		position: fixed;
		left: 0;
		right: 0;
		z-index: 1000;
		.user-tabs-box {
			position: relative;
			height: 90.57rpx;
			z-index: 999;
			.bg-view {
				height: 90.57rpx;
			}
			.user-tabs {
				padding: 0 36.23rpx;
				height: 100%;
				display: flex;
				position: relative;
				justify-content: center;
        height: 100%;
				.model-active {
					position: fixed;
					left: 650rpx;
				}
				.tab {
					color: #ffffff;
					font-size: 26rpx;
					line-height: 32.6rpx;
					font-weight: 600;
					margin-right: 36.23rpx;
					text-shadow: 0px 2rpx 3rpx #000000;
					position: relative;
					transition: ease .2s;

					&.active {
						font-size: 36rpx;
						color: #ffffff;

						&:after {
							width: 43.47rpx;
							height: 5.43rpx;
							background: #fff;
							content: '';
							display: block;
							position: absolute;
							left: 50%;
							margin-left: -21.73rpx;
							bottom: -10px;
						}
					}
				}
			}
		}
	}
</style>
