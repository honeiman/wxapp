<template>
  <view class="live">
    <view>
      <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="直播列表" @clickLeft="back()"
        color="#ffffff" :border="false" :status-bar="true" />
    </view>
    <view class="liveType flex">
      <view class="type-item flex center" :class="currentType == index ? 'select-item':''"
        v-for="(item,index) in typeList" :key="item.id" @tap="changeType(index,item.id)">
        {{item.name}}
      </view>
    </view>
    <view class="room-list" v-if="filterList.length">
      <view v-for="item in filterList" :key="index">
        <view class="room flex" v-show='item.IMId' @click="toLive" :data-item='item'>
          <view class="cover-image">
            <image :src="item.coverUrl" mode="aspectFill"></image>
          </view>
          <view class="room-msg">
            <view class="title flex">
              <view class="roomStatus flex center" :class="[item.statusObj.class]">{{item.statusObj.name}}</view>
              <text class="text-ellipsis">{{item.title}}</text>
            </view>
            <view class="liveTime">
              直播时间: {{new Date(item.startTime).getTime() | formatTime('MM月DD日 HH:mm')}} -
              {{new Date(item.endTime).getTime() | formatTime('HH:mm')}}
            </view>
            <view class="Anchor">
              主播: {{item.IMName}}
            </view>
          </view>
        </view>
        <view class="room flex" v-show="item.anchor_name" @click="toLive" :data-item='item'>
          <view class="cover-image">
            <image :src="item.share_img || item.feeds_img" mode="aspectFill"></image>
          </view>
          <view class="room-msg">
            <view class="title flex">
              <view class="roomStatus flex center" :class="[item.statusObj.class]">{{item.statusObj.name}}</view>
              <text class="text-ellipsis">{{item.name}}</text>
            </view>
            <view class="liveTime">
              直播时间: {{item.start_time*1000 | formatTime('MM月DD日 HH:mm')}} - {{item.end_time*1000 | formatTime('HH:mm')}}
            </view>
            <view class="Anchor">
              主播: {{item.anchor_name}}
            </view>
          </view>
        </view>
      </view>
    </view>
    <view v-else style="height: 70vh;">
      <no-data></no-data>
    </view>
  </view>
</template>

