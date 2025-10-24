/*
 * @Description: 	视频封面图选择
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="select-video-cover">
		<view class="cover flex center">
			<image :src="selectCoverUrl+'&imageView2/2/q/50/interlace/1'" mode="widthFix"></image>
		</view>
		<view class="cover-list">
      <movable-area class="coverBox flex" id="moveView">
        <movable-view class="select-item" id="moveItem" direction="horizontal"
          @change="moveableChange">
          <image :src="selectCoverUrl+'&imageView2/2/w/100/q/30'" mode="aspectFill" style="width: 100%;height: 100%;"></image>
        </movable-view>
        <view class="cover-item" v-for="(item,index) in coverlist" :key="index">
        	<image :src="coverSrc+item+'&imageView2/2/w/100/q/30'" mode="aspectFill"></image>
        </view>
      </movable-area>
			<view class="toast flex center">
				*前后滑动图片区域选取不同时段封面
			</view>
		</view>
		<view class="button flex between">
			<text class="cancel flex center" @tap="back">取消</text>
			<text class="confirm flex center" @tap="confirm">完成</text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 封面图列表基础地址
				coverSrc:'',
        // 封面列表盒子宽度用于设置盒子内的图片高度
        coverListWidth:0,
        selectItemWidth:0,
				// 当前选中封面地址
				selectCoverUrl:'',
				// 传入的Url
				// videoUrl:'https://qiniu.chinardr.net/0a626c9a5976d61ee1168dd5b1c12462.mp4',
				videoUrl:'https://qiniu.chinardr.net/b4fac4bbe334fb5be219c3f80b2cd1b5.mp4',
				// 封面列表 帧数组
				coverlist:[],
				// 视频时长
				duration: 124,
        currentFps:0
			};
		},
		// 获取上个页面出入的视频url以及视频时长
		onLoad(options) {
			this.videoUrl = decodeURIComponent(options.videoUrl || "");
			this.duration = options.duration || 10;
      let pro1 = this.getView('#moveView')
      let pro2 = this.getView('#moveItem')
      Promise.all([pro1,pro2])
      .then(res => {
        this.coverListWidth = parseInt(res[0])
        this.selectItemWidth = parseInt(res[1])
      })
		},
		// 创建默认展示的封面图数组以及设置默认选中
		onShow() {
			this.creatarr(this.duration)
			this.coverSrc = this.videoUrl + '?vframe/jpg/offset/'
			this.selectCoverUrl = this.coverSrc + '0'
		},
		methods: {
      async getView(idFlag) {
        // let idFlag = '#moveView'
        const query = await new Promise((resolve,reject) => {
          wx.createSelectorQuery()
            .select(idFlag) // 在 WXML 中填入的 id
            .fields({
              node: true,
              size: true
            })
            .exec(res => {
              resolve(res)
            })
        })
        // console.log(query[0].width);
        return query[0].width
      },
      moveableChange(e) {
        const resultWidth = this.coverListWidth - this.selectItemWidth
        let num = Math.round((e.detail.x / resultWidth) * this.duration)
        if(this.currentFps != num) {
          this.currentFps = num
          this.debounce(this.selectCover(this.currentFps),1000)
          // this.selectCover(this.currentFps)
         }
      },
      // 选择封面，设置选中状态
      selectCover(num) {
        this.selectCoverUrl = this.coverSrc + num
      },
			// 生成当前视频的分段截图
			creatarr(num) {
        // 视频时长过短时兼容处理
        if(num < 10) {
          this.coverlist = Array(10).fill().map((item, index) => {
            if(index > num) {
              return num
            }else {
              return index
            }
          })
        }else {
          let blockSize = parseInt(num / 9)
          this.coverlist = Array(10).fill().map((item, index) => {
            if((blockSize * (index+1)) > num) {
              return +num
            }else {
              return blockSize * index
            }
          })
        }
			},
			// 上传封面
			confirm() {
				this.backPostData({
				 	coverImage: this.selectCoverUrl
				});
			},
			// 返回选中的封面数据
			backPostData(data){
				const eventChannel = this.getOpenerEventChannel()
				eventChannel.emit('backPostData', {
					data: data
				});
				uni.navigateBack({
					delta: 1
				});
			},
		}

	}
</script>

<style lang="scss">
	::-webkit-scrollbar {display:none}
.select-video-cover {
	height: 100vh;
	margin: 0;
	padding: 0;
	position: relative;
	background-color: #222222;
	.cover {
		height: 80%;
		image {
			width: 100%;
			min-height: 434.78rpx;
		}
	}
	.cover-list {
		width: 90%;
		position: absolute;
		bottom: 190.92rpx;
		left: 5%;
		right: 5%;
		.coverBox {
			width: 100%;
      height: 99.63rpx;
      $cover-width: 10%;
			.cover-item {
        height: 100%;
        width: $cover-width;
				image {
					height: 100%;
					width: 100%;
          border-radius: 5.05rpx;
				}
			}
      &::after {
        content: '';
        width: 100%;
        height: 100%;
        position: absolute;
        background-color: rgba(0,0,0,0.3);
      }
			.select-item {
        height: 100%;
        box-sizing: border-box;
        width: 10%;
        border: 5.81rpx solid #0086B3;
        border-radius: 9.05rpx;
        z-index: 99;
        overflow: hidden;
				// image {
				// 	border: 1px solid #EE9900;
				// }
			}
		}
		.toast {
			color: #5A5A5A;
			font-size: 11px;
			margin-top: 9.05rpx;
		}
	}
	.button {
		position: absolute;
		bottom: 72.46rpx;
		width: 90%;
		left: 5%;
		right: 5%;
		.cancel,.confirm {
			border-radius: 9.05rpx;
			width: 200.34rpx;
			height: 66.17rpx;
			color: #FFFFFF;
		}
		.confirm {
			background-color: #EE9900;
		}
	}
}
</style>
