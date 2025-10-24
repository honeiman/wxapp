/*
* @Description: 校友圈
* @Version: 1.0.0
* LYW
*/
<template>
  <view>
    <view>
      <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" title="校友圈" @clickLeft="goback()"
        color="#ffffff" :border="false" :status-bar="true" />
    </view>
    <view class="body">
      <view @tap="changeCover(1)">
        <image :src="albumUrl" mode="aspectFill" class="image"></image>
      </view>
      <view class="iconfont icon-xiangji" @tap.stop="toChoose"
        style="font-size: 30px; position:absolute; top: 27.17rpx; right: 25.36rpx;color: #ffffff; "></view>
      <text class="userName">{{userInfo.nickName}}</text>
      <image :src="userInfo.avatar" mode="aspectFill" class="avatar" @tap="tolive"></image>
      <view class="listType flex center-v">
        <view :class="[currentIndex == index ? 'act':'' , 'listType-detail flex center']"
          v-for="(type,index) in typeList" :key='index' @tap="changType(index)">{{type}}</view>
      </view>

      <view class="newsTips flex between" @tap="tofriends" v-if="actSummary.activityUserCount">
        <view class="newsTips-left">朋友的新动态</view>
        <view class="newsTips-right flex center-v">
          <image v-for="(item,index) in actSummary.activityUserList" v-if="index < 3" :src="item.avatar"
            mode="scaleToFill" class="newsTips-avatar"></image>
          <uni-icons type="arrowright" color="#9b9b9b" size="20"></uni-icons>
        </view>
      </view>
      <view class="notice flex center" v-if="notice.noticeCount">
        <view class="noticeCon flex center-v" @tap="toNotice">
          <image :src="notice.noticeUserList[0].avatar" mode="aspectFill">
          </image>
          <text>{{notice.noticeCount}}条新通知</text>
        </view>
      </view>
      <view class="alumnus-list" v-if="monents.length">
        <alumnus-card v-for="(item,index) in monents" :showAll="false" :key="index" :ref="`list-item-${index}`"
          :idc="index" :item="item" @delAlumnus="delAlumnus" @scaleImg="scaleImg">
        </alumnus-card>
      </view>
      <no-data v-if="!monents.length" style="position: absolute;bottom: 40%;width: 100vw;"></no-data>
    </view>
  </view>
</template>

