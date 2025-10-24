/*
* @Description: 首页视频的类别tab切换组件
* @Version: 1.0.0
* mika by lisongyang
*/
<template>
	<view class="rdr-tabs">
		<view class="weui-tabs-bar__wrp">
			<view
			 :show-scrollbar="false" :enhanced="true" class="scroll-view-tabs">
				<view v-for="(item, index) in tabs" :key="index" :id="`item_${index}`" v-bind:class="[active === index ? 'active' : '', 'scroll-tabs-bar__item tab-block flex center']"
				 @tap="handleTabClick(index)" @touchend="end">
					<text v-bind:class="[active === index ? activeClass : '','tab-txt']">{{item.title}}</text>
				</view>
			</view>
		</view>
	</view>
</template>
<script>
	/**
	 * 横向滚动 tabs 组件
	 */
	import {
		mapState
	} from 'vuex'
	export default {
		data() {
			return {
			  //当前切换的tab
				active: 0,
        //开始切换的时间
				startTime:'',
        //切换结束的时间
				endTime:[]
			}
		},
		props: {
			// scrollView 动画过渡
			animation: {
				type: Boolean,
				default: true,
			},
			// swiper class
			swiperClass: {
				type: String,
				default: "swiper-tabs",
			},
			// 过渡时间
			duration: {
				type: Number,
				default: 300
			},
			// tabs 数据
			tabs: {
				type: Array,
				default: []
			},
      // tab的css显示
			tabClass: {
				type: String,
				default: ""
			},
      //当前tab的css高亮显示
			activeClass: {
				type: String,
				default: "active"
			},
      //tab的文字颜色
			tabUnderlineColor: {
				type: String,
				default: "#07c160"
			},
      //tab的背景颜色
			tabBackgroundColor: {
				type: String,
				default: "#ffffff"
			},
      //选中的高亮tab
			activeTab: {
				type: Number,
				default: 0
			},
      //是否能够滑动
			swipeable: {
				type: Boolean,
				default: true
			},
		},
		watch: {
		  //切换tab的控制
			activeTab: {
				handler(n, o) {
					this.active = n
				},
				immediate: true
			}
		},
		computed: {
			...mapState({
        //视频的播放模式
				modelName: state => state.common.model.model,
			})
		},
		methods: {
		  //swiper切换之后计算其时间
			end(e) {
				if(this.endTime.length < 2) {
					setTimeout(() => {
						this.endTime = []
					},350)
					this.endTime.push(e.timeStamp)
					if(this.endTime[1] - this.endTime[0] < 350) {
						this.$emit("doubleClick");
					}
				} else {
					this.endTime = []
					this.endTime.push(e.timeStamp)
				}
			},
      //处理单个tab的切换点击
			handleTabClick(idx) {
				const {modelName} = this
        //如果是列表模式则修改选中显示
				if (modelName === 'list') {
					this.active = idx
				}
				//调用父组件传递过来的tabClick
				this.$emit("tabClick", idx);
				try{
					let tabName = this.tabs[idx].title;
					//首页沉浸式视频tab切换事件埋点
					getApp().logTrack.track('IndexVideoModeTopTabChange',{tabName});
				}
				catch(ex){}
			},
		},
	};
</script>
<style lang="scss">
	// tab 背景颜色
	$tabs-bg-color: linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.1) 0%);
	// tab 默认字体大小
	$tabs-font-size-small:34.42rpx;
	// tab 选中字体大小
	$tabs-font-size-big: 39.85rpx;


	.rdr-tabs {

		width: 100%;

		.weui-tabs-bar__wrp {
			white-space: nowrap;


		}

		.scroll-view-tabs {}

		.tab-block {
			margin: 0 9.05rpx;
			position: relative;

			&:nth-of-type(3) {
				text {
					color: #f8e71c !important;
				}
			}

			&.active:after {
				content: '';
				display: block;
				width: 43.47rpx;
				height: 2.5px;
				position: absolute;
				left: 50%;
				margin-top: 7.24rpx;
				margin-left: -21.73rpx;
				bottom: 0px;
				background: #fff;
			}
		}

		.scroll-tabs-bar__item {
			display: inline-block;
			padding: 0 18.11rpx;
		}

		.tab-txt {
			color: #fff;
			font-size: $tabs-font-size-small;
			font-weight: 500;
			display: block;
			line-height: 44px;
			text-shadow: 0px 2rpx 3rpx #666666;

			&.active {
				font-size: $tabs-font-size-big;
				font-weight: 700;
				color: #fff;
			}
		}
	}
</style>
