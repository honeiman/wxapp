/*
* @Description: 屏蔽视频设置页面
* @Version: 1.0.0
* LYW
*/
<template>
  <view>
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="视频隐私" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <view class="join">
      <view class="title"> 视频设置 </view>
      <view class="video-info" style="padding-top: 36.23rpx;">
        <view class="video-card" v-for="(item,index) in videoList" :key="index">
          <view class="gengduo" @tap="videoSet(item,index)">
            <view class="click">{{item.permType}} ></view>
          </view>
          <view class="person-info flex">
            <view class="avatar">
              <image :src="item.avatar" mode="scaleToFill" />
            </view>
            <view class="name">
              <view class="realName text-ellipsis" :class="personInfo.isEnterpriseFounder ? 'noPosition':''">
                {{item.realName || item.nickName}}</view>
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
              <video v-if="showVideo == index" :src="item.videoUrl | qiniuUrlDecrypt" objectFit="contain" autoplay controls
                auto-pause-if-navigate auto-pause-if-open-native></video>
            </view>
            <view class="desc text-ellipsis">{{item.videoDesc}}</view>
            <view class="video-bottom flex center-v between">
              <view class="position flex center-v">
                <i class="rdr rdrweizhi"></i> {{item.location}}
              </view>
            </view>
          </view>
        </view>
        <view class="moreBtn flex right" v-if="showMore.videoMore">
          更多 >
        </view>
      </view>
    </view>
    <privacy-set :privacy="permItem.showPrivacy" @handlePermSetShow="handlePermSetShow" :blackList="permItem.blackList"
     @setPerm="setPerm" :permTypeNum="permItem.permTypeNum" :objId="permItem.objId"/>
  </view>
</template>

<script>
  import {
    applet_video_setPerm,
    get_my_videoList
  } from '@/api/user'
  import {get_enterprise_videoList} from '@/api/enterprise'
  export default {
    data() {
      return {
        // 视频列表
        videoList:[],
        // 播放视频index
        showVideo:null,
        // 隐私权限映射
        permList: [
          ['1', '仅自己可见'],
          ['2', '所有雇主可见'],
          ['5', '仅认证雇主可见'],
          ['3', '仅粉丝可见'],
          ['4', '仅我关注可见'],
          ['0', '所有人可见']
        ],
        userid:'',
        params: {  // 请求接口参数
        	currentPage: 1,
        	pageSize: 6,
        	videoType: "tadezhuye",
          personid:''
        },
        enterpriseParams: {  // 请求接口参数
        	currentPage: 1,
        	pageSize: 6,
          enterpriseId:''
        },
        permItem: {
          objId:'',
          showPrivacy:false,
          blackList:[],
          permTypeNum:null
        },
        // 企业id
        enterpriseId:''
      };
    },
    onLoad(opt) {
      if(opt && opt?.userid) {
        this.userid = opt.userid
      }
      if(opt && opt.enterpriseId) {
        this.enterpriseId = opt?.enterpriseId
      }
      this.getVideoList()
    },
    methods: {
      // 获取视频列表
      getVideoList() {
        if(this.stopLoad) {
          return this.toast('没有更多了！')
        }

        if(this.enterpriseId) {
          this.enterpriseParams.enterpriseId = this.enterpriseId
          get_enterprise_videoList(this.enterpriseParams).then(res =>  {
            let privacyMap = new Map(this.permList)
            let {list} = res
            if(res.list.length) {
              list.map(item => {
                item.permType = privacyMap.get(String(item.permSet))
              })
              this.enterpriseParams.currentPage++
              this.videoList.push(...list)
            }else {
              this.stopLoad = true
            }
          })
        }else {
          let reqFlag = 'video/get_myVideoList'
          this.params.personid = this.userid
          return get_my_videoList(this.params).then((res) => {
            let privacyMap = new Map(this.permList)
            let {list} = res
            if(res.list.length) {
              list.map(item => {
                item.permType = privacyMap.get(String(item.permSet))
              })
              this.params.currentPage++
              this.videoList.push(...list)
            }else {
              this.stopLoad = true
            }
          })
        }
      },
      // 播放视频
      play(idx) {
        this.showVideo = idx
      },
      // 关闭权限设置pannel
      handlePermSetShow(e) {
        this.permItem = {
          objId: '',
          showPrivacy:false,
          blackList:[],
          permTypeNum:null
        }
      },
      // 视频权限设置
      videoSet(item,index) {
        this.permItem = {
          objId: item.videoId,
          showPrivacy:true,
          blackList:item.blackList,
          permTypeNum:item.permSet
        }
      },
      // 设置隐私
      setPerm(e) {
        let params = {
          videoId: e.objId,
          permSet: e.currentPerm.value,
          blackList: e.blackList
        }
        applet_video_setPerm(params)
        .then(res => {
          let calcBlackList = e.blackList.map(item => {
            return {text:item}
          })
          const userid = uni.getStorageSync('userid')
          let channel = this.getOpenerEventChannel()
          channel.emit('refreshVideo')
          // uni.$emit('setVideoPrivacy',{
          //   videoId:e.objId,
          //   privacyType:e.currentPerm.value,
          //   blackList:calcBlackList
          // })
          // 设置本地数据
          let setPermItem = this.videoList.filter(item => {
            return item.videoId == e.objId
          })[0]
          setPermItem.permType = e.currentPerm.name
          setPermItem.permSet = e.currentPerm.value
          setPermItem.blackList = e.blackList.map(item => {
            return {text:item}
          })
          // this.currentVideoPrivacy = e.currentPerm.value
          this.$store.commit('video/setVideoPrivacy',{
            userid:uni.getStorageSync('userid'),
            videoId:e.objId,
            privacyType:e.currentPerm.value,
            blackList:calcBlackList
          })
        },
        err => {
         //console.log(err);
        })
      },
    },
    onReachBottom() {
      this.getVideoList()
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
    border-radius: 18.11rpx;
    box-shadow: 0px 3px 8px 0px #E9E9E9;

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
    }
  }
</style>
