/*
* @Description: 评论卡片组件
* @Version: 1.0.0
* LYW
*/
<template>
  <view class="talk-list-card flex between" @longpress.stop="delComment">
    <view class="icon">
      <view class="icon-img">
        <image :src="detail.commentUserInfo.avatar" mode="aspectFit"></image>
      </view>
    </view>
    <view class="info flex-1">
      <view class="name flex between">
        <view class="user-info flex center-v">
          <!-- <image src="@/static/components/video-like-card/VIP-1.png"></image> -->
          <text
            class="nickname text-ellipsis">{{detail.commentUserInfo.realName || detail.commentUserInfo.nickName}}</text>
          <!-- <text class="job-title text-ellipsis" v-if="!child">{{detail.commentUserInfo.jobTitle}}</text> -->
          <text class="video-author" v-if="detail.isAuthor">作者</text>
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
        <text class="comment-text">{{detail.commentText}}</text>
      </view>
      <view class="date-info">
        <text class="light-color">{{detail.cTime | getDateDiff}}</text>
        <text class="reply-tip">回复</text>
      </view>
      <view class="author-info">
        <text class="author-info-digg" v-if="detail.isAuthorDigged">作者赞过</text>
        <text class="author-info-reply" v-if="detail.isAuthorReplyed">作者回复过</text>
      </view>
      <view class="talk-children-list">
        <view class="children-box" v-if="detail.children && detail.replyCount">
          <talk-reply-card v-for="(c,i) in detail.children" :key="i" :item="c" @tap.stop="replyChild(c)"
            @delChildComment="delChildComment" />
        </view>
        <view class="open-children">
          <text v-if="!detail.children.length && detail.replyCount"
            @tap.stop="openChildren">展开{{detail.replyCount}}条回复</text>
        </view>
        <!-- loading:true 的时候可见 -->
        <uni-load-more :status="more" v-if="detail.loading"></uni-load-more>
        <text v-if="detail.children.length &&  !detail.params.finished " @tap.stop="openChildren">展开更多回复</text>
      </view>
    </view>

  </view>
</template>
<script>
  import {
    applet_videoComment_toggleDigg,
    applet_videoComment_getCommentReplyList,
    applet_videoComment_deleteComment
  } from "@/api/video";
  import {
    mapState
  } from 'vuex';
  export default {
    name: "talk-card",
    data() {
      return {
        showChildren: false, // 展示子评论
        detail: {}, // 评论数据
        more: 'more', // loading控制
        // show:true,
        userid: uni.getStorageSync('userid')
      }
    },
    computed: {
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
      },
      // child 是否属于子评论
      child: {
        type: Boolean,
        default: false
      }
    },
    // updated() {
    // 	console.log(this.detail)
    // },
    watch: { // 监听评论数据
      item: {
        handler(n, o) {
          this.detail = n;
        },
        immediate: true,
        deep: true
      },
    },
    methods: {
      // 删除子评论时
      delChildComment(e) {
        this.$emit('delCommentNotice', e)
      },
      // 回复子评论
      replyChild(item) {
        this.$emit('replyChild', item)
      },
      // 删除评论
      delComment() {
        //评论人和视频主人都能删除
        //if(this.userid === this.detail.commentUserId || (this.prevideo.videoId == this.detail.refVideoId && this.prevideo.userid == this.userid)) {
        //只有视频主人能删除
        if ((this.prevideo.videoId == this.detail.refVideoId && this.prevideo.userid == this.userid)) {
          uni.showActionSheet({
            itemList: ['删除评论'],
            success: (e) => {
              //console.log('成功')
              let commentId = this.detail.commentId
              let videoId = this.detail.refVideoId
              applet_videoComment_deleteComment({
                commentId
              }).then(res => {
                if (res.deleteCount) {
                  this.$store.dispatch('video/get_talkList', {
                    videoId: videoId,
                    type: 'update'
                  }).then(() => {
                    uni.$emit('delCommentforSearch', {
                      videoId,
                      count: res.deleteCount
                    })
                    this.$store.commit('video/update_talk_replayTotal', {
                      videoId,
                      id: this.playingVideoData.userid || this.userid,
                      type: 'del',
                      count: res.deleteCount
                    })
                    this.$emit('delCommentNotice', {
                      commentId
                    })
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
      // 展示或关闭openChildren列表
      openChildren() {
        const {
          commentId,
          params,
          loading
        } = this.detail;
        // 如果loading 为 true 中断执行
        if (loading) {
          return false;
        }
        //开启子评论的loading
        this.more = 'loading';
        this.detail.loading = true;
        this.$store.dispatch('video/set_child_talkList', {
          ...params,
          commentId
        }).finally(() => {
          this.more = 'noMore'
          this.detail.loading = false;
          this.showChildren = true
        });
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
            this.detail.diggCount++;
          } else {
            this.toast('取消点赞');
            this.detail.isDigged = false;
            this.detail.diggCount--;
          }

          this.$store.commit(
            'video/updateTalkCardFond', {
              id: this.detail.commentId,
              isDigged: this.detail.isDigged,
              diggCount: this.detail.diggCount
            }
          );

        })
      }
    }
  };
</script>
<style lang="scss">
  .talk-list-card {
    margin-bottom: 18.11rpx;

    .icon {
      padding-left: 10.86rpx;
      width: 76.08rpx;

      &-img {
        width: 68.84rpx;
        height: 68.84rpx;
        border-radius: 50%;
        background: #ccc;
        margin-top: 0rpx;
        border-radius: 50%;
        overflow: hidden;

        image {
          width: 100%;
          height: 100%;
        }
      }
    }

    .info {
      padding-left: 10.79rpx;
      padding-bottom: 19.92rpx;

      text {
        font-size: 13px;
        line-height: 32.6rpx;
        color: #666666;
      }

      .user-info {
        i {
          font-size: 20px;
          color: #d24630;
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

        .job-title {
          margin-right: 0;
          max-width: 150rpx;
          display: inline-block;
        }

        .video-author {
          color: #fff;
          background: #d62f00;
          border-radius: 3px;
          font-size: 10px;
          padding: 0px 5px;
          margin: 0 5px;
        }
      }

      .children-box {
        margin-top: 18.11rpx;
      }

      .name {
        text {
          margin-right: 10rpx;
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

      .open-children {
        text {
          color: #5a5a5a;
        }
      }

      .children-box {
        .talk-list-card {

          .icon {
            width: 36.23rpx;
            padding: 0;

            &-img {
              width: 36.23rpx;
              height: 36.23rpx;
            }
          }

          .info {
            border-bottom: none;
          }
        }
      }

      .comment-text {
        font-size: 13px;
        color: #333;
      }

      .light-color {
        font-size: 11px;
      }

      .reply-tip {
        padding-left: 30rpx;
        font-size: 11px;
        font-weight: bold;
      }

      .author-info {
        margin-top: 1px;

        .author-info-digg {
          background: rgba(226, 227, 236, 0.7);
          border-radius: 3px;
          margin-right: 10px;
          font-size: 10px;
          color: #999;
          padding: 0px 5px;
        }

        .author-info-reply {
          background: rgba(226, 227, 236, 0.7);
          border-radius: 3px;
          font-size: 10px;
          color: #999;
          padding: 0px 5px;
        }
      }
    }
  }
</style>