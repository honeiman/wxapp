<template>
	<view>
		<view class="container">
      <uni-nav-bar class="nav-bar-top" color="#ffffff" :fixed="true" :border="false" :status-bar="true" title="创建群聊">
        <view slot="left">
          <uni-icons type="arrowleft" @tap="goBack" color="#ffffff" size="24"></uni-icons>
        </view>
      </uni-nav-bar>
			<view class="item" @tap.stop="showtype">
				<view class="group-type">
					<view class="icon-box">
						<text class="icon">*</text>
						<text class="aside-left">群类型</text>
						<text class="aside-right" @tap="popupToggle = true">{{ groupType }}</text>
					</view>

					<image class=" listimage" src="https://qiniu.chinardr.net/static/im/assets/detail.svg"></image>
				</view>
			</view>
			<view class="item">
				<view class="group-name">
          <view class="icon-box">
          <text class="icon">*</text>
					<text class="aside-left">群ID</text>
          	</view>
					<input class="inputname" placeholder="请输入群ID" v-model="groupID" @input="bindgroupIDInput" @change="bindgroupIDInput" placeholder-style="color:#BBBBBB;" />
				</view>
			</view>
			<view class="item">
				<view class="group-name">
					<view class="icon-box">
						<text class="icon">*</text>
						<text class="aside-left">群名称</text>
					</view>
					<input class="inputname" placeholder="请输入群名称" @input="bindgroupnameInput" placeholder-style="color:#BBBBBB;" />
				</view>
			</view>
			<view class="group-create" @tap="bindConfirmCreate">发起群聊</view>
		</view>

		<view class="pop-mask" v-if="popupToggle" @tap.stop="handleChooseToggle">
			<view class="popup-main" @tap.stop="handleCatchTap">
				<view
					v-for="(item, index) in groupTypeList"
					:key="index"
					:class="'type ' + (item.groupType === groupType && 'type-active')"
					:data-value="item"
					@tap="selectType"
				>
					<view class="group-type-list" :data-item="item">
						<view class="list-type">
							<view>{{ item.groupType }}</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
// miniprogram/pages/TUI-Group/create-group/create.js
//import logger from '../../../utils/logger';
import {
  check_im_group
} from '@/api/im';
import helper from '@/utils/helper'
export default {
	data() {
		return {
			groupTypeList: [
				{
					groupType: '好友群',
					Type: uni.$TUIKitTIM.TYPES.GRP_WORK
				}
        ,
				{
					groupType: '专属群',
					Type: uni.$TUIKitTIM.TYPES.GRP_PUBLIC
				},
				{
					groupType: '会议群',
					Type: uni.$TUIKitTIM.TYPES.GRP_MEETING
				}
    //     ,
				// {
				// 	groupType: '直播群（AVChatRoom）',
				// 	Type: uni.$TUIKitTIM.TYPES.GRP_AVCHATROOM
				// }
			],
			groupType: '好友群',
			Type: uni.$TUIKitTIM.TYPES.GRP_WORK,
			name: '',
			groupID: Math.ceil(Date.now() /1000).toString(),
			popupToggle: false
		};
	},

	components: {},
	props: {},
	methods: {
    goBack() {
    	uni.navigateBack({
    		delta: 1
    	});
    },
		showtype() {
			this.setData({
				popupToggle: true
			});
		},

		bindgroupIDInput(e) {
			const id = e.detail.value;
      //let value = e.detail.value.replace(/[^0-9A-Za-z]/g, '')
     //console.log(id)
      if(/.*[\u4e00-\u9fa5]+.*$/.test(id))
      {
        uni.showToast({
          title: '群ID不能为中文',
          icon: 'none'
        });
        if(this.groupID==null)
        {
          this.setData({
          	groupID: ''
          });
        }
        else
        {
          this.setData({
          	groupID: null
          });
        }

        return;
      }
      var containSpecial = RegExp(/[(\ )(\！)(\？)(\~)(\!)(\@)(\#)(\$)(\%)(\^)(\&)(\*)(\()(\))(\-)(\_)(\+)(\=)(\[)(\])(\{)(\})(\|)(\\)(\;)(\:)(\')(\")(\,)(\.)(\/)(\<)(\>)(\?)(\)]+/);
      if(containSpecial.test(id))
      {
        uni.showToast({
          title: '群ID包含特殊字符',
          icon: 'none'
        });
        if(this.groupID==null)
        {
          this.setData({
          	groupID: ''
          });
        }
        else
        {
          this.setData({
          	groupID: null
          });
        }
        return;
      }
			this.setData({
				groupID: id
			});
		},

		bindgroupnameInput(e) {
			const groupname = e.detail.value;
			this.setData({
				name: groupname
			});
		},

		selectType(e) {
			//console.error(e.currentTarget.dataset.value, 'lll');
			this.setData({
				groupType: e.currentTarget.dataset.value.groupType,
				Type: e.currentTarget.dataset.value.Type,
			//	name: e.currentTarget.dataset.value.name,
				popupToggle: false
			});
		},

		bindConfirmCreate() {
			//debugger;
      if (this.Type==''||this.name==''||this.groupID=='')
      {
        uni.showToast({
        	title: '群类型，群ID，群名称都不能为空',
        	icon: 'none'
        });
        return;

      }
      check_im_group({type:'GROUP',conversationID:`GROUP${this.groupID}`}).then(imResponse => {
         //console.log(imResponse)
          if(imResponse.cancreate==false)
          {
              uni.showToast({
              	title: '该群组ID被使用，请更换群ID',
              	icon: 'none'
              });
              return
          }
          else
          {
              const promise = uni.$TUIKit.createGroup({
              	type: this.Type,
              	name: this.name,
              	groupID: this.groupID
              });
              promise
              	.then(imResponse => {
              		// 创建成功
              		// 创建的群的资料
              		const { groupID } = imResponse.data.group;
              		uni.redirectTo({
              			url: `../../TUI-Chat/chat?conversationID=GROUP${groupID}`
              		});
              	})
              	.catch(() => {
              		uni.showToast({
              			title: '该群组ID被使用',
              			icon: 'none'
              		});
              	});
          }
      })

		//	logger.log(`TUI-Group | create-group | bindConfirmCreate | groupID: ${this.groupID}`);

		},

		handleChooseToggle() {
			this.setData({
				popupToggle: false
			});
		},

		handleCatchTap() {
			//console.log('占位：函数 handleCatchTap 未声明');
		}
	}
};
</script>
<style>
@import './create.css';
</style>
