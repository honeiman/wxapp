/*
   * @Description: 相册详情
   * @Version: 1.0.0
   * LYW
   */
<template>
  <view>
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="相册详情" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <view class="newsList flex">
      <view class="newsList-left">
        <image :src="albumDetail.albumUserInfo.avatar" @tap="toUser" mode="aspectFill" class="newsList-left-avatar"></image>
      </view>
      <view class="newsList-right">
        <view class="newsList-right-top">
          <text class="username">{{albumDetail.albumUserInfo.realName || albumUserInfo.nickName}}</text>
          <view class="ordinary-text">
            <text>{{albumDetail.albumDesc}}</text>
          </view>
        </view>
        <view class="newsList-right-center">
          <view class="img-box">
            <view :class="calcimg" v-if="albumDetail.albumUrl.length" :style="{grid:imgListRows.grid || ''}">
              <image v-for="(one,idx) in albumDetail.albumUrl" :src="one" :key='idx' style="border-radius: 9.05rpx;"
                :mode="albumDetail.albumUrl.length == 1 ? 'widthFix' : 'aspectFill'" @tap.stop="toPreview(albumDetail.albumUrl,idx)"
                lazy-load="true" show-menu-by-longpress="true">
              </image>
            </view>
          </view>
        </view>
      </view>
    </view>
    <view class="download flex center">
      <button type="default" @tap="showPannal(1)">下载相册</button>
    </view>
    <view class="select-cover" v-show="showDownLoad" @tap.stop="showPannal(0)">
      <view class="select-pannal">
        <view class="title flex between">
          <view class="">
            请选择需要保存的图片
          </view>
          <view class="" @tap.stop="changeSelect">
            {{allSelect ? '全不选' : '全选'}}
          </view>
        </view>
        <view class="picSelect flex">
          <view class="" v-for="(item,index) in images" :key="index" style="position: relative;" @tap.stop="toSelect(index)">
            <image :src="item.url" mode="aspectFill"></image>
            <view class="select-icon" style="position: absolute;top: 10.86rpx;right: 27.17rpx;" @tap.stop="toSelect(index)">
              <uni-icons :type="item.checked ?'checkbox-filled' :'circle' " color="#FFF" size="26" ></uni-icons>
            </view>
          </view>
        </view>
        <view class="saveBtn flex center" @tap.stop="multiSelect">
          保存图片
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  import {
    EventBus
  } from '@/utils/event-bus.js';
  import {
    person_getAlbum
  } from '@/api/person/index.js'
  export default {
    data() {
      return {
        photoAlbumId:'',
        albumDetail: {},
        images: [],
        showDownLoad:false,
        allSelect:false
      };
    },
    computed: {
      calcimg() {
        switch (this.albumDetail.albumUrl?.length) {
          case 1:
            return 'imgItem'
            break
          case 2:
            return 'imgItem2'
            break
          case 3:
            return 'imgItem3'
            break
          case 4:
            return 'imgItem4'
            break
          case 5:
          case 6:
            return 'imgItem6'
            break
          default:
            return 'imgItem9'
        }
      },
      imgListRows() {
        if(!this.albumDetail.albumUrl) {
          return {}
        }
        if(this?.albumDetail.albumUrl.length > 9) {
          let rows = Math.ceil(this.albumDetail.albumUrl.length/3)
          return {
            grid: `repeat(${rows}, 177.6rpx) / repeat(3, auto)`
          }
        }
        return {}
      }
    },
    onLoad(opt) {
      if(opt) {
        this.photoAlbumId = opt.id
      }
      this.getAlbumDetail()
    },
    methods: {
      getAlbumDetail() {
        let {photoAlbumId} = this
        return person_getAlbum({photoAlbumId}).then(res => {
          this.albumDetail = res
        })
      },
      // 展示下载面板
      showPannal(stauts) {
        this.images = this.albumDetail.albumUrl.map(item => {
          return {
            checked: false,
            url:item
          }
        })
        this.showDownLoad = stauts ? true : false
      },
      // 图片预览
      toPreview(list,id) {
        uni.previewImage({
          urls:list,
          current:id
        })
      },
      async multiSelect() {
        // 先进行图片保存
        let checkedFiles = this.images.filter((file,index) => {
          return file.checked == true
        })
        if(!checkedFiles.length) {
          this.toast('请选中图片后进行下载')
          return
        }
        uni.showLoading({
          mask:true,
          title:'下载中...'
        })
        this.showDownLoad = false
        // debugger
        let tempFiles = []
        for(let item of checkedFiles) {
          let tempPath = await this.downloadImg(item.url)
          tempFiles.push(tempPath)
        }
       //console.log(tempFiles)
        // 获取临时地址后保存到本地相册
        let times = 0
        for(let path of tempFiles) {
          let result = await this.saveImg(path)
          if(result=="add") {
            times++
          }
        }
        uni.hideLoading()
        this.toast(`已成功保存${times}张图片`)
        // console.log(times)
      },
      // 下载网络图片到本地用于保存
      downloadImg(path) {
        return new Promise((resolve,reject) => {
          uni.downloadFile({
            url:path,
            success: (e) => {
              resolve(e.tempFilePath)
            },
            fail: (err) => {
             //console.log(err)
            }
          })
        })
      },
      // 保存图片
      saveImg(path) {
        return new Promise((resolve,reject) => {
          uni.saveImageToPhotosAlbum({
            filePath:path,
            success: (e) => {
              resolve('add')
            }
          })
        })
      },
      // 单选图片
      toSelect(id) {
        this.images[id].checked = !this.images[id].checked
      },
      // 全选/全不选状态切换
      changeSelect() {
        this.allSelect = !this.allSelect
        if(this.allSelect) {
          this.images.map(item => {
            item.checked = true
          })
        }else {
          this.images.map(item => {
            item.checked = false
          })
        }
      }
    }
  }
