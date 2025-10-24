/*
  * @Description: 留言板贴子列表ui备用
  * @Version: 1.0.0
  * LYW
  */
<template>
	<view>
		<view>
			<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="留言板"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		</view>
		<view class="megboard">
			<view class="title flex between">
				<view class="listType flex center-v between">
					<view :class="[currentIndex == index ? 'act':'' , 'listType-detail flex center']"
						v-for="(type,index) in typeList" :key='index' @tap="changType(index)">{{type}}</view>
				</view>
				<view class="boarddata flex center-v between">
					<text>留言:</text>
					<i class='iconfont icon-xindong-dianjiqian' style="font-size: 18px;"></i> 200
					<uni-icons type="eye" color='#979797' size="18"></uni-icons> 2000
				</view>
			</view>
			<movable-area class="meglist">
				<movable-view class="meg-item flex" v-for="(item,index) in megList" :key='index'
					:x="showDelId === index ? movex +'rpx' :'0'" friction="3" damping="100" direction="horizontal" 
					:data-itemId="index"  inertia @tap="toDetail"
					@change="onchange" @touchend="touchE" @touchstart="touchS" @touchmove="touchM">
					<view class="item-con flex">
						<view class="Avatar">
							<image :src="item.face" mode="aspectFill"></image>
						</view>
						<view class="content">
							<view class="itemTitle flex center-v">
								<text :class="[item.type == 1 ? 'type1' : 'type2','typeFlag flex center']"
									v-if="item.type !==0">
									{{item.type == 1 ? '话题' : '讨论'}}
								</text>
								<view class="desc text-ellipsis">
									{{item.desc}}
								</view>
							</view>
							<view class="cl-box flex">
								<view class="tool flex">
									<view class="name flex">
										<i class='iconfont icon-xindong-dianjiqian' style="font-size: 18px;"></i>
										<text>{{item.name}}</text>
									</view>
									<view class="talk flex">
										<i class='iconfont icon-xindong-dianjiqian' style="font-size: 18px;"></i>
										<text>{{item.likeCount}}</text>
									</view>
									<view class="collection flex">
										<i class='iconfont icon-pinglun-dianjiqian-big-copy' style="font-size: 18px;"></i>
										<text>{{item.talkCount}}</text>
									</view>
								</view>
							</view>
						</view>
						<view class="right-box">
							<image :src="item.face" mode="aspectFill"></image>
						</view>
					</view>
					<view class="itemTool flex">
						<view class="toolItem flex center" @tap.stop="top(index)" style="height: 100%; background-color: #37A2EB;">
							<!-- <i class="iconfont icon-zhiding12" style="color: #fff;font-size: 30px;"></i> -->
							置顶
						</view>
						<view class="toolItem flex center" @tap.stop="zf(index)" style="height: 100%; background-color: #CF9435;">
							转发
							<!-- <i class="iconfont icon-zhuanfa-dianjiqian" style="color: #fff;font-size: 30px;"></i> -->
						</view>
						<view class="toolItem flex center" @tap.stop="del(index)"
						 style="height: 100%; background-color: #C44530;">
							<!-- <i class="iconfont icon-shanchushipin" style="color: #fff; font-size: 30px;"></i> -->
							删除
						</view>
					</view>
				</movable-view>
			</movable-area>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				typeList: ['最新', '最赞', '最热'], // 类型数据
				currentIndex: 0,  // 当前类型下标 默认0
				showDelId: null,  // 展示的删除的item下标
				movex: 0, // 设置标签侧滑水平偏移量
				isleft:null,
				startX: null,
				// 模拟数据
				megList: [{
						name: '小李',
						face: 'https://qiniu.chinardr.net/257d2f1b654869cffbd95e4576cb677c.jpg',
						desc: '主题描述，与更多人分享你的经验吧!',
						date: '06-01 18:30',
						likeCount: 0,
						isLiked: false,
						talkCount: 5,
						type: 0
					},
					{
						name: '小王',
						face: 'https://qiniu.chinardr.net/257d2f1b654869cffbd95e4576cb677c.jpg',
						desc: '主题描述，与更多人分享你的经验吧!',
						date: '06-01 18:30',
						likeCount: 0,
						isLiked: false,
						talkCount: 5,
						type: 1
					},
					{
						name: '小郑',
						face: 'https://qiniu.chinardr.net/257d2f1b654869cffbd95e4576cb677c.jpg',
						desc: '主题描述，与更多人分享你的经验吧!',
						date: '06-01 18:30',
						likeCount: 0,
						isLiked: false,
						talkCount: 5,
						type: 0
					},
					{
						name: '小郑',
						face: 'https://qiniu.chinardr.net/257d2f1b654869cffbd95e4576cb677c.jpg',
						desc: '主题描述，与更多人分享你的经验吧!',
						date: '06-01 18:30',
						likeCount: 0,
						isLiked: false,
						talkCount: 5,
						type: 0
					}
				],
			};
		},
		computed: {
			
		},
		onPageScroll() {
			// 页面滚动时复位
			// console.log('scoll')
			this.showDelId = -1
			this.movex = 0
		},
		methods: {
			toDetail() {
				uni.navigateTo({
					url:'./boardItem'
				})
			},
			// 更改当前内容类型
			changType(idx) {
				this.currentIndex = idx
				const newTypeList = this.imglist.filter((item, index) => {
					return index === 1
				})
				// console.log(newsList)
			},
			touchS(e) {
				// console.log("start",e)
				this.startX = e.touches[0].clientX
			},
			touchM(e) {
				// console.log("move",e)
				let disX = e.touches[0].clientX - this.startX
				this.isleft = disX > 0 ? true : false
			},
			touchE(e) {
				if (e.changedTouches.length == 1) {
					let endX = e.changedTouches[0].clientX - this.startX
					if (endX < -280 * 0.25) {
						this.setMove(-500,'来自end')
					}else {
						if (this.movex == 0 && endX < -280 * 0.1) {
							this.setMove(-500,'来自end')
						}else {
							this.setMove(0,'来自end')
						}
					}
				}
			},
			// 侧滑 滑动时触发
			onchange(e) {
				// let slide = e.detail
				if (this.showDelId !== e.currentTarget.dataset.itemid) {
					this.setMove(0,'')
					this.showDelId = -1
				}
				this.showDelId = e.currentTarget.dataset.itemid
			},
			// 设置侧滑偏移量
			setMove(x,source) {
				this.movex = x
			},
			// 置顶内容
			top(id) {
				const data = this.megList[id]
				this.megList.splice(id,1)
				this.megList = [data,...this.megList]
				this.setMove(0,'来自top')
			},
			// 删除内容
			del(id) {
				// this.showDelId = -1
				uni.showModal({
					title:'',
					content:'删除此条留言？',
					confirmColor:'#B6282C',
					confirmText:'删除',
					success: (res) => {
						if(res.confirm) {
							this.megList.splice(id,1)
							this.setMove(0,'来自del')
						} else if(res.cancel) {
							// 做点啥
						}
					}
				})
				
			}
		}
	}
