<template>
	<view>
		<view class="group-information-box" @show="getgroupProfile">

			<view class="group-box">
				<text class="group-ID"   @tap="ShowNotice">群公告<!-- ID:{{ conversation.groupProfile.groupID }} --></text>
				<view @tap="showMoreHandler">
					<text class="group-member">聊天成员:{{ groupmemberprofile.length?groupmemberprofile.length:conversation.groupProfile.memberCount }}人</text>
					<image v-if="notShow" class=" icon-right" src="https://qiniu.chinardr.net/static/im/assets/down.svg"></image>
					<image v-if="isShow" class=" icon-right" src="https://qiniu.chinardr.net/static/im/assets/up.svg"></image>
				</view>

			</view>
			<view v-show="!hidden" class="showdetail">

				<view v-for="(item, index) in groupmemberprofile" :key="index" class="box" v-if="index < 3" :data-value="item"  @tap="handleJumpPage">
					<image
						class="profile-box"
						:src="item.avatar || 'https://sdk-web-1252463788.cos.ap-hongkong.myqcloud.com/component/TUIKit/assets/avatar_21.png'"
					></image>
          <text class="groupownername" style="text-overflow: ellipsis;overflow: hidden;" v-if="item.role === 'Owner'">(群主){{ item.nick || item.userID }}</text>
					<text class="groupownername"  style="text-overflow: ellipsis;overflow: hidden;" v-if="item.role != 'Owner'">{{ item.nick || item.userID }}</text>
				</view>

				<view class="box" v-if="showMore">
					<image class="profile-box" src="https://qiniu.chinardr.net/static/im/assets/show.svg" @tap="showMoreMember"></image>
					<text class="nick-box">更多</text>
				</view>

				<view class="left-box">
					<view class="box-group" v-if="addShow">
						<image class="addmember" src="https://qiniu.chinardr.net/static/im/assets/addgroup.svg" @tap="addMember"></image>
						<text class="addmember-text">添加成员</text>
					</view>
					<view class="box-group-quit">
						<image class="quitgroup" src="https://qiniu.chinardr.net/static/im/assets/quitgroup.svg" @tap.stop="quitGroup"></image>
						<text class="quitgroup-text" @tap.stop="quitGroup">{{showText}}</text>
					</view>
				</view>

			</view>

		</view>


		<view class="pop-container">
			<view class="popup-mask" v-if="popupToggle" @tap.stop="handleEditToggle">
				<view class="pop-main">

					<view class="pop-main-header">
						<text class="group-member-text">群成员</text>
						<text class="close" @tap.stop="close">关闭</text>
					</view>

					<view class="image-list">
						<view v-for="(item, index) in groupmemberprofile" :key="index" class="image-nick-box" :data-value="item"  @tap="handleJumpPage">
							<image
								class="image-box"
								:src="item.avatar || 'https://sdk-web-1252463788.cos.ap-hongkong.myqcloud.com/component/TUIKit/assets/avatar_21.png'"
							></image>
              <text class="groupownername-bootom"  v-if="item.role==='Owner'">(群主){{ item.nick || item.userID }}</text>
							<text class="groupmembername" v-if="item.role != 'Owner'">{{ item.nick || item.userID }}</text>
						</view>
					</view>

				</view>
			</view>
		</view>



    <view class="pop-container">
    	<view class="popup-mask" v-if="popupToggle_search" @tap.stop="handleEditToggle">

    		<view class="pop-main">

    			<view class="pop-main-header">
    				<text class="group-member-text">查询结果</text>
    				<text class="close" @tap.stop="close">关闭</text>
    			</view>

    			<view class="image-list">
    				<view class="image-list" v-if="searchUser.length!=0">
    					<view v-for="(item, index) in searchUser" :key="index" class="image-nick-box" :data-value="item"
    						@tap="handleAddUser">
    						<image class="image-box"
    							:src="item.avatar || 'https://sdk-web-1252463788.cos.ap-hongkong.myqcloud.com/component/TUIKit/assets/avatar_21.png'">
    						</image>
    						<text class="groupmembername">{{ item.nick}}</text>
    					</view>
    				</view>
    				<view v-else style="text-align: center;width: 100%;">
    					<text>无搜索结果</text>
    				</view>
    			</view>

    		</view>

    	</view>
    </view>


		<view class="pop-container">

			<view class="quitpop-mask" @tap.stop="quitgroupAbandon" v-if="quitpopupToggle">
				<view class="quitpop">
					<view class=" quit-box">
						<view class="text-box"><text class="confirmQuitgroup-text">退出群聊后会同步删除历史聊天记录，是否要退出群聊？</text></view>
						<view class="text-box-qiut" @tap.stop="quitgroupConfirm"><text class="quitgroup-confirm">退出</text></view>
						<view class="text-box-cancle" @tap.stop="quitgroupAbandon"><text class="quitgroup-abandon">取消</text></view>
					</view>
				</view>
			</view>




      <view class="quitpop-mask" @tap.stop="dismissGroupAbandon" v-if="dismissPopupToggle">
          <view class="quitpop">
               <view class=" quit-box">
                   <view class="text-box">
                   <text class="confirmQuitgroup-text">是否解散群聊？</text>
                    </view>
                  <view class="text-box-qiut" @tap.stop="dismissGroupConfirm">
                       <text class="quitgroup-confirm" >确认</text>
                  </view>
                  <view class="text-box-cancle" @tap.stop="dismissGroupAbandon">
                      <text class="quitgroup-abandon" >取消</text>
                  </view>
               </view>
          </view>
		  </view>


    <view v-show="Noticehidden" class="mask_2">
    	<view>
            <view class="choose">
                <view class="button" @tap="ShowNotice">公告</view>
                <view class=".mask_3" @tap="CloseNotice">x</view>
              <view style="font-size: 12px;word-break:break-all;" v-if="conversation.groupProfile.introduction.length>0">
                {{conversation.groupProfile.introduction}}
              </view>
            </view>
    	</view>
    </view>

		<view class="mask" v-if="addpopupToggle">
			<view class="popup">
				<view class="popup-main">
					<text>添加群成员</text>
					<input class="input-box" type="text" placeholder="请输入用户姓名" @input="binduserIDInput" placeholder-style="color:#BBBBBB;" />
				</view>
				<view class="popup-footer">
					<button class=" popup-footer-button submit" @tap.stop="submit">确认</button>
					<button class="popup-footer-button cancel" @tap.stop="close">取消</button>
				</view>

			</view>

		</view>
    </view>

	</view>
