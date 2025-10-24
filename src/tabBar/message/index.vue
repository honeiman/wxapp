/*
* @Description: 聊天列表页
* @Version: 1.0.0
* LYW
*/
<template>
  <view class="wrapper">
    <!-- <view slot="left" class="magnifier">
			<i class="iconfont icon-sousuodianjihou" @tap="toSearch"></i>
		</view> -->
    <auth-popup @changeImlist="changeConversationList"></auth-popup>
    <uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :status-bar="true" title="消息" />
    <message-tabs :tabs="messageTabs" />
    <view class="group-wapper" :style="{paddingBottom: iostabbarHeight ===0 ? '144.92rpx' : '217.39rpx'}"
      @touchstart="handleEditToggle">
      <view class="group">
		<!-- AI会话列表 -->
		<wkiwi-action :options="options" :messagesList="chatGPT_groups" @removehistory="removehistory"></wkiwi-action>
		<!-- IM会话列表 -->
        <wkiwi-action :options="options" :messagesList="groups" @removehistory="removehistory"></wkiwi-action>


        <!--          <view class="message-list" v-for="item in groups" :key="item.conversationID">
                  <TUI-conversation-item :data-type="item.type" @setCurruntConversationID="setCurruntConversationID" @removehistory="removehistory" :conversation="item" :curruntConversationID="currunt_conversationID"></TUI-conversation-item>
               </view> -->


      </view>
      <!-- <loading v-model="loading" v-if="loading === 'loading'"></loading> -->
    </view>
    <view class="bottom-back">
      <view class="bottom-area">
        <view v-if="showSelectTag" class="conversation-bubble" @tap.stop="handleEditToggle">
          <view v-for="(item, index) in array" :key="index" class="picker" :data-name="item.name" @tap="handleOnTap">
            {{ item.name }}
          </view>
        </view>
        <image @tap="showMore" class="btn-show-more" src="https://qiniu.chinardr.net/static/im/assets/add.svg"></image>

      </view>
    </view>
  </view>
</template>

