/*
* @Description: 留言板贴子详情
* @Version: 1.0.0
* LYW
*/
<template>
  <view class="item">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="留言板" @clickLeft="autoBack()"
      color="#ffffff" :border="false" :status-bar="true" />
    <view class="item-detail">
      <view class="topic flex center-v">
        <text class="typeFlag flex center" :style="{color:msgInfo.typeStyle.color}">{{msgInfo.typeStyle.name}}</text>
        <text class="title text-ellipsis-2">{{msgInfo.title}}</text>
      </view>
      <view class="person-card flex between center-v">
        <view class="left flex center-v">
          <image :src="msgInfo.userInfo.avatar" mode="aspectFill" @tap="gotoUserPage(msgInfo)"></image>
          <view class="name">
            <text>{{msgInfo.userInfo.realName || msgInfo.userInfo.nickName}}</text>
            <view class="likeCount">获赞:{{msgInfo.likeCount}}</view>
          </view>
        </view>
        <view class="right" @tap="toFollow(msgInfo.userInfo.userid)"
          v-if="msgInfo.userInfo && msgInfo.userInfo.userid != userid">
          <button type="default"
            :class="[followUserList.includes(msgInfo.userInfo.userid) ? 'sign' : 'notSign']">{{followUserList.includes(msgInfo.userInfo.userid) ? '已关注' : '关注'}}</button>
        </view>
      </view>
      <view class="desc">
        <view class="descText">
          {{msgInfo.content}}
        </view>
        <view class="link" v-if="msgInfo.links.length">
          <uni-link :href="msgInfo.links[0].url" :text="msgInfo.links[0].linkText || msgInfo.links[0].url"
            color="#034462"></uni-link>
        </view>
        <view class="docView" v-if="msgInfo.files && msgInfo.files.length">
          <view class="doc flex" v-for="(item,index) in msgInfo.files" :key='index'
            @tap="downloadAndOpenDocument(item.fileUrl || item)">
            <i class="iconfont icon-wendangwenjian" style="color: #034462; font-size: 30px;"></i>
            <view class="fileName text-ellipsis">{{item.key || ''}}</view>
          </view>
        </view>
        <view class="img">
          <view :class="calcIimg" v-if="msgInfo.images.length">
            <image v-for="(one,idx) in msgInfo.images" :src="one" :key='idx'
              :mode="msgInfo.images.length == 1 ? 'widthFix' : 'aspectFill'" @tap.stop="toScale(msgInfo.images,idx)"
              lazy-load="true" show-menu-by-longpress="true">
            </image>
          </view>
				</view>
				<view class="data flex right">{{msgInfo.cTime | getDateDiff}}</view>
			</view>
			<view class="cz-box flex between">
				<view class="caidan flex between">
					<view class="item-tool flex center-v"  @tap="postLike">
						<i :class="[msgInfo.isMyLike ? 'active iconfont icon-xindong-dianjihou' : 'iconfont icon-xindong-dianjiqian']"
							style="font-size: 22px;"></i>
						<text class="talk">{{msgInfo.likeCount||0}}</text>
					</view>
					<view class="item-tool flex center-v" @tap="toReply(1)">
						<i class="iconfont icon-pinglun-dianjiqian"
							style="font-size: 20px;"></i>
						<text class="talk">{{msgInfo.commentCount}}</text>
					</view>
					<view class="item-tool flex center-v"  @tap="postCollection">
						<i :class="[msgInfo.isMyFavorite ? 'active iconfont icon-a-shoucangdianji' : 'iconfont icon-a-lujing218']"
							style="font-size: 14px;"></i>
						<text class="talk">{{msgInfo.favoriteCount}}</text>
					</view>
					<view class="item-tool flex center-v share" v-if="!isFounder">
            <button type="default" class="iconfont icon-zhuanfa"  @tap="shareForMessage" v-if="userid==personid"></button>
						<button type="default" class="iconfont icon-zhuanfa" open-type="share" v-else @tap="shareForMessage" ></button>
						<text class="talk">{{msgInfo.forwardCount}}</text>
					</view>
				</view>

        <view class="more flex" v-if="owerAndAuth == 2">
          <view class="moreMenu flex" v-if="showMore">
            <text v-show="owerAndAuth == 2" :class="{scale:msgInfo.isToped}"
              @tap="postTop">{{msgInfo.isToped ?'取消置顶':'置顶'}}</text>
            <text v-show="owerAndAuth == 2" @tap="del">删除</text>
          </view>
          <view class="moreBtn" @tap="this.showMore = !this.showMore">
            <uni-icons type="more-filled" size="24"></uni-icons>
          </view>
        </view>
      </view>
    </view>

    <!-- 评论区 -->
    <view class="comment-area">
      <view class="list-title">
        全部评论
      </view>
      <view class="comment-list" v-if="commentList.length">
        <view class="comment flex" v-for="item in commentList" :key='item._id' @longpress.stop="delComment(0,item)">
          <view class="comment-avatar">
            <image :src="item.commentUserInfo.avatar" mode="aspectFill"></image>
          </view>
          <view class="comment-text">
            <view class="comment-user flex between">
              <text>{{item.commentUserInfo.realName || item.commentUserInfo.nickName}}</text>
              <!-- <uni-icons type="more-filled" size="24"></uni-icons> -->
            </view>
            <view class="comment-desc" @tap="toReply(2,item)">
              {{item.commentText}}
            </view>
            <view class="comment-tools flex between">
              <view class="comment-date">
                {{item.cTime | getDateDiff}}
              </view>
              <view class="flex" style="width: 50%;">
                <view class="comment-tool flex center-v" @tap="postReplyLike(item)">
                  <i :class="[item.isDigged ? 'active iconfont icon-xindong-dianjihou' : 'iconfont icon-xindong-dianjiqian']"
                    style="font-size: 22px;"></i>
                  <text class="talk">{{item.diggCount||0}}</text>
                </view>
                <view class="comment-tool flex center-v" @tap="toReply(2,item)">
                  <i class="iconfont icon-pinglun-dianjiqian" style="font-size: 20px;"></i>
                  <text class="talk">{{item.commentReplyList.list.length || 0}}</text>
                </view>
                <!-- <view class="comment-tool flex center-v">
                	<i :class="[msgInfo.isMyFavorite ? 'active iconfont icon-a-shoucangdianji' : 'iconfont icon-a-lujing218']"
                		style="font-size: 14px;"></i>
                	<text class="talk">{{msgInfo.favoriteCount}}</text>
                </view> -->
              </view>
            </view>
            <view class="comment-child" v-if="item.commentReplyList.list.length">
              <view class="child-item" v-for="(child,cindex) in item.commentReplyList.list" :key='child._id'
                @tap.stop="toReply(3,child)" @longpress.stop="delComment(1,child,cindex)">
                <view class="child-userInfo" style="display: inline;">
                  <text>{{(child.replyUserInfo.realName || child.replyUserInfo.nickName)}}</text>
                  <text>{{child.commentReplySecUserInfo ? '&nbsp回复&nbsp' :'&nbsp:&nbsp'}}</text>
                  <text
                    v-show="child.commentReplySecUserInfo">{{child.commentReplySecUserInfo.realName+'&nbsp:&nbsp'}}</text>
                </view>
                <text>{{child.replyText}}</text>
              </view>
              <view class="loadMoreComment">
                <text @tap='getCommentReplyList(item)'
                  v-if="item.commentReplyList.list.length < item.commentReplyList.page.count">查看更多</text>
                <text v-if="item.commentReplyList.page.currentPage>1">没有更多了</text>
              </view>
            </view>
          </view>
        </view>
      </view>
      <view v-else class="flex center" style="height: 40vh;">
        快来占领首评吧！
      </view>
    </view>
    <!-- 回复框浮层 -->
    <view class="replyCover" v-if="replyStatus" @tap.stop='changeCoverStatus(0)' catch:touchmove>
      <view class="input-container flex between center-v" @tap.stop
        :style="{bottom:keyboardH == 0 ? '0' : `${keyboardH}px`}">
        <view class="into flex center-v">
          <image :src="currentUserInfo.avatar" mode="aspectFill"></image>
          <textarea type="text" value="" v-model="commentText" confirm-type="send" auto-height :show-confirm-bar='false'
            :focus="focus" :adjust-position="false" @keyboardheightchange='keyboardheightchange'
            :placeholder="placeholder" @focus='focusChange' @tap.stop @blur="handleblur" />
        </view>
        <view class='send-meg flex center' @tap.stop="subReply">发布</view>
      </view>
    </view>



    <view class="dialog" v-if="shareSwitch">
      <view class="mask"></view>
      <view class="bottom-box">
        <view class="bottom-box-title">分享到</view>
        <view class="flex center bottom-share-box">
          <view class="saveBtn">
            <view class="menuIcon flex center">
              <image mode="aspectFit" src="/static/tabbar/kanban.svg" role="img" @tap.stop='goCompile'></image>
            </view>
            校友圈
          </view>
          <view class="shareBtn">
            <button open-type="share" class="iconfont"  type="default"  @click="closeShare">
              <view class="menuIcon flex center">
                <uni-icons type="weixin" size="100rpx" color="rgb(7,193,96)" style="display: block;"></uni-icons>
              </view>
            </button>
            分享给朋友
          </view>
        </view>
        <view class="cancelBtn" @tap.stop='shareSwitch=false'>
          取消
        </view>
      </view>
    </view>

	</view>
