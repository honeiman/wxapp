/*
* @Description: 子评论卡片组件
* @Version: 1.0.0
* LYW
*/
<template>
  <view class="talk-list-card flex between" @longpress.stop="delchildrenComment()">
    <view class="icon">
      <view class="icon-img">
        <image :src="detail.replyUserInfo.avatar" mode="aspectFit"></image>
      </view>
    </view>
    <view class="info flex-1">
      <view class="name flex between">
        <view class="user-info flex center-v">
          <!-- <image src="@/static/components/video-like-card/VIP-1.png"></image> -->
          <text class="nickname text-ellipsis">{{detail.replyUserInfo.realName || detail.replyUserInfo.nickName}}</text>
          <text class="video-author" v-if="detail.isAuthor">作者</text>
          <text class="d3jx" v-if="detail.commentReplySecUserInfo"></text>
          <text class="rep-nickname text-ellipsis" v-if="detail.commentReplySecUserInfo">
            {{detail.commentReplySecUserInfo.realName || detail.commentReplySecUserInfo.nickName}}
          </text>
        </view>
        <view class="like flex center">
          <text class="dz text-ellipsis">{{detail.diggCount}}</text>
          <view :class="[detail.isDigged ? 'active' : '','like-btn']" @tap.stop="like">
            <i
              :class="[detail.isDigged ? 'iconfont icon-xindong-dianjihou' : 'iconfont icon-xindong-dianjiqian','rdr ']"></i>
          </view>
        </view>
      </view>
      <view class="talk-info flex between">
        <text class="comment-text">{{detail.replyText}}</text>
      </view>
      <view class="date-info">
        <text class="light-color">{{detail.cTime | getDateDiff}}</text>
        <text class="reply-tip">回复</text>
      </view>
    </view>

  </view>
</template>
<script>
  import {
    applet_videoComment_toggleDigg,
    applet_videoComment_getCommentReplyList,
    applet_videoComment_deleteCommentReply
  } from "@/api/video";
  import {
 	mapState
 } from 'vuex';
  export default {
    name: "talk-reply-card",
    data() {
      return {
        showChildren: false, // 展示子评论
        detail: {}, // 评论数据
        more: 'more', // loading控制
        userid: uni.getStorageSync('userid')
      }
    },
    computed:{
      ...mapState({
        playingVideoData: state => state.video.playingVideoData, // 正在播放视频数据
        prevideo: state => state.components.prevideo, // 当前播放的视频
      })
    },
    props: {
      // 评论数据
      item: {
        type: Object,
        default () {
          return {}
        }
      }
    },

    watch: { // 监听评论数据
      item: {
        handler(n, o) {
          this.detail = n;
        },
        immediate: true,
        deep:true
      },
    },
    methods: {
      // 删除子评论
      delchildrenComment() {
        //评论回复人和视频主人都能删除
        //if(this.userid === this.detail.replyUserId || (this.prevideo.videoId == this.detail.refVideoId && this.prevideo.userid == this.userid)) {
        //只有视频主人能删除
        if((this.prevideo.videoId == this.detail.refVideoId && this.prevideo.userid == this.userid)) {
          uni.showActionSheet({
            itemList:['删除评论'],
            success: (e) => {
             //console.log('成功')
              let commentId = this.detail._id
              let videoId = this.detail.refVideoId
              applet_videoComment_deleteCommentReply({commentId}).then(res => {
                if(res.deleteCount) {
                  this.$store.dispatch('video/get_talkList', {
                  	videoId:videoId,
                  	type: 'update'
                  }).then(()=> {
                  uni.$emit('delCommentforSearch',{videoId, count: res.deleteCount})
                  this.$store.commit('video/update_talk_replayTotal', {
                  	videoId,
                  	id: this.playingVideoData.userid || this.userid,
                    type: 'del',
                    count: 1
                  })
                  this.$emit('delChildComment',{commentId})
                })
                }
              })
            },
            fail: (e) => {
             //console.log(e)
            },
            complete: (e) => {

            }
          })
        }
        return
      },
      // 评论点赞
      like() {
        const {
          item: {
            commentId,
            isDigged
          }
        } = this;
        applet_videoComment_toggleDigg({
          commentId: commentId
        }).then(res => {
          if (!isDigged) {
            this.toast('点赞成功');
            this.detail.isDigged = true;
            this.detail.diggCount++
          } else {
            this.toast('取消点赞');
            this.detail.isDigged = false;
            this.detail.diggCount--
          }
          this.$store.commit(
            'video/updateTalkCardFond', {
              id: this.detail.commentId,
              isDigged: this.detail.isDigged,
              diggCount: this.detail.diggCount
            }
          )
        })
      }
    }
  };
</script>
<style lang="scss" scoped>
  .talk-list-card {
    margin-bottom: 18.11rpx;

    .icon {
      width: 40.08rpx;

      &-img {
        width: 40.84rpx;
        height: 40.84rpx;
        border-radius: 50%;
        background: #ccc;
        margin-top: 5rpx;
        border-radius: 50%;
        overflow: hidden;

        image {
          width: 100%;
          height: 100%;
        }
      }
    }

    .info {
      padding-left: 9.79rpx;
      padding-bottom: 19.92rpx;

      text {
        font-size: 13px;
        line-height: 32.6rpx;
        color: #666666;
      }

      .user-info {
        i {
          font-size: 20px;
          margin-right: 9.05rpx;
        }

        image {
          margin-right: 9.05rpx;
          width: 35.28rpx;
          height: 35.28rpx;
        }

        .nickname {
          max-width: 217.39rpx;
          display: inline-block;
        }
        .rep-nickname {
          max-width: 217.39rpx;
          display: inline-block;
        }
        .replyIcon {
          color: #000;
          font-weight: bolder;
          padding: 0 9.05rpx;
        }

      }

      .children-box {
        margin-top: 18.11rpx;
      }

      .name {
        text {
          // margin-right: 36.23rpx;
        }

        .like {
          min-width: 30rpx;

          .like-btn {
            box-sizing: border-box;
            padding-top: 3rpx;

            i {
              font-size: 22px;
              color: #bbbabb;
            }

            &.active {
              i {
                color: #d62f00;
              }
            }
          }
        }

        .dz {
          height: 50rpx;
          max-width: 181.15rpx;
          line-height: 50rpx;
          margin-right: 9.05rpx;
          color: #bbbabb;
          overflow: hidden;
        }
      }

      .talk-info {
        margin-right: 36.23rpx;
        padding: 15rpx 0;
        text {
          line-height: 32.6rpx;
          word-break: break-all;
        }
      }

      .comment-text{
         font-size: 13px;
         color:#333;
      }


      .light-color {
       font-size: 11px;
      }

      .reply-tip {
        padding-left:30rpx;
        font-size: 11px;
        font-weight: bold;
      }

      .d3jx-wrap{
         margin: 0 10rpx;
         display:inline-block;
      }

      .d3jx{
        width: 0;
        height: 0;
        border-top: 5px solid transparent;
        border-left: 7px solid #999;
        border-bottom: 5px solid transparent;
        border-right: none;
        margin: 0 10px;
        border-radius: 3.62rpx;
      }
      .video-author{
        color: #fff;
        background: #d62f00;
        border-radius: 3px;
        font-size: 10px;
        padding: 0px 5px;
        margin: 0 0px 0 10px;
      }
    }
  }
</style>