<script>
  import {
    applet_live_getLive
  } from '../api/live'
  import {
    getLiveRoom
  } from '../api/user'
  export default {
    data() {
      return {
        typeList: [{
            name: "全部",
            id: 100
          },
          {
            name: "直播中",
            id: 101
          },
          {
            name: "未开始",
            id: 102
          },
          {
            name: "已结束",
            id: 103
          },
          {
            name: "其他",
            id: 104
          }
        ],
        currentType: 0,
        roomList: [],
        filterList: [],
        sortArray: [],
      }
    },
    onPullDownRefresh() {
      this.currentType = 0
      this.getLiveRoomList()
      uni.stopPullDownRefresh()
    },
    onLoad() {
      this.getLiveRoomList()
    },
    methods: {
      // 获取直播间列表
      getLiveRoomList() {
        console.log(new Date(1677666600000))
        let getLiveRoomList = []
        let getLiveList = []
        let res2List = []
        getLiveRoom().then(res => {
          console.log(res, 'res')
          if (res.length == 0) {

          } else {
            res.roomList.map(item => {
              item.createT = item.start_time * 1000
              switch (item.live_status) {
                case 101:
                  item.statusObj = {
                    name: '直播中',
                    class: 'living'
                  }
                  break
                case 102:
                  item.statusObj = {
                    name: '未开始',
                    class: 'notStarted'
                  }
                  break
                case 103:
                  item.statusObj = {
                    name: '已结束',
                    class: 'hasEnded'
                  }
                  break
                case 104:
                  item.statusObj = {
                    name: '禁播',
                    class: 'banned'
                  }
                  break
                case 105:
                  item.statusObj = {
                    name: '暂停',
                    class: 'suspend'
                  }
                  break
                case 106:
                  item.statusObj = {
                    name: '异常',
                    class: 'abnormal'
                  }
                  break
                case 107:
                  item.statusObj = {
                    name: '已过期',
                    class: 'expired'
                  }
                  break
              }
            })
          }
          getLiveRoomList = res.roomList
          try {
            applet_live_getLive().then(res2 => {
              console.log(res2, 'res2')
              if (res2.length == 0) {} else {
                res2.map(item => {
                  item.createT = new Date(item.startTime).getTime()
                  switch (item.liveRoomStatus) {
                    case 1:
                      item.statusObj = {
                          name: '直播中',
                          class: 'living'
                        },
                        item.live_status = 101
                      break
                    case 0:
                      item.statusObj = {
                          name: '未开始',
                          class: 'notStarted'
                        },
                        item.live_status = 102
                      break
                    case 2:
                      item.statusObj = {
                          name: '已结束',
                          class: 'hasEnded'
                        },
                        item.live_status = 103
                      break
                  }
                })
              }
              res2List = res2
              this.filterList = [...res2List, ...getLiveRoomList]
              for (var i = 0; i < this.filterList.length; i++) {
                for (var j = i + 1; j < this.filterList.length; j++) {
                  //如果第一个比第二个大，就交换他们两个位置
                  if (this.filterList[i].createT < this.filterList[j].createT) {
                    var temp = this.filterList[i];
                    this.filterList[i] = this.filterList[j];
                    this.filterList[j] = temp;
                  }
                }
              }
              this.roomList = this.filterList
            })
          } catch (e) {
            res2List = []
            this.filterList = [...res2List, ...getLiveRoomList]
            for (var i = 0; i < this.filterList.length; i++) {
              for (var j = i + 1; j < this.filterList.length; j++) {
                //如果第一个比第二个大，就交换他们两个位置
                if (this.filterList[i].createT < this.filterList[j].createT) {
                  var temp = this.filterList[i];
                  this.filterList[i] = this.filterList[j];
                  this.filterList[j] = temp;
                }
              }
            }
            this.roomList = this.filterList
          }
        })
      },
      // 更改当前类型
      changeType(idx, typeId) {
        // console.log('changeType',idx, typeId);
        this.currentType = idx
        this.filterList = []
        if (typeId != 100) {
          if (typeId == 104) {
            for (let item of this.roomList) {
              if (item.live_status == 104 || item.live_status == 107) {
                this.filterList.push(item)
              }
            }
          } else {
              for (let item of this.roomList) {
                if (item.live_status == typeId) {
                  this.filterList.push(item)
                }
              }
          }
        } else {
          for (let item of this.roomList) {
            if (item.live_status != 107) {
              this.filterList.push(item)
            }
          }
          // this.filterList = this.roomList
        }
        // if (typeId != 100) {
        //   for (let item of this.roomList) {
        //     if (item.live_status == typeId) {
        //       this.filterList.push(item)
        //     }
        //   }
        // } else {
        //   this.filterList = this.roomList
        // }
        //console.log(this.filterList)
      },
      // 进入直播间
      toLive(a) {
        let item = a.currentTarget.dataset.item
        let liveType
        let userleibie
        let showBtn
        let conversation = {}
        if (item.IMId) {
          if (item.userId == uni.getStorageSync('userid')) {
            liveType = 'subscribe'
            userleibie = 'Owner'
            showBtn = ''
            if (item.liveRoomStatus == 2) {
              uni.showToast({
                title: '该直播已结束',
                icon: 'error',
                duration: 2000
              })
            } else {
              uni.reLaunch({
                url: `/pages/live-streaming/push-live-room?liveType=${liveType}&conversation=${JSON.stringify(conversation)}&userleibie=${userleibie}&liveId=${item._id}&showBtn=${showBtn}&liveRoomStatus=${item.liveRoomStatus}&jumpType=1`
              })
            }
          } else {
            liveType = 'subscribe'
            userleibie = 'Member'
            if (item.liveRoomStatus == 2) {
              uni.showToast({
                title: '该直播已结束',
                icon: 'error',
                duration: 2000
              })
            } else {
              uni.navigateTo({
                url: `/pages/live-streaming/play-live-room?&liveRoomStatus=${item.liveRoomStatus}&conversationID=${item.IMId}&liveID=${item._id}`
              })
            }
          }
        } else {
          wx.navigateTo({
            url: `plugin-private://wx2b03c6e691cd7370/pages/live-player-plugin?room_id=${item.roomid}`
          })
        }
      }
    }
  }
</script>

<style lang="scss">
  .live {
    background-color: #F1F1F1;
    min-height: calc(100vh);
  }

  .liveType {
    width: 100%;
    box-sizing: border-box;
    background-color: #F1F1F1;
    padding: 27.17rpx;

    .type-item {
      width: 124.46rpx;
      height: 44.46rpx;
      line-height: 38.46rpx;
      border-radius: 20.17rpx;
      font-size: 14px;
      border: 1px solid #034462;
      margin-right: 18.11rpx;

      &.select-item {
        color: #FFF;
        background-color: #034462;
      }
    }
  }

  .room-list {
    padding: 0 27.17rpx;
    min-height: 90vh;
    box-sizing: border-box;

    .room {
      width: 100%;
      box-sizing: border-box;
      border-radius: 9.05rpx;
      padding: 45.28rpx 36.23rpx;
      margin-bottom: 27.17rpx;
      background-color: #FFF;

      .cover-image {
        width: 150.81rpx;
        height: 150.81rpx;
      }

      .cover-image>image {
        width: 150.81rpx;
        height: 150.81rpx;
        border-radius: 9.05rpx;
      }

      .room-msg {
        margin-left: 26.11rpx;
        width: calc(100% - 150.81rpx - 26.11rpx);
        position: relative;

        .title {
          width: 100%;
          margin-bottom: 10.11rpx;
        }

        .title .roomStatus {
          width: 65px;
          height: 24px;
          background-color: #E6A23C;
          font-size: 13px;
          // padding: 5.43rpx 17.05rpx;
          color: #FFF;
          border-radius: 9.17rpx;
          margin-right: 20.11rpx;

          &.notStarted {
            background-color: #4A90E2;
          }

          &.hasEnded {
            background-color: #CCCCCC;
          }

          &.banned {
            background-color: #CB4949;
          }
        }

        .title text {
          width: calc(100% - 90.57rpx);
          font-size: 17px;
          font-weight: 500;
        }

        .liveTime {
          font-size: 14px;
          color: #5a5a5a;
        }

        .Anchor {
          position: absolute;
          bottom: 0;
          font-size: 14px;
          color: #9B9B9B;
        }
      }
    }
  }
</style>
