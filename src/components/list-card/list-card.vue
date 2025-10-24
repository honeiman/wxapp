/*
* @Description: 列表模式卡片
* @Version: 1.0.0
* LYW
*/
<template>
  <view>
    <view class="list-card">
      <!-- A -->
      <view class="user-info listb" v-if="detail.type === 1">
        <view class="info flex">
          <view class="flex-9 flex">
            <view class="icon" @tap.stop="toMainPage">
              <image :src="detail.avatar" mode="scaleToFill"></image>
            </view>
            <view class="icon-r">
              <view class="name text-ellipsis" @tap.stop="toMainPage">
                {{detail.realName || detail.nickName}}
              </view>
              <view class="job-info  text-ellipsis" v-if="!detail.isEnterpriseFounder">
                <view>{{ detail.jobTitle}}</view>
                <view v-if="detail.jobTitle && detail.jobYear" style="margin: 0 10rpx">|</view>
                <view v-if="detail.jobYear">{{ detail.jobYear }}</view>
                <view v-if="(detail.jobTitle || detail.jobYear) && detail.degree" style="margin: 0 10rpx">|</view>
                <view v-if="detail.degree">{{ detail.degree }}</view>
                <view v-if="!detail.jobYear && detail.university" style="margin: 0 10rpx">|</view>
                <view v-if="!detail.jobYear && detail.university">{{ detail.university }}</view>
              </view>
              <view class="job-info  text-ellipsis"
                v-if="detail.isEnterpriseHr && !detail.isEnterpriseFounder && detail.enterpriseInfo">
                <view>{{ detail.enterpriseInfo.enterpriseName}}</view>
              </view>
            </view>

          </view>
          <auth-button @success='follow(detail)' class="followBtn">
            <view class="sc" v-if="detail.userid !== userid">
              <button :loading="loading"
                :class="[followUserList.includes(detail.userid) ? 'button-bg-grey' :'button-bg-red', 'button-follow flex right']">{{followUserList.includes(detail.userid) ? '已关注' : '关注'}}</button>
            </view>
          </auth-button>

        </view>
        <!-- 工作列表 -->
        <view class="job-list flex" v-if="detail.enterpriseName">
          <view class="mp">
            <i class="iconfont icon-IDentity-1-copy"></i>
          </view>
          <view class="job-list-box">
            <view class="card text-ellipsis">
              {{detail.enterpriseName}}
            </view>
          </view>
        </view>

        <!-- 视频 -->
        <view class="video-card">
          <view :class="['video-box']" :style="{height: getImagePortraitHeight(detail)}">
            <image v-if="!showVideo" :src="detail.videoCover | qiniuUrlDecrypt" class="cover"
              :mode="getImageAspect(detail)" @tap.stop="play(detail)"></image>
            <image v-if="!showVideo" src="https://qiniu.chinardr.net/static/components/video/play.png" class="play"
              mode="aspectFit" @tap.stop="play(detail)"></image>
            <video v-if="showVideo" autoplay :src="detail.videoUrl | qiniuUrlDecrypt" controls @tap.stop></video>
          </view>
          <view class="video-info">
            <view class="video-desc">
              {{detail.videoDesc}}
            </view>
            <view class="video-cz flex between">

            </view>
          </view>
          <view class="flex between video-czbox">
            <view class="position flex center-v">
              <i class="rdr rdrweizhi"></i> {{detail.location}}
            </view>
            <view class="cz-box flex">
              <auth-button @success="handleLike(detail)">
                <view class="like flex center-v">
                  <i
                    :class="[detail.isFonded ? 'active':'', detail.isFonded ? 'iconfont icon-xindong-dianjihou':'iconfont icon-xindong-dianjiqian',  'flex center rdr']"></i>
                  {{detail.fondedCount}}
                </view>
              </auth-button>
              <auth-button @success="handleCollect(detail)">
                <view class="like collect flex center-v" style="height: 100%;">
                  <i :class="[detail.isFavorited ? 'active':'', detail.isFavorited ? 'iconfont icon-a-shoucangdianji':'iconfont icon-a-lujing218',  'flex center rdr']"
                    style="font-size: 16px;margin-right: 9.05rpx;"></i>
                  {{detail.favoriteCount||0}}
                </view>
              </auth-button>

              <view class="share flex center-v" @tap.stop="handleRepost">
                <button class="share-icon" type="default">
                  <i class="iconfont icon-zhuanfa-dianjiqian"></i>
                </button>
                {{detail.transpondCount}}
              </view>
              <auth-button @success="openTalk(detail)">
                <view class="talk flex center-v">
                  <i class="iconfont icon-pinglun-dianjiqian"></i>
                  {{detail.commentCount}}
                </view>
              </auth-button>

            </view>
          </view>
        </view>

        <!-- 点亮技能 -->
        <view class="skill-card-box" v-if="detail.lightSkill.length">
          <view class="title flex between center-v">
            <view class="line"></view>
            <view class="text">
              点亮技能
            </view>
            <view class="line"></view>
          </view>
          <view class="jn-list">
            <view class="card " v-for="(child,index) in detail.lightSkill" :key="index">
              <text :class="[getSkillNameClass(child)]" @tap.stop="toggleLight(child)">{{child.skillName}}</text>
              {{child.amount ? 'x'+child.amount : ''}}
            </view>
          </view>
        </view>
      </view>
      <!-- B -->
      <view class="user-info listb" v-if="detail.type === 2">
        <view class="info flex">
          <view class="flex-9 flex">
            <view class="icon" @tap.stop="toMainPage">
              <image :src="detail.avatar" mode="scaleToFill"></image>
            </view>
            <view class="icon-r">
              <view class="name text-ellipsis" @tap.stop="toMainPage">
                {{detail.realName || detail.nickName}}
              </view>
              <view class="job-info text-ellipsis" v-if="detail.jobTitle && detail.jobYear && detail.degree">
                {{detail.jobTitle}} {{ (detail.jobTitle && detail.jobYear) ? '|' : '' }} {{detail.jobYear}}
                {{ (detail.jobYear && detail.degree) ? '|' : '' }} {{detail.degree}}
              </view>
            </view>

          </view>
          <auth-button @success='follow(detail)' class="followBtn">
            <view class="sc" v-if="detail.userid !== userid">
              <button :loading="loading"
                :class="[followUserList.includes(detail.userid)? 'button-bg-grey' :'button-bg-red', 'button-follow flex right']">{{followUserList.includes(detail.userid) ? '已关注' : '关注'}}</button>
            </view>
          </auth-button>
        </view>



        <view class="skill-card-box" v-if="detail.lightSkill.length">
          <view class="title flex between center-v">
            <view class="line"></view>
            <view class="text">
              点亮技能
            </view>
            <view class="line"></view>
          </view>
          <view class="jn-list">
            <view class="card " v-for="(child,index) in detail.lightSkill" :key="index">
              <text :class="[getSkillNameClass(child)]" @tap.stop="toggleLight(child)">{{child.skillName}}</text>
              {{child.amount ? 'x'+child.amount : ''}}
            </view>
          </view>
        </view>
      </view>


      <!-- C  -->
      <view class="user-info" v-if="detail.type === 3">
        <view class="info flex">
          <view class="flex-9 flex">
            <view class="icon" @tap.stop="toMainPage">
              <image :src="detail.avatar" mode="scaleToFill"></image>
            </view>
            <view class="icon-r">
              <view class="name text-ellipsis" @tap.stop="toMainPage">
                {{detail.realName || detail.nickName}}
              </view>
              <view class="job-info  text-ellipsis" v-if="detail.hrInfo">
                {{detail.hrInfo.jobTitle}} {{ (detail.hrInfo.jobTitle && detail.hrInfo.jobYear) ? '|' : '' }}
                {{detail.hrInfo.jobYear}} {{ (detail.hrInfo.jobYear && detail.hrInfo.degree) ? '|' : '' }}
                {{detail.hrInfo.degree}}
              </view>
              <view class="user-totals" v-if="detail.hrInfo">
                {{detail.hrInfo.jdCount}}条招聘 | {{detail.hrInfo.videoCount}}个视频 | {{detail.hrInfo.followCount}}个关注
              </view>
            </view>
          </view>
          <auth-button @success='follow(detail)' class="followBtn">
            <view class="sc" v-if="detail.userid !== userid">
              <button :loading="loading"
                :class="[followUserList.includes(detail.userid) ? 'button-bg-grey' :'button-bg-red', 'button-follow flex right']">{{followUserList.includes(detail.userid) ? '已关注' : '关注'}}</button>
            </view>
          </auth-button>
        </view>

        <view class="skill-card-box" @tap.stop="toDetail">
          <view class="title flex between center-v">
            <view class="line"></view>
            <view class="text">
              发布的职位
            </view>
            <view class="line"></view>
          </view>
        </view>

        <view class="video-card" @tap.stop="toDetail">
          <view class="fabu-job" v-if="Object.keys(detail.jdInfo).length">
            <view class="job-tit  flex between">
              <view class="tit">
                {{detail.jdInfo.jdPosition}}
              </view>
              <view v-if="detail.jdInfo.jdSalary.length && detail.jdInfo.jdSalary[0].name === '面议'" class="xinzi">
                {{detail.jdInfo.jdSalary[0].name === '面议' ? '面议':''}}
              </view>
              <view v-if="detail.jdInfo.jdSalary.length && detail.jdInfo.jdSalary[0].name !== '面议'" class="xinzi">
                {{detail.jdInfo.jdSalary[0].name}}~{{detail.jdInfo.jdSalary[1].name}}
              </view>
            </view>
            <view class="company-info">
              {{detail.jdInfo.enterpriseName}}
            </view>
            <view class="flex job-list">
              <text v-if="detail.jdInfo.jdPlace">{{detail.jdInfo.jdPlace}}</text>
              <text v-if="detail.jdInfo.jdYear">{{detail.jdInfo.jdYear}}</text>
              <text v-if="detail.jdInfo.jdDegree">{{detail.jdInfo.jdDegree}}</text>
            </view>
          </view>
          <view :class="['video-box']" :style="{height: getImagePortraitHeight(detail)}">
            <image v-if="!showVideo" :src="detail.videoCover | qiniuUrlDecrypt" class="cover"
              :mode="getImageAspect(detail)" @tap.stop="play(detail)"></image>
            <image v-if="!showVideo" src="https://qiniu.chinardr.net/static/components/video/play.png" class="play"
              mode="aspectFit" @tap.stop="play(detail)"></image>
            <video v-if="showVideo" autoplay :src="detail.videoUrl | qiniuUrlDecrypt" controls @tap.stop></video>

          </view>
          <view class="video-info">
            <view class="video-desc">
              {{detail.videoDesc}}
            </view>
            <view class="video-cz flex between">

            </view>
          </view>
          <view class="flex between video-czbox">
            <view class="position flex center-v">
              <i class="rdr rdrweizhi"></i> {{detail.location}}
            </view>
            <view class="cz-box flex">
              <auth-button @tap="handleLike(detail)">
                <view class="like flex center-v">
                  <i @tap="handleLike(detail)"
                    :class="[detail.isFonded ? 'active':'', detail.isFonded ? 'iconfont icon-xindong-dianjihou':'iconfont icon-xindong-dianjiqian',  'flex center rdr']"></i>
                  {{detail.fondedCount}}
                </view>
              </auth-button>
              <view class="share flex center-v" @tap.stop="handleRepost">
                <button class="share-icon" type="default">
                  <i class="iconfont icon-zhuanfa-dianjiqian"></i>
                </button>
                {{detail.transpondCount}}
              </view>
              <auth-button @success="openTalk(detail)">
                <view class="talk flex center-v">
                  <i class="iconfont icon-pinglun-dianjiqian"></i>
                  {{detail.commentCount}}
                </view>
              </auth-button>
            </view>
          </view>
        </view>
      </view>
      <!-- 视频 -->

      <!-- D -->
      <view class="user-info" v-if="detail.type === 4">
        <view class="info flex">
          <view class="flex-9 flex">
            <view class="icon" @tap.stop="toMainPage">
              <image :src="detail.avatar" mode="scaleToFill"></image>
            </view>
            <view class="icon-r">
              <view class="name text-ellipsis" @tap.stop="toMainPage">
                {{detail.realName || detail.nickName}}
              </view>
              <view class="job-info  text-ellipsis" v-if="detail.jobTitle && detail.jobYear && detail.degree">

                {{detail.jobTitle}} {{ (detail.jobTitle && detail.jobYear) ? '|' : '' }} {{detail.jobYear}}
                {{ (detail.jobYear && detail.degree) ? '|' : '' }} {{detail.degree}}
              </view>
              <view class="user-totals">
                {{detail.jdCount}}条招聘 | {{detail.videoCount}}个视频 | {{detail.followCount}}个关注
              </view>
            </view>
          </view>
          <auth-button @success='follow(detail)' class="followBtn">
            <view class="sc" v-if="detail.userid !== userid">
              <button :loading="loading"
                :class="[followUserList.includes(detail.userid)  ? 'button-bg-grey' :'button-bg-red', 'button-follow flex right']">{{followUserList.includes(detail.userid) ? '已关注' : '关注'}}</button>
            </view>
          </auth-button>
        </view>
        <view class="skill-card-box" @tap.stop="toDetail">
          <view class="title flex between center-v">
            <view class="line"></view>
            <view class="text">
              发布的职位
            </view>
            <view class="line"></view>
          </view>
        </view>
        <view class="video-card" @tap.stop="toDetail">
          <view class="fabu-job">
            <view class="job-tit  flex between">
              <view class="tit" v-if=" '{}' != JSON.stringify(detail.jdInfo) ">
                {{detail.jdInfo.jdPosition}}
              </view>
              <view v-if="detail.jdInfo.jdSalary.length && detail.jdInfo.jdSalary[0].name === '面议'" class="xinzi">
                {{detail.jdInfo.jdSalary[0].name === '面议' ? '面议':''}}
              </view>
              <view v-if="detail.jdInfo.jdSalary.length && detail.jdInfo.jdSalary[0].name !== '面议'" class="xinzi">
                {{detail.jdInfo.jdSalary[0].name}}~{{detail.jdInfo.jdSalary[1].name}}
              </view>
            </view>
            <view class="company-info" v-if="detail.jdInfo.hasOwnProperty('enterpriseName')">
              {{detail.jdInfo.enterpriseName}}
            </view>
            <view class="flex job-list">
              <text v-if="detail.jdInfo.workplace">{{detail.jdInfo.workplace}}</text>
              <text v-if="detail.jdInfo.workyear">{{detail.jdInfo.workyear}}</text>
              <text v-if="detail.jdInfo.degree">{{detail.jdInfo.degree}}</text>
            </view>
          </view>
        </view>


      </view>

      <!-- K -->
      <view class="user-info" v-if="detail.type === 11">
        <view class="video-card" @tap.stop="toDetail">
          <view class="fabu-job">
            <view class="job-tit  flex between">
              <view class="tit" v-if=" '{}' != JSON.stringify(detail.jdInfo) ">
                {{detail.jdInfo.jdPosition}}
              </view>
              <view v-if="detail.jdInfo.jdSalary.length && detail.jdInfo.jdSalary[0].name === '面议'" class="xinzi">
                {{detail.jdInfo.jdSalary[0].name === '面议' ? '面议':''}}
              </view>
              <view v-if="detail.jdInfo.jdSalary.length && detail.jdInfo.jdSalary[0].name !== '面议'" class="xinzi">
                {{detail.jdInfo.jdSalary[0].name}}~{{detail.jdInfo.jdSalary[1].name}}
              </view>
            </view>
            <view class="company-info" v-if="detail.jdInfo.hasOwnProperty('enterpriseName')">
              {{detail.jdInfo.enterpriseName}}
            </view>
            <view class="flex job-list">
              <text v-if="detail.jdInfo.workplace">{{detail.jdInfo.workplace}}</text>
              <text v-if="detail.jdInfo.workyear">{{detail.jdInfo.workyear}}</text>
              <text v-if="detail.jdInfo.degree">{{detail.jdInfo.degree}}</text>
            </view>
          </view>
        </view>
      </view>


      <!-- J -->
      <view class="user-info" v-if="detail.type === 12">
        <view class="info flex">
          <view class="flex-9 flex">
            <view class="icon"
              @tap.stop="navToEnterprise({enterpriseId:detail.userid,applicantUserId:detail.applicantUserId})">
              <image :src="detail.avatar" mode="scaleToFill"></image>
            </view>
            <view class="icon-r">
              <view class="name text-ellipsis"
                @tap.stop="navToEnterprise({enterpriseId:detail.userid,applicantUserId:detail.applicantUserId})">
                {{detail.realName || detail.nickName}}
              </view>
              <view class="user-totals">
                {{detail.jobTitle}} | {{detail.degree}} | {{detail.location}}
              </view>
            </view>
          </view>
          <auth-button @success='follow(detail)' class="followBtn" v-if="detail.createFrom!=3">
            <view class="sc" v-if="detail.applicantUserId !== userid">
              <button :loading="loading"
                :class="[followUserList.includes(detail.applicantUserId)  ? 'button-bg-grey' :'button-bg-red', 'button-follow flex right']">{{followUserList.includes(detail.applicantUserId) ? '已关注' : '关注'}}</button>
            </view>
          </auth-button>
        </view>
      </view>


      <!-- E  @tap="tobusiness(detail)"-->
      <view class="user-info" v-if="detail.type === 5">
        <view class="info flex">
          <view class="flex-9 flex">
            <view class="icon" @tap.stop="toMainPage">
              <image :src="detail.avatar" mode="scaleToFill"></image>
            </view>
            <view class="icon-r">
              <view class="name text-ellipsis" @tap.stop="toMainPage">
                {{detail.realName || detail.nickName}}
              </view>
              <view class="job-info  text-ellipsis" v-if="detail.jobTitle && detail.degree">
                {{detail.jobTitle}} {{ (detail.jobTitle && detail.degree) ? '|' : '' }} {{detail.degree}}
              </view>
              <view class="user-totals">
                {{detail.videoCount}}个视频 | {{detail.fansCount}}个粉丝 | {{detail.followCount}}个关注
              </view>
            </view>
          </view>
          <auth-button @success='follow(detail)' class="followBtn">
            <view class="sc" v-if="detail.userid !== userid">
              <button :loading="loading"
                :class="[followUserList.includes(detail.userid)  ? 'button-bg-grey' :'button-bg-red', 'button-follow flex right']">{{followUserList.includes(detail.userid) ? '已关注' : '关注'}}</button>
            </view>
          </auth-button>
        </view>



        <view class="video-card" v-if="item.videoUrl">
          <view :class="['video-box']" :style="{height: getImagePortraitHeight(detail)}">
            <image v-if="!showVideo" :src="detail.videoCover | qiniuUrlDecrypt" class="cover"
              :mode="getImageAspect(detail)" @tap.stop="play(detail)"></image>
            <image v-if="!showVideo" src="https://qiniu.chinardr.net/static/components/video/play.png" class="play"
              mode="aspectFit" @tap.stop="play(detail)"></image>
            <video v-if="showVideo" autoplay :src="detail.videoUrl | qiniuUrlDecrypt" controls @tap.stop></video>
          </view>
          <view class="video-info">
            <view class="video-desc">
              {{detail.videoDesc}}
            </view>
            <view class="video-cz flex between">

            </view>
          </view>
          <view class="flex between video-czbox">
            <view class="position flex center-v">
              <i class="rdr rdrweizhi"></i> {{detail.location}}
            </view>
            <view class="cz-box flex">
              <auth-button @success="handleLike(detail)">
                <view class="like flex center-v">
                  <i
                    :class="[detail.isFonded ? 'active':'', detail.isFonded ? 'iconfont icon-xindong-dianjihou':'iconfont icon-xindong-dianjiqian',  'flex center rdr']"></i>
                  {{detail.fondedCount}}
                </view>
              </auth-button>
              <view class="share flex center-v" @tap.stop="handleRepost">
                <button class="share-icon" type="default">
                  <i class="iconfont icon-zhuanfa-dianjiqian"></i>
                </button>
                {{detail.transpondCount}}
              </view>
              <auth-button @success="openTalk(detail)">
                <view class="talk flex center-v">
                  <i class="iconfont icon-pinglun-dianjiqian"></i>
                  {{detail.commentCount}}
                </view>
              </auth-button>
            </view>
          </view>
        </view>


        <view class="skill-card-box" v-if="detail.lightSkill.length">
          <view class="title flex between center-v">
            <view class="line"></view>
            <view class="text">
              点亮技能
            </view>
            <view class="line"></view>
          </view>
          <view class="jn-list">
            <view class="card " v-for="(child,index) in detail.lightSkill" :key="index">
              <text :class="[getSkillNameClass(child)]" @tap.stop="toggleLight(child)">{{child.skillName}}</text>
              {{child.amount ? 'x'+child.amount : ''}}
            </view>
          </view>
        </view>
      </view>

      <!-- F  -->
      <view class="user-info" v-if="detail.type === 6">
        <view class="info flex">
          <view class="flex-9 flex">
            <view class="icon" @tap.stop="toMainPage">
              <image :src="detail.avatar" mode="scaleToFill"></image>
            </view>
            <view class="icon-r">
              <view class="name text-ellipsis" @tap.stop="toMainPage">
                {{detail.realName || detail.nickName}}
              </view>
              <view class="job-info  text-ellipsis" v-if="detail.jobTitle && detail.degree">
                {{detail.jobTitle}} {{ (detail.jobTitle && detail.degree) ? '|' : '' }} {{detail.degree}}
              </view>
              <view class="user-totals">
                {{detail.videoCount}}个视频 | {{detail.fansCount}}个粉丝 | {{detail.followCount}}个关注
              </view>
            </view>
          </view>
          <auth-button @success='follow(detail)' class="followBtn">
            <view class="sc" v-if="detail.userid !== userid">
              <button :loading="loading"
                :class="[followUserList.includes(detail.userid)  ? 'button-bg-grey' :'button-bg-red', 'button-follow flex right']">{{followUserList.includes(detail.userid) ? '已关注' : '关注'}}</button>
            </view>
          </auth-button>
        </view>


        <view class="skill-card-box" v-if="detail.lightSkill.length">
          <view class="title flex between center-v">
            <view class="line"></view>
            <view class="text">
              点亮技能
            </view>
            <view class="line"></view>
          </view>
          <view class="jn-list">
            <view class="card " v-for="(child,index) in detail.lightSkill" :key="index">
              <text :class="[getSkillNameClass(child)]" @tap.stop="toggleLight(child)">{{child.skillName}}</text>
              {{child.amount ? 'x'+child.amount : ''}}
            </view>
          </view>
        </view>
      </view>

      <!-- 搜索列表 -->
      <view class="room-list" v-if="detail.type === 7">
        <view class="room flex" @tap.stop="toLive">
          <view class="cover-image" style="border-radius: 10px;">
            <image :src="detail.liveRes.coverUrl" mode="scaleToFill"></image>
          </view>
          <view class="room-msg">
            <view class="title flex">
              <view class="roomStatus flex center notStarted" v-if="detail.liveRes.liveRoomStatus == 0"
                style="background-color: #4A90E2;">未开始</view>
              <view class="roomStatus flex center " v-if="detail.liveRes.liveRoomStatus == 1"
                style="background-color: #E6A23C;">直播中</view>
              <view class="roomStatus flex center hasEnded" v-if="detail.liveRes.liveRoomStatus == 2"
                style="background-color: #CCCCCC;">已结束</view>
              <text class="text-ellipsis">{{detail.liveRes.title}}</text>
            </view>
            <view class="liveTime" style="font-size: 28rpx;margin-top: 20rpx;margin-bottom: 20rpx;">
              直播时间: {{new Date(detail.liveRes.startTime).getTime() | formatTime('MM月DD日 HH:mm')}} -
              {{new Date(detail.liveRes.endTime).getTime() | formatTime('HH:mm')}}
            </view>
            <view class="Anchor" style="color: #afafaf;">
              主播: {{detail.liveRes.IMName}}
            </view>
          </view>
        </view>
      </view>

      <!-- type==8是搜索列表留言板数据 -->
      <view class="Bbslist" v-if="detail.type === 8">
        <view class="BbsItem" @click="toBbsDetail">
          <view class="BbsiconAvatar" @tap.stop="toMainPage">
            <image :src="detail.avatar" mode="scaleToFill"></image>
          </view>
          <!-- v-if="detail.bbsRes.msgType == 1" -->
          <view class="slot-body">
            <view class="item-title">
              <text class="item-tag flex center-v"
                :style="{color:detail.typeStyle.color}">{{detail.typeStyle.name}}</text>
              <text class="bbsResTitle" style="display: inline;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:40vw;">{{detail.bbsRes.title}}</text>
            </view>
            <view class="item-desc" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;height:40rpx;">
              <text>{{detail.bbsRes.content}}</text>
            </view>
            <view class="item-tools flex center-v">
              <view class="tool bbslike flex" @tap.stop="like(detail)">
                <i :class="[detail.bbsRes.isMyLike ? 'active iconfont icon-xindong-dianjihou' : 'iconfont icon-xindong-dianjiqian']"
                  style="font-size: 18px;padding-top: 4rpx;"></i>
                <text class="text-ellipsis" style="font-size: 32rpx;">{{detail.bbsRes.likeCount}}</text>
              </view>
              <view class="tool share flex center-v" @tap.stop="toBbsTalk(detail)">
                <i class="iconfont icon-pinglun-dianjiqian" style="font-size: 20px;"></i>
                <text>{{detail.bbsRes.commentCount}}</text>
              </view>
              <view class="tool collection flex" @tap.stop="collection(detail)">
                <i :class="[detail.bbsRes.isMyFavorite ? 'active iconfont icon-a-shoucangdianji' : 'iconfont icon-a-lujing218']"
                  style="font-size: 14px;padding-top: 4rpx;"></i>
                <text>{{detail.bbsRes.favoriteCount}}</text>
              </view>
            </view>
            <view class="cover">
              <image class="slot-image thumb" :src="getCover(detail)" mode="scaleToFill"></image>
            </view>
          </view>
        </view>
      </view>

      <!-- 搜索列表校友圈 -->
      <view class="" v-if="detail.type === 9">
        <view class="user-info listb">
          <view class="info flex">
            <view class="flex-9 flex">
              <view class="icon" @tap.stop="toMainPage">
                <image :src="detail.avatar" mode="scaleToFill"></image>
              </view>
              <view class="icon-r">
                <view class="name text-ellipsis" @tap.stop="toMainPage">
                  {{detail.realName || detail.nickName}}
                </view>
                <view class="job-info  text-ellipsis" v-if="!detail.isEnterpriseFounder">
                  <view>{{ detail.jobTitle}}</view>
                  <view v-if="detail.jobTitle && detail.jobYear" style="margin: 0 10rpx">|</view>
                  <view v-if="detail.jobYear">{{ detail.jobYear }}</view>
                  <view v-if="(detail.jobTitle || detail.jobYear) && detail.degree" style="margin: 0 10rpx">|</view>
                  <view v-if="detail.degree">{{ detail.degree }}</view>
                  <view v-if="!detail.jobYear && detail.university" style="margin: 0 10rpx">|</view>
                  <view v-if="!detail.jobYear && detail.university">{{ detail.university }}</view>
                </view>
                <view class="job-info  text-ellipsis"
                  v-if="detail.isEnterpriseHr && !detail.isEnterpriseFounder && detail.enterpriseInfo">
                  <view>{{ detail.enterpriseInfo.enterpriseName}}</view>
                </view>
              </view>

            </view>
            <auth-button @success='follow(detail)' class="followBtn">
              <view class="sc" v-if="detail.userid !== userid">
                <button :loading="loading"
                  :class="[followUserList.includes(detail.userid) ? 'button-bg-grey' :'button-bg-red', 'button-follow flex right']">{{followUserList.includes(detail.userid) ? '已关注' : '关注'}}</button>
              </view>
            </auth-button>

          </view>
          <!-- 工作列表 -->
          <view class="job-list flex" v-if="detail.enterpriseName">
            <view class="mp">
              <i class="iconfont icon-IDentity-1-copy"></i>
            </view>
            <view class="job-list-box">
              <view class="card text-ellipsis">
                {{detail.enterpriseName}}
              </view>
            </view>
          </view>

          <!-- 视频 -->
          <view class="video-card">
            <view :class="['video-box']" :style="{height: getImagePortraitHeight(detail)}"
              v-if="detail.circleRes.videos[0] != undefined">
              <image v-if="!showVideo" :src="detail.circleRes.videos[0].url+'?vframe/jpg/offset/0'" class="cover"
                :mode="getImageAspect(detail)" @tap.stop="play(detail)"></image>
              <image v-if="!showVideo" src="https://qiniu.chinardr.net/static/components/video/play.png" class="play"
                mode="aspectFit" @tap.stop="play(detail)"></image>
              <video v-if="showVideo" autoplay :src="detail.circleRes.videos[0].url | qiniuUrlDecrypt" controls
                @tap.stop></video>
            </view>
            <view class="video-info" style="margin-top: 12rpx;" v-if="detail.circleRes.images.length">
              <view class="video-desc">
                {{detail.circleRes.content}}
              </view>
              <view class="video-cz flex between">

              </view>
            </view>
            <view class="image-box">
              <view class="" v-if="detail.circleRes.images.length == 1">
                <image :src="detail.circleRes.images[0]" mode="heightFix" style="border-radius: 10rpx;" @tap.stop="scaleImg(idx)"
                  lazy-load="true"></image>
              </view>
              <view class="fourImage" v-if="detail.circleRes.images.length >= 2 && detail.circleRes.images.length <= 4"
                v-for="(item,index) in detail.circleRes.images" :key="index">
                <image :src="item" mode="" @tap.stop="scaleImg(index)" lazy-load="true"></image>
              </view>
              <view class="nineImage" v-if="detail.circleRes.images.length >= 5"
                v-for="(item,index) in detail.circleRes.images" :key="index">
                <image :src="item" mode="" @tap.stop="scaleImg(index)" lazy-load="true"></image>
              </view>
            </view>
            <view class="video-info" style="margin-top: 12rpx;" v-if="!detail.circleRes.images.length">
              <view class="video-desc">
                {{detail.circleRes.content}}
              </view>
              <view class="video-cz flex between">

              </view>
            </view>
            <view class="flex between video-czbox">
              <view class="position flex center-v"
                :style="{'color': !detail.circleRes.geolocation.location ? 'white':''}">
                <i :style="{'color': !detail.circleRes.geolocation.location ? 'white':''}" class="rdr rdrweizhi"></i>
                {{detail.circleRes.geolocation.location}}
              </view>
              <view class="cz-box flex">
                <auth-button @success="circleLike(detail)">
                  <view class="like flex center-v">
                    <i
                      :class="[detail.circleRes.isMyLike ? 'active':'', detail.circleRes.isMyLike ? 'iconfont icon-xindong-dianjihou':'iconfont icon-xindong-dianjiqian',  'flex center rdr']"></i>
                    {{detail.circleRes.likeCount}}
                  </view>
                </auth-button>
                <auth-button @success="circleCollect(detail)">
                  <view class="like collect flex center-v" style="height: 100%;">
                    <i :class="[detail.circleRes.isMyFavorite ? 'active':'', detail.circleRes.isMyFavorite ? 'iconfont icon-a-shoucangdianji':'iconfont icon-a-lujing218',  'flex center rdr']"
                      style="font-size: 16px;margin-right: 9.05rpx;"></i>
                    {{detail.circleRes.favoriteCount||0}}
                  </view>
                </auth-button>

                <auth-button @success="toCircleDetail(detail)">
                  <view class="talk flex center-v">
                    <i class="iconfont icon-pinglun-dianjiqian"></i>
                    {{detail.circleRes.talkCount}}
                  </view>
                </auth-button>

              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  /**
   * A,B,C,D,E
   *
   */
  import {
    delete_friend_circle,
    add_comment,
    toggle_like,
    toggle_favorite,
    friendCircleTalk_delete
  } from '@/api/friend/index.js'
  import store from '@/store';
  const {
    commit,
    state
  } = store
  import {
    person_add_skill,
    person_get_skillList,
    person_toggleLight
  } from "@/api/person";
  import {
    bbs_toggleLikeForMessage,
    bbs_toggleFavoriteForMessage
  } from '@/api/user/index.js'
  import {
    get_fond_click,
    applet_share_add
  } from "@/api/video";
  import {
    mapState,
    mapMutations
  } from 'vuex'
  import {
    EventBus
  } from '@/utils/event-bus.js';
  export default {
    props: {
      item: { // 数据
        type: Object,
        default: {}
      },
      idx: { // 当前的卡片下标
        type: Number,
        default: 0
      }
    },
    computed: {
      ...mapState({
        searchCircleUpdateFlag: state => state.common.searchCircleUpdateFlag, // 搜索页校友圈
        searchBbsUpdateFlag: state => state.common.searchBbsUpdateFlag, // 搜索页留言板
        model: state => state.common.model.model, // 当前模式
        role: state => state.user.role, // 当前角色
        currentOutIndex: state => state.video.currentOutIndex, // 首页tab列表下标
        followUserList: state => state.user.followUserList, // 关注用户列表，判断是否已经关注
        add: (state) => state.components.shareBottomPannal.add, // 增加分享数
        refVideoId: (state) => state.components.shareBottomPannal.videoId, // 视频id
        userid() { // 用户id
          const userid = uni.getStorageSync('userid')
          return userid
        }
      })
    },
    watch: {
      // 监听detail
      detail: {
        handler() {
          if (this.detail.type === 8) {
            this.changeBbs()
          }
          // console.log('this.detail',this.detail);
        },
        immediate: true,
        deep: true
      },
      searchCircleUpdateFlag: {
        handler() {
          if (this.detail.type === 9) {
            this.detail.circleRes.isMyLike = this.searchCircleUpdateFlag.isMyLike
            this.detail.circleRes.likeCount = this.searchCircleUpdateFlag.likeCount
            this.detail.circleRes.favoriteCount = this.searchCircleUpdateFlag.favoriteCount
            this.detail.circleRes.isMyFavorite = this.searchCircleUpdateFlag.isMyFavorite
            this.detail.circleRes.talkCount = this.searchCircleUpdateFlag.talkCount
          }
          // console.log('this.detail',this.detail);
        },
        immediate: true,
        deep: true
      },
      searchBbsUpdateFlag: {
        handler() {
          if (this.detail.type === 8) {
            this.detail.bbsRes.isMyLike = this.searchBbsUpdateFlag.isMyLike
            this.detail.bbsRes.likeCount = this.searchBbsUpdateFlag.likeCount
            this.detail.bbsRes.favoriteCount = this.searchBbsUpdateFlag.favoriteCount
            this.detail.bbsRes.isMyFavorite = this.searchBbsUpdateFlag.isMyFavorite
            this.detail.bbsRes.commentCount = this.searchBbsUpdateFlag.commentCount
          }
          // console.log('this.detail',this.detail);
        },
        immediate: true,
        deep: true
      },
      add: { // 监听分享行为 增加分享数
        handler(n, o) {
          if (this.refVideoId == this.item.videoId) {
            ++this.detail.transpondCount
          }
        },
      },
      item: { // 监听卡片数据更改
        handler(n, o) {
          // 关注成功的动画
          if (n) {
            this.detail = n;
          }
        },
        immediate: true,
        deep: true
      }
    },
    data() {
      return {
        info: {},
        videoId: '', // 视频id
        detail: {}, // 接收传入的数据
        // 用来控制关注完动画
        // followed: null,
        followedtest: false,
        followtext: "关注",
        loading: false,
        // 控制video标签的渲染
        showVideo: false,
      };
    },
    created() {
      if (this.detail.type === 8) {
        this.changeBbs()
      }
    },
    mounted() {
      // console.log('mounted');
      // 校友圈收藏
      // EventBus.$on('favoriteChange', (data) => {
      //   console.log('favoriteChange',data);
      //   this.detail.circleRes.favoriteCount = data.favoriteCount
      //   this.detail.circleRes.isMyFavorite = data.isMyFavorite
      //   })
      //   // 校友圈点赞
      // EventBus.$on('likeChange', (data) => {
      //   console.log('likeChange',data);
      //   this.detail.circleRes.isMyLike = data.isMyLike
      //   this.detail.circleRes.likeCount = data.likeCount
      //   })
      // EventBus.$on('talkChange', (data) => {
      //   console.log('talkChange',data);
      //   this.detail.circleRes.talkCount = data.talkCount
      //   })
    },
    beforeDestroy() {
      // EventBus.$off('favoriteChange');
      // EventBus.$off('likeChange');
      // EventBus.$off('talkChange');
    },
    methods: {
      // 图片预览
      scaleImg(index) {
        // console.log('scaleImg',this.detail.circleRes.images,index);
        uni.previewImage({
          current: index,
          urls: this.detail.circleRes.images
        })
      },
      // 前往校友圈评论详情
      toCircleDetail() {
        // console.log('toCircleDetail');
        uni.navigateTo({
          url: `/alumnus/monents-item?msgId=${this.detail.circleRes._id}`,
        })
      },
      // 校友圈收藏
      circleCollect() {
        const params = {
          objectId: this.detail.circleRes._id,
          objectUrl: this.detail.circleRes._id,
          objectType: "circle_message",
          userid: uni.getStorageSync('userid'),
          //不填favoritedValue(string),后台自动切换收藏,传入favoritedValue设置给传入的值
          //favoritedValue:(!this.detail.isMyFavorite + "")
        }
        return toggle_favorite(params).then(res => {
          // console.log(res)
          this.detail.circleRes.isMyFavorite = !this.detail.circleRes.isMyFavorite
          if (this.detail.circleRes.isMyFavorite) {
            this.detail.circleRes.favoriteCount++
          } else {
            this.detail.circleRes.favoriteCount--
          }
        })
      },
      // 校友圈点赞
      circleLike() {
        const params = {
          objectId: this.detail.circleRes._id,
          objectType: "circle_message",
          userid: uni.getStorageSync('userid'),
          //不填likedValue(string),后台自动切换点赞,传入likedValue设置给传入的值
          //likedValue:(!this.detail.isMyLike + "")
        }
        return toggle_like(params).then(res => {
          // console.log(res)
          this.detail.circleRes.isMyLike = !this.detail.circleRes.isMyLike
          if (this.detail.circleRes.isMyLike) {
            this.detail.circleRes.likeCount++
          } else {
            this.detail.circleRes.likeCount--
          }
        })
      },
      // 搜索留言板进入留言板评论
      toBbsTalk() {
        if (this.detail.bbsRes.hasOwnProperty('ownerEnterpriseId')) {
          uni.navigateTo({
            url: `/pages/user-bbs/post-details?msgId=${this.detail.bbsRes._id}&navType=talk&enterpriseId=${this.detail.bbsRes.ownerEnterpriseId}`,
            fail: (err) => {
              //console.log(err);
            },
          })
        } else {
          uni.navigateTo({
            url: `/pages/user-bbs/post-details?msgId=${this.detail.bbsRes._id}&navType=talk`,
            fail: (err) => {
              //console.log(err);
            },
          })
        }
      },
      // 搜索留言板进入留言板详情页
      toBbsDetail() {
        if (this.detail.bbsRes.hasOwnProperty('ownerEnterpriseId')) {
          uni.navigateTo({
            url: `/pages/user-bbs/post-details?msgId=${this.detail.bbsRes._id}&bbsType=enterprise&enterpriseId=${this.detail.bbsRes.ownerEnterpriseId}`,
            fail: (err) => {}
          })
        } else {
          let isFounder = false
          if (this.currentPannel == 'myPage') {
            isFounder = this.$store.state.user.isEnterpriseFounder
            console.log('isFounder', isFounder);
          }
          uni.navigateTo({
            url: `/pages/user-bbs/post-details?msgId=${this.detail.bbsRes._id}&isFounder=${JSON.stringify(isFounder)}`,
            fail: (err) => {
              //console.log(err);
            }
          })
        }
        this.detail.bbsRes.hasOwnProperty('ownerEnterpriseId')
        // console.log('this.detail.bbsRes.ownerEnterpriseId', this.detail.bbsRes.hasOwnProperty('ownerEnterpriseId'));
      },
      // 搜索留言板数据
      changeBbs() {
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
        if (this.detail.type === 8) {
          this.detail.typeStyle = tagList[this.detail.bbsRes.msgType - 1]
        }
        // console.log('this.detail', this.detail);
      },
      // 帖子点赞
      like(detail) {
        let params = {
          messageId: detail.bbsRes._id,
          userid: uni.getStorageSync('userid')
        }
        bbs_toggleLikeForMessage(params).then(res => {
          // 对点赞标志，数量更改
          //console.log(res);
          this.detail.bbsRes.isMyLike = !this.detail.bbsRes.isMyLike
          if (this.detail.bbsRes.isMyLike) {
            this.detail.bbsRes.likeCount++
          } else {
            this.detail.bbsRes.likeCount--
          }
        })
      },
      // 前往评论
      toTalk(item) {
        uni.navigateTo({
          url: `/pages/user-bbs/post-details?msgId=${item._id}&navType=talk&enterpriseId=${this.enterpriseId}`,
          fail: (err) => {
            //console.log(err);
          }
        })
      },
      // 帖子收藏
      collection(detail) {
        let params = {
          messageId: detail.bbsRes._id,
          userid: uni.getStorageSync('userid')
        }
        bbs_toggleFavoriteForMessage(params).then(res => {
          this.detail.bbsRes.isMyFavorite = !this.detail.bbsRes.isMyFavorite
          if (this.detail.bbsRes.isMyFavorite) {
            this.detail.bbsRes.favoriteCount++
          } else {
            this.detail.bbsRes.favoriteCount--
          }
        })
      },
      // 帖子封面
      getCover(item) {
        if (item.bbsRes.images.length) {
          return item.bbsRes.images[0]
        } else if (item.bbsRes.files.length) {
          return 'https://qiniu.chinardr.net/60347c5ad754736721e4c691_20220520170602.png'
        }
        return "https://qiniu.chinardr.net/photoalbum_60347c5ad754736721e4c691_202205201707440.png"
      },
      // 前往直播间
      toLive() {
        let item = this.detail.liveRes
        let liveType
        let userleibie
        let showBtn
        let conversation = {}
        // console.log('item', item);
        if (item.IMId) {
          if (item.userId == uni.getStorageSync('userid')) {
            liveType = 'subscribe'
            userleibie = 'Owner'
            showBtn = ''
            if (item.liveRoomStatus == 2) {
              uni.showToast({
                title: '该直播已结束',
                icon: 'error',
                duration: 2000
              })
            } else {
              uni.reLaunch({
                url: `/pages/live-streaming/push-live-room?liveType=${liveType}&conversation=${JSON.stringify(conversation)}&userleibie=${userleibie}&liveId=${item._id}&showBtn=${showBtn}&liveRoomStatus=${item.liveRoomStatus}&jumpType=1`
              })
            }
          } else {
            liveType = 'subscribe'
            userleibie = 'Member'
            uni.navigateTo({
              url: `/pages/live-streaming/play-live-room?&liveRoomStatus=${item.liveRoomStatus}&conversationID=${item.IMId}&liveID=${item._id}`
            })
            // }
          }
        } else {
          wx.navigateTo({
            url: `plugin-private://wx2b03c6e691cd7370/pages/live-player-plugin?room_id=${item.roomid}`
          })
        }
      },
      isEmpty(str) {
        if (!str) {
          return false
        } else if (!str.trim()) {
          return false
        } else {
          return true
        }
      },
      // 跳转到企业主页传入id
      tobusiness(detail) {
        const enterpriseId = detail.userid
        this.navToEnterprise({
          enterpriseId: enterpriseId,
          applicantUserId: detail.userid
        });
        //uni.navigateTo({
        //	url: '/company-pages/business-mainpage?enterpriseId=' + enterpriseId
        //})

      },
      // 设置封面显示模式
      getImageAspect(detail) {

        // debugger;
        //if(detail && (detail.videoHeight > detail.videoWidth)){
        // 	return 'aspectFill'
        // }
        // else{
        // 	return 'aspectFit'
        // }

        return 'aspectFit'
      },
      // 设置图片横竖屏显示
      getImageIsPortrait(detail) {
        //debugger;
        if (detail != null && (detail.videoHeight < detail.videoWidth)) {
          return false
        } else {
          return true
        }
      },
      // 设置video盒子的高度
      getImagePortraitHeight(detail) {
        let height = 569;
        if (detail.videoHeight > 10 && detail.videoWidth > 10) {
          height = 635 * detail.videoHeight / detail.videoWidth;
        }
        return Math.ceil(height) + "rpx";
      },
      // 播放视频
      play() {
        this.toPlay(this.idx)
      },
      //关注取消关注
      follow(item) {
        this.loading = true
        let {
          isFollowed
        } = item
        // if(item.type == 5||12){
        //this.toggleFollow(item).then(() => this.detail.isFollowed = !isFollowed).finally(() => this.loading = false)
        // }else{
        // 	this.toggleFollow(item).then(() => this.detail.isFollowed = !isFollowed).finally(() => this.loading = false)
        // }
        this.toggleFollow(item).then(() => this.detail.isFollowed = !isFollowed).finally(() => this.loading = false)
      },
      // play(e) {
      // 	// 判断有没有播放的实例，如果有，则暂停播放

      // 	const {
      // 		videoContent_mode_list
      // 	} = this.$store.state.video
      // 	if (videoContent_mode_list) {
      // 		videoContent_mode_list.pause()
      // 		let t2 = setTimeout(() => {
      // 			this.creatVideoContext(e)
      // 			clearTimeout(t2)
      // 		}, 0)
      // 	} else {
      // 		this.creatVideoContext(e)
      // 	}

      // },
      // 创建视频上下文对象
      creatVideoContext(e) {
        const {
          $store: {
            commit
          }
        } = this
        const {
          id
        } = e.target.dataset
        const videoContext = uni.createVideoContext(`video_${id}`, this)
        getApp().globalData.currentListModelVideoContext = videoContext;
      },
      // 技能点赞
      toggleLight(item) {
        const hasAuth = uni.getStorageSync('hasAuth') ? uni.getStorageSync('hasAuth') : uni.getStorageSync('userInfo')
        if (!hasAuth) {
          commit('user/setTapPop', true)
          return false
        }
        return person_toggleLight({
          skillid: item.skillid,
          skillName: item.skillName
        }).then(res => {
          if (res && res.lightedItem) {
            // 解决搜索界面点亮技能不实时更新问题
            item.lighted = !item.lighted
            if (item.lighted) {
              item.amount++
            } else {
              item.amount--
            }
            const {
              userid,
              avatar,
              nickName,
              realName
            } = this.detail
            const myid = uni.getStorageSync('userid')
            if (myid == userid) { //如果是自己给自己的视频点赞，得让个人主页响应下，测试说的
              const skillInfo = {
                lighted: item.lighted,
                skillid: item.skillid,
                amount: item.amount,
                myInfo: {
                  userid: userid,
                  avatar: avatar,
                  nickName: nickName,
                  realName: realName,
                }
              }
              commit('user/setLightMySkill', skillInfo)
            }
            commit('video/set_lightSkill_by_id', {
              ...item,
              id: userid,
              res
            })
            this.$forceUpdate()
          }
        })
      },
      // 判断技能标签的显示样式
      getSkillNameClass(item) {
        let retValue = "";
        // 本人点赞
        if (item.amount > 0 && item.lighted) {
          retValue = "active";
        } else if (item.amount > 0 && !item.lighted) {
          // 本人为点赞
          retValue = "link";
        } else {
          // 无人点赞
          retValue = "default";
        }
        return retValue;
      },
      //跳转到职位详情
      toDetail() {
        let jdId = "";
        let videoId = "";
        let hrUserId = "";
        let isPosted = 0;
        //发布的职位
        if (this.detail.jdInfo) {
          if (this.detail.jdInfo.hrUserId) {
            jdId = this.detail.jdInfo.id;
            hrUserId = this.detail.jdInfo.hrUserId;
            videoId = this.detail.videoId;
          } else {
            jdId = this.detail.jdInfo.id || this.detail.jdInfo.jdId;
            hrUserId = "";
            isPosted = this.detail.jdInfo.isPosted;
          }
        }


        if (jdId) {
          //职位没有用户
          if (!hrUserId) {
            uni.navigateTo({
              //给职位详情页传入职位ID，职位投递状态，职位列表的下标
              url: `/me-pages/jobDetail?id=${jdId}&isPosted=${isPosted}&index=${1}`
            });
          } else {
            uni.navigateTo({
              url: '/pages/enterprise/jd?enterpriseJdId=' + jdId + "&videoId=" + videoId
            })
          }
        } else {
          uni.showToast({
            title: '此视频关联的职位已删除',
            icon: 'none'
          })
        }
      },
      //跳转到个人主页
      toMainPage(e) {
        const {
          _id,
          userid,
          type,
          jdPubType
        } = this.detail;
        let item = this.detail;
        // if ((type === 3 || type === 4) && jdPubType) {
        // 	if(_id) {
        // 		uni.navigateTo({
        // 			url: '/pages/enterprise/jd?personid=' + userid + '&_id=' + _id + '&type=' + type + '&jdPubType=' + jdPubType
        // 		})
        // 	} else {
        // 		uni.showToast({
        // 			title: '此视频没有关联相应的职位/关联的职位已删除',
        // 			icon: 'none'
        // 		})
        // 	}
        // } else if(type === 5 || type === 6) {
        // 	// TODO:: 跳转到企业主页
        // } else {
        // 	this.navToUser(this.detail)
        // }
        //if(type===5 || type===6){
        //}else{
        if (item.isEnterpriseFounder && item.enterpriseId) {
          item.applicantUserId = item.userid;
          this.navToEnterprise(item);
        } else {
          this.navToUser(item)
        }
        //}
      },
      // 点赞/取消点赞
      handleLike(detail) {
        const {
          videoId
        } = detail;
        // uni.showLoading({
        // 	title: '加载中'
        // })
        return get_fond_click({
          videoId
        }).then(res => {
          const {
            isFonded
          } = detail;
          detail.isFonded = !isFonded;
          if (isFonded) {
            // --
            --detail.fondedCount
          } else {
            // ++
            ++detail.fondedCount
          }
          const params = {
            id: detail.userid,
            videoId,
            isFonded: detail.isFonded,
            fondedCount: detail.fondedCount
          }
          uni.$emit('fondedChanged', params)
          commit('video/update_list_like_byId', params)
          uni.hideLoading()
        })
      },
      // 视频收藏/取消收藏
      handleCollect(item) {
        this.collectForVideo(item).then(res => {
          uni.hideLoading()
        })
        // console.log('视频收藏',item);
      },
      // 分享 弹出分享选项
      handleRepost() {
        uni.setStorageSync('modeltype', 'list')
        uni.setStorageSync('listSharItem', this.item)
        this.$store.commit('video/setListShareItem', this.item)
        this.openShare()
      },
    }
  }