<script>
  import {
    mapState
  } from 'vuex'
  import {
    list_im_group,
    del_im_group,
    chatGPT_deleteHistoryAll,
    chatGPT_lastHistory,
  } from '@/api/im';
  import {
    get_my_centre
  } from '@/api/user'
  import wkiwiAction from '@/components/tui-conversation/conversation-item/wkiwi-action';
  //import TUIMessageList from '@/components/tui-chat/message-list/index';
  import wxauth from '@/utils/wxauth.js'
  import dayjs from "dayjs";
  import {
    parseText_2
  } from '@/components/base/message-facade';
  import {
    caculateTimeago
  } from '@/components/base/common';
  export default {
    data() {
      return {
        options: [{
            text: "置顶",
            style: {
              backgroundColor: "#C7C6CD"
            }
          },
          {
            text: "删除",
            style: {
              backgroundColor: "#dd524d"
            }
          }
        ],
        isActive: false,
        groups_history: [],
        tmp_groups: [],
        currunt_conversationID: 0,
        messageTabs: [{
            _id: 1,
            name: '收到的赞',
            count: 0,
            path: '/message/received-likes'
          },
          {
            _id: 2,
            name: '评论回复',
            count: 0,
            path: '/message/received-comment'
          },
          // {
          // 	_id: 3,
          // 	name: '新的留言',
          // 	count: 0,
          // 	path: '/message/leave-message'
          // },
          {
            _id: 4,
            count: 0,
            name: '关注动态',
            path: '/message/follow-message'
          },
          {
            _id: 6,
            count: 0,
            name: '活动通知',
            path: '/message/activity-notification'
          },

          {
            _id: 5,
            count: 0,
            name: '系统通知',
            path: '/message/system-message',
            countObj: {
              systemCount: 0,
              activityCount: 0
            },
          }
        ],
        loadone: true,
        groups: [], // 聊天数据
        title: "Message",
        // 监听滑动初始位置
        startX: 0,
        // 监听滑动结束位置
        endX: 0,
        showDel: false, // 控制删除按钮显示
        showid: '', // 控制删除按钮显示
        pageSize: 1000,
        currentPage: 1,
        // totalPage: 1,
        // loading: "more",
        showSelectTag: false,
        array: [{
            name: '发起会话'
          },
          {
            name: '发起群聊'
          },
          {
            name: '加入群聊'
          }
        ],
        timer: '',
        // 机器人会话消息
        chatGPT_Msg: {
          conversationID: "C2C62d4c98bdae9a9dfed1a13c8",
          isPinned: true,
		  isdelete: false,
          lastMessage: {
            timeago: "",
            mt_messageForShow: []
          },
          type: "ChatGPT",
          unreadCount: 0,
          userProfile: {
            nick: "RDR AI 鱼子曰",
            avatar: ""
          }
        },
		chatGPT_groups: [],  // 机器人会话列表
        time: '2023-02-25T11:07:07.565Z'
      };
    },
    components: {

      wkiwiAction
      //TUIMessageList
    },
    computed: {
      ...mapState({ // ios tabbar高度
        iostabbarHeight: state => state.common.iostabbarHeight,
      })
    },
    onLoad() {
      const page = this.$mp.page
      if (typeof page.getTabBar === 'function' && page.getTabBar()) {
        page.getTabBar().setData({
          selected: 1
        })
      }
      uni.$on('updataTabs',(e) => {
        this.messageTabs[e.index].count = Number(e.count) > 0 ? Number(e.count) : 0
      })
      this.listImGruopData()
      this.check()
      this.sub_wx_mpMsg('navigateTo')
      //uni.$TUIKit.on(uni.$TUIKitEvent.CONVERSATION_LIST_UPDATED, this.onConversationListUpdated);
    },
    onShow() {
      this.updateGPTmsg()
      let app = getApp();
      let that = this;
      //const { hasAuth,userInfo } = this.$store.state.user;
      //console.log(userInfo)
      // let userid = userInfo.userid
      //  if (!hasAuth) {
      //   // this.showpop = true;
      //  }
      //  else
      //  {
      //  // get_my_centre({userid}).then(res =>{
      //    res = res || {myCardInfo:{userRole:1}};
      //    const {
      //      myCardInfo: {
      //        userRole
      //      }
      //    } = res;
      //    if(res.myCardInfo.isEnterpriseFounder && res.myCardInfo.enterpriseId){

      //      //console.log(res.myCardInfo)
      //       uni.$TUIKit.updateMyProfile({
      //         nick:  res.myCardInfo.realName || res.myCardInfo.nickName, //res.myCardInfo.realName,
      //         avatar:res.myCardInfo.avatar
      //       }).then(res=>{
      //        //console.log(res)
      //       })
      //    }
      //    else
      //    {
      //     //console.log("userInfo.realName")
      //     //console.log(userInfo.realName)
      //     //console.log("userInfo.nickName")
      //     //console.log(userInfo.nickName)
      //      uni.$TUIKit.updateMyProfile({
      //          nick: userInfo.realName || userInfo.nickName,
      //          avatar:userInfo.avatarUrl
      //      }).then(res=>{
      //        //console.log(res)
      //       })
      //    }

      // })
      // }

      //!this.$socket && login();
      // this.setTabBarIndex(1); // 设置当前tabbar
      // const page = this.$mp.page
      // if(typeof page.getTabBar === 'function'&& page.getTabBar()) {
      // 	page.getTabBar().setData({
      // 		selected: 1
      // 	})
      // }
      // this.getPageData(); // 获取当前页面数据
      // const that = this;
      // EventBus.$on('new', (event) => {   //接受消息 刷新数据
      // 	if (event === "refresh") {
      // 		console.log('列表页');
      // 		that.getPageData();
      // 	}
      // })
      //    		this.$store.commit('components/update_toUserFlag', true);
    },
    // 下拉刷新页面
    onPullDownRefresh() {
      //console.log("next page")
      this.currentPage = 1;
      this.listImGruopData();
      setTimeout(() => {
        //停止当前页面下拉刷新
        uni.stopPullDownRefresh();
      }, 500);
    },
    //上拉触底刷新
    onReachBottom: function() {
      //console.log("next page end")
      this.listImGruopData();

    },
    onHide() {
      clearInterval(this.timer);
      uni.$TUIKit.off(uni.$TUIKitEvent.SDK_READY, this.onConversationListUpdated);
    },
    methods: {
      setCurruntConversationID(conversationID) {
        this.currunt_conversationID = conversationID;
      },
      //跳转到聊天框
      handleRoute(id) {
        // console.log(id)
        const url = `../../message/TUI-Chat/chat?conversationID=C2C${id}`;
        uni.navigateTo({
          url
        });
      },
      // 检测是否授权，跳出弹窗
      check() {
        const app = getApp();
        let that = this;
        let myCardInfo = getApp().globalData.myUserInfo.myCardInfo;
        const {
          hasAuth,
          userInfo
        } = this.$store.state.user;
        // console.log(userInfo)
        let userid = userInfo.userid
        //debugger;
        if (!hasAuth) {
          this.$store.commit('user/setTapPop', true)
        } else if (!app.globalData.imLoginStatus) {
          //todo
          wxauth.imLogin(userInfo).then(function(imResponse) {
            setTimeout(function() {
              //设置监听
              uni.$TUIKit.on(uni.$TUIKitEvent.CONVERSATION_LIST_UPDATED, that.onConversationListUpdated);
              that.getConversationList();
            }, 1000);
          })
        } else {
          setTimeout(function() {
            //设置监听
            uni.$TUIKit.on(uni.$TUIKitEvent.CONVERSATION_LIST_UPDATED, that.onConversationListUpdated);
            wxauth.imUpdateProfile(myCardInfo);
            that.getConversationList();
          }, 100);
        }
        //获取聊天列表

      },
      changeConversationList() {

        let self = this
        const {
          dispatch,
          commit
        } = this.$store
        dispatch('user/checkToken').then(res => {
          setTimeout(function() {
            //console.log(res)
            self.getConversationList();
            //设置监听
            uni.$TUIKit.on(uni.$TUIKitEvent.CONVERSATION_LIST_UPDATED, self.onConversationListUpdated);
          }, 1000);

        });
      },
      toSearch() {
        uni.navigateTo({
          url: '/message/search-message'
        })
      },
      transformMessageTime(timeStr) {
        if (timeStr.length === 0) {
          return ''
        }
        if (timeStr.length > 10) {
          return timeStr.slice(5, 7) + '.' + timeStr.slice(8, 10);
        } else {
          return timeStr;
        }
      },
      // 跳转到用户主页
      navigateToUser(item) {
        const toUserFlag = this.$store.state.components.toUserFlag;
        if (toUserFlag) {
          const personid = item.userid;
          const userid = uni.getStorageSync('userid')
          if (personid == userid) {
            console.log(true)
            uni.switchTab({
              url: '/tabBar/upload/index'
            });
          } else {
            uni.navigateTo({
              url: `/person-pages/user?personid=${personid}`
            });
          }
        } else { // 已经在个人主页点击不可跳转
          this.back();
        }
      },
      // 监听用户触摸开始位置
      start(e) {
        this.isActive = false
        this.showid = e.currentTarget.dataset.groupid
        this.startX = e.changedTouches[0].clientX //屏幕x的位置
        this.startY = e.changedTouches[0].clientY //屏幕y的位置
      },
      // 监听用户触摸结束的位置，根据滑动的距离显示删除按钮
      end(e) {
        this.endX = e.changedTouches[0].clientX //屏幕x的结束位置
        this.endY = e.changedTouches[0].clientY //屏幕y的结束位置
        if (Math.abs(this.endY - this.startY) > 100 || (this.startX - this.endX) <=
          30) { //判断纵向和横向的滑动距离，大于每条信息的盒子高度或从右至左滑动距离过小，不显示删除按钮
          this.showid = ""
        } else { //否则显示
          this.isActive = true
        }
      },
      // 根据id删除会话
      delmeg(id) {


      },
      // // 根据信息类型显示提示信息
      // formatMessage(msg) {
      // 	if(msg&&msg.type) {
      // 		switch (msg.type) {
      // 			case 'text':
      // 			return msg.content;
      // 			case 'resume':
      // 			return msg.fileName;
      // 			case 'picture':
      // 			return "图片消息";
      // 			case 'video':
      // 			return "视频消息";
      // 			case 'audio':
      // 			return "语音消息";
      // 			case 'document':
      // 			return "文件消息"
      // 		}
      //      		}
      // },
      // 获取页面数据

      //更新im聊天列表
      onConversationListUpdated(event) {
        // console.log("event.data：", event.data.slice(0, 100))
        //this.getConversationList();
        // console.log('更新im聊天列表');
        let aaaa = []
        for (var i = 0; i < event.data.length; i++) {
          event.data
          if (event.data[i].type == "@TIM#SYSTEM" && (event.data[i].lastMessage.payload.groupProfile.groupID.length > 10 ) && event.data[i].lastMessage.payload.groupProfile.from == "@TIM#SYSTEM") {
            event.data[i].unreadCount = 0
            uni.$TUIKit.getMessageList({
              conversationID: event.data[i].conversationID,
              count: 15
            }).then(resq => {
              resq.data.messageList.map(items => {
                if (items._elements[0].content.groupProfile.groupID.length < 11) {
                  aaaa.push(items)
                }
              })
              event.data[i].lastMessage.lastTime = aaaa.at(-1).clientTime
              let messageForShow = parseText_2(event.data[i].lastMessage.messageForShow);
              event.data[i].lastMessage.timeago = caculateTimeago(event.data[i].lastMessage.lastTime * 1000)
              event.data[i].lastMessage.mt_messageForShow = messageForShow
            })
          } else {
            let messageForShow = parseText_2(event.data[i].lastMessage.messageForShow);
            event.data[i].lastMessage.timeago = caculateTimeago(event.data[i].lastMessage.lastTime * 1000)
            event.data[i].lastMessage.mt_messageForShow = messageForShow
          }
        }
        // console.log(this.groups_history)

        // console.log("event.data：", event.data)
        // console.log(event.data)

        this.setData({
          tmp_groups: event.data.slice(0, 100)
        });
        this.listImGruopData();
      },
      //获取im聊天列表
      getConversationList() {
        uni.$TUIKit.getConversationList().then(imResponse => {
          console.log("conversationList:", imResponse.data.conversationList);
          for (var i = 0; i < imResponse.data.conversationList.length; i++) {
            imResponse.data.conversationList
            let messageForShow = parseText_2(imResponse.data.conversationList[i].lastMessage.messageForShow);
            imResponse.data.conversationList[i].lastMessage.timeago = caculateTimeago(imResponse.data
              .conversationList[i].lastMessage.lastTime * 1000)
            imResponse.data.conversationList[i].lastMessage.mt_messageForShow = messageForShow

            imResponse.data.conversationList[i].lastMessage.mt_messageForShow = messageForShow
          }
          //console.log("event.data333")
          if (imResponse.data.conversationList.length > 0) {
            this.setData({
              // groups: imResponse.data.conversationList,
              tmp_groups: imResponse.data.conversationList.slice(0, 100)
            });
            this.hchistory();
            //this.listImGruopData();
          }
        });
        //this.listImGruopData();
      },
      showMore() {
        this.setData({
          showSelectTag: !this.showSelectTag
        });
        // chatGPT_deleteHistoryAll().then(res=>{
        // 	console.log('处理结果：', res);
        // })
      },
      handleOnTap(event) {
        this.setData({
            showSelectTag: false
          },
          () => {
            switch (event.currentTarget.dataset.name) {
              case '发起会话':
                this.$createConversation();
                break;

              case '发起群聊':
                this.$createGroup();
                break;

              case '加入群聊':
                this.$joinGroup();

              default:
                break;
            }
          }
        );
      },

      handleEditToggle() {
        this.setData({
          showSelectTag: false
        });
      },

      $createConversation() {
        uni.navigateTo({
          url: '/message/TUI-Conversation/create-conversation/create'
        });
      },

      $createGroup() {
        uni.navigateTo({
          url: '/message/TUI-Group/create-group/create'
        });
      },

      $joinGroup() {
        uni.navigateTo({
          url: '/message/TUI-Group/join-group/join'
        });
      },
      removehistory(group_id, conversationID) {
        //console.log("group_id")
        // console.log(group_id)
        // //console.log(conversationID)
        var groups_history = this.groups_history.filter(item => {
          return item.id != group_id
        });
        this.groups_history = groups_history
        //  //console.log(this.groups_history)

        var tmp_groups = this.tmp_groups.filter(item => {
          return item.groupId != group_id
        });
        this.tmp_groups = tmp_groups

        tmp_groups = this.tmp_groups.filter(item => {
          return item.conversationID != conversationID
        });
        this.tmp_groups = tmp_groups
        // //console.log("tmp_groups")
        // //console.log(this.tmp_groups)
        // this.tmp_groups=tmp_groups
        // if (groups_im.length>0)
        // {
        //     this.groups.pop(groups_im[0])
        // }

        this.hchistory();
      },
      hchistory() {
        let aaaa = []
        // console.log('groups_history:', this.groups_history);
        // groups_history不为空
        this.groups_history.map(item => {
          let canadd = true;
          item.realName = item.realName || "";
          // console.log('61b2e8d053546bbcf4049880：',this.tmp_groups[0].type)
          //console.log(item)
          this.tmp_groups.map(item_im => {
            if (item_im.type == 'C2C') {

              if (item.userid == item_im.userProfile.userID) {
                item_im.jcitem = item
                item_im.groupId = item.id
                canadd = false;
              }

            } else {
              if (item.conversationID == item_im.conversationID) {
                canadd = false;
              }
            }

          })
          var msgitem = {
            userProfile: {},
            lastMessage: {
              mt_messageForShow: []
            },

            lastContent: {}

          };
          if (item.type == null || item.type == undefined || item.type == 'C2C') {
            msgitem.conversationID = "C2C" + item.userid;
            msgitem.type = "C2C";
            msgitem.userProfile.userID = item.userid;
            msgitem.userProfile.avatar = item.avatar;
            msgitem.lastMessage.fromAccount = item.userid

            if (item.realName.length > 10) {
              msgitem.userProfile.nick = item.realName.substring(0, 9);
            } else {
              msgitem.userProfile.nick = item.realName
            }
          } else {
            msgitem.conversationID = item.conversationID;
            msgitem.type = "GROUP";
          }
          msgitem.groupId = item.id;
          msgitem.ishistory = 1;


          msgitem.lastMessage.timeago = item.lastContent.createTime.replace(".", "-").replace(".", "-").slice(0,
            10);
          var datetime = new Date(msgitem.lastMessage.timeago);
          //console.log(datetime.getTime()) ;

          msgitem.unreadCount = 0;
          if (item.lastContent.msg.type == "document") {
            msgitem.lastMessage.mt_messageForShow.push({
              name: "span",
              text: "[文件消息]"
            })
          } else if (item.lastContent.msg.type == "text") {
            if (item.lastContent.msg.content.length > 8) {
              msgitem.lastMessage.mt_messageForShow.push({
                name: "span",
                text: item.lastContent.msg.content.slice(0, 8).replaceAll('/n', '').replaceAll('\n', '') +
                 "...."
              })
            } else {
              msgitem.lastMessage.mt_messageForShow.push({
                name: "span",
                text: item.lastContent.msg.content.slice(0, 8).replaceAll('/n', '').replaceAll('\n', '')
              })
            }
          }
          // else if (item.lastContent.msg.type=="document")
          // {
          //     msgitem.lastMessage.mt_messageForShow.push({name: "span",text: "[文件消息]"})
          // }
          else if (item.lastContent.msg.type == "resume") {
            msgitem.lastMessage.mt_messageForShow.push({
              name: "span",
              text: "[简历消息]"
            })
          } else if (item.lastContent.msg.type == "videoresume") {
            msgitem.lastMessage.mt_messageForShow.push({
              name: "span",
              text: "[视频简历消息]"
            })
          } else if (item.lastContent.msg.type == "picture") {
            msgitem.lastMessage.mt_messageForShow.push({
              name: "span",
              text: "[图片消息]"
            })
          } else if (item.lastContent.msg.type == "video") {
            msgitem.lastMessage.mt_messageForShow.push({
              name: "span",
              text: "[视频消息]"
            })
          } else if (item.lastContent.msg.type == "audio") {
            msgitem.lastMessage.mt_messageForShow.push({
              name: "span",
              text: "[语音消息]"
            })
          }
          if (canadd) {
            msgitem.jcitem = item
            this.tmp_groups = this.tmp_groups.concat(msgitem);
            //this.groups_history_tmp = this.groups_history_tmp.concat(msgitem)
          }
          //console.log(this.groups)

        })
        this.tmp_groups.map((itema, index) => {
          if (itema.type == "GROUP") {
            if (itema.groupProfile.type == "AVChatRoom") {
              this.tmp_groups.splice(index, 1)
            }
            if (itema.lastMessage.mt_messageForShow[0].text && itema.lastMessage.mt_messageForShow[0].text.slice(0, 6).replace("//", '') == "直播信息") {
              itema.lastMessage.mt_messageForShow[0].text = "[直播消息]"
              // console.log(item.lastMessage.mt_messageForShow.push({name:'span'}))
            }
          }
        })
        this.groups = this.tmp_groups;
      },
      deepCopy(obj) {
        var copy = Object.create(Object.getPrototypeOf(obj));
        var propNames = Object.getOwnPropertyNames(obj);

        propNames.forEach(function(name) {
          var desc = Object.getOwnPropertyDescriptor(obj, name);
          Object.defineProperty(copy, name, desc);
        });

        return copy;
      },

      listImGruopData() {


        list_im_group({
          currentPage: this.currentPage,
          pageSize: this.pageSize
        }).then(res => {
          //this.groups_history = res.groupList;

          if (this.currentPage == 1) {
            this.groupList = [];
          }
          this.loadone = false;
          //if(res.groupList.length>=15)
          //this.currentPage = this.currentPage + 1;
          res.groupList = res.groupList || [];
          //console.log("res.groupList")
          console.log('历史会话：', res)
          //console.log(res.groupList)
          if (res.groupList.length == 0) {
            this.hchistory()
            //return

          } else {
            this.groups_history = this.deepCopy(res.groupList);
            //	console.log(this.groups_history)
            this.hchistory();
          }
          // this.groups_history = this.groups_history.concat(res.groupList);
          // console.log("res.groupList")


          let num = 0
          let flag = true
          let flag1 = true
          let lastCount = 0
          this.messageTabs.map(typeObj => {
            typeObj.count = 0
            res.new.map(item => {
              if (typeObj._id == item._id) {
                typeObj.count = item.count
              }
            })
          })

        })
      },
      naviToPage(item) {
        if (item.isEnterpriseFounder && item.enterpriseId) {
          this.navToEnterprise(item);
        } else {
          this.navToUser(item);
        }
      },
      // 更新机器人会话消息
      updateGPTmsg() {
		let that = this
        chatGPT_lastHistory().then(res => {
              // console.log('最后一条历史记录：', res);
              let dDate = dayjs(res.msg[0].cTime)
              that.chatGPT_Msg.lastMessage.timeago = caculateTimeago(dDate.$d.getTime())
              that.chatGPT_Msg.lastMessage.mt_messageForShow = []
              if (res.msg[0].text.length > 8)
                that.chatGPT_Msg.lastMessage.mt_messageForShow.push({
                  name: "span",
                  text: res.msg[0].text.slice(0, 8).replaceAll('/n', '').replaceAll('\n', '') + "...."
                })
              else
                that.chatGPT_Msg.lastMessage.mt_messageForShow.push({
                  name: "span",
                  text: res.msg[0].text.slice(0, 8).replaceAll('/n', '').replaceAll('\n', '')
                })
              that.chatGPT_Msg.userProfile.avatar = res.AIavataUrl
              that.chatGPT_Msg.userProfile.nick = res.AIname
              // if (that.groups[0].type && that.groups[0].type == 'ChatGPT') {
              //   that.groups[0] = that.chatGPT_Msg
              // } else {
              //   that.groups.unshift(that.chatGPT_Msg)
              // }
              that.chatGPT_groups[0] = that.chatGPT_Msg
            })
      }
    }
  };
