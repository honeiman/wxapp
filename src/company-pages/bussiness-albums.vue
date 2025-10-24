/*
 * @Description: 	相册详情
 * @Version: 1.0.0
 * LYW
 */
<template>
  <view class="bussiness_album">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="企业相册" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <template>
      <view class="edit_pic flex right" v-if="userRoleForEnter.isAdmin" :style="{top: `calc(44px+${statusBarHeight}px)`}" >
        <template v-if="!editMode">
          <view class="mode_name" @tap="goUploadPic">
            上传图片
          </view>
          <view class="mode_name" @tap="switchEditModel(1)" v-if="albumList.length">
            精选图片
          </view>
          <view class="mode_name" @tap="switchEditModel(2)" v-if="albumList.length">
            编辑图片
          </view>
        </template>
        <template v-else>
          <view class="cancel_edit" @tap="switchEditModel(0)">取消</view>
          <view class="select_all" @tap="selectAll(selectStatus)" v-if="editMode==2"> {{selectStatus ? "全不选" : "全选"}} </view>
        </template>
      </view>
      <view class="album_list" v-if="albumList.length">
        <view class="album_box" v-for="(item,index) in albumList" :key="index">
          <template v-if="item.urlList">
            <view class="title">
              {{item.title}}
            </view>
            <view class="img_box">
              <view class="img_box_item" v-for="(child,idx) in item.urlList" :key="idx">
                <view class="radio" @tap.stop="changeRadio(index,idx)" v-if="editMode">
                  <uni-icons class="img_icon" :type="child.checked ?'checkbox-filled' :'circle'"
                    :color="child.checked ? 'rgb(7,193,96)' : '#FFF'" size="26"></uni-icons>
                </view>
                <image :src="child.url" mode="aspectFill" @tap="preView(idx,item.urlList)"></image>
              </view>
            </view>
          </template>
        </view>
      </view>
      <view class="bottom-box flex center" :class="editMode ? 'menuIn' : 'menuOut'">
        <view class="saveBtn" @tap='setAlbumFeature' v-if="editMode == 1">
          <view class="menuIcon flex center">
            <uni-icons type="star-filled" color="#034462" size="46.23rpx" style="display: block;"></uni-icons>
          </view>
          设置精选
        </view>
        <view class="shareBtn" @tap="deletePic" v-if="editMode == 2">
          <view class="menuIcon flex center">
            <uni-icons type="trash" size="46.23rpx" color="rgb(243, 0, 4)" style="display: block;"></uni-icons>
          </view>
          删除照片
        </view>
      </view>
    </template>
    <view style="height: 75vh;" v-if="!albumList.length">
      <no-data title="暂无图片"></no-data>
    </view>
  </view>
</template>

