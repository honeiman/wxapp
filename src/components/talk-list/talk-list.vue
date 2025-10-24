/*
* @Description: 评论列表页
* @Version: 1.0.0
* LYW
*/
<template>
  <view class="talk-list">
    <scroll-view scroll-y :show-scrollbar="false" :scroll-top="scrollTop" enhanced class="talk-list-box"
      @scrolltolower="loadMore">
      <view v-if="talkList.length">
        <talk-card v-for="(item,idx) in talkList" :key="idx" :item="item" @tap.stop="reply(item)"
          @replyChild="replyChild" @delCommentNotice="delComment" />
        <loading v-model="more" />
      </view>
      <no-data v-else></no-data>
    </scroll-view>
    <view class="to-talk flex between"
      :style="{'position': keyBoardFlag? 'fixed': '','bottom': keyBoardFlag? keyboardHeight: ''}">
      <input :disabled="disabled" :adjust-position="false" type='text' class="talk-input"
        @keyboardheightchange="keyboardHeightChange" @blur="handleblur" v-model="content" :placeholder="placeholder"
        confirm-type="send" @confirm="submit" />
      <view class="talk-btn">
        <bg-view>
          <button :loading="loading" @tap="submit">评论</button>
        </bg-view>
      </view>
    </view>
  </view>