</script>

<style lang="scss">
  page {
    height: 100vh;
    background-color: #034462;
    //display: flex;
  }

  .wrapper {
    position: relative;
    width: 100%;
    background: #f1f1f1;
    overflow-x: hidden;
  }

  .magnifier {
    top: 57rpx;
    left: 32rpx;
    position: absolute;
    z-index: 10000;

    .iconfont {
      font-size: 26px;
      color: #fff;
    }
  }

  .group-wapper {
    width: 100%;
    position: relative;
    padding-bottom: 41.73rpx;
    background-color: #FFFFFF;
    font-stretch: normal;
    font-style: normal;
    letter-spacing: normal;
    font-size: 13px;
    min-height: 90vh;
    padding-bottom: 144.92rpx;
    box-sizing: border-box;

  }

  .del {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 110rpx;
    height: 200rpx;

    button {
      width: 100%;
      height: 100%;
      padding: 0;
      background-color: #d24630;
      color: #FFFDEF;
      font-size: 12px;
      z-index: 999;
      border-radius: 0;
    }
  }

  // .group-wapper .title {
  // 	position: absolute;
  // 	top: 45.28rpx;
  // 	left: 21.73rpx;
  // 	height: 45.28rpx;
  // 	font-size: 18px;
  // 	font-weight: 600;
  // 	color: #000000;
  // }

  .group {
    .scroll-view {
      height: 100%;
      overflow-x: hidden
    }

    background-color: white;

    .pl {
      padding-left: 110rpx;
    }

    .area {
      width: 100%;
      height: 200rpx;

      .left {
        transform: translateX(-110rpx) !important;
      }

      .move-item {
        width: 100%;
        height: 200rpx;
        transition: all .1s ease;
      }
    }

    .message-item {
      width: 860rpx;
    }
  }



  // .message {
  // 	height: 200rpx;
  // 	box-sizing: border-box;
  // 	position: relative;
  // 	display: flex;
  // 	flex-direction: row;
  // 	padding-top: 34.42rpx;
  // 	padding-bottom: 38.04rpx;
  // 	border-bottom: 1px solid #ececec;
  // }

  // .message .content {
  // 	width: 507rpx;
  // }

  // .message .icon {
  // 	display: inline-block;
  // 	height: 63.4rpx;
  // 	width: 63.4rpx;
  // 	border-radius: 63.4rpx;
  // 	margin-left: 25.36rpx;
  // 	margin-right: 28.98rpx;
  // }

  .red-point {
    position: absolute;
    left: 25.36rpx;
  }

  .red-point::before {
    content: " ";
    border: 7.24rpx solid red;
    /*设置红色*/
    border-radius: 7.24rpx;
    /*设置圆角*/
    position: absolute;
    left: 3rpx;
  }

  .message .name ._span {
    font-weight: 600;
    color: #000000;
    display: block;
  }

  .message .detail span {
    font-weight: 500;
    color: #000000;
    height: 32.6rpx;
    line-height: 32.6rpx;
  }

  .message .detail span::before {
    content: "|";
    padding-right: 9.05rpx;
    padding-left: 9.05rpx;
    color: #000000;
  }

  .message .detail span:first-child::before {
    margin-left: -2rpx;
    padding-right: 0rpx;
    padding-left: 0rpx;
    content: "";
  }

  .message .msg {
    color: #666666;
    margin-top: 14.49rpx;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }

  .message .time {
    color: #666666;
    width: 120rpx;
    margin-right: 10rpx;
    text-align: right;
  }




  .container-conversation {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    background-color: #F7F8FA;
    height: 100vh;
    width: 100%;
  }

  .scroll-box {
    height: calc(100vh - 165rpx);
    overflow-y: scroll;
  }

  .margintop-bar {
    margin-bottom: 160 rpx;
  }

  .btn-show-more {
    display: flex;
    width: 160rpx;
    height: 160rpx;
    padding-left: 3rpx;

  }

  .picker {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 96rpx;
  }

  .bottom-back {
    position: fixed;
    height: 160rpx;
    width: 40%;
    bottom: 80rpx;
    right: 0;
    left: 45rpx;
    z-index: 3;
    margin: 0 auto;
  }

  .bottom-area {
    flex-direction: column;
    position: absolute;
    bottom: 80rpx;
    right: 0;
    left: 0;
    margin: auto;
    width: 100px;
    display: flex;
    justify-content: center;
    align-items: center
  }

  .im-link {
    width: 218rpx;
    height: 36rpx;
    font-size: 28rpx;
    line-height: 36rpx;
    margin: 0 auto;
    color: #006EFF;
  }

  .conversation-bubble {
    padding-top: 40rpx;
    position: absolute;
    width: 300rpx;
    padding-right: 3px;
    background-color: #FFFFFF;
    height: 320rpx;
    bottom: 220rpx;
    z-index: 100;
    box-shadow: 0 2px 16px 0 rgba(0, 0, 0, 0.08);
    border-radius: 14rpx;
  }

  .conversation-bubble:before,
  .conversation-bubble:after {
    content: "";
    display: block;
    border-width: 20px;
    position: absolute;
    bottom: -40px;
    left: 54px;
    border-style: solid dashed dashed;
    border-color: #fff transparent transparent;
    font-size: 0;
    line-height: 0;
    margin-left: 4px
  }

  .conversation-bubble:after {
    bottom: -33px;
    border-color: #fff transparent transparent;

  }
</style>