</script>

<style lang="scss">
  // 隐藏滚动条
  ::-webkit-scrollbar{
    width: 0;
    height: 0;
    color: transparent;
  }
  .select-cover {
  	z-index: 1000;
  	position: fixed;
  	left: 0;
  	right: 0;
  	top: 0;
  	height: 100vh;
  	background-color: rgba(136,136,136,0.56);
  	.select-pannal {
  		position: fixed;
  		bottom: 0;
  		width: 100vw;
  		box-sizing: border-box;
  		background-color: #FFF;
  		border-radius: 9.05rpx;
  		padding: 27.17rpx 18.11rpx 30.17rpx;
  		animation: toslider 0.3s;
  		@keyframes toslider {
  			from {
  				bottom: -905.79rpx;
  			}
  			to {
  				bottom: 0;
  			}
  		}
  		.picSelect {
        width: 100%;
        margin: 27.17rpx 0;
        overflow-x: scroll;
  			image {
          width: 217.39rpx;
          height: 217.39rpx;
          border-radius: 9.05rpx;
          flex-shrink: 0;
          margin-right: 18.11rpx;
        }
  		}
      .saveBtn {
        border-top: 1px solid #ececec;
        padding-top: 30.17rpx;
      }
  	}
  }
  .img-box {
    flex-wrap: wrap;
    .imgItem,
    .imgItem2,
    .imgItem3,
    .imgItem4,
    .imgItem6,
    .imgItem9 {
      display: grid;
      grid-gap: 8.05rpx;

      image {
        width: 100%;
        height: 100%;
      }
    }
    .imgItem {
      grid-template-columns: 2fr 1fr;
    }
    .imgItem2 {
      grid: 271.73rpx / repeat(2, auto);
    }
    .imgItem3 {
      grid: 177.6rpx / repeat(3, auto);
    }
    .imgItem4 {
      grid: repeat(2, 271.73rpx) / repeat(2, auto);
    }
    .imgItem6 {
      grid: repeat(2, 177.6rpx) / repeat(3, auto);
    }
    .imgItem9 {
      grid: repeat(3, 177.6rpx) / repeat(3, auto);
    }
  }
  .newsList {
    margin-top: 63.4rpx;
    margin-bottom: 38.94rpx;
    .newsList-left {
      width: 148.55rpx;
      .newsList-left-avatar {
        height: 95.47rpx;
        width: 95.47rpx;
        border-radius: 50%;
        margin: 0 22.1rpx 0 29.16rpx;
      }
    }
    .newsList-right {
      width: 548.91rpx;
      .newsList-right-top {
        margin-top: 9.42rpx;
        .username {
          font-size: 17px;
          font-weight: bold;
          color: #4a4a4a;
        }
        .ordinary-text {
          margin-top: 20.79rpx;
          font-size: 13px;
        }
      }
    }
    .newsList-right-center {
      margin: 25.36rpx 0 19.92rpx 0;
    }
  }
  .download button{
    background-color: $rdr-color-talents;
    color: #FFF;
    font-size: 15px;
    height: 74.34rpx;
    line-height: 74.34rpx;
  }
</style>