</template>

<script>
  import {
    mapState,
    mapMutations
  } from 'vuex'
  import {
    check_user_enterpriseRole
  } from '@/api/enterprise'
  import {
    applet_bbs_getMessage,
    applet_bbs_deleteMessage,
    applet_bbs_getCommentList,
    applet_bbs_getCommentReplyList,
    applet_bbs_setIsToped,
    bbs_toggleFavoriteForMessage,
    bbs_toggleLikeForMessage,
    bbs_createComment,
    bbs_createCommentReply,
    bbs_toggleLikeForComment,
    bbs_createForwardForMessage,
    bbs_deleteComment,
    bbs_deleteCommentReply,
    applet_bbs_cancelMessageToped
  } from '@/api/user/index.js'
  export default {
    data() {
      return {
        showMore: false,
        // 当前用户信息
        currentUserInfo: uni.getStorageSync('userInfo'),
        // 是否已关注
        follow: false,
        // 帖子id
        msgId: '',
        // 评论列表请求参数
        commentParams: {
          pageSize: 5,
          currentPage: 1,
          pageSize_reply: 5,
          currentPage_reply: 1
        },
        // 帖子详情
        msgInfo: {},
        // 评论列表
        commentList: [],
        // 评论框回复数据
        commentText: '',
        // 输入框聚焦
        focus: false,
        // 键盘高度
        keyboardH: 0,
        // 回复框显示状态
        replyStatus: false,
        // 输入框提示语
        placeholder: '留下你精彩的评论吧',
        // reply 类型
        replyType: '',
        // 发布评论的参数暂存
        replyParams: {},
        // bbs更新标识
        changTag: false,
        // 当前浏览者的企业角色信息
        userRoleInfo: {},
        // 企业id 留言板类型  企业/个人
        enterpriseId: '',
        // 是否留言板所有者控制留言板分享
        isFounder: false,
        shareSwitch:false,//分享弹窗开关
        personid:uni.getStorageSync('personid')
			};
		},
    computed: {
      ...mapState({
        followUserList: state => state.user.followUserList,
        userid: state => state.user.userid
      }),
      owerAndAuth() {
        if (this.enterpriseId) {
          if (this.userRoleInfo.isAdmin || this.userRoleInfo.isFounder) {
            return 2
          } else if (this.msgInfo.userid == this.userid) {
            return 1
          }
          return 0
        } else {
          let currentUser = this.userid || uni.getStorageSync('userid')
          if (this.msgInfo.ownerUserInfo && (this.msgInfo.ownerUserInfo.userid == this.userid)) {
            return 2
          } else if (this.msgInfo.userid == this.userid) {
            return 1
          }
          return 0
        }
      },
      // 九宫格视图
      calcIimg() {
        switch (this.msgInfo.images?.length) {
          case 1:
            return 'imgItem'
            break
          case 2:
            return 'imgItem2'
            break
          case 3:
            return 'imgItem3'
            break
          case 4:
            return 'imgItem4'
            break
          case 5:
          case 6:
            return 'imgItem6'
            break
          default:
            return 'imgItem9'
        }
      },
      // 分享图计算
      shareCover() {
        if (this.msgInfo.images?.length) {
          return this.msgInfo.images[0]
        } else if (this.msgInfo.files?.length) {
          return 'https://qiniu.chinardr.net/60347c5ad754736721e4c691_20220520170602.png'
        } else {
          return "https://qiniu.chinardr.net/photoalbum_60347c5ad754736721e4c691_202210171741310.png"
        }
      }
    },
    onLoad(opt) {
      // 获取上页面的帖子id获取数据
      if (opt && opt.msgId) {
        this.msgId = opt.msgId
        console.log(this.msgId,'this.msgId');
        this.getPostDetail()
        this.getCommentList()
        if (opt.navType) {
          this.toReply(1)
          this.changeCoverStatus(1)
        }
        this.isFounder = opt.isFounder ? JSON.parse(opt.isFounder) : false
        this.enterpriseId = opt.enterpriseId || ''
      }
      if (!this.followUserList.length) {
        this.$store.dispatch('user/get_followUserList');
      }
      if (this.isFounder) {
        uni.hideShareMenu()
      }
      if (this.enterpriseId) {
        this.checkRole()
      }
    },
    onShareAppMessage(res) {
      //console.log(res);
      let path = this.makeSharePath({
        jumpUrl: this.enterpriseId ?
          `/pages/user-bbs/post-details?msgId=${this.msgId}&enterpriseId=${this.enterpriseId}` :
          `/pages/user-bbs/post-details?msgId=${this.msgId}`,
        upchannel: "weixin_share"
      });
      let cover = this.shareCover
      let obj = {
        title: this.msgInfo.title,
        path: path,
        imageUrl: cover,
        type: 1,
      }
      return obj
    },
    onReachBottom() {
      if (!this.noMoreComment) {
        this.getCommentList()
      }
    },
    methods: {
      // 更新搜索页校友圈数据
      ...mapMutations('common', ['setSearchBbsUpdateFlag']),
      // 根据不同留言板类型重定向返回页面
      autoBack() {
        let pages = getCurrentPages()
        if (pages.length != 1) {
          return this.back()
        }
        if (this.enterpriseId) {
          uni.redirectTo({
            url: '/company-pages/business-mainpage?enterpriseId=' + this.enterpriseId
          })
        } else {
          let userid = this.userid || uni.getStorageSync('userid')
          if (this.msgInfo.ownerUserId && this.msgInfo.ownerUserId != userid) {
            uni.redirectTo({
              url: `/person-pages/user?personid=${this.msgInfo.ownerUserId}`
            })
          } else {
            uni.switchTab({
              url: '/tabBar/upload/index'
            })
          }
        }
      },
      // 点击头像跳转主页
      gotoUserPage(item) {
        if (item.userInfo.userid == item.ownerUserInfo.userid) {
          return
        }
        if (this.enterpriseId && item.userInfo.enterpriseId == this.enterpriseId && item.userInfo.isEnterpriseFounder) {

        }
        if (item.userInfo.userid != uni.getStorageSync('userid')) {
          this.navToAuto(item.userInfo)
        }
      },
      // 检查用户在当前企业角色，用于判断发帖权限
      checkRole() {
        let {
          enterpriseId
        } = this
        return check_user_enterpriseRole({
            enterpriseId
          })
          .then(res => {
            this.userRoleInfo = res
            // console.log(res);
          })
      },
      // 获取帖子详情
      getPostDetail() {
        // console.log(this.msgId,'sss');
        return applet_bbs_getMessage({
          messageId: this.msgId
        }).then(res => {
          this.msgInfo = res
          let tagList = [{
              id: '1',
              name: '留言',
              color: '#3F19DD'
            },
            {
              id: '2',
              name: '话题',
              color: '#37A2EB'
            },
            {
              id: '3',
              name: '讨论',
              color: '#BD4847'
            },
            {
              id: '4',
              name: '问答',
              color: '#CF9435'
            },
            {
              id: '5',
              name: '爱好',
              color: '#03B15A'
            },
          ]
          this.msgInfo.typeStyle = tagList[res.msgType - 1]
        })
      },
      // 获取帖子评论列表
      getCommentList() {
        if (this.noMoreComment) return
        let params = this.commentParams
        params.messageId = this.msgId
        return applet_bbs_getCommentList(params).then(res => {
            this.commentList.push(...res.list)
            if (res.page.currentPage < res.page.totalPage) {
              this.commentParams.currentPage++
              return
            }
            this.noMoreComment = true
            // console.log(res);
          })
          .catch(err => {
            //console.log(err);
          })
      },
      // 获取子评论列表
      getCommentReplyList(item) {
        // 根据当前子评论列表计算请求参数
        let replyListParams = item.commentReplyList.page
        let reqCurrentPage = parseInt(item.commentReplyList.list.length / 5) + 1
        let reqParams = {
          currentPage: reqCurrentPage,
          commentId: item.commentId,
          pageSize: 5
        }
        applet_bbs_getCommentReplyList(reqParams).then(res => {
          if (res) {
            let cutNum = (reqCurrentPage - 1) * 5
            // 裁切多余评论避免重复
            item.commentReplyList.list.splice(cutNum)
            item.commentReplyList.list.push(...res.list)
            // push列表更新最新page参数，供前端判断
            item.commentReplyList.page = res.page
          }
        })
      },
      // 帖子点赞
      postLike() {
        let params = {
          messageId: this.msgId,
          userid: uni.getStorageSync('userid')
        }
        bbs_toggleLikeForMessage(params).then(res => {
          // 对点赞标志，数量更改
          //console.log(res);
          this.msgInfo.isMyLike = !this.msgInfo.isMyLike
          if (this.msgInfo.isMyLike) {
            this.msgInfo.likeCount++
          } else {
            this.msgInfo.likeCount--
          }
          this.emmitChangeFlag()
          const params1 = {
            isMyLike: this.msgInfo.isMyLike,
            likeCount: this.msgInfo.likeCount,
            commentCount: this.msgInfo.commentCount,
            isMyFavorite: this.msgInfo.isMyFavorite,
            favoriteCount: this.msgInfo.favoriteCount,
          }
          this.setSearchBbsUpdateFlag(params1)
        })
      },
      // 帖子收藏
      postCollection() {
        let params = {
          messageId: this.msgId,
          userid: uni.getStorageSync('userid')
        }
        bbs_toggleFavoriteForMessage(params).then(res => {
          this.msgInfo.isMyFavorite = !this.msgInfo.isMyFavorite
          if (this.msgInfo.isMyFavorite) {
            this.msgInfo.favoriteCount++
          } else {
            this.msgInfo.favoriteCount--
          }
          this.emmitChangeFlag()
          const params2 = {
            isMyLike: this.msgInfo.isMyLike,
            likeCount: this.msgInfo.likeCount,
            commentCount: this.msgInfo.commentCount,
            isMyFavorite: this.msgInfo.isMyFavorite,
            favoriteCount: this.msgInfo.favoriteCount,
          }
          this.setSearchBbsUpdateFlag(params2)
        })
      },
      // 置顶帖子内容
      postTop() {
        if (this.msgInfo.isToped) {
          applet_bbs_cancelMessageToped({
            messageId: this.msgId
          }).then(res => {
            this.msgInfo.isToped = false
          }).catch(err => {
            //console.log(err);
          })
        } else {
          applet_bbs_setIsToped({
            messageId: this.msgId
          }).then(res => {
            this.msgInfo.isToped = true
          })
        }
        this.showMore = false
        // 发送置顶信号给上一页
        this.emmitChangeFlag()
      },
      // 转发帖子
      shareForMessage() {
        let params = {
          messageId: this.msgId,
          userid: this.userid || uni.getStorageSync('userid')
        }
        bbs_createForwardForMessage(params).then(res => {
          this.msgInfo.forwardCount++
        })

        if(this.userid==this.personid){
            this.shareSwitch=true
        }

      },
      //关闭分享弹窗
      closeShare(){
        this.shareSwitch=false
      },
      //去校友圈编辑发布页
      goCompile(){
       let messageBoard='bbs'
       uni.navigateTo({
         url:`/alumnus/release-news2?msgId=${this.msgId}&&type=${messageBoard}`
       })
       this.shareSwitch=false
      },
      // 关注贴主
      toFollow(id) {
        this.toggleFollow({
          userid: id
        })
      },
      // 删除当前帖子
      del() {
        uni.showModal({
          title: '确认删除本条留言?',
          success: (res) => {
            if (res.confirm) {
              //console.log('用户点击确定');
              applet_bbs_deleteMessage({
                messageId: this.msgId
              }).then(e => {
                // this.bbsList.splice(id, 1)
                this.emmitChangeFlag()
                uni.navigateBack()
                // 通知上一页删除
              }).catch(err => {
                //console.log(err);
              })
            } else if (res.cancel) {
              //console.log('用户点击取消');
            }
          },
          fail: (res) => {
            console.log(res)
          }
        })
        const params3 = {
          type: 3,
          isMyLike: this.msgInfo.isMyLike,
          likeCount: this.msgInfo.likeCount,
          commentCount: this.msgInfo.commentCount,
          isMyFavorite: this.msgInfo.isMyFavorite,
          favoriteCount: this.msgInfo.favoriteCount,
        }
        this.setSearchBbsUpdateFlag(params3)
      },
      // 评论预处理
      toReply(type, data) {
        this.changeCoverStatus(1)
        this.replyType = type
        if (type == 2) {
          this.placeholder = `回复 @${data.commentUserInfo.realName} :`
          this.replyParams = {
            commentReplyFirId: data.commentId,
            commentReplySecId: ''
          }
          return
        } else if (type == 3) {
          this.placeholder = `回复 @${data.replyUserInfo.realName} :`
          this.replyParams = {
            commentReplyFirId: data.commentReplyFirId,
            commentReplySecId: data.commentId
          }
          return
        }
        this.placeholder = '留下你精彩的评论吧'
      },
      // 发布评论
      subReply() {
        if (!this.commentText.length) {
          this.toast('请输入评论内容!')
          return
        }
        if (this.replyType == 1) {
          let params = {
            messageId: this.msgId,
            commentText: this.commentText
          }
          bbs_createComment(params).then(res => {
            this.commentList.splice(0, 0, res.retData)
            // 放入子评论列表初始参数
            this.commentList[0].commentReplyList = {
              list: [],
              page: {
                count: 0,
                currentPage: 1,
                pageSize: 3,
                totalPage: 1
              }
            }
            this.commentText = ''
            this.msgInfo.commentCount++
            const params4 = {
              isMyLike: this.msgInfo.isMyLike,
              likeCount: this.msgInfo.likeCount,
              commentCount: this.msgInfo.commentCount,
              isMyFavorite: this.msgInfo.isMyFavorite,
              favoriteCount: this.msgInfo.favoriteCount,
            }
            this.setSearchBbsUpdateFlag(params4)
          }).catch(err => {
            console.log(err)
          })
        } else {
          this.replyParams.commentText = this.commentText
          bbs_createCommentReply(this.replyParams).then(res => {
            for (let item of this.commentList) {
              if (item.commentId == res.retData.commentReplyFirId) {
                item.commentReplyList.list.splice(0, 0, res.retData)
                item.commentReplyList.page.count++
              }
            }
            this.msgInfo.commentCount++
            const params4 = {
              isMyLike: this.msgInfo.isMyLike,
              likeCount: this.msgInfo.likeCount,
              commentCount: this.msgInfo.commentCount,
              isMyFavorite: this.msgInfo.isMyFavorite,
              favoriteCount: this.msgInfo.favoriteCount,
            }
            this.setSearchBbsUpdateFlag(params4)
            this.replyParams = {}
            this.commentText = ''
          }).catch(err => {
            console.log(err)
          })
        }
        this.changeCoverStatus(0)
        this.emmitChangeFlag()
      },
      // 评论点赞
      postReplyLike(item) {
        bbs_toggleLikeForComment({
          commentId: item.commentId
        }).then(res => {
          item.isDigged = !item.isDigged
          if (item.isDigged) {
            item.diggCount++
          } else {
            item.diggCount--
          }
        })
      },
      // 删除评论
      delComment(type, data, cindex) {
        if (this.enterpriseId) {
          //评论人或企业管理员可以删除评论
          // if(!this.userRoleInfo.isAdmin && !this.userRoleInfo.isfounder && !data.isAuthor) {
          //   return
          // }
          //企业管理员可以删除评论
          if (!this.userRoleInfo.isAdmin && !this.userRoleInfo.isfounder) {
            return
          }
        } else {
          let commentAuthor
          if (type) {
            commentAuthor = (this.userid || uni.getStorageSync('userid')) == data.replyUserId
          } else {
            commentAuthor = (this.userid || uni.getStorageSync('userid')) == data.commentUserId
          }
          //评论人或者主页主人可以删除评论
          //if (!data.isOwnerUser && !commentAuthor) return
          //主页主人可以删除评论
          if (!data.isOwnerUser) return
        }

        uni.showActionSheet({
          itemList: ['删除评论'],
          success: (res) => {
            //console.log(res);
            uni.showModal({
              content: '确认删除此评论？',
              success: (e) => {
                //console.log();
                if (e.confirm) {
                  if (type) {
                    //console.log(data);
                    bbs_deleteCommentReply({
                      commentId: data.commentId
                    }).then(result => {
                      this.commentList.map((item, index) => {
                        if (item.commentId == data.commentReplyFirId) {
                          item.commentReplyList.list.splice(cindex, 1)
                          item.commentReplyList.page.count--
                          this.msgInfo.commentCount--
                        }
                      })
                      const params5 = {
                        type: 5,
                        isMyLike: this.msgInfo.isMyLike,
                        likeCount: this.msgInfo.likeCount,
                        commentCount: this.msgInfo.commentCount,
                        isMyFavorite: this.msgInfo.isMyFavorite,
                        favoriteCount: this.msgInfo.favoriteCount,
                      }
                      this.setSearchBbsUpdateFlag(params5)
                    })
                  } else {
                    //console.log(data);
                    bbs_deleteComment({
                      commentId: data.commentId
                    }).then(result => {
                      this.commentList.map((item, index) => {
                        if (item.commentId == data.commentId) {
                          this.commentList.splice(index, 1)
                          this.msgInfo.commentCount -= (item.commentReplyList.page.count + 1)
                        }
                      })
                      const params6 = {
                        type: 6,
                        isMyLike: this.msgInfo.isMyLike,
                        likeCount: this.msgInfo.likeCount,
                        commentCount: this.msgInfo.commentCount,
                        isMyFavorite: this.msgInfo.isMyFavorite,
                        favoriteCount: this.msgInfo.favoriteCount,
                      }
                      this.setSearchBbsUpdateFlag(params6)
                    })
                  }
                  this.emmitChangeFlag()
                }
              }
            })
          },
          fail: (err) => {
            //console.log(err);
          }
        })
      },
      // 更改评论浮层显示
      changeCoverStatus(code) {
        if (code) {
          this.replyStatus = true
          this.focus = true
          return
        }
        this.replyStatus = false
      },
      // 聚焦时修改高度
      focusChange(e) {
        // this.keyboardH = e.detail.height;
        console.log('输入框聚焦', e)
      },
      // 键盘改变高度时调整输入框
      keyboardheightchange(e) {
        this.keyboardH = e.detail.height;
        //console.log('键盘改变',e)
      },
      handleblur() {
        this.keyboardH = 0;
        console.log('失去焦点触发', this.keyboardH)
      },
      // 数据发生变更时更改更新标识，更新列表数据以达到同步数据
      emmitChangeFlag(type) {
        if (this.changTag) return
        this.changTag = true
      }
    },
    onUnload() {
      if (this.changTag) {
        if (this.enterpriseId) {
          return this.$store.state.common.eBbsUpdateFlag = true
        }
        this.$store.state.common.bbsUpdateFlag = {
          isChanged: true,
          bbsOwner: this.msgInfo.ownerUserId,
          type: ''
        }
      }
    }
  }
