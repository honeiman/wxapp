/*
* @Description: 视频认领
* @Version: 1.0.0
* LYW
*/
<template>
  <view style="min-height: 90vh;">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="视频认领" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <view class="join">
      <!-- <view class="title">  </view> -->
      <view class="video-info" style="padding-top: 36.23rpx;">
        <view class="video-card" v-for="(item,index) in videoList" :key="index">
          <view class="gengduo" @tap="selectVidoType(item,index)">
            <view class="click">{{item.transferType['name']}} ></view>
          </view>
          <view class="person-info flex">
            <view class="avatar">
              <image :src="item.avatar" mode="scaleToFill" />
            </view>
            <view class="name">
              <view class="realName text-ellipsis" :class="personInfo.isEnterpriseFounder ? 'noPosition':''">
                {{item.realName || item.nickName}}
              </view>
              <view class="postion flex" v-if="!enterpriseId">
                <text class="text-ellipsis" v-if="item.jobTitle">{{ item.jobTitle}}</text>
                <text class="text-ellipsis" v-if="item.jobTitle && item.jobYear" style="margin: 0 10rpx">|</text>
                <text class="text-ellipsis" v-if="item.jobYear">{{ item.jobYear }}</text>
                <text class="text-ellipsis" v-if="(item.jobTitle || item.jobYear) && item.degree"
                  style="margin: 0 10rpx">|</text>
                <text class="text-ellipsis" v-if="item.degree">{{ item.degree }}</text>
                <text class="text-ellipsis" v-if="!item.jobYear && item.university" style="margin: 0 10rpx">|</text>
                <text class="text-ellipsis" v-if="!item.jobYear && item.university">{{ item.university }}</text>
              </view>
            </view>
          </view>
          <view v-if="item.videoUrl.length">
            <view class="video-box">
              <image v-if="showVideo !== index" :src="item.videoCover | qiniuUrlDecrypt" class="cover" mode="widthFix"
                @tap.stop="play(index)"></image>
              <image v-if="showVideo !== index" src="https://qiniu.chinardr.net/static/components/video/play.png"
                class="play" mode="aspectFit" @tap.stop="play(index)"></image>
              <video v-if="showVideo == index" :src="item.videoUrl | qiniuUrlDecrypt" objectFit="contain" autoplay
                controls auto-pause-if-navigate auto-pause-if-open-native></video>
            </view>
            <view class="desc text-ellipsis">{{item.videoDesc}}</view>
            <view class="video-bottom flex center-v between">
              <view class="position flex center-v">
                <i class="rdr rdrweizhi"></i> {{item.location}}
              </view>
              <view class="subBtn flex center-v">
                <button type="default" @tap.stop="delVideo(item,index)">放弃</button>
                <button type="default" @tap.stop="tansferVideo(item,index)">认领</button>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
    <no-data title="暂无待认领视频" v-if="!videoList.length" style="position: absolute;top: 40%;width: 100%;"></no-data>
  </view>
</template>

<script>
  import {
    applet_video_setPerm,
    get_my_videoList
  } from '@/api/user'
  import {
    applet_video_delete
  } from '@/api/video'
  import {
    get_enterprise_videoList,
    enterprise_getTransferVideoList,
    enterprise_transferVideo
  } from '@/api/enterprise'
  export default {
    data() {
      return {
        // 视频列表
        videoList: [],
        // 播放视频index
        showVideo: null,
        // 待转移视频类型列表
        videoTypeList: [{
            name: '雇主简介视频',
            id: '5fbf82ab06399a225d37ea43'
          },
          {
            name: '雇主原创作品视频',
            id: '5fbf82ab06399a225d37ea44'
          },
          {
            name: '雇主转发非原创视频',
            id: '617906f8d00f00001c002047'
          },
          {
            name: '雇主招聘视频',
            id: '60079631281159267dc2e88b'
          }
        ],
        // 弹窗类型列表
        actionSheetList:[
          '雇主简介视频',
          '雇主原创作品视频',
          '雇主转发非原创视频',
          '雇主招聘视频'
        ],
        userid: '',
        params: { // 请求接口参数
          currentPage: 1,
          pageSize: 10,
          accountUserId: ''
        }
      };
    },
    onLoad(opt) {
      if (opt && opt?.userid) {
        this.userid = opt.userid
      }
      this.getVideoList()
    },
    methods: {
      // 获取视频列表
      getVideoList() {
        if (this.stopLoad) {
          return this.toast('没有更多了！')
        }

        this.params.accountUserId = uni.getStorageSync('userid')
        enterprise_getTransferVideoList(this.params).then(res => {
          let {
            list
          } = res
          if (res.list.length) {
            // 设置默认类型
            list.map(item => {
              item.transferType = this.videoTypeList[0]
            })
            this.params.currentPage++
            this.videoList.push(...list)
          } else {
            this.stopLoad = true
          }
        })
        .catch(err => {
          this.toast('获取列表失败，请返回重试!')
        })
      },
      // 播放视频
      play(idx) {
        this.showVideo = idx
      },
      // 选择转移视频类型
      selectVidoType(item,index) {
        uni.showActionSheet({
          itemList: this.actionSheetList,
          success: (res) => {
            // console.log(res.tapIndex);
            item.transferType = this.videoTypeList[res.tapIndex]
          },
          fail: (err) => {
            console.log(err);
          }
        })
      },
      // 转移视频
      tansferVideo(item,index) {
        let params = {
          accountUserId:uni.getStorageSync('userid'),
          videoId:item.videoId,
          videoType:item.transferType['id']
        }
        // console.log(params);
        // this.videoList.splice(index,1)
        // if(!this.videoList.length) {
        //   // 全部删除后尝试请求下一页
        //   this.getVideoList()
        // }
        enterprise_transferVideo(params)
        .then(res => {
          this.toast('操作成功！')
          // 本地删除
          this.videoList.splice(index,1)
          if(!this.videoList.length) {
            // 全部删除后尝试请求下一页
            this.getVideoList()
          }
        })
        .catch(err => {
          this.toast('转移失败，请重试！')
        })
      },
      // 删除/放弃视频
      delVideo(item,index) {
        const params = {
          videoId:item.videoId
        }
        // this.videoList.splice(index,1)
        applet_video_delete(params)
        .then(res => {
          this.toast('操作成功！')
          // 本地删除
          this.videoList.splice(index,1)
          if(!this.videoList.length) {
            // 全部删除后尝试请求下一页
            this.getVideoList()
          }
        })
        .catch(err => {
          this.toast('移除失败，请重试！')
        })
      }
    },
    onReachBottom() {
      if(!this.stopLoad) {
        this.getVideoList()
      }
    }
  }
