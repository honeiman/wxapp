/*
* @Description: 相册列表
* @Version: 1.0.0
* LYW
*/
<template>
  <view>
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" :leftText="isMyGallery ? '个人相册':'Ta的相册'" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <view class="pageCon">
      <view class="upload flex right center-v" @tap="toUpload" v-if="isMyGallery">
        <bg-view>
          <view class="text flex center">
            <uni-icons type="upload" color="#FFF" size="15"></uni-icons>
            上传照片
          </view>
        </bg-view>
      </view>
      <uni-collapse v-if="albumList.length">
        <uni-collapse-item :show-animation="true" :title="item.date" v-for="(item,index) in albumList"
         :open="index == 0" :key='index'>
          <view class="grallery-item flex" v-for="(childItem,cIndex) in item.list" :data-index="index" :key='childItem._id'
            :data-cindex="cIndex" :data-item="childItem" @longpress.stop="showMenu" @tap="todetail(childItem._id)" v-show="!childItem.noPerm">
            <view class="picture">
              <image :src="childItem.albumCover" mode="aspectFill"></image>
              <text class="tag flex center">共{{childItem.albumUrl.length}}张</text>
            </view>
            <view class="desc">
              {{childItem.albumDesc}}
            </view>
          </view>
        </uni-collapse-item>
      </uni-collapse>
      <view class="flex center" style="height: 80vh;" v-if="!albumList.length">
        <no-data></no-data>
      </view>
    </view>
  </view>
</template>

<script>
  import {
    person_getMyAlbumList,
    person_deleteAlbum,
    person_getPersonAlbumList
  } from '@/api/person/index.js'
  import uniCollapse from '../components/uni-collapse/uni-collapse.vue'
  import uniCollapseItem from '../components/uni-collapse-item/uni-collapse-item.vue'
  export default {
    data() {
      return {
        params: {
          currentPage: 1,
          pageSize: 100
        },
        albumList: [],
        isMyGallery:true,
        personid:''
      };
    },
    components: {
      uniCollapse,
      uniCollapseItem
    },
    onLoad(e) {
      if(e.personid) {
        this.isMyGallery = false
        this.personid = e.personid
        this.getPersonAlbumList()
      }else {
        this.getMyAlbumList()
      }
    },
    methods: {
      // 获取我的相册列表
      getMyAlbumList() {
        return person_getMyAlbumList(this.params).then(res => {
          this.albumList = this.handleList(res)
        })
      },
      // 获取ta的相册列表
      getPersonAlbumList() {
        this.params.personid = this.personid
        return person_getPersonAlbumList(this.params).then(res => {
          this.albumList = this.handleList(res)
        })
      },
      // 把请求数据格式化成需要的数据格式
      handleList(list) {
        let toastList = list
        let resultList = []
        for (var i = 0; i < toastList.length; i++) {
          if (toastList[i].checked == true) {
            continue
          }
          let obj = {
            date: toastList[i].albumDay,
            list: [toastList[i]]
          }
          for (var j = i + 1; j < toastList.length; j++) {
            if (toastList[i].albumDay == toastList[j].albumDay && !toastList[i].checked) {
              obj.list.push(toastList.slice(j, j + 1)[0])
              toastList[j].checked = true
            }
          }
          resultList.push(obj)
        }
       //console.log(resultList)
        return resultList
      },
      // 相册上传
      toUpload() {
        uni.navigateTo({
          url: './pictureUpload',
          events: {
            postRefresh: (res) => {
              // console.log()
              if(res.data) {
                // 编辑后刷新数据
                this.albumList =[]
                this.getMyAlbumList()
              }
            }
          }
        })
      },
      // 编辑，删除操作
      showMenu(e) {
        if(!this.isMyGallery) {
          return
        }
        let {
          index,
          cindex,
          item
        } = e.currentTarget.dataset
        let photoAlbumId = this.albumList[index].list[cindex]._id
        uni.showActionSheet({
          itemList: ['编辑', '删除'],
          success: (res) => {
            if (res.tapIndex) {
              uni.showModal({
                title: '是否删除该相册',
                success: (modalRes) => {
                  if (modalRes.confirm) {
                    person_deleteAlbum({
                      photoAlbumId
                    }).then(delres => {
                      // console.log(delres)
                      this.albumList[index].list.splice(cindex, 1)
                      if (!this.albumList[index].list.length) {
                        this.albumList.splice(index, 1)
                      }
                    })
                  } else if (modalRes.cancel) {
                   //console.log('用户点击取消');
                  }
                }
              })
            } else {
              this.$store.commit('common/setAlbumDetail',item)
              uni.navigateTo({
                url: `./pictureUpload?photoAlbumId=${photoAlbumId}&type=edit`,
                events: {
                  postRefresh: (res) => {
                    // console.log()
                    if(res.data) {
                      // 上传后后刷新数据
                      this.albumList =[]
                      this.getMyAlbumList()
                    }
                  }
                }
              })
            }
          }
        })
      },
      // 前往相册详情
      todetail(id) {
        uni.navigateTo({
          url: 'gallery-detail?id=' + id
        })
      }
    }
  }
</script>

<style lang="scss">
  .pageCon {
    background-color: #F5F5F5;
    min-height: 100vh;
    box-sizing: border-box;
    padding: 18.11rpx 36.23rpx;

    .upload {
      width: 100%;
      margin-bottom: 18.11rpx;

      .text {
        font-size: 13px;
        // background-color: #FFF;
        width: 146.73rpx;
        height: 48.91rpx;
        border-radius: 32.6rpx;
      }
    }

    .grallery-item {
      padding: 9.05rpx;
      box-sizing: border-box;

      .picture {
        margin-right: 17px;
        position: relative;

        .tag {
          position: absolute;
          bottom: 18.05rpx;
          right: 9.05rpx;
          width: 65.21rpx;
          height: 28.98rpx;
          color: #FFF;
          font-size: 8px;
          border-radius: 14.49rpx;
          background-color: rgba(0, 0, 0, 0.5);
        }
      }

      .picture image {
        width: 206.52rpx;
        height: 206.52rpx;
        border-radius: 5px;
      }

      .desc {
        font-size: 12px;
        max-height: 200.52rpx;
        overflow: hidden;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        line-height: 42rpx;
        text-overflow: ellipsis;
        line-clamp: 5;
        -webkit-line-clamp: 5;
      }
    }
  }
</style>
