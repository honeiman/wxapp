<template>
  <view class="megboard">
    <view class="title flex between">
      <view class="listType flex center-v between">
        <view :class="[currentIndex == index ? 'act':'' , 'listType-detail flex center']"
          v-for="(type,index) in typeList" :key='index' @tap="changType(index)">{{type.desc}}</view>
      </view>
    </view>
    <view class="noData flex center" style="height: 60vh;" v-if="!bbsList.length">
      <no-data></no-data>
    </view>
    <uni-list v-if="bbsList.length">
      <uni-list-item v-for="(item,idx) in bbsList" :key='idx' clickable
       @click="toDetail(item._id)" @longpress="showMenu(idx)" class="listItem">
        <template v-slot:header>
          <view class="slot-box" @tap.stop="gotoUserPage(item)">
            <image class="slot-image avatar" :src="item.userInfo.avatar" mode="aspectFill"></image>
          </view>
          <view class="topFlag iconfont icon-zhiding1" v-if="item.isToped"></view>
        </template>
        <template v-slot:body>
          <view class="slot-box slot-body">
            <view class="item-title text-ellipsis flex">
              <text class="item-tag flex center-v" :style="{color:item.typeStyle.color}">{{item.typeStyle.name}}</text>
              <text class="text-ellipsis" style="display: inline;">{{item.title}}</text>
            </view>
            <view class="item-desc">
              <text>{{item.content}}</text>
            </view>
            <view class="item-tools flex center-v">
              <view class="tool like flex" @tap.stop="like(item)">
              	<i :class="[item.isMyLike ? 'active iconfont icon-xindong-dianjihou' : 'iconfont icon-xindong-dianjiqian']" style="font-size: 18px;"></i>
              	<text class="text-ellipsis">{{item.likeCount}}</text>
              </view>
              <view class="tool share flex center-v" @tap.stop="toTalk(item)">
                <i class="iconfont icon-pinglun-dianjiqian" style="font-size: 20px;"></i>
              	<text>{{item.commentCount}}</text>
              </view>
              <view class="tool collection flex" @tap.stop ="collection(item)">
              	<i :class="[item.isMyFavorite ? 'active iconfont icon-a-shoucangdianji' : 'iconfont icon-a-lujing218']" style="font-size: 14px;"></i>
              	<text>{{item.favoriteCount}}</text>
              </view>
            </view>
          </view>
        </template>
        <template v-slot:footer>
          <view class="slot-box flex center-v">
            <image class="slot-image thumb" :src="getCover(item)" mode="aspectFill"></image>
          </view>
        </template>
      </uni-list-item>
    </uni-list>
  </view>
</template>