<script>
  import {
    mapState
  } from 'vuex';
  import {
    baseURL
  } from '@/utils/const.js';
  import {
    get_friend_circle,
    get_noticeCount,
    getMyActivitySummary,
    get_cover,
    set_cover
  } from '../api/friend/index.js'
  import {
    EventBus
  } from '@/utils/event-bus.js';
  import qiniuUploader from "@/utils/qiniuUploader";
  import alumnusCard from "./components/alumnus-card.vue";
  export default {
    data() {
      return {
        albumUrl: 'https://qiniu.chinardr.net/kanban-lunbo.jpeg',
        // 分类排序
        typeList: ['最新', '最赞', '最热'],
        // 当前数据类型
        topType: 'top_new',
        // 当前类型序号
        currentIndex: 0,
        // 校友圈新通知
        notice: 0,
        // 首页新动态通知
        actSummary: 0,
        // 校友圈内容列表
        monents: [],
        // 分页参数
        currentPage: 1,
        pageSize: 10,
        userInfo: null,
        loadMore: true
      };
    },
    computed: {
      ...mapState({
        CircleUpdateMsg: (state) => state.user.CircleUpdateMsg
      })
    },
    onShow() {
      // 发布新动态后获取新列表
      let updata = uni.getStorageSync('updataAlumuns')
      if (updata) {
        this.monents = []
        this.currentPage = 1
        this.getCircleList()
        uni.removeStorageSync('updataAlumuns')
      }
      // 详情页面点赞评论后的数据同步
      if (this.CircleUpdateMsg._id) {
        this.monents.forEach((n, idm) => {
          if (this.CircleUpdateMsg._id == n._id) {
            // 详情页删除动态后首页同步
            if (this.CircleUpdateMsg.del) {
              this.monents.splice(idm, 1)
            } else {
              this.monents.splice(idm, 1, this.CircleUpdateMsg)
            }
          }
        })
        this.$store.commit('user/set_friCircleUpdate', {})
      }
      // 设置每次返回当前页面可点击头像跳转主页
      this.$store.commit('components/update_toUserFlag', true)
    },
    onLoad() {
      const {
        dispatch,
        commit
      } = this.$store
      // 临时加入token检查后期删除
      dispatch('user/checkToken').then(res => {
        this.getCover()
        this.getCircleList() // 加载校友圈列表数据
        this.getMySummary()
        this.getNoticeCount()
        this.userInfo = uni.getStorageSync('userInfo')
      })
    },
    onReachBottom() {
      if (this.loadMore) {
        this.getCircleList() // 滑动到底部加载更多
      }
    },
    onPullDownRefresh() {
      this.monents = []
      this.currentPage = 1
      this.currentIndex = 0
      this.topType = 'top_new'
      this.getMySummary()
      this.getNoticeCount()
      this.getCircleList()
      wx.stopPullDownRefresh();
    },
    created() { // 控制校友圈视频标签的渲染
      EventBus.$on('playAlumnus', e => {
        Object.keys(this.$refs).forEach(key => {
          this.$refs[key][0].showVideo ? this.$refs[key][0].showVideo = false : ''
        })
        this.$refs[`list-item-${e}`][0].showVideo = true
      })
    },
    methods: {
      //点导航栏返回按钮到我的页面
      goback(){
        uni.switchTab({
          url:'/tabBar/me/index'
        })
      },
      // 获取校友圈封面
      getCover() {
        return get_cover().then(res => {
          // console.log(res)
          this.albumUrl = res.retData.coverUrl
          // debugger
        })
      },
      //打开更换相册封面弹窗
      changeCover(type) {
        uni.showActionSheet({
          itemList: ['更换相册封面'],
          success: (res) => {
            this.toChangecover()
          },
          fail: function(res) {
            // console.log(res.errMsg);
          }
        });
      },
      //更换相册封面
      toChangecover() {
        this.initQiniu()
        uni.chooseImage({
          count: 1,
          sourceType: ['album'],
          success: (e) => {
            // console.log(e.tempFilePaths)
            this.upload(e.tempFilePaths).then(res => {
              set_cover({
                coverUrl: res[0].imageURL
              }).then(result => {
                this.albumUrl = res[0].imageURL
                this.toast('更改成功')
              })
            })
          }
        })
        // this.changeCover(0)
      },
      //初始化七牛云上传接口
      initQiniu() {
        qiniuUploader.getQiniuToken(function(uptoken) {
          var options = {
            //bucket所在区域，这里是华北区。ECN, SCN, NCN, NA, ASG，分别对应七牛云的：华东，华南，华北，北美，新加坡 5 个区域
            region: 'ECN',
            domain: 'https://qiniu.chinardr.net',
            uptoken: uptoken,
            shouldUseQiniuFileName: false
          };
          //将七牛云相关配置初始化进本sdk
          qiniuUploader.init(options);
        }, baseURL + 'applet/upload/getQiniuUploadToken')
      },

      //前端直传视频到七牛云
      async upload(event) {
        let list = await qiniuUploader.upfile(event, "friend")
        // console.log(list)
        return list
      },
      // 更改内容类型
      changType(idx) {
        this.currentIndex = idx
        if (idx == 1) {
          this.topType = "top_like"
        } else if (idx == 2) {
          this.topType = "top_hot"
        } else {
          this.topType = "top_new"
        }
        this.monents = []
        this.currentPage = 1
        this.getCircleList()
      },
      // 获取校友圈列表
      getCircleList() {
        uni.showLoading({
          mask: true,
          title: '加载中'
        })
        let {
          currentPage,
          pageSize,
          topType
        } = this
        let params = {
          currentPage,
          pageSize,
          topType
        }
        return get_friend_circle(params).then(res => {
          // console.log(res)
          if (res.length) {
            this.currentPage += 1
            this.monents.push(...res)
          } else {
            this.loadMore = false
          }
          uni.hideLoading()
        }).finally(res => {
          uni.hideLoading()
        })
      },
      // 获取校友圈通知数量
      getNoticeCount() {
        return get_noticeCount().then(res => {
          this.notice = res
          // console.log(this.notice)
        })
      },
      // 获取校友圈朋友新动态通知
      getMySummary() {
        return getMyActivitySummary().then(res => {
          this.actSummary = res
          // console.log(this.actSummary,'123' )
        })
      },
      //选择发布图片或者视频弹窗
      toChoose() {
        uni.showActionSheet({
          itemList: ['图片', '视频'],
          success: (res) => {
            // let medialist
            if (res.tapIndex === 0) {
              this.chooseMedia(0, 9)
            } else {
              this.chooseMedia(1, 1)
            }
          },
          fail: function(res) {
            // console.log(res.errMsg);
          }
        });
      },
      // 根据选择跳转选择图片或者视频
      chooseMedia(type, count) {
        let openType = type === 0 ? ['image'] : ['video']
        let mediaList = []
        let videoInfo = {}
        if (type) {
          uni.chooseVideo({
            count: count,
            compressed: false,
            sourceType: ['album', 'camera'],
            success: (e) => {
              const {
                width,
                height,
                duration,
                size
              } = e || ''
              videoInfo = {
                width,
                height,
                duration
              }
              // if(size > 1024*1024*20) {
              // 	this.compress(e.tempFilePath,(res) => {
              // 		console.log("success:"+ res)
              // 		uni.hideLoading()
              // 		mediaList.push(res.tempFilePath)
              // 		videoInfo.size = res.size
              // 		uni.navigateTo({
              // 			url: '../alumnus/release-news?media=' + mediaList + '&type=' + openType[0] + '&videoInfo='+ JSON.stringify(videoInfo)
              // 		})
              // 	},
              // 	(res) => {
              // 		console.log("fail:"+res)
              // 		uni.hideLoading()
              // 	})
              // } else if(size > 1024*1024*100) {
              // 	this.toast("最大支持100MB")
              // }
              mediaList.push(e.tempFilePath)
              uni.navigateTo({
                url: '../alumnus/release-news?media=' + mediaList + '&type=' +
                  openType[0] + '&videoInfo=' + JSON.stringify(videoInfo)
              })
            },
            fail: (e) => {
              // console.log(e)
            }
          })
        } else {
          uni.chooseImage({
            count: count,
            sourceType: ['album', 'camera'],
            success: (e) => {
              // console.log(e)
              e.tempFilePaths.forEach(n => {
                mediaList.push(n)
              })
              uni.navigateTo({
                url: '../alumnus/release-news?media=' + mediaList + '&type=' +
                  openType[0]
              })
            },
            fail: (e) => {
              console.log(e)
            }
          })
        }
      },
      async compress(url, okCallBack, errCallBack) {
        uni.showLoading({
          title: '视频压缩中...',
          mask: true
        });
        //前端压缩视频
        uni.compressVideo({
          src: url,
          quality: 'high',
          success: (e) => {
            console.log('压缩成功', e)
            okCallBack && okCallBack(e);
          },
          fail: (err) => {
            console.log('压缩失败', err);
            errCallBack && errCallBack(err);
          },
          complete: ({
            errMsg
          }) => {
            console.log('压缩结束');
            if (errMsg.indexOf('ok') > -1) {
              uni.hideLoading()
            }
          }
        })
      },
      // 前往消息通知
      toNotice() {
        this.notice = {}
        uni.navigateTo({
          url: 'notice'
        })
      },
      // 图片预览
      scaleImg(src, index) {
        // console.log('scaleImg',src,index);
        uni.previewImage({
          current: index,
          urls: src
        })
      },
      // 本地删除校友圈
      delAlumnus(idx) {
        this.monents.splice(idx, 1)
      },
      // 朋友新动态
      tofriends() {
        this.actSummary = {}
        uni.navigateTo({
          url: './friends-moment'
        })
      },

    }
  }