<script>
  import {
    enterprise_albumFeature_set,
    enterprise_albumFeature_get,
    enterprise_album_get,
    enterprise_album_delete
  } from '@/api/enterprise'
  import {
  	mapState
  } from 'vuex';
  export default {
    data() {
      return {
        // 相册列表
        albumList: [],
        // 精选相册列表
        albumFeatureList:[],
        // 是否为默认精选列表
        defaultFeature:true,
        // 企业id
        enterpriseId: '',
        // 图片类型
        imgTypeList: ['公司照片', '工作环境', '日常分享', '活动照片'],
        // 多选模式默认0 1:精选 2:删除
        editMode: 0,
        // 最大选择数量
        maxCount: 0,
        // 选中数量
        selectCount: 0,
        // 当前用户在企业的角色信息
        userRoleForEnter:{}
      };
    },
    computed: {
      ...mapState({
        statusBarHeight: state => state.common.systemInfo.statusBarHeight
      }),
      // 动态设置是否全选状态 切换全选/全不选
      selectStatus() {
        for(let value of this.albumList) {
          if(value.urlList.find(item => {return item.checked == false})) {
            return 0
          }
        }
        return 1
      },
      // 动态获取多选列表
      selectList() {
        if(this.editMode) {
          let tempList = []
          for(let item of this.albumList) {
            item.urlList.map(v=> {
              if(v.checked) {
                tempList.push({
                  photoAlbumId: v.albumId,
                  photoUrl:v.url
                })
              }
            })
          }
          return tempList
        }
        return []
      }
    },
    onLoad(e) {
      this.enterpriseId = e.enterpriseId
      this.userRoleForEnter = JSON.parse(e.userRoleForEnter)
      this.getAlbumList()
      this.getAlbumFeature()
    },
    methods: {
      // 前往企业相册上传
      goUploadPic() {
        uni.navigateTo({
          url:`/company-pages/bussiness-uploadPic?enterpriseId=${this.enterpriseId}`,
          events: {
            refreshAlbums:(res) => {
              // console.log(res);
              this.getAlbumList()
            }
          }
        })
      },
      getAlbumList() {
        let params = {
          albumEnterpriseId: this.enterpriseId,
          currentPage: 1,
          pageSize: 100
        }
        return enterprise_album_get(params)
        .then(res => {
          // console.log(res);
          this.albumList = this.handlerList(res)
        })
      },
      // 获取企业精选图片
      getAlbumFeature() {
        enterprise_albumFeature_get({
          albumEnterpriseId: this.enterpriseId
        })
        .then(res=> {
          this.albumFeatureList = res.albumUrlsList
          this.defaultFeature = res.isDefault
        })
      },
      // 图片数据处理
      handlerList(list) {
        let imgList = {}
        // 类型初筛，整理数据列表
        list.map(item => {
          if (!imgList[item.albumDesc]) {
            imgList[item.albumDesc] = item.albumUrl.map(childItem => {
              return {
                url: childItem,
                checked: false,
                albumId: item._id
              }
            })
          } else {
            imgList[item.albumDesc].push(...item.albumUrl.map(childItem => {
              return {
                url: childItem,
                checked: false,
                albumId: item._id
              }
            }))
          }
        })
        // 转换数据格式便于渲染
        let handlerArr = []
        for (let value of this.imgTypeList) {
          if(imgList[value] && imgList[value].length) {
            handlerArr.push({
              title: value,
              urlList: imgList[value]
            })
          }
        }
        // console.log(imgList);
        return handlerArr
      },
      // 图片预览
      preView(idx, list) {
        uni.previewImage({
          current: idx,
          urls: list.map(item => item.url),
          success: (res) => {
            // console.log(res);
          }
        })
      },
      // 切换多选模式
      switchEditModel(idx) {
        this.editMode = idx
        if (this.editMode == 1) {
          this.maxCount = 9
        } else if (this.editMode == 2) {
          // 删除模式不设上限
          this.maxCount = Infinity
        } else {
          // 清除多选内容
          this.maxCount = 0
          this.selectCount = 0
          this.selectAll(1)
        }
      },
      // 多选事件处理
      changeRadio(index, idx) {
        if (this.albumList[index].urlList[idx].checked) {
          this.albumList[index].urlList[idx].checked = !this.albumList[index].urlList[idx].checked
          this.selectCount--
          return
        } else {
          if (this.selectCount < this.maxCount) {
            this.albumList[index].urlList[idx].checked = !this.albumList[index].urlList[idx].checked
            this.selectCount++
            return
          }
        }
        return this.toast(`最多可选${this.maxCount}张`)
      },
      // 全选/全不选
      selectAll(status) {
        this.selectCount = 0
        if(!status) {
          for (let item of this.albumList) {
            item.urlList.map(v=> {
              v.checked = true
            })
            this.selectCount += item.urlList.length
          }
        }else {
          for (let item of this.albumList) {
            item.urlList.map(v=> {
              v.checked = false
            })
          }
          this.selectCount = 0
        }
      },
      // 删除相册图片
      deletePic() {
        let params = {
          albumEnterpriseId: this.enterpriseId,
          deletePhotosList: this.selectList
        }
        if(!this.selectList.length) {
          return this.toast('至少选择一张照片！')
        }
        // 检测是否包含精选照片，默认精选列表不检测defaultFeature==true
        let containFeature = false
        if(!this.defaultFeature) {
          for(let value of this.selectList) {
            if(this.albumFeatureList.find(item => {
              return item == value.photoUrl
            })) {
              containFeature = true
              break
            }
          }
        }
        uni.showModal({
          title:'提示',
          content: containFeature ? `删除的照片包含企业主页精选图片` : `确认删除${this.selectCount}张图片吗？`,
          success: (res) => {
            if(res.confirm) {
              uni.showLoading({
                mask:true,
                title:'正在删除...'
              })
              return enterprise_album_delete(params)
              .then(res1 => {
                console.log(res1);
                // 删除本地记录
                for(let i = 0; i <this.albumList.length;i++) {
                  let j = this.albumList[i].urlList.length-1
                  while(j+1) {
                    if(this.albumList[i].urlList[j].checked) {
                      this.albumList[i].urlList.splice(j,1)
                    }
                    j--
                  }
                  // 删空后整体删除
                  if(!this.albumList[i].urlList.length) {
                    this.albumList.splice(i,1)
                    i--
                  }
                }
                // 删除刷新首页精选列表
                const channel = this.getOpenerEventChannel()
                channel.emit('refreshFeature')
                // 重置精选列表
                this.albumFeatureList = []
                this.getAlbumFeature()
                // 关闭底部菜单
                this.switchEditModel(0)
              })
              .finally(()=> {
                uni.hideLoading()
              })
            }
          }
        })
      },
      // 设置精选图片
      setAlbumFeature() {
        let params = {
          albumEnterpriseId: this.enterpriseId,
          albumUrlsList: this.selectList.map(item => {
            return item.photoUrl
          })
        }
        if(!params.albumUrlsList.length) {
          return this.toast('至少选择一张照片！')
        }
        uni.showModal({
          content:`确认将${params.albumUrlsList.length}张图片设为精选吗？`,
          success: (res) => {
            console.log(res);
            if(res.confirm) {
              uni.showLoading({
                mask:true,
                title:'请稍候...'
              })
              return enterprise_albumFeature_set(params)
              .then(res => {
                // console.log(res);
                const channel = this.getOpenerEventChannel()
                channel.emit('refreshFeature')
                this.albumFeatureList = params.albumUrlsList
                this.switchEditModel(0)
              })
              .finally(() => {
                uni.hideLoading()
              })
            }
          }
        })
      }
    }
  }
