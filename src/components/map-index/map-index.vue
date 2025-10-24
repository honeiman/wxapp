<template>
  <view class="map-page">
    <map id="map" class="map" :markers="covers" :latitude="latitude" :longitude="longitude" @regionchange="regionchange"
      enable-poi @poitap="poitap" @labeltap='labeltap' controls @tap="tap" scale='16' :show-location="shows">
    </map>
    <view v-if="showbubbles" class="callouts">
      <view class="tomap">
        <view class="tomaps" @tap="toRetail">
          <image class="outicon" mode="aspectFill"
            src="https://qiniu.chinardr.net/photoalbum_632028277fd2d7e3c89b149e_202305111510440.png" />
          <view class="calltext">进入招聘地图</view>
        </view>
        <view class="reset" @tap="resetLocal">
          <image class="outicon" mode="aspectFill"
            src="https://qiniu.chinardr.net/photoalbum_632028277fd2d7e3c89b149e_202305111510443.png" />
          <view class="calltext">重设求职锚点</view>
          <view class="up-arrow"></view>
        </view>
      </view>
    </view>
    <view v-show="!search">
      <view :class="[ !set ? 'mapInput' : 'mapInputs'] " @tap='setlSearch'>
        <input type="text" placeholder="请输入位置" @input='input' v-model='inputPlaceValue' />
        <image class="search-icon" mode="aspectFill"
          src="https://qiniu.chinardr.net/photoalbum_632028277fd2d7e3c89b149e_202305111510442.png" />
      </view>
      <view class='btn-group' v-if='set === false'>
        <view class="btn-item" @tap='setJob'>
          <image src="https://qiniu.chinardr.net/photoalbum_632028277fd2d7e3c89b149e_202305061130230.png" />
          <text class="btn-text1">设为求职锚点</text>
        </view>
        <view class="btn-item">
          <image src="https://qiniu.chinardr.net/photoalbum_632028277fd2d7e3c89b149e_202305061131310.png" />
          <text class="btn-text">设为公司锚点</text>
        </view>
        <view class="btn-item">
          <image src="https://qiniu.chinardr.net/photoalbum_632028277fd2d7e3c89b149e_202305111510445.png" />
          <text class="btn-text">设为集会锚点</text>
        </view>
        <view class="btn-item">
          <image src="https://qiniu.chinardr.net/photoalbum_632028277fd2d7e3c89b149e_202305061132260.png" />
          <text class="btn-text">设为HR锚点</text>
        </view>
      </view>
      <view class='btn-groups' v-if='set === true'>
        <view :class="[ toJobs ? 'btn-items11' : 'btn-items1']" @tap='settoJob'>
          <text class="btn-texts1">求职定位</text>
        </view>
        <view class="btn-items">
          <text class="btn-texts">公司定位</text>
        </view>
        <view class="btn-items">
          <text class="btn-texts">集会定位</text>
        </view>
        <view class="btn-items">
          <text class="btn-texts">其他定位</text>
        </view>
      </view>
    </view>
    <view v-show="search">
      <view class="searchTop">
        <view @tap='cacelSearch'>
          <image class='back' mode="aspectFill"
            src="https://qiniu.chinardr.net/photoalbum_632028277fd2d7e3c89b149e_202305111510441.png" />
        </view>
        <viwe class="searchInput">
          <input type="text" placeholder="请输入位置" @input='input' v-model='inputPlaceValue' />
          <image class="search-icon" @tap='starSearch'
            src="https://qiniu.chinardr.net/photoalbum_632028277fd2d7e3c89b149e_202305111510442.png" />
        </viwe>
      </view>
      <view class="searchTip">
        <view v-for="(item, index) in tips" :key="index" class="text_box" @tap="bindSearch(item)">
          <image class="search-tips" mode="aspectFill"
            src="https://qiniu.chinardr.net/photoalbum_632028277fd2d7e3c89b149e_202305081418550.png" />
          {{ item.name }}
        </view>
        <view @tap="delsearRecord" v-if="inputPlaceValue === '' && searchReord === true" class="delete_box">
          清空历史搜索
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  import store from "@/store";
  const {
    commit,
    state
  } = store;
  import {
    mapState
  } from "vuex";
  import {
    applet_mapAncho2_createAncho,
    applet_mapAncho2_getAncho,
    getUserInfo,
    createNameAncho,
    delUserInfo,
    delAncho
  } from '@/api/map'
  export default {
    data() {
      return {
        id: 0, // 使用 marker点击事件 需要填写id
        // title: 'map',
        latitude: 0,
        longitude: 0,
        //设置求职锚点数据
        setlat: 0,
        setlong: 0,
        //是否显示泡泡
        showbubbles: false,
        city: '',
        covers: [],
        tips: [],
        set: '',
        toJob: false,
        search: false,
        toJobs: false,
        mapContext: null,
        searchReord: '',
        inputPlaceValue: '',
        geocoder: null,
        //展示位置
        shows: '',
      }
    },
    mounted() {},
    created() {
      this.mapContext = uni.createMapContext("map", this);
      this.getLocation();
      this.getSetjobe();
    },
    methods: {
      //获取求职锚点
      getSetjobe() {
        applet_mapAncho2_getAncho({
          userid: uni.getStorageSync('userid'),
          type: 1,
        }).then((res) => {
          if (res.length === 0) {
            this.set = false
          } else {
            this.set = true
          }
        })
      },
      //设置求职锚点
      setJob() {
        applet_mapAncho2_createAncho({
          userid: uni.getStorageSync('userid'),
          type: 1,
          coordinates: [this.setlong, this.setlat],
        }).then((res) => {
          this.set = true
          this.toJobs = true
          this.showbubbles = true
        })
      },
      //跳转至招聘地图页
      toRetail() {
        this.$store.commit('user/setGoJobMap', true)
      },
      //重新设置求职锚点
      resetLocal() {
        delAncho({
          userid: uni.getStorageSync('userid'),
          type: 1,
        }).then((res) => {
          if (res === true) {
            this.set = false
            this.toJob = false
            this.toJobs = false
            this.showbubbles = false
          } else {
            this.set = true
          }
        })
      },
      //搜索位置
      starSearch() {
        let that = this
        that.myAmapFun.getGeo({
          options: {
            address: that.inputPlaceValue,
            // city: '上海市'
          },
          success: (data) => {
            createNameAncho({
              userid: uni.getStorageSync('userid'),
              name: that.inputPlaceValue,
              location: data.geocodes[0].location,
            }).then((res) => {
              let locations = data.geocodes[0].location.split(",")
              let a = locations[1]
              let b = locations[0]
              this.setCovers(a, b)
              this.search = false
            })
          },
        })
      },
      //跳转至已设置求职锚点
      settoJob() {
        applet_mapAncho2_getAncho({
          userid: uni.getStorageSync('userid'),
          type: 1,
        }).then((res) => {
          if (res.length != 0) {
            this.showbubbles = false
            this.inputPlaceValue = ''
            let a = res[0].coordinates[1]
            let b = res[0].coordinates[0]
            this.setCovers(a, b)
            setTimeout(() => {
              this.toJobs = true
            }, 300)
          } else {
            wx.showToast({
              title: '获取锚点失败',
              icon: 'none'
            });
          }
        })
      },
      tap(e) {
        this.toJob = false
        this.toJobs = false
        this.showbubbles = false
        this.inputPlaceValue = ''
        this.setCovers(e.detail.latitude, e.detail.longitude)
      },
      labeltap(e) {
        if (this.toJobs === true && this.showbubbles === false) {
          this.showbubbles = true
        } else if (this.toJobs === true && this.showbubbles === true) {
          this.showbubbles = false
        } else {
          this.showbubbles = false
        }
      },
      poitap(e) {
        this.toJob = false
        this.toJobs = false
        this.showbubbles = false
        this.inputPlaceValue = ''
        this.setCovers(e.detail.latitude, e.detail.longitude)
      },
      //获取经纬度
      getLocation() {
        let that = this
        that.myAmapFun.getRegeo({
          success: (data) => {
            this.shows = true
            that.latitude = data[0].latitude;
            that.longitude = data[0].longitude;
          },
          fail: function(e) {
            //拒绝位置权限
            this.shows = false
            that.latitude = 31.231661
            that.longitude = 121.48442
            that.setCovers(that.latitude, that.longitude)
          }
        })
      },
      cacelSearch() {
        this.search = false
      },
      setlSearch() {
        this.search = true
        this.inputPlaceValue = ''
        getUserInfo({
          userid: uni.getStorageSync('userid')
        }).then((res) => {
          if (res.length != 0) {
            this.searchReord = true
            this.tips = res
          } else {
            this.searchReord = false
          }
        })
      },
      //位置联想列表
      input(e) {
        let that = this
        if (e.detail.value === "") {
          getUserInfo({
            userid: uni.getStorageSync('userid')
          }).then((res) => {
            if (res.length != 0) {
              that.searchReord = true
              that.tips = res
            } else {
              that.tips = []
            }
          })
        } else {
          that.myAmapFun.getInputtips({
            keywords: that.inputPlaceValue,
            location: `${that.longitude},${that.latitude}`,
            city: that.city,
            success: function(data) {
              that.tips = data.tips
            }
          })
        }
      },
      //选择搜索提示位置
      bindSearch(item) {
        this.toJobs = false
        createNameAncho({
          userid: uni.getStorageSync('userid'),
          name: item.name,
          location: item.location,
        }).then((res) => {
          this.inputPlaceValue = item.name
          let locations = item.location.split(",")
          let a = locations[1]
          let b = locations[0]
          this.setCovers(a, b)
          this.search = false
        })
      },
      //地图视野发生变化
      regionchange(e) {
        if (e.type === 'begin' && this.showbubbles === true) {
          this.toJobs = false
          this.showbubbles = false
        } else if (e.type === 'begin' && this.toJobs === true) {
          this.toJobs = false
        }
      },
      //设置点位
      setCovers(latitude, longitude) {
        let that = this
        let location = {
          id: 0,
          latitude: Number(latitude),
          longitude: Number(longitude),
          width: uni.upx2px(30),
          height: uni.upx2px(45),
          iconPath: 'https://qiniu.chinardr.net/photoalbum_63395c85a80aabcc125496e2_202304261632250.png',
          label: {
            content: '',
            height: 100,
            width: 100,
            borderWidth: 1, //边框宽度
            borderColor: '#FF9500', //边框颜色
            borderRadius: 50, //边框圆角
            anchorX: String(-50),
            anchorY: String(-56),
            bgColor: '#FF950020',
          }, //为标记点旁边增加标签
        }
        that.mapContext.moveToLocation({
          longitude: Number(longitude),
          latitude: Number(latitude),
        })
        that.setlat = latitude
        that.setlong = longitude
        that.covers = [location]
      },
      //删除用户搜索历史记录
      delsearRecord() {
        let that = this
        uni.showModal({
          title: '提示',
          content: '清空历史记录？',
          success: function(res) {
            if (res.confirm) {
              delUserInfo({
                userid: uni.getStorageSync('userid')
              }).then((res) => {
                if (res === true) {
                  that.tips = []
                  that.searchReord = false
                }
              })
            } else if (res.cancel) {
              console.log('用户点击取消');
            }
          }
        });
      }
    }
  }
