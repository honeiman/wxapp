<!-- 陈步升 2020年11月23日 选择地区页面 -->
/*
* @Description: 	地点选择页面
* @Version: 1.0.0
* 李松阳
*/
<template>
	<view class="place-page">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="选择城市"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="place-list flex" :style="{height:`calc(100vh - 40px - ${statusBarHeight}px);`}">
			<scroll-view class="flex-1 left flex center-v" :style="{height:single ? '' :'93%'}" scroll-y>
				<skeleton avatar="" :row="18" title animate :loading="loading">
					<view v-for="(item, idx) in list" :key="idx" :class="[activeIdx === idx ? 'active' : '', 'card']" @tap="tapPlace(item, idx)">
						<text v-if="activeIdx !== idx">{{ item.name }}</text>
						<color-view v-else>{{ item.name }}</color-view>
					</view>
				</skeleton>
			</scroll-view>
			<scroll-view class="flex-2 right" scroll-y>
				<view class="list">
					<view class="card">
						<view class="card-list">
							<skeleton avatar="" :row="18" title animate :loading="loading">
								<link-view class="tag text-ellipsis" v-for="(item, idx) in list[activeIdx].c" :key="idx" @tap="checkTag(item, idx)"
								 :click="item.check ? true :false">{{ item.name }}</link-view>
							</skeleton>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>
		<view class="check-list flex center-v" v-if="!single">
			<view class=" checked-box">
				<scroll-view scroll-x="true" class="checked-list">
					<view class="checked-card" v-for="(item,idx) in checkList" :key="idx" @tap="clear(item,idx)">
						<text>{{item.name}}</text>
						<icon type="clear" size="12" color="#e9e9e9" />
					</view>
				</scroll-view>
			</view>
			<view class="btn-group" v-if="!loading">
				<view class="btn-box">
					<bg-view>
						<button @tap="confirm">保存</button>
					</bg-view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mapState
	} from "vuex";
	export default {
		data() {
			return {
				list: [],
				children: [],
				// 行业
				activeIdx: 0,
				// 上个页面传过来的值
				params: {
					backUrl: "",
				},
				loading:true,//加载显示控制
				single:true,//单选或多选控制
				checkList:[]//已选择的地点列表
			};
		},
		components:{
			//skeleton
		},
		computed: {
			...mapState({
				placeList: state => state.common.placeList,//地点列表
				statusBarHeight(state) {//页面顶部高度
					return state.common.systemInfo.statusBarHeight || 0;
				},
			}),
		},
		watch: {
			placeList: {//地点列表的改变回调，一般只在页面加载请求后执行
				handler(n, o) {
					if (n.length) {
						this.list = n;
						this.children = n[0].c


						// 页面选择数据回显
						let place = uni.getStorageSync('place')
						const data = place ? JSON.parse(place) : ''
						if (place && data) {
						  //遍历数据列表如果有值等于已选中地点，则使其check属性为true
							this.list.forEach((item, idx) => {
								item.c.forEach(c => {
									if (c.id === data.id) {
										c.check = true
									}
								})
							})
							this.$forceUpdate()
							uni.removeStorageSync('place')
						}
					}
				},
				immediate: true,
			}
		},
		methods: {
			// 地点类别的点击选中
			tapPlace(item, idx) {
				//console.log(item);
				this.children = item.c;
				this.activeIdx = idx;
			},
      //地点标签的点击选中
			checkTag(item, i) {
				const {
					activeIdx,
					list,
					single
				} = this
        //如果是单选，则触发确认和返回的回调
				if (single) {
					this.backPlaceData(item)
					return false
				}
				//如果是多选则增加到已选择的列表数据中，且符合选中列表的长度要求
				if(this.checkList.length ==  3 && !item.check) {
					this.toast('最多可选3个')
				} else if(item.check) {
					item.check = false
          //遍历选中列表，取消该已选中数据的选中状态
					this.checkList.forEach((n,i) => {
					  //判断是否相等
						if(item.name == n.name) {
							this.checkList.splice(i,1)
							item.check = false
						}
					})
				}else {
					item.check = true
					this.checkList.push(item)
				}

			},
      //选中地点的确认回调函数
			backPlaceData(data){
				const eventChannel = this.getOpenerEventChannel()
				eventChannel.emit('postPlaceData', {
					data: data
				});
				uni.navigateBack({
					delta: 1
				});
				uni.removeStorageSync('checkPostsList')
			},
			// 确认的点击事件
			confirm() {
				const {
					checkList
				} = this
				const len = checkList.length;
        // 如果一个没选则无法保存
				if (!len) {
					this.toast('最少选择一个');
					return false;
				}
				this.backPlaceData(checkList)
			},
			// 删除选中
			clear(item,idx) {
				this.checkList.splice(idx,1)
				item.check = false
				this.$forceUpdate()
			}

		},
    //请求地点数据列表
		onShow() {
			this.$store.dispatch('common/get_place_list', (list) => {
				if (!list.length) {
					this.loading = true;
				}
			}).finally(() => this.loading = false)
		},
		created() {},
    //加载时获取页面间传递的数据
		onLoad(params) {
			//console.log("params", params);
			this.params = params;
			this.single = params.multi ? false : true;
		}
	};
</script>
<style lang='scss'>
	.place-page {
		height: 100vh;

		.check-list {
			height: 54.34rpx;
		}
		.place-list {
			width: 100vw;

			.left,
			.right {
				height: 100%;
			}

			.left {
				box-sizing: border-box;
				border-right: 1px solid #ececec;
				width: 30vw;

				.card {
					font-size: 12px;

					&.active {
						color: red;
					}
				}

				& .card {

					font-size: 12px;
					line-height: 72.46rpx;
					margin-left: 27.17rpx;

					text,
					.color-view {
						font-size: 12px;
					}
				}
			}


			.right {
				padding-left: 18.11rpx;

				.card-list {
					margin-top: 36.23rpx;

					.tag {
						background: #ececec;
						width: 217.39rpx;
						display: inline-block;
						margin-bottom: 18.11rpx;
						text-align: center;
						border-radius: 5.43rpx;
						overflow: hidden;

						view {
							font-size: 12px;
							line-height: 30px;
							height: 30px;
						}

						&:nth-of-type(even) {
							margin-left: 18.11rpx;
						}
					}
				}
			}
		}

		.checked-box {
			white-space: nowrap;
		}

		.checked-list {
			height: 30px;

			.checked-card {
				display: inline-block;
				height: 30px;
				margin-right: 18.11rpx;
				padding: 0 9.05rpx;
				border-radius: 27.17rpx;
				font-size: 13px;
				line-height: 30px;

				text {
					height: 30px;
					line-height: 30px;
					display: inline-block;

				}
			}
		}

		.check-list {
			background: #fff;
			height: 50px;
			box-sizing: border-box;
			position: fixed;
			left: 0;
			right: 0;
			bottom: 0;
			padding: 18.11rpx 27.17rpx;
			border-top: 1px solid #F1F1F1;

			.checked-box {
				width: 80vw;
			}

			.btn-group {
				width: 20vw;
			}

			.btn-box {
				height: 30px;
				border-radius: 5.43rpx;
				overflow: hidden;

				button {
					font-size: 14px;
					line-height: 30px;
				}
			}
		}
	}
</style>
