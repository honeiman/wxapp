 /*
  * @Description: 公司页面滑动bar组件
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view class="user-tabs-con" :style="{'top': 'calc(330.21rpx - 90.57rpx)'}">
		<view class="user-tabs-box" :style="{'backgroundColor':current == 0 ? '' : ''}">
			<!-- <bg-view class="bg-view" :background="roleColor"> -->
				<view class="user-tabs flex center">
					<view :class="[item.check ? 'active' : '', 'tab']" v-for="(item,idx) in tabList" :key="idx" @tap="tabClick(item,idx)">
						<text>{{item.title}}</text>
					</view>
				</view>
			<!-- </bg-view> -->
		</view>
	</view>
</template>

<script>
	Component({

	});
	import {
		mapState
	} from 'vuex';
	import {
		roles
	} from '@/utils/const.js'
	export default {

		data() {
			return {
          tabs: {
            recruiter: [{
              title: '企业主页',
              value: 1,
              check: true
            },
            // {
            // 	title: '视频',
            // 	value: 2,
            // 	check: false
            // },
            {
              title: '图文',
              value: 2,
              check: false
            },
            {
              title: '招聘',
              value: 3,
              check: false
            },
            {
              title: '留言板',
              value: 4,
              check: false
            },
            {
              title: '点亮技能',
              value: 5,
              check: false
            },
          ]
			  },
				tabList:[],                          //五个标题的列表
			}
		},
		props: {
			current: {                          //当前tabs是第几个
				type: String || Number,
				default: ''
			}
		},
	  beforeMount(){
         this.current = 0       //初始为0
	  },
	  beforeDestroy(){
		this.resetTabs(0)      //重置current
	  },
		watch:{
			current:{         //监听tabscurrent变化  展示对应的tabs
				handler(n,o){
					if(this.tabList.length){
						this.resetTabs(Number(n))
					}
				},
				immediate: true,
				deep: true,

			}
		},

		computed: {
			...mapState({
				roleColor: state => state.user.roleColor,      //角色颜色
				role: state => state.user.role,                //角色身份
				statusBarHeight(state) {                       //安全高度
					return state.common.systemInfo.statusBarHeight || 0;
				},
			}),
			//将tabs转为tablist
			roleTabs() {
				const {
					tabs,
				} = this
				    const role = "recruiter"
					const list = [...tabs[role]]
					this.tabList = list
					this.tabList[0].title = '企业主页'
					return tabs ? list : []
			}
		},
		onShow(){
			this.tabClick(e,0)
		},
		methods: {
			//根据current更改tabs
			resetTabs(i){
				if(typeof i === 'undefined') return
				this.tabList.forEach(item => item.check = false)
				this.tabList[i].check = true
				this.$forceUpdate()
			},
			//tabs点击事件
			tabClick(e, idx) {
				const personid = uni.getStorageSync('personid')
				//console.log(this.tabList)

				if(!this.tabList[idx].check) {
					this.tabList.forEach(item => item.check = false)
					this.tabList[idx].check = true
					this.$emit('tabClick', e)
					this.$forceUpdate()
				}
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
			width: 100%;
			box-sizing: border-box;
			height: 90.57rpx;
			z-index: 999;
			.bg-view {
				height: 90.57rpx;
			}
			.user-tabs {
				// padding: 0 20rpx;
				height: 100%;
				width: 100%;
				.tab {
					color: #ffffff;
					font-size: 13px;
					line-height: 32.6rpx;
					font-weight: 600;
					margin-right: 36.23rpx;
					text-shadow: 0px 2rpx 3rpx #000000;
					position: relative;
					transition: ease .2s;

					&.active {
						font-size: 18px;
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
				.tab:last-child {
					margin-right: 0;
				}
			}
		}
	}
</style>