</script>

<style lang="scss">
  .join {
    padding: 0 28.98rpx 36.23rpx;
    position: relative;
    background-color: #FFF;
    width: 95%;
    margin: auto;
    margin-top: 36.23rpx;
    box-sizing: border-box;

    .title {
      line-height: 45.28rpx;
      font-size: 18px;
      font-weight: 600;
      padding: 41.66rpx 0 18.11rpx;
      border-bottom: 1.81rpx solid #efefef;
    }

    .video-card {
      padding: 0 30rpx;
      padding-top: 26rpx;
      margin-bottom: 26rpx;
      padding-bottom: 26rpx;
      background: #FFFFFF;
      box-shadow: 0px 0px 4px 0px #E9E9E9;
      border-radius: 18.11rpx;
      // overflow: hidden;
      position: relative;

      .video-top {
        position: absolute;
        top: -1.7rpx;
        left: 0;

        .top-icon {
          color: #034462;
        }
      }

      .gengduo {
        font-size: 13px;
        position: absolute;
        // top: 0rpx;
        right: 34rpx;
        z-index: 100;
      }

      .person-info {
        position: relative;

        .avatar {
          width: 68.84rpx;
          height: 68.84rpx;
          border-radius: 50%;
          background-color: #CCCCCC;
          font-size: 22px;
          margin-right: 27.17rpx;
          overflow: hidden;

          image {
            width: 100%;
            height: 100%;
          }
        }

        .name {
          width: 362.31rpx;
          height: 100%;

          .realName {
            font-size: 14px;
            color: #000;
            font-weight: bold;
            line-height: 32.6rpx;
            height: 32.6rpx;
            margin-bottom: 9.05rpx;

            &.noPosition {
              line-height: 65.2rpx;
              height: 65.2rpx;
            }
          }
        }

        .postion {
          font-size: 12px;
          color: #5a5a5a;
          font-weight: bold;
          height: 32.6rpx;
          line-height: 32.6rpx;
        }
      }

      .video-box {
        margin-top: 27.17rpx;
        border-top-left-radius: 5px;
        border-top-right-radius: 5px;
        position: relative;
        overflow: hidden;
        height: 80%;
        background-color: #fff;

        video {
          width: 100%;
          height: 362.31rpx;
        }

        .cover {
          margin: auto;
          display: block;
          // height: 100%;
          width: 100%;
        }

        .play {
          width: 110rpx;
          height: 110rpx;
          position: absolute;
          left: 50%;
          top: 50%;
          margin-left: -55rpx;
          margin-top: -55rpx;
        }
      }

      .desc {
        margin-top: 14rpx;
        font-size: 13px;
        line-height: 34.42rpx;
        color: #5a5a5a;
        width: 100%;
      }

      .position {
        color: #8a8a8a;
        font-size: 13px;
        margin-top: 27.17rpx;

        .rdrweizhi {
          font-size: 18px !important;
        }
      }

      .subBtn {
        button:nth-child(1) {
          margin-right: 27.17rpx;
          background-color: #d24630;
        }

        button {
          width: 150.69rpx;
          height: 54.34rpx;
          line-height: 54.34rpx;
          font-size: 14px;
          border-radius: 27.17rpx;
          background-color: #034462;
          color: #FFF;
        }
      }
    }
  }
</style>