</template>

<script>
//import logger from '../../../utils/logger';
import store from "@/store";
import { mapState } from "vuex";
	const {
		state
	} = store
import {
  applet_elsearch_list,
  get_elsearch_imkeywordList
} from '@/api/search/index.js'
export default {
	data() {
		return {
			userID: '',
      userIDs:[],
			// conversation: {},
			newgroup: {},
			groupmemberprofile: {},
			groupmemberavatar: [],
			groupmembernick: [],
			hidden: true,
      showText: '退出群聊',
			notShow: true,
			isShow: false,
			showMore: false,
			addShow: false,
      //Noticehidden:true,
			popupToggle: false,
      popupToggle_search:false,
			quitpopupToggle: false,
      dismissPopupToggle:false,
      params: {  // 请求分页参数 0 综合 1 视频 2 工作 3 用户  [{name: '综合', type:[0]}, {name:'视频', type: [1,3,5]}, {name: '用户', type: [2]}],
        currentPage: 1,
        pageSize: 1,
        keyWord: "",
       // searchType: 3, // 搜索类型 0 综合 1 视频 2 工作 3 用户//this.resultType[this.typeIndex].type
      },
			addpopupToggle: false,
      searchUser:[]
		};
	},
  computed: {
    ...mapState({
      userInfo: (state) => state.user.userInfo, // 用户信息
    }),
  },
	components: {},
	props: {
		conversation: {
			type: Object
		},
    Noticehidden: {
    	type: Boolean
    }
	},
	watch: {
		conversation: {
			handler: function(newVal) {
				if (newVal.type === 'GROUP');
				this.setData({
					conversation: newVal
				});
			},
			immediate: true,
			deep: true
		},
    Noticehidden: {
    	handler: function(newVal) {
        //console.log("Noticehidden")
       //console.log(newVal)
    		this.setData({
    			Noticehidden: newVal
    		});
    	},
    	immediate: true,
    	deep: true
    }
	},

	beforeMount() {},

	methods: {
    CloseNotice()
    {
      wx.setStorageSync(this.conversation.conversationID, this.conversation.lastMessage.lastTime);
      this.$emit("CloseNotice")
    },
    ShowNotice()
    {

         	uni.navigateTo({
         		url: "/message/TUI-Group/group-notice/group-notice?groupProfile="+JSON.stringify(this.conversation.groupProfile)
         	});

       //console.log(this.conversation.groupProfile.ownerID)
    },
    handleJumpPage(e) {
    //console.log(this.conversation.groupProfile.groupID);
      this.setData({
        personalProfile: e.currentTarget.dataset.value,
      });
      const url =  '/message/TUI-Group/memberprofile-group/memberprofile?personalProfile='+JSON.stringify(this.personalProfile)+"&groupProfile="+JSON.stringify(this.conversation.groupProfile);
      uni.navigateTo({
      	url
      });
    },
    handleAddUser(e) {
    //console.log(this.conversation.groupProfile.groupID);

      let that = this;
     //console.log(e.currentTarget.dataset.value);
      uni.showModal({
        title: '提示',
        content: '确认添加此成员吗?',
        success: function (res) {
          if (res.confirm) {
                         uni.$TUIKit
                         	.addGroupMember({
                         		groupID: that.conversation.groupProfile.groupID,
                         		userIDList: [e.currentTarget.dataset.value.userID]
                         	})
                         	.then(imResponse => {
                         		if (imResponse.data.successUserIDList.length > 0) {
                         			uni.showToast({
                         				title: '添加成功',
                         				duration: 800
                         			});
                         			that.userID = '';
                         			that.addMemberModalVisible = false;
                         			that.setData({
                         				popupToggle_search: false
                         			});
                         		}

                         		if (imResponse.data.existedUserIDList.length > 0) {
                         			uni.showToast({
                         				title: '该用户已在群中',
                         				duration: 800,
                         				icon: 'none'
                         			});
                         		}
                            that.loadMember()
                         	})
                         	.catch(imError => {
                         		console.warn('addGroupMember error:', imError); // 错误信息

                         		uni.showToast({
                         			title: '添加失败，请确保该用户存在',
                         			duration: 800,
                         			icon: 'none'
                         		});
                         	});
          }
        }
      })

    },
    loadMember() {
    	uni.$TUIKit
    		.getGroupMemberList({
    			groupID: this.conversation.groupProfile.groupID,
    			count: 50,
    			offset: 0
    		}) // 从0开始拉取30个群成员
    		.then(imResponse => {
    			//logger.log(`| TUI-group-profile | getGroupMemberList  | getGroupMemberList-length: ${imResponse.data.memberList.length}`);

    			this.setData({
    				groupmemberprofile: imResponse.data.memberList
    			});
    		});
    },
		showMoreHandler() {
			uni.$TUIKit
				.getGroupMemberList({
					groupID: this.conversation.groupProfile.groupID,
					count: 50,
					offset: 0
				}) // 从0开始拉取30个群成员
				.then(imResponse => {
					//logger.log(`| TUI-group-profile | getGroupMemberList  | getGroupMemberList-length: ${imResponse.data.memberList.length}`);
         //console.log(this.conversation)
          if (this.conversation.groupProfile.ownerID === this.userInfo.userid) {
          	this.setData({
          		//addShow: true,
              showText: '解散群聊',
          	});
          }
					if (this.conversation.groupProfile.type === 'Private') {
						this.setData({
							addShow: true
						});
					}

					if (imResponse.data.memberList.length > 3) {
						this.setData({
							showMore: true
						});
					}

					this.setData({
						groupmemberprofile: imResponse.data.memberList,
						hidden: !this.hidden,
						notShow: !this.notShow,
						isShow: !this.isShow
					});
				});
		},

		showless() {
			this.setData({
				isShow: false,
				notShow: true,
				hidden: true
			});
		},

		showMoreMember() {
			this.setData({
				popupToggle: true //  quitpopupToggle: false
			});
		},

		close() {
			this.setData({
        popupToggle_search:false,
				popupToggle: false,
				addpopupToggle: false,
				quitpopupToggle: false,
        dismissPopupToggle:false
			});
		},

		quitGroup() {
     //console.log(123)
      if (this.showText === '退出群聊') {
          this.setData({
            quitpopupToggle: true,
            popupToggle: false
          });
      }else if (this.showText === '解散群聊') {
       //console.log(321)
        this.setData({
          dismissPopupToggle: true,
          popupToggle: false,
        });
      }
		},
    dismissGroupConfirm() {
      uni.$TUIKit.dismissGroup(this.conversation.groupProfile.groupID)
        .then(() => {
          uni.navigateBack({
            delta: 1,
          });
        })
        .catch((imError) => {
			//debugger;
          uni.showToast({
            title: '群主不能解散好友工作群',
            icon: 'none',
          });
          this.setData({
            dismissPopupToggle: false,
          });
          //logger.warn('dismissGroup error:', imError);
        });
    },
    // 解散群聊的按钮提示
    dismissGroupAbandon() {
      this.setData({
        dismissPopupToggle: false,
      });
    },
		quitgroupConfirm() {
			uni.$TUIKit
				.quitGroup(this.conversation.groupProfile.groupID)
				.then(imResponse => {
					//console.log(imResponse.data.groupID); // 退出成功的群 ID

					uni.navigateBack({
						delta: 1
					});
				})
				.catch(imError => {
					uni.showToast({
						title: '该群不允许群主主动退出',
						icon: 'none'
					});
					console.warn('quitGroup error:', imError); // 退出群组失败的相关信息
				});
		},

		quitgroupAbandon() {

			this.setData({
				quitpopupToggle: false
			});
		},

		addMember() {
			this.setData({
				addpopupToggle: true
			});
		},

		binduserIDInput(e) {
			const id = e.detail.value;
      this.params.keyWord = e.detail.value;
      this.changeType();
			this.setData({
				userID: id
			});
		},
    changeType(){
      let self = this
      if(!this.params.keyWord.trim()) {
        return
      }
      this.userIDs = [];
      this.userIDlist = [];
      this.params.currentPage = 1;
      this.params.pageSize=30;
      this.params.searchType=3;
      this.getList().then(({searchList: {list} }) => {

       //console.log(list)
        list.forEach((item, idx) => {
        	  self.userIDs.push(item)
            self.userIDlist.push(item.userId)
        })
       //console.log(this.userIDs)
        this.getuserProfile()
      })


    },

    getList(){
      const {
        params
      } = this;

      return get_elsearch_imkeywordList(params).finally(() => {
      })
    },
		getuserProfile() {
      if (this.userIDlist=='')
      {
        // uni.showToast({
        // 	title: '用户不存在',
        // 	icon: 'none'
        // });
        return;

      }
			uni.$TUIKit
				.getUserProfile({
					userIDList: this.userIDlist
				})
				.then(imRes => {
         //console.log(imRes.data)
         //console.log(this.userIDlist)
					if (imRes.data.length > 0) {
						this.setData({
							searchUser: imRes.data
						});
					} else {
						uni.showToast({
							title: '用户不存在',
							icon: 'error'
						});
						this.setData({
							userID: ''
						});
					}
				});
		},
		submit() {
        this.setData({
          popupToggle_search: true,
          addpopupToggle: false
        });
		},

		handleEditToggle() {
      this.popupToggle=false;
      this.popupToggle_search = false;
      //console.log(this.conversation.conversationID);
      //this.showMoreHandler();
      //this.$emit("changeGetConversationProfile",this.conversation.conversationID)
			//console.log('占位：函数 handleEditToggle 未声明');
		},

		getgroupProfile() {
      uni.$TUIKit.getConversationProfile(this.conversation.conversationID).then(res => {
        const { conversation } = res.data;

        this.conversation = conversation;
       //console.log(this.conversation)

      });
			console.log('占位：函数 getgroupProfile 未声明');
		}
	}
};
</script>
<style>
@import './index.css';
</style>