<script>
  import {
    applet_bbs_getMyBbsList,
    applet_bbs_getPersonBbsList,
    applet_bbs_deleteMessage,
    applet_bbs_setIsToped,
    applet_bbs_cancelMessageToped,
    bbs_toggleFavoriteForMessage,
    bbs_toggleLikeForMessage
  } from '@/api/user/index.js'
  import {
    applet_getTranslateInfoById
  } from "@/api/common";
  export default {
    name: "user-page-bbs",
    data() {
      return {
        // 类型数据
        typeList: [
          {desc:'最新',id:'top_new'},
          {desc:'最赞',id:'top_like'},
          {desc:'最热',id:'top_hot'}
        ],
        // 当前类型下标 默认0
        currentIndex: 0,
        // 帖子列表
        bbsList: [],
        // 接口参数
        params: {
          currentPage:1,
          pageSize:10,
          topType:'top_new'
        }
      };
    },
    props: {
      personid: {
        type:String,
        default:''
      },
      userid: {
        type:String,
        default:''
      }
    },
    mounted() {
      this.getUserBbs()
    },
    computed: {
      // 判断当前组件位置
      currentPannel() {
        let pages = getCurrentPages()
        let currentPage = pages[pages.length-1]
        if(currentPage.route.indexOf('tabBar') != -1) {
          return 'myPage'
        }else {
          let userid = uni.getStorageSync('userid')
          // 切换身份时会重载组件/以及从别人关注进自己主页兼容
          if((this.personid && this.personid == userid)||this.userid == userid){
            return 'myPage'
          }
          return 'personPage'
        }
      }
    },
    methods: {
      // 跳转帖子详情
      toDetail(id) {
        let isFounder = false
        if(this.currentPannel == 'myPage') {
          isFounder = this.$store.state.user.isEnterpriseFounder
          console.log(isFounder);
        }
        uni.navigateTo({
          url: `/pages/user-bbs/post-details?msgId=${id}&isFounder=${JSON.stringify(isFounder)}`,
          fail: (err) => {
           //console.log(err);
          }
        })
      },
      // 跳转用户主页
      gotoUserPage(item) {
        if(item.userInfo.userid == item.ownerUserInfo.userid) {
          return
        }
        if(item.userInfo.userid != uni.getStorageSync('userid')) {
          this.navToAuto(item.userInfo)
        }
      },
      // 帖子封面
      getCover(item) {
        if(item.images.length) {
          return item.images[0]
        }else if(item.files.length) {
          return 'https://qiniu.chinardr.net/60347c5ad754736721e4c691_20220520170602.png'
        }
        return "https://qiniu.chinardr.net/photoalbum_60347c5ad754736721e4c691_202205201707440.png"
      },
      // 更改当前内容类型
      changType(idx) {
        if(this.currentIndex == idx) {
          return
        }
        this.currentIndex = idx
        this.initBbsData()
      },
      // 重新获取数据
      async initBbsData() {
        uni.showLoading({
          mask:true,
          title:'努力加载中！',
          success: () => {
            console.log('加载成功！');
          }
        })
        this.noMoreBbs = false
        this.params = {
          currentPage:1,
          pageSize:10,
          topType: this.typeList[this.currentIndex].id
        },
        this.bbsList = []
        await this.getUserBbs()
        uni.hideLoading()
      },
      // 展示操作菜单
      showMenu(id) {
        // 是否是留言板主人
        if(this.currentPannel == 'myPage') {
          let topFlag = this.bbsList[id].isToped
          uni.showActionSheet({
            itemList:[`${topFlag ? '取消置顶' : '置顶'}`,'删除'],
            success: (res) => {
              if(res.tapIndex) {
                return this.del(id)
              }
              this.top(id)
            }
          })
        }else {
          // 判断是否是作者
          let myid = uni.getStorageSync('userid')
          if(myid == this.bbsList[id].userInfo.userid) {
            //留言作者现已无法删除帖子20221220
            // uni.showActionSheet({
            //   itemList:['删除'],
            //   success: (res) => {
            //     return this.del(id)
            //   }
            // })
          }
        }
      },
      // 帖子点赞
      like(item) {
        let params = {
          messageId:item._id,
          userid: uni.getStorageSync('userid')
        }
        bbs_toggleLikeForMessage(params).then(res => {
          // 对点赞标志，数量更改
         //console.log(res);
          item.isMyLike = !item.isMyLike
          if(item.isMyLike) {
            item.likeCount++
          }else {
            item.likeCount--
          }
        })
      },
      // 前往评论
      toTalk(item) {
        uni.navigateTo({
          url: `/pages/user-bbs/post-details?msgId=${item._id}&navType=talk`,
          fail: (err) => {
           //console.log(err);
          }
        })
      },
      // 帖子收藏
      collection(item) {
        let params = {
          messageId:item._id,
          userid: uni.getStorageSync('userid')
        }
        bbs_toggleFavoriteForMessage(params).then(res => {
          item.isMyFavorite = !item.isMyFavorite
          if(item.isMyFavorite) {
            item.favoriteCount++
          }else {
            item.favoriteCount--
          }
        })
      },
      // 置顶内容
      top(id) {
        let data = this.bbsList[id]
        if(data.isToped) {
          return applet_bbs_cancelMessageToped({messageId:data._id}).then(res=> {
            this.initBbsData()
          }).catch(err => {
           //console.log(err);
          })
        }else {
          return applet_bbs_setIsToped({messageId:data._id}).then(res => {
            this.bbsList.splice(id,1)
            this.bbsList = [data, ...this.bbsList]
            data.isToped = !data.isToped
          }).catch(err => {
           //console.log(err);
          })
        }
      },
      // 删除内容
      del(id) {
        uni.showModal({
          title: '',
          content: '删除此条留言？',
          confirmColor: '#B6282C',
          confirmText: '删除',
          success: (res) => {
            if (res.confirm) {
              let msgId = this.bbsList[id]._id
              applet_bbs_deleteMessage({messageId:msgId}).then(res => {
                this.bbsList.splice(id, 1)
              }).catch(err => {
               //console.log(err);
              })
            } else if (res.cancel) {
              // 做点啥
            }
          }
        })
      },
      // 获取留言板列表
      getUserBbs() {
        if(this.noMoreBbs) return
        let tagList = [
          {id:'1',name:'留言',color:'#3F19DD'},
          {id:'2',name:'话题',color:'#37A2EB'},
          {id:'3',name:'讨论',color:'#BD4847'},
          {id:'4',name:'问答',color:'#CF9435'},
          {id:'5',name:'爱好',color:'#03B15A'},
        ]
        let {params} = this
        if(this.currentPannel == 'myPage') {
          return applet_bbs_getMyBbsList(params).then(res => {
            // console.log(res,'res');
            res.map(item => {
              item.typeStyle = tagList[item.msgType-1]
            })
            this.bbsList.push(...res)
            this.params.currentPage++
            if(res.length < params.pageSize) {
              this.noMoreBbs = true
            }


          }).catch(err => {console.log(err);})
        }else {
          params.personId = this.personid
          return applet_bbs_getPersonBbsList(params).then(res => {
            res.map(item => {
              item.typeStyle = tagList[item.msgType-1]
            })
            this.bbsList.push(...res)
            this.params.currentPage++
            if(res.length < params.pageSize) {
              this.noMoreBbs = true
            }
            return
          }).catch(err => {console.log(err);})
        }
      }
    }
  }