</script>

<style lang="scss">
.item {
	min-height: 100vh;
	background-color: #EDEDED;
	.item-detail {
		// min-height: 688.4rpx;
		background-color: #fff;
		padding: 0 30.79rpx;
		.topic {
			border-bottom: 1.81rpx solid #EFEFEF;
			min-height: 84.34rpx;
			.typeFlag {
				font-size: 12px;
				border-radius: 36.23rpx;
				width: 67.02rpx;
				height: 32.6rpx;
				margin-right: 9.05rpx;
        border: 1.81rpx solid;
        flex-shrink: 0;
			}
			.title {
				margin-left: 9.05rpx;
				font-size: 17px;
				font-weight: bold;
        word-break: break-all;
			}
		}
		.person-card {
			height: 143.11rpx;
			width: 100%;
			border-bottom: 1.81rpx solid #EFEFEF;
			.left {
				image {
					height: 97.82rpx;
					width: 97.82rpx;
					border-radius: 50%;
					margin-right: 41.66rpx;
				}
				.name {
					text {
						font-size: 17px;
						color: #CF9435;
						line-height: 54.34rpx;
					}
					.likeCount {
						font-size: 14px;
						color: #979697;
					}
				}
			}
			.right {
				.sign,.notSign {
					font-size: 12px;
					width: 126rpx;
					height: 49rpx;
					line-height: 49rpx;
					border-radius: 9.17rpx;
          padding: 0;
				}
				.notSign {
					color: #fff;
					background-color: #00425F;
				}
				.sign {
					background-color: #fff;
					color: #999999;
					border: 1.81rpx solid #999999;
				}
				button :after {
					border: none;
				}
			}
		}
		.desc {
			width: 100%;
			padding: 32.6rpx 0;
			border-bottom: 1.81rpx solid #EFEFEF;
			.descText {
				font-size: 17px;
				color: #595A5A;
        word-break: break-all;
			}
      .docView {
        margin-top: 18.11rpx;
        .doc {
          width: 100%;
          overflow: hidden;
          .fileName {
            color: #034462;
            margin-left: 9.05rpx;
            line-height: 34px;
          }
        }
      }
			.img {
				// width: 100%;
				margin-top: 32.6rpx;
        height: auto;
				flex-wrap: wrap;
				.imgItem,.imgItem2,.imgItem3,.imgItem4,.imgItem6,.imgItem9 {
					display: grid;
					grid-gap: 5.05rpx;
					image {
						width: 100%;
						height: 100%;
					}
					// background-color: #006666;
				}
				.imgItem {
					grid-template-columns: 2fr 1fr;
				}
				.imgItem2 {
					grid: 45vw / repeat(2,auto);
				}
				.imgItem3 {
					grid: 30vw / repeat(3,auto);
				}
				.imgItem4 {
					grid: repeat(2,45vw) / repeat(2,auto);
				}
				.imgItem6 {
					grid: repeat(2,30vw) / repeat(3,auto);
				}
				.imgItem9 {
					grid: repeat(3,30vw) / repeat(3,auto);
				}
			}
			.data {
				font-size: 14px;
				color: #979797;
        margin-top: 18.11rpx;
			}
		}
		.cz-box {
			line-height: 70.57rpx;
			.caidan {
				width: 60%;
				color: #888888;
        .item-tool {
          text {
            margin-left: 9.05rpx;
          }
          .active {
            color: #d24630;
          }
        }
 				.share {
					button {
						margin: 0;
						padding: 0;
						background-color: #fff;
            color: #888888;
					}
					button:after {
						border: none;
					}
				}
			}
			.more {
				color: #C5C6C7;
				.moreMenu {
					@keyframes toslider {
						from {
              font-size: 0;
							width: 0;
						}
						to {
							font-size: 14px;
							width: 220.94rpx;
						}
					}
					width: 220.94rpx;
					height: 54.34rpx;
          overflow: hidden;
					border-radius: 9.05rpx;
					font-size: 14px;
					color: #FFFFFF;
					animation: toslider 0.3s;
					text {
            flex: 1;
						line-height: 54.34rpx;
						text-align: center;
            background-color: #555353;
					}
					text:first-child {
						border-right: 1px solid #444444;
					}
          .scale {
            flex: 2;
          }
				}
			}
		}
	}
  .comment-area {
    box-sizing: border-box;
    margin-top: 18.11rpx;
    padding: 0 30.79rpx 72.46rpx;
    background-color: #fff;
    .list-title {
      font-size: 17px;
      font-weight: bold;
      height: 94.2rpx;
      line-height: 94.2rpx;
      border-bottom: 1px solid #E3E3E3;
    }
    .comment {
      margin: 27.17rpx 0;
      .comment-avatar {
        image {
        	height: 97.82rpx;
        	width: 97.82rpx;
        	border-radius: 50%;
        	margin-right: 41.66rpx;
        }
      }
      .comment-text {
        width: 100%;
        .comment-user text{
          font-size: 17px;
          word-break: break-all;
        }
        .comment-desc {
          margin: 21.73rpx 0 15.05rpx;
        }
        .comment-date{
          color: #CECFCF;
          font-size: 14px;
        }
        .comment-tool {
          flex: 1;
          justify-content: flex-end;
          color: #CECFCF;
          font-size: 14px;
          i {
            &.active {
              color: #d24630;
            }
          }
        }

        // 子评论
        .comment-child {
          margin-top: 18.11rpx;
          padding: 1.81rpx 18.11rpx 12.81rpx 12.86rpx;
          background-color: #F0F0F0;
          width: 100%;
          word-break: break-all;
          border-radius: 18.11rpx;
          box-sizing: border-box;
          font-size: 14px;
          .child-item {
            margin: 19.92rpx 0;
            .child-userInfo>text:nth-child(2) {
              color: #9a9a9a;
            }
          }
          .loadMoreComment {
            text {
              color: #9a9a9a;margin-top: 14.49rpx;
            }
          }

        }
      }
    }
  }
  .replyCover {
		position: fixed;
		bottom: 0;
		height: 100vh;
		width: 100%;
		z-index: 999;
		background-color: rgba(0,0,0,0.1);
    .input-container {
			position: fixed;
			width: 100%;
			min-height: 120.57rpx;
			z-index: 1000;
      border-radius: 27.17rpx;
			background-color: #FFF;
      padding: 27.17rpx 14.17rpx;
      box-sizing: border-box;
      .into {
      	width: 80%;
        min-height: 80.46rpx;
        background-color: #F0F0F0;
        border-radius: 45.28rpx;
        image {
          width: 60.69rpx;
          height: 60.69rpx;
          margin-left: 6px;
          border-radius: 50%;
        }
      	textarea {
      		min-height: 30rpx;
          width: 80%;
      		padding-left: 10px;
      		color: #333333;
      		font-size: 14px;
      	}
      }
      .send-meg {
        width: 18%;
        height: 54.34rpx;
      	// background-color: #1AAD19;
      	// color: #FFFFFF;
      	font-size: 17px;
      	border-radius: 9.05rpx;
      }
    }

  }
}