</template>
<script>
  import {
    mapState
  } from 'vuex';
  import {
    applet_videoComment_createComment,
    applet_videoComment_createCommentReply
  } from "@/api/video";
  export default {
    name: "talk-list",
    data() {
      return {
        disabled: false, //防止多次点击
        keyBoardFlag: false,
        keyboardHeight: '0px',
        content: '', // 评论内容
        loading: false, // 评论发布loading
        // 对某条评论的回复
        that_relay: null,
        // 获取焦点
        scrollTop: 0,
        loadingMore: false,
        more: 'more',
        keybordHeight: 0, //键盘高度
      }
    },
    watch: {
      isTalkShow(n) { //关闭评论框则清除评论回复
        if (!n && this.that_relay) {
          this.clear_that_relay()
        }
      }
    },
    computed: {
      id() {
        const userid = uni.getStorageSync('userid')
        const personid = uni.getStorageSync('personid')
        if (userid == personid) {
          return userid
        } else {
          return personid
        }
      },
      ...mapState({
        isTalkShow: state => state.components.sliderBottomPannal.show, //当前评论框是否展示
        currentClickVideo: state => state.video.currentClickVideo, //当前点击视频信息
        talkList: (state) => state.video.talkList, // 评论列表
        talkListFinished: state => state.video.talkListFinished, // 评论列表结束 控制loading
        talkListParams: state => state.video.talkListParams, // 评论列表参数
        prevideo: state => state.components.prevideo, // 当前播放的视频
        playingVideoData: state => state.video.playingVideoData // 正在播放的视频数据
      }),
      placeholder() { //输入框提示内容
        const {
          that_relay
        } = this;
        if (that_relay) {
          // 如果是回复评论
          const {
            nickName,
            realName
          } = that_relay.commentUserInfo || that_relay.replyUserInfo;

          return '回复: @ ' + (realName || nickName) + ' : '
        } else {
          // 判断是否为回复评论，如果不是
          return '请发表您的评论'
        }

      }
    },
    methods: {
      // 删除评论时清空输入框
      delComment(e) {
        if (!this.that_relay) {
          return
        }
        if (e.commentId == this.that_relay.commentId || e.commentId == this.that_relay.commentReplyFirId) {
          this.clear_that_relay()
          this.content = ''
        }
      },
      // 清除上一个的回复
      clear_that_relay() {
        this.that_relay = null
      },
      // 键盘高度变化时触发
      keyboardHeightChange(e) {
        this.keyBoardFlag = true
        this.keyboardHeight = e.detail.height + "px"
        //console.log(keyboardHeight)
      },
      // 距离底部50px时触发
      loadMore() {
        //console.log('more')

        if (this.loadingMore === 'loading' || this.loadingMore === 'noMore' || this.talkListFinished) {
          return false;
        }
        // 获取当前播放视频 id
        this.more = 'loading'
        const videoId = this.prevideo.videoId || this.currentClickVideo.videoId
        const params = {
          ...this.talkListParams
        }
        params.currentPage = ++params.currentPage;
        this.$store.commit('video/update_talkListParams', params)
        this.$store.dispatch('video/get_talkList', {
          ...params,
          type: 'add',
          videoId,
          _call: () => {
            this.loadingMore = true;
          }
        }).then(res => {
          const {
            totalPage
          } = res.page;
          if (totalPage <= params.currentPage) {
            this.$store.commit('video/update_talkListFinished', true);
            this.more = 'noMore'
          } else {
            this.more = 'more'
          }
        }).finally(res => {
          this.loadingMore = false;
        })
      },
      replyChild(e) {
        this.that_relay = e;
      },
      // 选择回复 某条的评论
      reply(e) {
        this.that_relay = e;
      },
      // 失去焦点时触发
      handleblur() {
        this.keyboardHeight = '0px'
        this.keyBoardFlag = false
        if (this.content) {
          return
        }
        // 清除回复内容
        this.clear_that_relay()
      },
      // 提交评论内容
      submit() {
        const {
          that_relay,
          content
        } = this;

        // 如果评论为空return false
        if (!content) {
          this.toast('评论内容不能为空')
          return false;
        }
        // 当前正在播放的video 数据
        let video = this.playingVideoData;
        // 获取当前播放视频 id(前者为视频简历，后者为首页或者个人主页)
        const videoId = uni.getStorageSync('videoResumeId') || video.videoId
        const params = {};
        this.loading = true;
        this.disabled = true
        if (that_relay) {
          const {
            commentId,
            commentReplyFirId
          } = that_relay;
          if (commentReplyFirId) {
            params['commentReplyFirId'] = commentReplyFirId;
            params['commentReplySecId'] = commentId;
          } else {
            params['commentReplyFirId'] = commentId;
            params['commentReplySecId'] = "";
          }
          //params['commentReplySecId'] = "";
          params['commentText'] = content;
          // 遍历评论列表查看回复评论是否被删除
          // let isComment = false
          // this.talkList.map(item => {
          //   if(item.commentId == commentId) {
          //     isComment = true
          //   }
          // })
          // if(!isComment) {
          //   this.toast('评论已被删除')
          // 	this.content = ''
          //   this.clear_that_relay()
          //   this.loading = false;
          //   this.disabled = false
          //   return
          // }
          applet_videoComment_createCommentReply(params).then(res => {
            this.toast('评论发布成功');
            this.content = '';
            // push 到 talkList
            // if (that_relay) {
            // 	// TODO
            // 	// 子评论 通过 commentId push 到父评论的children []
            // 	const {
            // 		commentId
            // 	} = that_relay;
            //    debugger
            // 	// const {
            // 	// 	videoId
            // 	// } = this.playingVideoData;
            // 	this.$store.commit('video/update_child_talk', {
            // 		rootCommentId:commentId,
            // 		data: res
            // 	})
            // } else {
            // 更新当前评论的总条数
            this.$store.commit('video/update_talk_replayTotal', {
              videoId,
              id: this.playingVideoData.userid || this.id
            })
            // 追加到talklist
            this.$store.commit('video/update_child_talk', {
              rootCommentId: commentReplyFirId ? commentReplyFirId : commentId,
              data: res
            });
            // }
            this.$emit('updatacom', videoId)
            uni.$emit('updatacom', videoId)
            this.$forceUpdate()
            let time = setTimeout(() => {
              this.scrollTop = 0 + 0.01;
            }, 0)
            this.that_relay = null;
          }).finally(() => {
            this.loading = false;
            this.disabled = false
          })
        } else {
          params['videoId'] = videoId;
          params['commentText'] = content;
          applet_videoComment_createComment(params).then(res => {
            this.toast('评论发布成功');
            this.content = '';
            // push 到 talkList
            // if (that_relay) {
            // 	// TODO
            // 	// 子评论 通过 commentId push 到父评论的children []
            // 	const {
            // 		commentId
            // 	} = that_relay;
            // 	// const {
            // 	// 	videoId
            // 	// } = this.playingVideoData;
            // 	this.$store.commit('video/update_child_talk', {
            // 		rootCommentId:commentId,
            // 		data: res
            // 	})
            // } else {
            // 更新当前评论的总条数
            this.$store.commit('video/update_talk_replayTotal', {
              videoId,
              id: this.playingVideoData.userid || this.id
            })
            // 追加到talklist
            this.$store.commit('video/update_talkList', {
              params: {
                type: 'add'
              },
              list: res
            });
            // }
            this.$emit('updatacom', videoId)
            uni.$emit('updatacom', videoId)
            this.$forceUpdate()
            let time = setTimeout(() => {
              this.scrollTop = 0 + 0.01;
            }, 0)
            this.that_relay = null;
          }).finally(() => {
            this.loading = false;
            this.disabled = false
          })
        }
      }
    }
  };
</script>
<style lang="scss">
  $light-color: #5a5a5a;

  .talk-list {
    &-box {
      height: calc(70vh - 72.46rpx - 55px);
      padding: 0 36.23rpx;
      width: 749.99rpx;
      box-sizing: border-box;
      padding-top: 18.11rpx;
    }

    .to-talk {
      box-sizing: border-box;
      width: 100%;
      height: 55px;
      padding: 18.11rpx 47.1rpx;
      background-color: #f1f1f1;

      .talk-input {
        line-height: 30px;
        height: 30px;
        background: #fff;
        width: 100%;
        font-size: 12px;
        margin-right: 14.49rpx;
        padding: 0 30.79rpx;
      }

      .talk-btn {
        width: 108.69rpx;
        height: 30px;
        padding: 0;
        border-radius: 0;

        button {
          line-height: 30px;
          font-size: 12px;
          color: #fff;
          padding: 0;
          width: 100rpx;
        }
      }
    }


    .light-color {
      color: $light-color;
    }
  }
</style>