</script>

<style lang="scss">
  .image {
    width: 100%;
    height: 405.79rpx;
  }

  .body {
    position: relative;
    min-height: 100vh;

    .userName {
      position: absolute;
      top: 357.33rpx;
      right: 239.06rpx;
      z-index: 10;
    }

    .avatar {
      height: 153.98rpx;
      width: 153.98rpx;
      border-radius: 50%;
      position: absolute;
      top: 308.33rpx;
      right: 32.06rpx;
      z-index: 10;
    }

    .listType {
      height: 108.69rpx;
      padding-left: 32.6rpx;
      color: #034462;

      // // z-index:100;
      // 	position: sticky;
      // 	top:100rpx;
      // 	background-color: #FFF;
      .listType-detail {
        height: 43.47rpx;
        width: 110.5rpx;
        border: 3.43rpx solid #034462;
        font-size: 15px;
        font-weight: bold;
        border-radius: 28.11rpx;
        margin-right: 19.92rpx;

        &.act {
          background: #034462;
          color: #FFFFFF;
        }
      }
    }

    .newsTips {
      height: 92.39rpx;
      border-top: 1.81rpx solid #ececec;
      border-bottom: 1.81rpx solid #ececec;

      .newsTips-left {
        height: 92.39rpx;
        line-height: 92.39rpx;
        font-size: 17px;
        margin-left: 32.6rpx;
      }

      .newsTips-right {
        height: 92.39rpx;
        line-height: 92.39rpx;
        margin-right: 30.79rpx;

        .newsTips-avatar {
          height: 45.28rpx;
          width: 45.28rpx;
          border-radius: 50%;
          margin-right: 15.72rpx;
        }
      }
    }

    .notice {
      margin: 45.46rpx 0;
      width: 100%;
      flex: 1;

      .noticeCon {
        width: 43%;
        height: 88.23rpx;
        border-radius: 18.05rpx;
        background-color: #5A5A5A;

        image {
          border-radius: 50%;
          margin-left: 14.11rpx;
          width: 70.23rpx;
          height: 70.23rpx;
        }

        text {
          width: 60%;
          color: #fff;
          text-align: center;
          font-size: 16px;
          // margin-left: 36.11rpx;
        }
      }

    }
  }
</style>
