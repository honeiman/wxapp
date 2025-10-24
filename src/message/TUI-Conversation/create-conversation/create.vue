<template>
	<view class="TUI-Create-conversation-container">

    <uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :status-bar="true" title="发起会话">
      <view slot="left">
        <uni-icons type="arrowleft" @tap="goBack" color="#ffffff" size="24"></uni-icons>
      </view>
    </uni-nav-bar>
		<view class="tui-search-area">
			<view class="tui-search-bar">
				<image class="tui-searchcion" src="https://qiniu.chinardr.net/static/im/assets/serach-icon.svg"></image>
				<input class="tui-search-bar-input" :value="userID" placeholder="请输入用户姓名" @input="userIDInput"  />
			</view>
			<view class="tui-showID"></view>
		</view>
    <view  v-for="user in listuser" :key="user.userID" class="t-message">
        <view class="tui-person-to-invite t-message-item"   >
        	<!--image
        		@click="handleChoose"
        		class="tui-normal-choose" :data-value="user"
        		:src="item.isChoose ? 'https://qiniu.chinardr.net/static/im/assets/single-choice-hover.svg' : 'https://qiniu.chinardr.net/static/im/assets/single-choice-normal.svg'"
        	></image-->
        	<view class="tui-person-profile" @click="handleChoose" :data-value="user">
        		<image
        			class="tui-person-profile-avatar"
        			:src="user.avatar || 'https://sdk-web-1252463788.cos.ap-hongkong.myqcloud.com/component/TUIKit/assets/avatar_21.png'"
        		></image>
        		<view style="width: 85%;">
        			<view class="tui-person-profile-nick">{{ user.realName }}({{ user.nickName }})</view>
        			<!--view class="tui-person-profile-userID">用户ID：{{ searchUser.userID }}</view-->
        		</view>
        	</view>
        </view>

    </view>

		<!--view class="tui-confirm-btn" @tap="bindConfirmInvite">确认邀请</view-->
	</view>
</template>

<script>
const app = getApp();
import {
  applet_elsearch_list,
  get_elsearch_imkeywordList
} from '@/api/search/index.js'
export default {
	data() {
		return {
			userID: '',
      userIDs:[],
			searchUser: {},
      listuser:[],
			isChoose: false,
      params: {  // 请求分页参数 0 综合 1 视频 2 工作 3 用户  [{name: '综合', type:[0]}, {name:'视频', type: [1,3,5]}, {name: '用户', type: [2]}],
        currentPage: 1,
        pageSize: 10,
        keyWord: "",
        searchType: 3, // 搜索类型 0 综合 1 视频 2 工作 3 用户//this.resultType[this.typeIndex].type
      },
			imUserInfo: {},
      //选择用户后是否自动打开聊天框,默认是
      enableChooseOpenC2C: true,
		};
	},

	components: {},
	props: {},

	/**
	 * 生命周期函数--监听页面加载
	 */
	onLoad(options) {
   
    if(options && options.enableChooseOpenC2C == "0"){
       this.enableChooseOpenC2C = false;
    }
    else{
       this.enableChooseOpenC2C = true;
    }
    const { hasAuth,userInfo } = this.$store.state.user;
   //console.log(userInfo)
		this.setData({
			imUserInfo: app.globalData.imUserInfo,
      userInfo:userInfo
		});
	},

	/**
	 * 生命周期函数--监听页面初次渲染完成
	 */
	onReady() {},

	/**
	 * 生命周期函数--监听页面显示
	 */
	onShow() {},

	methods: {
    changeType(){
      let self = this
      if(!this.params.keyWord.trim()) {
        return
      }
      this.userIDs = [];
      this.params.currentPage = 1;
      this.params.pageSize= 30;
      this.params.searchType=3;
      this.getList().then(({searchList: {list} }) => {
        self.listuser=list;
       //console.log(list)
        list.forEach((item, idx) => {
        	  self.userIDs.push(item.userId)
        })
        //console.log(this.userIDs)
        this.getuserProfile()
      })


    },
    // 请求搜索结果数据
    getList(){
      const {
        params
      } = this;

      return get_elsearch_imkeywordList(params).finally(() => {
      })
    },
		goBack() {
			uni.navigateBack({
				delta: 1
			});
		},

		userIDInput(e) {

      // this.params.keyWord = e.detail.value
      // this.changeType()
			// this.setData({
			// 	userID: e.detail.value,
			// 	searchUser: {}
			// });
      this.params.keyWord = e.detail.value;
      this.debounce(this.changeType(),2000);
    },
		getuserProfile() {
      if (this.userIDs=='')
      {
        uni.showToast({
        	title: '用户不存在',
        	icon: 'none'
        });
        return;

      }
			uni.$TUIKit
				.getUserProfile({
					userIDList: this.userIDs
				})
				.then(imRes => {
         //console.log(imRes.data)
         //console.log(this.userIDs)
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

		handleChoose(e) {

     // console.log(e)
     let toUserId = e.currentTarget.dataset.value.userId;
     if(!toUserId){
       uni.navigateBack({
       	delta: 1
       });
       return;
     }

     if(this.enableChooseOpenC2C){
       uni.navigateTo({
       	url: `../../TUI-Chat/chat?conversationID=C2C${toUserId}`
       });
       // this.setData({
       //   selectuser: e.currentTarget.dataset.value,
       // });
     }
     else{
       //不自动打开聊天框,发送消息出去
       const eventChannel = this.getOpenerEventChannel()
       eventChannel.emit('closeCreateConversationCallBack', {
       	data: {toUserId}
       });
     }
		},

		bindConfirmInvite() {
			if (this.isChoose) {
				uni.navigateTo({
					url: `../../TUI-Chat/chat?conversationID=C2C${this.searchUser.userID}`
				});
			} else {
				uni.showToast({
					title: '请选择相关用户',
					icon: 'none'
				});
			}
		}
	}
};
</script>
<style>
@import './create.css';
</style>