</script>

<style lang="scss">
  .megboard {
    // min-height: 90vh;
    padding: 0 30.79rpx 80.15rpx;
    .listItem {
      position: relative;
      .topFlag {
        position: absolute;
        left: 0;
        top: 0;
        color: #FFA108;
        font-size: 57.23rpx;
      }
    }
    .title {
      width: 100%;
      height: 108.69rpx;
      border-bottom: 1px solid #F8F8F8;

      .listType {
        height: 108.69rpx;
        color: #034462;
        position: sticky;
        top: 260.15rpx;
        // background-color: #FFF;

        .listType-detail {
          height: 43.47rpx;
          width: 110.5rpx;
          border: 3.43rpx solid #034462;
          font-size: 15px;
          font-weight: bold;
          border-radius: 28.11rpx;
          margin-right: 12.92rpx;
          &.act {
            background: #034462;
            color: #FFFFFF;
          }
        }
      }

      .boarddata {
        min-width: 281.15rpx;
        font-size: 14px;
        color: #979697;
      }

    }
    .slot-box {
    		flex-direction: row;
    		align-items: center;
        .slot-image {
        	height: 99.63rpx;
          width: 99.63rpx;
          &.avatar {
            margin-right: 10px;
            border-radius: 50%;
          }
          &.thumb {
            height: 120.63rpx;
            width: 120.63rpx;
            border-radius: 9.05rpx;
          }
        }
    	}

    	.slot-body {
    		flex: 1;
    		font-size: 14px;
    		margin-right: 10px;
        .item-title {
          max-width: 50vw;
          font-size: 16px;
          .item-tag {
            padding: 0 11.43rpx;
            margin-right: 9.05rpx;
            font-size: 12px;
            border: 1px solid;
            border-radius: 18.11rpx;
          }
        }
        .item-tools,.item-desc {
          margin-top: 18.12rpx;
          view {
            margin-right: 9.06rpx;
          }
          .tool {
            flex: 1;
            color: #8a8a8a;
            .active {
              color: #d24630;
            }
          }
          // .share > button{
          //   background-color: #FFF;
          //   padding: 0;
          //   margin: 0;
          //   height: 36.23rpx;
          //   line-height: 36.23rpx;
          //   color: #8a8a8a;
          //   &:after {
          //     border: none;
          //   }
          // }
        }
        .item-desc {
          overflow-wrap: break-word;
          word-break: break-all;
          font-size: 12px;
          color: #666666;
        }
    	}
  }
</style>