.dialog {
    position: fixed;
    top: 0;
    padding-top: 64px;
    left: 0;
    z-index: 11111;
    width: 100%;
    height: calc(100% - 64px);
    display: flex;
    flex-direction: column;

    .mask {
      position: absolute;
      left: 0;
      top: 0;
      background: rgba(0, 0, 0, 0.6);
      width: 100%;
      height: 100%;
    }

  }

  .bottom-box {
    position: absolute;
    z-index: 12;
    width: 100%;
    left: 0;
    bottom: 0;
    font-size: 32rpx;
    height: 450rpx;

    border-radius: 20rpx 20rpx 0 0;
    background-color: #fff;

    .bottom-box-title {
      padding-top: 20rpx;
      text-align: center;
    }

    .bottom-share-box {
      height: 280rpx;
    }

    .shareBtn,
    .saveBtn {
      flex: 1;
      text-align: center;
      color: #333;
      font-size: 24rpx;

      button {
        background: none;

        &::after {
          border: 0px;
        }
      }

      .menuIcon {
        width: 136rpx;
        height: 136rpx;
        margin: auto;
        background-color: #f0f0f0;
        margin-bottom: 14.49rpx;
        border-radius: 50%;

        image {
          width: 60%;
        }
      }
    }

    .cancelBtn {
      color: #333;
      font-size: 32rpx;
      height: 80rpx;
      margin: 0 40rpx;
      text-align: center;
      line-height: 80rpx;
      background-color: #f0f0f0;
      border-radius: 40rpx;
    }
  }
</style>