</script>

<style lang="scss">
	.megboard {
		min-height: 90vh;
		padding: 0 30.79rpx 80.15rpx;
		// margin-bottom: 181.15rpx;
		.title {
			width: 100%;
			height: 108.69rpx;
			border-bottom: 1px solid #F8F8F8;

			.listType {
				height: 108.69rpx;
				color: #034462;
				position: sticky;
				top: 260.15rpx;
				background-color: #FFF;

				.listType-detail {
					height: 43.47rpx;
					width: 110.5rpx;
					border: 3.43rpx solid #034462;
					font-size: 15px;
					font-weight: bold;
					border-radius: 28.11rpx;
					margin-right: 12.92rpx;

					&.act {
						background: #034462;
						color: #FFFFFF;
					}
				}
			}

			.boarddata {
				min-width: 281.15rpx;
				font-size: 14px;
				color: #979697;
			}

		}

		.meglist {
			padding: 18.11rpx 26.15rpx 0 0;
			height: auto;
			width: 100%;
			overflow: hidden;
			.meg-item {
				width: 150%;
				height: 170.28rpx;
				padding-top: 23.55rpx;
				position: relative;
				border-bottom: 1px solid #F8F8F8;
				.item-con {
					width: 66%;
					.Avatar {
						margin-right: 23.55rpx;
						image {
							width: 97.82rpx;
							height: 97.82rpx;
							border-radius: 50%;
						}
					}
					
					.content {
						.itemTitle {
							width: 457.55rpx;
							height: 52.53rpx;
							margin: 15.42rpx 0 28.42rpx;
						}
					
						.typeFlag {
							font-size: 12px;
							border-radius: 36.23rpx;
							width: 112.21rpx;
							height: 32.6rpx;
							margin-right: 9.05rpx;
					
							&.type1 {
								border: 1.81rpx solid #C25A59;
								color: #C25A59;
							}
					
							&.type2 {
								border: 1.81rpx solid #80AEDB;
								color: #80AEDB;
							}
						}
					
						.desc {
							font-size: 17px;
						}
					
						.cl-box {
					
							.name,
							.talk,
							.collection {
								font-size: 14px;
								color: #CECFCF;
								line-height: 36.23rpx;
							}
					
							.name,
							.talk,
							.collection {
								i {
									margin-right: 9.05rpx;
								}
							}
					
							.talk {
								margin: 0 65.21rpx 0 54.34rpx;
							}
						}
					}
					
					.right-box {
						padding-top: 19.23rpx;
					
						image {
							width: 108.01rpx;
							height: 108.01rpx;
							border-radius: 9.3rpx;
						}
					}
				}
				

				.itemTool {
					height: 90%;
					width: 30%;
					position: absolute;
					right: -30rpx;
					bottom: 0;
					.toolItem {
						flex: 1;
						color: #FFFFFF;
						// width: 110.39rpx;
					}
				}
			}
		}
	}
</style>
