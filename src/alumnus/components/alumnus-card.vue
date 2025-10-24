<template>
  <view>
    <view class="newsList flex">
      <view class="newsList-left">
        <image :src="detail.userInfo.avatar" @tap="toUser(detail)" mode="aspectFill" class="newsList-left-avatar">
        </image>
      </view>
      <view class="newsList-right">
        <view class="newsList-right-top">
          <text class="username">{{detail.userInfo.realName || detail.userInfo.nickName}}</text>
          <view class="active-details" v-if="detail.msgType == 2">
            <view class="flex">
              <view class="activename text-ellipsis">
                <text class="active" v-if="isOverDue||iscourse">{{isOverDue?'【活动】' : '【课程】'}}</text>
                <text class="native" v-else>【已过期】</text>
                {{detail.content}}
              </view>
            </view>
            <view class="date">
              <text class="date-style">日期:</text>
              <text class="date-detail"
                v-if="!detail.lessonSignUpList">{{(detail.activityIdInfo?detail.activityIdInfo.startDate:detail.extData.activityDate) |formatTime('YYYY年MM月DD日 HH:mm')}}</text>
              <!-- <text class="date-detail" v-if="!detail.lessonSignUpList">{{detail.activityIdInfo.startDate |formatTime('YYYY年MM月DD日 HH:mm')}}</text> -->
              <text class="date-detail" v-else>{{detail.extData.activityDate |formatTime('YYYY年MM月DD日 HH:mm')}}</text>

            </view>
            <view class="date">
              <text class="date-style">地址:</text>
              <text class="date-detail">{{detail.activityIdInfo.address || detail.extData.activityAddress}}</text>
            </view>
            <view class="flex activity">
              <view class="enroll flex center" v-if="isOverDue||iscourse"
                @tap.stop="toActivity(detail.lessonSignUpList?detail.extData.activitySignUpLink:detail.activityIdInfo._id)">
                报名入口</view>

              <view class="isOverDue flex center" v-else>报名入口</view>

              <!-- <uni-link :href="detail.exData.activitySignUpLink" class="enroll flex center"
								copyTips="复制成功,请前往浏览器打开" text="报名入口" color="#fff" fontSize="14px"
								 :showUnderLine="false">
							</uni-link> -->
              <!-- <view class="extension flex center">推广页</view> -->
            </view>
          </view>

          <!-- 留言板 -->
          <view class="active-details" v-if="detail.msgType == 3">
            <view>
              <view style="padding: 5px;">
                {{detail.content}}
              </view>
              <view class="activename text-ellipsis">
                <text class="active" style="color: #59ADFF;">【留言板】</text>
                {{detail.title}}
              </view>
              <view style="padding: 5px;">
                {{detail.permData.bbsText}}
              </view>
              <view style="margin-left: 14rpx;">
                <uni-link :href="detail.links[0].url" :text="detail.links[0].linkText || detail.links[0].url"
                  color="#034462"></uni-link>
              </view>
              <view v-for="(item,index) in detail.file" :key='index'
                @tap="downloadAndOpenDocument(item.fileUrl || item)"
                style="display: flex;align-items: center;margin-left: 10rpx;">
                <i class="iconfont icon-wendangwenjian" style="color: #034462; font-size: 25px;"></i>
                <view style="color: #034462;padding:5px;"> {{item.key}}</view>
              </view>
            </view>
          </view>

          <view class="ordinary-text" v-if="detail.msgType == 1">
            <text>{{detail.content}}</text>
            <view class="flex" v-if="detail.resumeInfo" @click="openResume(detail.resumeInfo.resumeUrl)">
              <view class="iconfont icon-fasongjianli resume-info-img flex center-v"></view>
              <view style="width: 200px;line-height: 90px;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;}">{{detail.resumeInfo.CircleRname||detail.userInfo.realName+'的简历'}}.{{suffix}}</view>
            </view>
          </view>
        </view>

        <view class="newsList-right-center">
          <view class="img-box">
            <view :class="calcIimg" v-if="detail.images[0]">
              <image v-for="(one,idx) in detail.images" :src="one" :key='idx'
                :mode="detail.images.length == 1 ? 'widthFix' : 'aspectFill'" @tap.stop="toScale(detail,idx)"
                lazy-load="true" show-menu-by-longpress="true">
              </image>
            </view>
            <view class="video" v-if="detail.videos.length" :style="{height:getVideoH(detail.videos[0])}">
              <image v-if="!showVideo" :src="detail.videos[0].url+'?vframe/jpg/offset/0'" class="cover" mode="widthFix"
                @tap.stop="play(idc)"></image>
              <image v-if="!showVideo" src="https://qiniu.chinardr.net/static/components/video/play.png" class="play"
                mode="aspectFit" @tap.stop="play(idc)"></image>
              <video :src="detail.videos[0].url" v-if="showVideo" controls autoplay
                style="width: 100%; height: 100%;"></video>
            </view>
          </view>

          <view class="message" v-if="detail.msgType == 3" @click="GoMessageBoard">留言板入口</view>

          <view class="location">{{detail.geolocation.location}}</view>
          <view class="active-tab between flex center-v">
            <view class="flex delete">
              <text class="flex">{{detail.cTime | getDateDiff}}</text>
              <text @tap.stop="delAlumni(detail._id)" v-if="detail.userid == userid" class="flex">删除</text>
            </view>

            <view style="display: flex; align-items: center;" v-if="privacy&&detail.userid==userid">
              <uni-icons type="staff" color="#9999" size="18"></uni-icons>
              <view>{{privacy}}</view>
            </view>

            <view class="tool flex right center-v">
              <view class="flex between center-v" @tap.stop="favorite(item,index)">
                <view
                  :class="[detail.isMyFavorite ? 'isFavorited':'',detail.isMyFavorite ? 'iconfont icon-a-shoucangdianji' : 'iconfont icon-a-lujing218']"
                  style="font-size: 14px;"></view>
                <text class="talk">{{detail.favoriteCount}}</text>
              </view>
              <view class="flex between center-v like" @tap.stop="like(item,index)">
                <view
                  :class="[detail.isMyLike ? 'isliked':'',detail.isMyLike ? 'iconfont icon-xindong-dianjihou' : 'iconfont icon-xindong-dianjiqian']"
                  style="font-size: 20px;"></view>
                <text class="talk">{{detail.likeCount}}</text>
              </view>
              <!-- 回复 -->
              <view class="flex between center-v" @tap.stop='replay(null,index)'>
                <view class="iconfont icon-pinglun-dianjiqian-big-copy" style="font-size: 20px; color: #9B9B9B;"></view>
                <text class="talk">{{detail.talkCount}}</text>
              </view>
            </view>
          </view>
        </view>


        <view class="flex center-h" style="width: 100%;" v-if="!showAll">

          <view class="newsList-right-bottom"
            v-if="detail.likeList.length>0 || detail.talklist.length>0||detail.activitySignUpList.length>0||detail.lessonSignUpList.length>0">

            <view class="friends flex center-v" @tap="isShowSignUpList = true"
              v-if="detail.msgType === 2&&(detail.activitySignUpList.length>0||detail.lessonSignUpList.length>0)">

              <image v-for="(item,index) in signUpListTop3" :key="index" :src="item.User.avatar" mode="aspectFill"
                class="Friends-image"></image>

              <text class="friends-enroll text-ellipsis">{{showSignUpFont}}</text>
            </view>

            <view class="likeList flex center-v"
              v-if="(detail.msgType === 1|| detail.msgType === 2) && detail.likeList.length">
              <view class="iconfont icon-xindong-dianjiqian"
                style="font-size: 19px;padding-top: 3.62rpx;color: #586B93;"></view>
              <view>
                <text v-for="(likeItem,fdx) in detail.likeList" class="like-item" :key="fdx">
                  {{likeItem.realName||likeItem.nickName}}{{fdx == detail.likeList.length-1 ? '' : ','}}
                </text>
              </view>
            </view>
            <view v-if="detail.talklist.length && detail.likeList.length"
              style="background-color: #ebebeb; width: 100%;height: 1px;"></view>
            <view class="taking" v-if="detail.talklist.length">
              <view class="talk-list flex"
                style="margin: 0 0 14.49rpx; flex-wrap: wrap; text-overflow: clip; overflow-wrap: anywhere;"
                @tap.stop='replay(t)' v-for="(t,idt2) in commentList" :key='idt2' @longpress="showDel(t,idt2)">

                <view style="width: 100%;">
                  <view class="text-ellipsis" style="display: inline-flex;max-width: 90%;">
                    <text class="taking-name text-ellipsis">{{t.fromUserInfo.realName||t.fromUserInfo.nickName}}</text>
                    <text class="taking-name text-ellipsis" v-if="t.toUserInfo.nickName">
                      <text style="color: #4a4a4a;">回复</text>
                      {{t.toUserInfo.realName || t.toUserInfo.nickName}}
                    </text>：
                  </view>
                  <text class="taking-content">{{t.content}}</text>
                </view>
              </view>
              <view class="talkMore" v-if="!showAll && detail.talklist.length >= 10" @tap="todetail(detail)">
                查看全部
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>




    <view class="flex center-h" style="width: 100%;" v-if="showAll">
      <view class="newsList-bottom"
        v-if="detail.activitySignUpList.length>0||detail.talklist.length>0||detail.activitySignUpList.length>0">
        <view class="friends flex center-v" @tap="isShowSignUpList = true"
          v-if="detail.msgType === 2&&detail.activitySignUpList.length>0">
          <image v-for="(item,index) in signUpListTop3" :key="index" :src="item.User.avatar" mode="aspectFill"
            class="Friends-image"></image>
          <text class="friends-enroll text-ellipsis">{{showSignUpFont}}</text>
        </view>
        <view class="likeList flex center-v"
          v-if="(detail.msgType === 1 || detail.msgType === 2) && detail.likeList.length">
          <view class="comIcon iconfont icon-xindong-dianjiqian"></view>
          <!-- <text v-for="(fondItem,fdx) in detail.fondList" class="fond-item" :key="fdx">
					{{fondItem.nickName || '靓仔'}}{{fdx == detail.fondList.length-1 ? '' : ','}}
					</text> -->
          <view>
            <image v-for="(likeItem,fdx) in detail.likeList" :key="fdx" :src="likeItem.avatar" mode="aspectFill"
              class="fondAvatar"></image>
          </view>
        </view>
        <view v-if="detail.talklist.length && detail.likeList.length"
          style="background-color: #ebebeb; width: 100%;height: 1px;"></view>
        <view class="taking flex" v-if="detail.talklist.length">
          <view class="comIcon iconfont icon-pinglun-dianjiqian-big-copy"></view>
          <view style="width: 100%;">
            <view class="talk-list flex" style="margin: 0 0 14.49rpx;" @tap.stop='replay(t)'
              v-for="(t,idt) in detail.talklist" :key='idt' @longpress="showDel(t,idt)">
              <image :src="t.fromUserInfo.avatar" mode="aspectFill"></image>
              <view class="talk-box">
                <view>
                  <text class="taking-name">
                    {{t.fromUserInfo.realName||t.fromUserInfo.nickName}}
                  </text>
                </view>
                <view class="flex" style="flex-wrap: wrap;">
                  <view class="taking-name" v-if="t.toUserInfo ">
                    <text style="color: #4a4a4a;">回复</text>
                    {{t.toUserInfo.realName || t.toUserInfo.nickName}} ：
                  </view>
                  <text class="taking-content">{{t.content}}</text>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <view class="replayCover" v-if="onreplay" @tap.stop='closereplay' catch:touchmove>
      <!-- :style="{bottom:keyboardH == 0 ? '0' : `${keyboardH/0.552}rpx`}" 键盘升起改变问题 -->
      <!-- <alumnus-emoji style="position: fixed;bottom: 0;width: 100%;"
			 v-if='showEmoji' @clickEmoji="addEmoji">
				emoji组件-暂未完成
			</alumnus-emoji> -->
      <view class="input-container flex between center-v" :style="{bottom:keyboardH == 0 ? '0' : `${keyboardH}px`}">
        <view class="into">
          <input type="text" value="" v-model="content" confirm-type="send" :focus="focus" :adjust-position="false"
            @keyboardheightchange='keyboardheightchange' :placeholder="placeholder" @focus='focusChange' @tap.stop
            @confirm="submit" @blur="handleblur" />
        </view>
        <!-- <view class="emoji" @tap.stop="showEmojiCard">{{showEmoji ? '键盘':'表情'}}</view> -->
        <view class='send-meg' :disabled="subCheck" @tap="submit">发送</view>
      </view>
    </view>

    <view class="dialog" v-if="isShowSignUpList">
      <view class="mask"></view>
      <view class="bottom-box">
        <view class="bottom-box-title">活动报名详情<uni-icons type="closeempty" color="#000" size="36.23rpx"
            @tap="isShowSignUpList = false" class="close"></uni-icons>
        </view>
        <view class="bottom-share-box">
          <view class="bottom-list" v-for="item in (detail.activitySignUpList)" v-if="detail.activitySignUpList">
            <image :src="item.User.avatar" @tap.stop="toUser(item.User)" mode="scaleToFill" class="avatar"></image>
            <text class="signUpName">{{item.activitySignUp&&item.activitySignUp.realName||item.User.nickName}}</text>
            <text class="signUpTime">报名时间：{{showSignUpTime(item)}}</text>
          </view>

          <view class="bottom-list" v-for="item in (detail.lessonSignUpList)" v-if="detail.lessonSignUpList">
            <image :src="item.User.avatar" @tap.stop="toUser(item.User)" mode="scaleToFill" class="avatar"></image>
            <text class="signUpName">{{item.activitySignUp&&item.activitySignUp.realName||item.User.nickName}}</text>
            <text class="signUpTime">报名时间：{{showSignUpTime(item)}}</text>
          </view>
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
    delete_friend_circle,
    add_comment,
    toggle_like,
    toggle_favorite,
    friendCircleTalk_delete
  } from '@/api/friend/index.js'
  import {
    EventBus
  } from '@/utils/event-bus.js';
  export default {
    data() {
      return {
        detail: {}, //接收校友圈页面传值
        userid: uni.getStorageSync('userid'),
        onreplay: false, // 评论框
        placeholder: '评论', // 评论提示
        focus: false, // 焦点
        content: '', // 评论内容
        toUserId: null, // 回复目标id
        showVideo: null, // 控制视频播放
        Collected: false, // 收藏图标控制
        keyboardH: 0, // 输入框高度控制
        isShowSignUpList: false,
        courseItem: '',
        privacy: '', //隐私
        suffix: '', //简历后缀名
        privacyList: [{
            type: 'FC_PERM_001',
            desc: '仅自己可见'
          },
          {
            type: 'FC_PERM_002',
            desc: '仅互相关注可见'
          },
          {
            type: 'FC_PERM_003',
            desc: '仅校友可见'
          }
        ]
      };
    },
    computed: {
      calcIimg() {
        switch (this.detail.images.length) {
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
      commentList() {
        if (this.detail.talklist.length > 10) {
          return this.detail.talklist.slice(0, 10)
        }
        return this.detail.talklist
      },
      //活动是否过期
      isOverDue() {
        try {
          return this.detail.activityIdInfo && new Date(this.detail.activityIdInfo.startDate) > new Date();
        } catch (error) {
          return false
        }
      },
      //课程是否过期
      iscourse() {
        try {
          return this.detail.lessonSignUpList && new Date(this.detail.extData.activityDate) > new Date();
        } catch (error) {
          return false
        }
      },
      signUpListTop3() {
        if (this.detail.lessonSignUpList) {
          return this.detail.msgType === 2 ? this.detail.lessonSignUpList.filter((item, index) => index <= 2) : []
        } else if (this.detail.activitySignUpList) {
          return this.detail.msgType === 2 ? this.detail.activitySignUpList.filter((item, index) => index <= 2) : []
        } else {
          return []
        }
      },
      // signUpListTop3(){
      //        if(this.detail.lessonSignUpList){
      //           return this.detail.msgType===2?this.detail.lessonSignUpList.filter((item,index)=> index<=2):[]
      //        }else{
      //          return this.detail.msgType===2?this.detail.activitySignUpList.filter((item,index)=> index<=2):[]
      //        }
      //      },
      showSignUpFont() {
        let showString = "";
        this.signUpListTop3.map(item => {
          showString += `${item.activitySignUp&&item.activitySignUp.realName||item.User.nickName}、`
        })
        showString = showString.substr(0, showString.length - 1);
        if (this.detail.activitySignUpList && this.detail.activitySignUpList.length > 3) {
          showString += `等${this.detail.activitySignUpList.length}位好友`
        }
        showString += `已报名`
        return showString
      },

    },
    props: {
      item: { // 校友圈列表item数据
        type: Object,
        default: {}
      },
      idc: { // 当前item在列表下标
        type: Number
      },
      showAll: {
        type: Boolean,
        default: false
      }
    },
    created() {
      this.detail = this.item
      if(this.detail.resumeInfo){
        /*只获取文件后缀名*/
        this.suffix = this.detail.resumeInfo.resumeName.substring(this.detail.resumeInfo.resumeName.lastIndexOf(".") + 1);
      }
      // console.log('this.item', this.detail.userid,this.userid);

      for (var i = 0; i <= this.privacyList.length - 1; i++) {
        let item = this.privacyList[i];
        if (this.detail.permData) {
          if (item.type == this.detail.permData.hasPermGroupType) {
            return this.privacy = item.desc
          }
        }
      }

    },
    watch: {
      item: { // 接收item数据供本地修改
        handler(n, o) {
          if (n) {
            this.detail = n
          }
        },
        immediate: true,
        deep: true
      }
    },
    methods: {
      // 更新搜索页校友圈数据
      ...mapMutations('common', ['setSearchCircleUpdateFlag']),
      // 前往个人主页
      toUser(item) {
        if (!item.userid) {
          item.userid = item._id;
        }

        // if(this.detail && this.detail.userInfo.isEnterpriseFounder && this.detail.userInfo.enterpriseId){
        // 	this.navToEnterprise( this.detail.userInfo);
        // }
        // else{
        // 	this.navToUser(this.detail)
        // }

        this.navToAuto(item)
      },


      // 去留言板页面
      GoMessageBoard() {
        uni.navigateTo({
          url: `/pages/user-bbs/post-details?msgId=${this.detail.messageId}`
        })
      },
      //打开简历
      openResume(resumeUrl) {
        // 下载至本地打开
        this.downloadAndOpenDocument(resumeUrl);
      },
      // 查看大图
      toScale(detail, index) {
        if (!detail.lessonSignUpList) {
          if (detail.msgType == 2 && this.isOverDue) {
            this.toActivity(detail.activityIdInfo._id)
          } else {
            this.$emit('scaleImg', detail.images, index)
          }
        } else {
          if (detail.msgType == 2 && this.iscourse) {
            this.toActivity(detail.extData.activitySignUpLink)
          } else {
            this.$emit('scaleImg', detail.images, index)
          }
        }



      },
      // 评论
      replay(t) {
        this.onreplay = true
        this.focus = true
        this.toUserId = t?.fromUserId || null
        this.placeholder = t?.fromUserInfo ? `回复@${t.fromUserInfo.realName || t.fromUserInfo.nickName}` :
          '评论'
      },
      // 发表评论
      async submit() {
        if (!this.content.length) {
          this.toast('请输入内容后重试！')
          return
        }
        const params = {
          content: this.content,
          messageId: this.detail._id,
          fromUserId: uni.getStorageSync('userid') || null,
          toUserId: this.toUserId || null
        }
        let textCheck = await this.sensitiveDetection(params.content)
        if (!textCheck) {
          return
        }
        return add_comment(params).then(res => {
          this.detail.talklist.splice(0, 0, res)
          // console.log(this.detail)
          this.detail.talkCount++
          this.content = ''
          this.closereplay()
          this.updateCircle()
          // console.log(this.$store)
          const params1 = {
            isMyLike: this.detail.isMyLike,
            likeCount: this.detail.likeCount,
            talkCount: this.detail.talkCount,
            isMyFavorite: this.detail.isMyFavorite,
            favoriteCount: this.detail.favoriteCount,
          }
          this.setSearchCircleUpdateFlag(params1)
          // 发往上级页面数据
          // const channel = this.getOpenerEventChannel()
          // channel.emit('circleTalkChange',{data: params1})
          // EventBus.$emit('talkChange', params1)
        })
      },
      getVideoH(vi) {
        let height = 550 * (vi.videoInfo?.height ||  vi.height) / (vi?.videoInfo?.width || vi.width)
        return Math.ceil(height) + "rpx";
      },
      // 关闭回复
      closereplay() {
        this.onreplay = false
        // this.focus = false
        this.placeholder = '评论'
      },
      // 控制视频播放
      play(index) {
        console.log(index,'index');
        EventBus.$emit('playAlumnus', index)
      },
      handleblur() {
        this.keyboardH = 0;
        // console.log('失去焦点触发',this.keyboardH)
      },
      keyboardheightchange(e) {
        this.keyboardH = e.detail.height;
        // console.log('item',this.idc,'键盘高度变化',this.keyboardH)
        // this.showEmoji=false
        // this.closereplay()
      },
      // 输入框聚焦时抬起输入框高度  在keyboardheightchange 修改会导致部分情况无法升起高度
      focusChange(e) {
        this.keyboardH = e.detail.height;
        // console.log('输入框聚焦',e)
      },
      // 点赞
      like(item, idx) {
        const params = {
          objectId: item._id,
          objectType: "circle_message",
          userid: this.userid,
          //不填likedValue(string),后台自动切换点赞,传入likedValue设置给传入的值
          //likedValue:(!this.detail.isMyLike + "")
        }
        return toggle_like(params).then(res => {
          // console.log(res)
          this.detail.isMyLike = !this.detail.isMyLike
          let userInfo = this.getMyCardInfo()
          if (this.detail.isMyLike) {
            params.nickName = userInfo.nickName
            params.realName = userInfo.realName
            params._id = this.userid
            params.avatar = userInfo.avatar
            this.detail.likeList.push({
              ...params
            }, )
            // console.log(this.detail)
            this.detail.likeCount++
          } else {
            this.detail.likeList.forEach((n, idl) => {
              if (userInfo.userid == n.userid) {
                this.detail.likeList.splice(idl, 1)
                this.detail.likeCount--
                // console.log(this.detail)
              }
            })
          }
          this.updateCircle()
          const params2 = {
            isMyLike: this.detail.isMyLike,
            likeCount: this.detail.likeCount,
            talkCount: this.detail.talkCount,
            isMyFavorite: this.detail.isMyFavorite,
            favoriteCount: this.detail.favoriteCount,
          }
          this.setSearchCircleUpdateFlag(params2)
          // EventBus.$emit('likeChange', params1)
          // 发往上级页面数据
          // const channel = this.getOpenerEventChannel()
          // channel.emit('circleLikeChange',{data: params1})
        })
      },
      // 收藏校友圈
      favorite(item, idx) {
        const params = {
          objectId: item._id,
          objectUrl: item._id,
          objectType: "circle_message",
          userid: this.userid,
          //不填favoritedValue(string),后台自动切换收藏,传入favoritedValue设置给传入的值
          //favoritedValue:(!this.detail.isMyFavorite + "")
        }
        return toggle_favorite(params).then(res => {
          // console.log(res)
          this.detail.isMyFavorite = !this.detail.isMyFavorite
          if (this.detail.isMyFavorite) {
            this.detail.favoriteCount++
          } else {
            this.detail.favoriteCount--
          }
          this.updateCircle()
          const params3 = {
            isMyLike: this.detail.isMyLike,
            likeCount: this.detail.likeCount,
            talkCount: this.detail.talkCount,
            isMyFavorite: this.detail.isMyFavorite,
            favoriteCount: this.detail.favoriteCount,
          }
          this.setSearchCircleUpdateFlag(params3)
          // 发往上级页面数据
          // const channel = this.getOpenerEventChannel()
          // channel.emit('circleFavoriteChange',{data: params1})
          // EventBus.$emit('favoriteChange', params1)
        })
      },
      // 跳转详情
      todetail(detail) {
        // uni.setStorageSync('detail',detail)
        uni.navigateTo({
          url: `./monents-item?msgId=${detail._id}`,
        })
      },
      // 删除校友圈
      delAlumni(id) {
        uni.showModal({
          title: '',
          content: '确认删除此条动态？',
          confirmColor: '#B6282C',
          confirmText: '删除',
          success: (res) => {
            if (res.confirm) {
              return delete_friend_circle({
                messageId: id
              }).then(e => {
                this.$emit('delAlumnus', this.idc)
                this.detail.del = true
                this.updateCircle()
              })
            } else if (res.cancel) {
              // 做点啥
            }
          }
        })
      },
      // 删除评论
      showDel(item, index) {
        if (this.userid !== item.fromUserId) return
        uni.showActionSheet({
          itemList: ['删除评论'],
          success: (res) => {
            if (res.tapIndex == 0) {
              uni.showModal({
                content: '删除后无法恢复，是否删除？',
                confirmColor: '#dd524d',
                success: (e) => {
                  if (e.confirm) {
                    return friendCircleTalk_delete({
                      talkId: item._id
                    }).then(result => {
                      this.toast('删除成功！')
                      this.detail.talklist.splice(index, 1)
                      this.detail.talkCount--
                      this.updateCircle()
                      const params4 = {
                        isMyLike: this.detail.isMyLike,
                        likeCount: this.detail.likeCount,
                        talkCount: this.detail.talkCount,
                        isMyFavorite: this.detail.isMyFavorite,
                        favoriteCount: this.detail.favoriteCount,
                      }
                      this.setSearchCircleUpdateFlag(params4)
                      // EventBus.$emit('talkChange', params1)
                      // 发往上级页面数据
                      // const channel = this.getOpenerEventChannel()
                      // channel.emit('circleTalkChange',{data: params1})
                    })
                  }
                }
              })
            }
          }
        })
      },
      // 获取点赞评论等数据变化用于更新数据
      updateCircle() {
        let pages = getCurrentPages()
        let currentPage = pages[pages.length - 1] //获取当前页面的对象
        let url = currentPage.route
        // console.log(url)
        if (url != 'alumnus/alumni-Moments') {
          this.$store.commit('user/set_friCircleUpdate', this.detail)
        }
      },
      //跳转至活动
      toActivity(id) {
        // console.log('detail',this.detail);
        if (this.detail.lessonSignUpList) {
          if (id.linkUrl && id.linkUrl.indexOf('http') >= 0 ? true : false) {
            uni.navigateTo({
              url: `/me-pages/about?url=${encodeURIComponent(id.linkUrl)}`
            })
          } else {
            uni.navigateTo({
              url: '/util_pages/apply-page?id=' + id._id
            })
          }

        } else {
          // console.log('3333333333333333');
          let inApplet = this.detail.extData.link && this.detail.extData.link.indexOf('http') >= 0 ? true : false
          if (this.detail.extData.link) {
            uni.navigateTo({
              url: `/me-pages/about?url=${encodeURIComponent(this.detail.extData.link)}`
            })
          } else {
            uni.navigateTo({
              url: `/util_pages/activity-detail?actId=${id}`
            })
          }
          // uni.navigateTo({
          //   url: `/util_pages/activity-detail?actId=${id}`
          // })
        }

      },

      showSignUpTime(item) {
        let signUpTime = new Date(item.activitySignUp.cTime)
        let now = new Date();

        let diff = (now - signUpTime) / (1000 * 60);

        if (diff < 60) {
          return `${Math.floor(diff)}分钟前`
        }
        diff = Math.floor(diff / 60)
        if (diff < 24) {
          return `${diff}小时前`
        }
        diff = Math.floor(diff / 24)
        return `${diff}天前`
      },

      gotoUserPage(item) {

        console.log('item', item);

        // uni.redirectTo({
        //   url: `/person-pages/user?personid=${id}`
        // })
      }

    }
  }
</script>

<style lang="scss">
  .img-box {
    flex-wrap: wrap;

    .imgItem,
    .imgItem2,
    .imgItem3,
    .imgItem4,
    .imgItem6,
    .imgItem9 {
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
      grid: 271.73rpx / repeat(2, auto);
    }

    .imgItem3 {
      grid: 177.6rpx / repeat(3, auto);
    }

    .imgItem4 {
      grid: repeat(2, 271.73rpx) / repeat(2, auto);
    }

    .imgItem6 {
      grid: repeat(2, 177.6rpx) / repeat(3, auto);
    }

    .imgItem9 {
      grid: repeat(3, 177.6rpx) / repeat(3, auto);
    }

    .video {
      position: relative;

      .cover {
        margin: auto;
        display: block;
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
  }

  .replayCover {
    position: fixed;
    bottom: 0;
    height: 100vh;
    width: 100%;
    z-index: 999;
    background-color: rgba(0, 0, 0, 0.1);

    .input-container {
      position: fixed;
      // bottom: 0;
      width: 100%;
      height: 90.57rpx;
      z-index: 1000;
      background-color: #F1F1F1;

      .into {
        width: 80%;

        input {
          background-color: #FFFFFF;
          height: 58rpx;
          padding-left: 10px;
          color: #333333;
          font-size: 14px;
          border-radius: 9.05rpx;
        }
      }

      .send-meg {
        width: 130rpx;
        height: 58rpx;
        line-height: 56rpx;
        background-color: #1AAD19;
        color: #FFFFFF;
        text-align: center;
        font-weight: 600;
        font-size: 12px;
        margin-right: 10rpx;
        border-radius: 9.05rpx;
      }
    }
  }

  .newsList {
    margin-top: 36.23rpx;
    margin-bottom: 38.94rpx;

    .newsList-left {
      width: 132.55rpx;

      .newsList-left-avatar {
        height: 95.47rpx;
        width: 95.47rpx;
        border-radius: 50%;
        margin: 0 22.1rpx 0 29.16rpx;
      }
    }

    .newsList-right {
      width: 548.91rpx;

      .newsList-right-top {
        margin-top: 9.42rpx;

        .username {
          font-size: 17px;
          font-weight: bold;
          color: #4a4a4a;
        }

        .active-details,
        .ordinary-text {
          margin-top: 20.79rpx;

          .active {
            width: 200rpx;
            flex-wrap: nowrap;
            line-height: 22.23rpx;
            font-size: 17px;
            color: #D24630;
            margin-left: -14.49rpx;
          }

          .native {
            width: 200rpx;
            flex-wrap: nowrap;
            line-height: 22.23rpx;
            font-size: 17px;
            color: #59ADFF;
            margin-left: -14.49rpx;

          }

          .activename {
            font-size: 17px;
          }

          .date {
            margin-top: 12.68rpx;

            .date-style {
              font-size: 14px;
              color: #5A5A5A;
            }

            .date-detail {
              font-size: 14px;
              margin-left: 12.68rpx;
            }
          }

          .activity {
            font-size: 12px;
            color: #FFFFFF;
            margin-top: 18.11rpx;

            .enroll,
            .extension {
              height: 45.28rpx;
              width: 137.68rpx;
              margin-right: 32.6rpx;
              border-radius: 25.92rpx;
              background-color: #59adff;
            }

            .isOverDue,
            .extension {
              height: 45.28rpx;
              width: 137.68rpx;
              margin-right: 32.6rpx;
              border-radius: 25.92rpx;
              background-color: #999;

            }

            .extension {
              background-color: #eea14e;
            }
          }
        }
      }
    }

    .newsList-right-center {
      margin: 25.36rpx 0 19.92rpx 0;

      .active-image {
        width: 548.91rpx;
        height: 307.97rpx;
      }

      .location {
        margin-top: 10.86rpx;
        color: #586B93;
        font-size: 11px;
      }

      .active-tab {
        // width: 548.91rpx;
        width: 601.91rpx;
        margin-top: 10.86rpx;
        font-size: 11px;
        color: #9B9B9B;

        .delete {
          // width: 180.88rpx;

          text {
            // margin-right: 18.11rpx;
            margin-right: 8.11rpx;
          }
        }

        .tool {

          // width: 170.75rpx;
          .isFavorited {
            color: #d24630;
          }

          .like {
            // margin: 0 27.17rpx;
            margin: 0 12.17rpx;
            color: #9B9B9B;

            .isliked {
              color: #d24630;
            }
          }

          .talk {
            margin-left: 9.05rpx;
          }
        }

      }
    }
  }

  .newsList-right-bottom,
  .newsList-bottom {
    width: 97%;
    background-color: #f1f1f1;
    border-radius: 12.05rpx;
    padding: 12.05rpx;

    .friends {
      height: 79.71rpx;
      margin: 0 10.86rpx;

      .Friends-image {
        width: 54.34rpx;
        height: 54.34rpx;
        margin-right: 10.86rpx;
        border-radius: 50%;
      }

      .friends-enroll {
        font-size: 12px;
        color: #919191;
      }
    }

    .comIcon {
      font-size: 19px;
      color: #586B93;
      margin-right: 18.11rpx;
    }

    .likeList {
      margin-bottom: 10.86rpx;

      // flex-wrap: wrap;
      .like-item {
        font-size: 14px;
        color: #586B93;
        margin-right: 7.43rpx;
      }

      .fondAvatar {
        width: 72.46rpx;
        height: 72.46rpx;
        border-radius: 9.05rpx;
        margin-right: 11.3rpx;
      }
    }

    .taking {
      // border-top: 1px solid #ebebeb;
      overflow-wrap: anywhere;
      padding-top: 10.86rpx;
      font-size: 14px;
      overflow: hidden;
      color: #4a4a4a;

      .talk-list {
        width: 99%;
        overflow: hidden;
      }

      .talk-box {
        width: 80%;

        .taking-content {
          overflow-wrap: anywhere;
        }
      }

      .taking-name {
        color: #586B93;
      }

      image {
        margin-right: 18.11rpx;
        width: 72.46rpx;
        height: 72.46rpx;
        border-radius: 9.05rpx;
      }

      .taking-content {
        margin: 0 11.43rpx 9.05rpx 0;
        color: #4a4a4a;
        word-break: break-all;
      }
    }
  }

  .newsList-right-bottom {
    .taking {
      margin-left: 9.06rpx;
    }
  }

  .newsList-bottom {
    width: 85%;
  }

  .dialog {
    position: fixed;
    top: 0;
    padding-top: 64px;
    left: 0;
    z-index: 11;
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
    height: 800rpx;

    border-radius: 20rpx 20rpx 0 0;
    background-color: #fff;

    .bottom-box-title {
      padding-top: 20rpx;
      text-align: center;
      position: relative;

      .close {
        position: absolute;
        right: 30rpx;
      }
    }

    .bottom-share-box {
      overflow: auto;
      height: 700rpx;
      padding: 60rpx 60rpx 0;

      .bottom-list {
        position: relative;
        padding-left: 130rpx;
        display: flex;
        flex-direction: column;
        height: 130rpx;
        border-bottom: 1px solid #ECECEC;
        margin-bottom: 20rpx;

        .avatar {
          position: absolute;
          left: 0;
          top: 0;
          height: 95.47rpx;
          width: 95.47rpx;
          border-radius: 50%;
        }

        .signUpName {
          color: #3D3D3D;
          font-size: 32rpx;
          margin-bottom: 20rpx;
        }

        .signUpTime {
          color: #9B9B9B;
          font-size: 24rpx;
        }
      }
    }

  }

  .message {
    height: 45.28rpx;
    width: 137.68rpx;
    margin-right: 32.6rpx;
    border-radius: 25.92rpx;
    background-color: #59adff;
    line-height: 45.28rpx;
    text-align: center;
    font-size: 12px;
    color: #fff;
    margin-top: 22rpx;
  }


  .resume-info-img {
    font-size: 102.46rpx;
    margin-right: 36.23rpx;
  }
</style>