</script>

<style lang="scss">
  .bussiness_album {
    min-height: 100vh;
    background-color: #F1F1F1;
  }
  .edit_pic {
    width: 100%;
    box-sizing: border-box;
    padding: 0 15.23rpx;
    margin-top: 21.73rpx;
    background-color: #F1F1F1;
    position: sticky;
    line-height: 54.34rpx;
    font-weight: bold;
    .mode_name {
      margin-right: 14.49rpx;
      color: #03203e;
    }
    .cancel_edit {
      margin-right: 14.49rpx;
    }
  }
  .album_list {
    padding-bottom: 170.69rpx;
    padding-top: 27.17rpx;
    .album_box .img_box {
      width: 100%;
      display: grid;
      grid: auto / repeat(3, 33%);
      // padding-bottom: 90.57rpx;
      overflow: hidden;
      grid-row-gap: 3px;
      grid-column-gap: 3px;
      margin-bottom: 27.17rpx;

      .img_box_item {
        width: 100%;
        height: calc(100vw*0.33);
        position: relative;

        .radio {
          position: absolute;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.4);

          .img_icon {
            position: absolute;
            top: 9.05rpx;
            right: 9.05rpx;
          }

        }
      }

      image {
        width: 100%;
        height: 100%;
      }
    }

    .album_box .title {
      font-size: 32.6rpx;
      font-weight: bold;
      margin: 0 0 15px 15px;
    }
  }

  .bottom-box {
    position: fixed;
    width: 100%;
    height: 158.69rpx;
    bottom: -158.69rpx;
    background-color: rgb(55, 58, 77);
    &.menuIn {
      bottom: 0;
      animation: bottomIn 0.25s ease-in-out;
    }
    @keyframes bottomIn {
      0% {
        bottom: -158.69rpx;
      }
      100% {
        bottom: 0;
      }
    }
    .shareBtn,
    .saveBtn {
      flex: 1;
      text-align: center;
      color: #FFF;
      font-size: 25.36rpx;

      .menuIcon {
        width: 75.15rpx;
        height: 75.15rpx;
        margin: auto;
        margin-bottom: 14.49rpx;
        background-color: #FFF;
        border-radius: 14.49rpx;
      }
    }
  }
</style>
