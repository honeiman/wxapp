/*
* @Description: 简历设置页面
* @Version: 2.0.0
* QWJ
*/
<template>
	<view class="default-resume">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="简历设置" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <privacy-set :privacy="privacy" @handlePermSetShow="handlePermSetShow" :blackList="resumeList[currentIndex].blackList"
      @setPerm="handleSelectPrivacy" :permTypeNum="resumeList[currentIndex].permSet"
      :objId="resumeList[currentIndex].resumeId" objType="resume"/>
    <view class="resume-set-title">传统简历</view>
		<view class="resume">
			<view class="resume-info" v-if="resumeList.length">
				<view class="resume-info-item flex center between" v-for="(item,index) in resumeList" :key="item.resumeId"
					:style="{right:'0'}">
					<view class="flex" @tap.stop="selectTraResume(index)">
						<!-- <view class="iconfont icon-fasongjianli resume-info-img flex center-v">
						</view> -->
            <label class="radio flex center-v">
              <radio :value="item" :checked="currentIndex == index" color="#034462" @tap.stop="selectTraResume(index)"/>
            </label>
						<view class="resume-info-text">
							<view :class="['resume-info-text-title',item.isDefault ? 'default-title':'']">{{item.resumeName}}.{{item.suffix}}</view>
							<view :class="['resume-info-text-size']">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{{item.resumeUploadTime}}上传</view>
						</view>
					</view>
					<view :class="['resume-btn flex center-v between']" @tap.stop="showResumePrivacy(index)">
            {{item.privacyType}}
					</view>
				</view>
			</view>
		</view>
    <view class="set-default-resume" @tap="setDefaultResume" v-if="!!resumeList.length">设置默认投递</view>
		<loading v-model="loading" v-if="loading === 'loading'"></loading>
    <no-data v-if="!resumeList.length" title="暂无传统简历"></no-data>
	</view>
</template>

<script>
  import {
    applet_resume_List,
    applet_resume_setDefault,
    applet_resume_setPerm
  } from '@/api/user'
  export default {
    data() {
      return {
        personid: "",
        resumeList: [], //简历列表
        currentIndex: -1, //被选中的传统简历的索引
        privacy: false ,//是否显示隐私设置
        permList: [
          ['1', '仅自己可见'],
          ['2', '所有雇主可见'],
          ['5', '仅认证雇主可见'],
          ['3', '仅粉丝可见'],
          ['4', '仅我关注可见'],
          ['0', '所有人可见']
        ]
      }
    },
    onLoad({
      personid
    }) {
      this.personid = personid
      // let privacyMap = new Map(this.permList)
      // let params = {
      //   personid: personid
      // }
      // applet_resume_List(params).then(res => {
      //   this.resumeList = res
      //   if (res.length) {
      //     // 获取文件后缀名
      //     this.resumeList.map((item, index) => {
      //       let minSuffix = item.resumeUrl.slice(item.resumeUrl.length - 6, item.resumeUrl
      //         .length)
      //       item.suffix = minSuffix.slice(minSuffix.search(/\./) + 1, minSuffix.length)
      //       item.privacyType = privacyMap.get(String(item.permSet))
      //     })
      //   }
      // })
      this.onload()
    },
    methods: {
      onload() {
        let privacyMap = new Map(this.permList)
        let params = {
          personid: this.personid
        }
        applet_resume_List(params).then(res => {
          this.resumeList = res
          if (res.length) {
            // 获取文件后缀名
            this.resumeList.map((item, index) => {
              let minSuffix = item.resumeUrl.slice(item.resumeUrl.length - 6, item.resumeUrl
                .length)
              item.suffix = minSuffix.slice(minSuffix.search(/\./) + 1, minSuffix.length)
              item.privacyType = privacyMap.get(String(item.permSet))
            })
          }
        })
      },
      setDefaultResume() {
        let currentResume = this.resumeList[this.currentIndex]
        if (currentResume.isDefault) {
          return uni.showToast({
            title: '不可重复设置',
            icon: 'error',
            duration: 2000
          })
        }
        applet_resume_setDefault({
          resumeId: currentResume.resumeId
        }).then((res) => {
          this.onload()
          return uni.showToast({
            title: '设置成功',
            icon: 'success',
            duration: 2000
          })
        })
      },
      selectTraResume(index) {
        this.currentIndex = index
      },
      showResumePrivacy(index) {
        this.selectTraResume(index)
        this.privacy = true
      },
      // 控制隐私设置弹窗显示
      handlePermSetShow(Boolean) {
        this.privacy = Boolean
      },
      handleSelectPrivacy(setObj) {
       //console.log(setObj);
        let params = {
          resumeId: setObj.objId,
          permSet: setObj.currentPerm.value,
          blackList: setObj.blackList,
        }
        applet_resume_setPerm(params).then((res) => {
          let setPermItem = this.resumeList[this.currentIndex]
          setPermItem.privacyType = setObj.currentPerm.name
          setPermItem.permSet = setObj.currentPerm.value
          setPermItem.blackList = setObj.blackList.map(item => {
            return {text:item}
          })
          // 设置权限后刷新隐私设置数据
          const channel = this.getOpenerEventChannel()
          channel.emit('refreshResume')
          return uni.showToast({
            title: '设置成功',
            icon: 'success',
            duration: 2000
          })
        });
      }
    },
  }
</script>

<style lang="scss" scoped>
  .set-default-resume {
    position: fixed;
    bottom: 10%;
    left: 50%;
    right: 50%;
    transform: translateX(-50%);
    width: 32vw;
    height: 4vh;
    line-height: 4vh;
    border-radius: 10rpx;
    color: #FFF;
    text-align: center;
    background-color: rgb(5, 67, 100);
  }
  .resume-set-title {
    // text-align: center;
    padding-left: 27.17rpx;
    height: 5vh;
    line-height: 5vh;
    font-weight: 550;
    color: rgb(23, 79, 106);
    border-bottom: 1.81rpx solid #9b9b9b;

  }
  .resume-info {
  	width: 100%;
  	.resume-info-item {
  		width: 100%;
  		min-height: 160rpx;
  		box-sizing: border-box;
  		padding: 18rpx 16rpx 18rpx 16rpx;
  		border-bottom: 1.81rpx solid #9B9B9B;
      position: relative;
  		.resume-info-img {
  			font-size: 100.46rpx;
  			margin-right: 10.23rpx;
  		}
  		.resume-info-text {
  			line-height: 100%;
  			width: 50vw;
  			word-break: break-all;
  			padding-top: 9.05rpx;
        margin-left: 18.11rpx;
  			.resume-info-text-size {
  				font-size: 12px;
  				color: #5A5A5A;
  				margin-top: 36.23rpx;
  			}
        .default-title::after {
          content: ' *';
          display: inline;
          color: red;
        }
  		}
      .resume-info-noperm{
        position: absolute;
        right: 0;
        left: 0;
        top: 0;
        bottom: 0;
        background: rgba(0,0,0,0.3);
        color: #fff;
        padding-top: 60rpx;
        text-align: center;
      }

  		.resume-btn {
        color: #5A5A5A;
  			max-width: 30vw;
        font-size: 28.36rpx;
        &::after {
          content: ">";
          margin-left: 9.05rpx;
        }
  		}
  	}
  }
</style>