</script>

<style lang="scss">
  .map-page {
    height: 100vh;
    width: 100vw;
    position: relative;

    .map {
      width: 100%;
      height: 100%;
      z-index: 99962;
      position: absolute;
      -webkit-overflow-scrolling: touch;
    }

    .callouts {
      z-index: 99963;
      position: absolute;
      width: 35%;
      left: 32.5%;
      display: flex;
      justify-content: center;
      align-items: center;
      bottom: 56%;

      .tomap {
        width: 280rpx;
        background-color: #33333380;
        border: 1rpx solid #E1E1E1;
        border-radius: 20rpx;

        .tomaps {
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          border-bottom: 1rpx solid #E1E1E1;

          .calltext {
            hegiht: 60rpx;
            line-height: 60rpx;
            color: #FFFFFF;
            font-size: 30rpx;
          }

          .outicon {
            width: 26rpx;
            height: 30rpx;
            margin-right: 16rpx;
          }
        }

        .reset {
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;

          .calltext {
            hegiht: 60rpx;
            line-height: 60rpx;
            color: #FFFFFF;
            font-size: 30rpx;
          }

          .outicon {
            width: 26rpx;
            height: 30rpx;
            margin-right: 16rpx;
          }
        }

        .up-arrow {
          margin-top: 78rpx;
          width: 0;
          height: 0;
          border-left: 20rpx solid transparent;
          border-right: 20rpx solid transparent;
          border-top: 20rpx solid #33333380;
          position: absolute;
        }
      }
    }

    .mapInputs {
      z-index: 99963;
      position: absolute;
      width: 90vw;
      display: flex;
      justify-content: center;
      align-items: center;
      bottom: 200rpx;
      margin-left: 5vw;
      height: 80rpx;
      line-height: 80rpx;
      background-color: #fff;
      border-radius: 60rpx;

      input {
        flex: 1;
        width: 90vw;
        justify-content: center;
        align-items: center;
        border-radius: 60rpx;
        padding: 0 20rpx;
        height: 80rpx;
        line-height: 80rpx;
        background-color: #fff;
      }

      .search-icon {
        width: 30rpx;
        height: 30rpx;
        margin-right: 20rpx;
      }
    }

    .mapInput {
      z-index: 99963;
      position: absolute;
      width: 90vw;
      display: flex;
      justify-content: center;
      align-items: center;
      bottom: 340rpx;
      margin-left: 5vw;
      height: 80rpx;
      line-height: 80rpx;
      background-color: #fff;
      border-radius: 60rpx;


      input {
        flex: 1;
        width: 90vw;
        justify-content: center;
        align-items: center;
        border-radius: 60rpx;
        padding: 0 20rpx;
        height: 80rpx;
        line-height: 80rpx;
        background-color: #fff;
      }

      .search-icon {
        width: 30rpx;
        height: 30rpx;
        margin-right: 20rpx;
      }
    }

    .btn-group {
      z-index: 99963;
      position: absolute;
      width: 90vw;
      margin-left: 5vw;
      display: flex;
      justify-content: space-between;
      bottom: 160rpx;
    }

    .btn-groups {
      z-index: 99963;
      position: absolute;
      width: 90vw;
      margin-left: 5vw;
      display: flex;
      justify-content: space-between;
      bottom: 300rpx;
    }

    .btn-items {
      width: 120rpx;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      background-color: #FFFFFF;
      padding: 16rpx;
      border: 1rpx solid #ccc;
      border-radius: 20rpx;

      .btn-texts1 {
        color: #007AFF;
        font-size: 22rpx;
        font-weight: bold;
      }

      .btn-texts {
        color: #B3B3B3;
        font-size: 22rpx;
        font-weight: bold;
      }
    }

    .btn-items1 {
      width: 120rpx;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      background-color: #FFFFFF;
      padding: 16rpx;
      border: 1px solid #007AFF;
      border-radius: 20rpx;

      .btn-texts1 {
        color: #007AFF;
        font-size: 22rpx;
        font-weight: bold;
      }
    }

    .btn-items11 {
      width: 120rpx;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      background-color: #DCEDFF;
      padding: 16rpx;
      border: 1px solid #007AFF;
      border-radius: 20rpx;

      .btn-texts1 {
        color: #007AFF;
        font-size: 22rpx;
        font-weight: bold;
      }
    }

    .btn-item {
      width: 120rpx;
      display: flex;
      flex-direction: column;
      align-items: center;
      background-color: #FFFFFF;
      padding: 16rpx;
      border: 1px solid #ccc;
      border-radius: 20rpx;

      image {
        width: 40rpx;
        height: 40rpx;
      }
    }

    .btn-text1 {
      color: #333333;
      font-size: 20rpx;
      margin-top: 20rpx;
    }

    .btn-text {
      color: #B3B3B3;
      font-size: 20rpx;
      margin-top: 20rpx;
    }

    .searchTop {
      z-index: 99963;
      position: absolute;
      width: 90vw;
      display: flex;
      justify-content: start;
      align-items: center;
      top: 180rpx;
      margin-left: 5vw;

      .back {
        width: 7vw;
        height: 7vw;
        margin-left: 2vw;
      }

      .searchInput {
        z-index: 99963;
        position: absolute;
        width: 80vw;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-left: 10vw;
        height: 80rpx;
        line-height: 80rpx;
        background-color: #fff;
        border-radius: 60rpx;


        input {
          flex: 1;
          width: 90vw;
          justify-content: center;
          align-items: center;
          border-radius: 60rpx;
          padding: 0 20rpx;
          height: 80rpx;
          line-height: 80rpx;
          background-color: #fff;
        }

        .search-icon {
          width: 30rpx;
          height: 30rpx;
          margin-right: 20rpx;
        }
      }
    }

    .searchTip {
      z-index: 99963;
      position: absolute;
      display: flex;
      width: 90vw;
      flex-direction: column;
      justify-content: center;
      align-items: start;
      background: #FFFFFF;
      top: 280rpx;
      border-radius: 40rpx;
      margin-left: 5vw;
    }

    .text_box {
      padding-left: 10rpx;
      height: 80rpx;
      white-space: nowarp;
      overflow: hidden;
      line-height: 80rpx;
      width: 88vw;
      font-weight: bolder;
      border-bottom: 1px solid #ccc;
    }

    .text_box:last-child {
      border-bottom: 0rpx;
    }

    .delete_box {
      display: flex;
      flex-direction: row;
      width: 88vw;
      line-height: 60rpx;
      height: 60rpx;
      justify-content: center;
    }

    .search-tips {
      width: 26rpx;
      height: 30rpx;
      margin: 0 16rpx;
    }
  }
</style>