</script>


<style lang="scss">
  .room {
    position: relative;
    height: 12vh;
    overflow: hidden;
    padding-top: 10rpx;

    .cover-image {
      position: absolute;
      left: 0;
      width: 170rpx;
      height: 170rpx;

      image {
        width: 100%;
        height: 100%;
        border-radius: 1vh;
      }
    }

    .room-msg {
      position: absolute;
      right: 0;
      height: 100%;
      width: 70%;

      .roomStatus {
        width: 65px;
        height: 24px;
        background-color: #E6A23C;
        font-size: 13px;
        // padding: 5.43rpx 17.05rpx;
        color: #FFF;
        border-radius: 9.17rpx;
        margin-right: 20.11rpx;

        .notStarted {
          background-color: #4A90E2;
        }

        .hasEnded {
          background-color: #CCCCCC;
        }

        .banned {
          background-color: #CB4949;
        }
      }
    }
  }

  .jd-publish-date {
    line-height: 28.98rpx;
    font-size: 11px;
    color: #9b9b9b;
    margin-left: 5px;
  }

  .list-card {
    width: calc(100vw - 57.97rpx - 30px);
    position: relative;

    .followBtn {
      position: absolute;
      right: 0;
      top: 0;
    }

    // 点亮技能
    .skill-card-box {
      .title {
        margin: 20px 0 10px 0;

        .line {
          height: 0;
          border-bottom: 1px solid #e9e9e9;
          width: 235.5rpx;
        }

        .text {
          font-size: 11px;
          color: #9b9b9b;
        }
      }

      .jn-list {
        .card {
          display: inline-block;
          font-size: 11px;
          margin-right: 18.11rpx;
          color: #8a8a8a;
          margin-bottom: 18.11rpx;

          text {
            font-size: 11px;
            line-height: 18px;
            display: inline-block;
            padding: 0 18.11rpx;
            margin-right: 9.05rpx;
            border: 1px solid #8a8a8a;
            border-radius: 9.05rpx;

            &.active {
              background: #034462;
              color: #fff;
              border: 1px solid #034462;

            }

            &.link {
              color: #034462;
              border: 1px solid #034462;

            }

            &.default {
              color: #8a8a8a;
            }
          }
        }
      }
    }

    .user-info {
      .info {
        .icon-r {
          width: 410rpx;
          display: flex;
          align-content: center;
          align-items: center;
          justify-content: flex-start;
          justify-items: flex-start;
          flex-wrap: wrap;
        }

        .name {
          font-size: 13px;
          color: #5a5a5a;
          line-height: 32.6rpx;
          height: 32.6rpx;
          width: 100%;
        }

        .job-info {
          display: flex;
          font-size: 12px;
          color: #5a5a5a;
          font-weight: bold;
          height: 32.6rpx;
          line-height: 32.6rpx;
          margin-top: 9.05rpx;
          width: 100%;
        }

        .user-totals {
          line-height: 28.98rpx;
          font-size: 11px;
          color: #9b9b9b;
          margin-top: 7.24rpx;
        }
      }

      .icon {
        width: 68.84rpx;
        height: 68.84rpx;
        border-radius: 50%;
        background-color: #CCCCCC;
        font-size: 22px;
        margin-right: 27.17rpx;
        overflow: hidden;

        image {
          display: block;
          width: 100%;
          height: 100%;
        }
      }

      .sc {
        color: #9b9b9b;

        i {
          font-size: 30px;
        }

        .button-follow {
          // background-color: #d24630;
          border-radius: 30px;
          /* width: 100rpx; */
          // height: 50rpx;
          font-size: 13px;
          text-align: center;
          line-height: 50rpx;
          color: white;
        }

        .button-follow:after {
          border: none;
        }

        .button-bg-red {
          background-color: #d24630;
        }

        .button-bg-grey {
          background-color: #E9E9E9;
        }

      }
    }

    // 工作列表
    .job-list {
      margin-top: 23.55rpx;

      .mp {
        width: 36.23rpx;

        i {
          color: #8a8a8a;
          // margin-right: 14.49rpx;
          // margin-right: 10rpx;
          // font-size: 16px;
        }


      }

      &-box {
        view {
          width: calc(100vw - 54.34rpx - 30px - 36.23rpx);
          color: #5a5a5a;
          font-size: 13px;
          margin-bottom: 5.43rpx;

        }
      }
    }



    // 视频
    .video-card {
      margin-top: 27.17rpx;

      video {
        width: 100%;
        display: block;
        height: 100%;
      }

      .fabu-job {
        .job-tit {
          .tit {
            font-size: 15px;
            font-weight: bold;
            line-height: 38.04rpx;
          }
        }

        .xinzi {
          color: #d24630;
          font-size: 15px;
          font-weight: bold;
        }

        .company-info {
          color: #5a5a5a;
          font-size: 13px;
          line-height: 32.6rpx;
          margin-top: 10.86rpx;
        }

        .job-list {
          margin-bottom: 30.79rpx;

          text {
            line-height: 20px;
            font-size: 12px;
            color: #5a5a5a;
            border-radius: 5.43rpx;
            background-color: #e9e9e9;
            margin-right: 27.17rpx;
            display: inline-block;
            padding: 0 10.86rpx;
          }
        }
      }

      .video-box {
        width: 635rpx;
        height: 358rpx;
        background: #fff;
        margin-bottom: 14.49rpx;
        position: relative;

        .cover {
          height: 100%;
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


      .video-box-portrait {
        width: 635rpx;
        min-height: 1138rpx;
      }

      .video-desc {
        font-size: 13px;
        line-height: 34.42rpx;
        color: #5a5a5a;
      }

      .video-czbox {
        margin-top: 25.36rpx;

        .position {
          color: #8a8a8a;
          font-size: 13px;

          i {
            font-size: 18px !important;
          }
        }

        .cz-box {
          &>view {
            color: #8a8a8a;
            font-size: 13px;
          }

          .like,
          .share {
            margin-right: 18.11rpx;
          }
        }

        i {
          font-size: 26px;
          color: #8a8a8a;
        }
      }
    }

    .like {
      font-size: 13px;
      color: #8a8a8a;

      i {
        font-size: 22px;
        color: #fff;

        &.active {
          color: #d24630;
        }
      }
    }

    .bbslike {
      font-size: 13px;
      color: #8a8a8a;

      i {
        font-size: 22px;
        color: #8a8a8a;

        &.active {
          color: #d24630;
        }
      }
    }

    .share {
      button {
        color: #fff;
        background-color: transparent;
        border: none;
        margin: 0;
        padding: 0;

        &:after {
          display: none;
        }
      }
    }

    .talk {
      font-size: 13px;
      color: #8a8a8a;
    }

  }

  .cover {
    position: absolute;
    right: 0;
    top: 10rpx;
    height: 100rpx;
    width: 100rpx;
  }

  .slot-image {
    height: 100%;
    width: 100%;
    border-radius: 10rpx;
  }

  .slot-body {
    position: absolute;
    width: 80%;
    top: 10rpx;
    right: 0;
    // background-color: pink;
  }

  .BbsItem {
    height: 10vh;
  }

  .bbsResTitle {
    position: absolute;
    top: 0;
    left: 100rpx;
  }

  .BbsiconAvatar {
    position: absolute;
    width: 100rpx;
    height: 100rpx;
    border-radius: 50%;
    background-color: #CCCCCC;
    font-size: 22px;
    margin-right: 27.17rpx;
    overflow: hidden;

    image {
      display: block;
      width: 100%;
      height: 100%;
    }
  }

  .Bbslist {
    position: relative;
  }

  .item-tag {
    width: 50rpx;
    padding: 0 11.43rpx;
    margin-right: 9.05rpx;
    font-size: 12px;
    border: 1px solid;
    border-radius: 18.11rpx;
  }

  .item-title {
    max-width: 50vw;
    font-size: 16px;
  }

  .item-desc {
    color: #CCCCCC;
    font-size: 26rpx;
    margin: 10rpx 0;
  }

  .item-tools,
  .item-desc {
    width: 55vw;
    margin-top: 18.12rpx;

    view {
      margin-right: 9.06rpx;
    }

    .tool {
      flex: 1;
      color: #8a8a8a;

      .active {
        color: #d24630;
      }
    }
  }

  .image-box {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-content: space-between;

    .fourImage {
      width: 49%;
      height: 17vh;
      margin-top: 15rpx;

      image {
        width: 100%;
        height: 100%;
        border-radius: 10rpx;
      }
    }

    .fourImage:nth-child(2-n) {
      margin-top: 0;
    }

    .nineImage {
      width: 32%;
      height: 12vh;
      margin-top: 14rpx;

      image {
        width: 100%;
        height: 100%;
        border-radius: 10rpx;
      }
    }

    .nineImage:nth-child(3-n) {
      margin-top: 0;
    }
  }
</style>
