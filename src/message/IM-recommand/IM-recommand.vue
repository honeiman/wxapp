/*
* @Description: 人才推荐
* @Version: 1.0.0
* FJW
*/
<template>
  <view>
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" :leftText="msgRole === 'recruiter' ? '人才推荐' : '企业推荐'" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <view class="body flex column center-v">
      <image :src="msgRole === 'recruiter' ? 'https://qiniu.chinardr.net/photoalbum_60347c5ad754736721e4c691_202303201854461.png' : 'https://qiniu.chinardr.net/photoalbum_60347c5ad754736721e4c691_202303201854460.png'" mode="widthFix"
        style="width: 100%;"></image>
      <view class="title">
        <view class="top flex row center-v">
          <view class="Circle"></view>
          <text>Hi</text>
        </view>
        <view class="bottom" v-if="msgRole === 'recruiter'">
          <text>我们是RDR视聘公益招聘，精心为您挑选优秀人才，点击查看用户详情</text>
          <text>\n为您推荐<text style="font-weight: bold;">{{subPostion}}</text>岗位人才</text>
        </view>
        <view class="bottom" v-if="msgRole === 'talents'">
          <text>我们是RDR视聘公益招聘，精心为您挑选相关岗位，点击查看职位详情</text>
        </view>
      </view>
      <view class="info userList" v-if="msgRole == 'recruiter'">
        <template v-if="computedUserList">
          <view class="item-card flex center-v between" v-for="item in computedUserList" :key="item._id">
            <view class="item-avatar" @tap.stop="toUser(item)">
              <image :src="item.avatar" mode="aspectFill"></image>
            </view>
            <view class="item-info flex between">
              <view class="item-name text-ellipsis" @tap="toUser(item)">
                {{item.realName || item.nickName || ''}}
                <text class="text-ellipsis">
                  {{item.jobTitle || item.intentionPosition[0].name || '暂无'}} | {{item.jobYear}} | {{item.intentionWorkPlace || '暂无'}}
                </text>
              </view>
              <view class="item-tool text-ellipsis">
                <text class="salary text-ellipsis">
                  薪资：{{item.salaryMin == -1 ? '面议' : item.salaryMin/1000+'k'+'-'+item.salaryMax/1000+'k'}}
                </text>
                <view class="tool flex between">
                  <text @tap="toUser(item)">查看</text>
                  <text @tap="toContactUser(item)">聊聊</text>
                </view>
              </view>
            </view>
          </view>
        </template>
        <no-data v-else></no-data>
      </view>
      <view class="info positionList" v-if="msgRole == 'talents'">
        <template v-if="positionList">
          <view class="item-card flex center-v" v-for="(item,index) in positionList" :key="index">
            <view class="item-info flex" @tap.stop="toMainPage(item)">
              <view class="item-avatar">
                <image :src="item[0].entdoc[0].avatar || 'https://qiniu.chinardr.net/static/jdLogo.jpg'" mode="aspectFill"></image>
              </view>
              <view class="item-name enterpriseName text-ellipsis">
                {{item[0].entdoc[0].enterpriseName}}
                <text class="text-ellipsis">
                  {{item[0].entdoc[0].industry || '暂无'}} | {{item[0].entdoc[0].addressArea || '暂无'}}
                </text>
              </view>
            </view>
            <view class="item-info flex between" v-for="citem in item" :key="citem._id">
              <view class="item-name postion-name text-ellipsis" @tap.stop="toJdDetail(citem)">
                {{citem.jdPosition}}
                <text class="text-ellipsis" style="display: block;">
                  {{citem.jdPlace || '不限'}} | {{citem.jdYear || '不限'}} | {{citem.jdDegree || '不限'}}
                </text>
              </view>
              <view class="item-tool text-ellipsis">
                <text class="salary text-ellipsis">
                  薪资：{{citem.jdSalaryMin == -1 ? '面议' : (citem.jdSalaryMin/1000 +'k'+'-'+citem.jdSalaryMax/1000+'k')}}
                </text>
                <view class="tool flex between">
                  <text @tap="toJdDetail(citem)">查看</text>
                  <text @tap="toContactHr(citem)" :class="{blockChat:!citem.entdoc[0].hrUserId}">聊聊</text>
                </view>
              </view>
            </view>
          </view>
        </template>
        <no-data v-else></no-data>
      </view>
      <view class="info">
        <view class="about">
          <view class="about_title">关于我们</view>
          <view class="about_content">
            <text>RDR视聘公益招聘平台是由上海人大人科学发展研究院提供支持旨在为择业者、创业者和企业单位提供人力资本综合服务以互联网+短视频社交平台的形式为企业单位提高招聘面证效率，减少成本，综合提升人才与企业人力资本的赋能型应用平台。
              上海人大人科学发展研究院(下设上海人大人创新创业研修学院)这是一所为了培养、整合、凝聚社会精英而诞生的智库研究院，一所上海及其周边地区莘莘学子追求、向往的高等教育机构。上海人大人创新创业研修学院是以中国人民大学为依托，在沪成立的高层次教育、培训、研究、服务机构。
              学科类型涵盖:工商管理类、金融经济类、新闻传播类、民商法学类、哲学宗教类、AI信息数理统计类、影视戏剧文学与艺术类。</text>
          </view>
          <view class="about_title">联系我们</view>
          <view class="about_content">
            <view class="contact-us flex">
              <view class="contact-icon flex center-v" @tap="toContact(2)">
                <uni-icons type="contact" size="30"></uni-icons>
                在线客服
              </view>
              <view class="contact-info">
                <text style="display: block;" @tap="toContact(0)">联系电话：021-6351 6663</text>
                <text @tap="toContact(1)">联系邮箱：lingtkefu@chinaver.cn</text>
              </view>
            </view>
            <image src="https://qiniu.chinardr.net/photoalbum_60347c5ad754736721e4c691_202303011214000.png"
              mode="widthFix" style="width: 100%;">
            </image>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  import {
    applet_jdBoard_impush,
    applet_jdBoard_pushDetail
  } from '@/api/im/index'
  import {
    mapState
  } from 'vuex'
  export default {
    data() {
      return {
        // 用户id
        userid: uni.getStorageSync('userid'),
        // 消息传递的角色信息
        infoRole:null,
        push_id:null,
        // Map
        mapList:null,
        // 职位列表-人才订阅列表
        positionList:[],
        // 人才列表-企业订阅人才
        userList:[],
        subPostion:null,
        // 当前时间-格式化工作经验
        currentDate:`${new Date().getFullYear()}-${new Date().getMonth()+1}`
      }
    },
    computed: {
      ...mapState({
        role: (state) => state.user.role, // 用户角色信息
      }),
      // 进入角色
      msgRole() {
        // 进入时有参数返回参数
        if(this.infoRole) {
          return this.infoRole
        }else if(this.positionList.length) {
          // 根据返回的类型判断
          return 'talents'
        }
        return 'recruiter'
      },
      // 格式化工作经验
      computedUserList() {
        if(!this.userList?.length) {
          return []
        }
        this.userList.map(item => {
          if(!item.startJobDate) {
            item.jobYear = '暂无经验'
          }else {
            // 分割年-月用于对比
            let ctime = this.currentDate.split('-')
            let jTime = item.startJobDate.split('-')
            // 对比年
            if(ctime[0] == jTime[0]) {
              return item.jobYear = '不满一年'
            }else if(ctime[0] > jTime[0]){
              // 对比月份进行详细处理
              if(ctime[1] > Number(jTime[1])) {
                return  item.jobYear = `${ctime[0] - jTime[0]}年`
              }else {
                return item.jobYear = ctime[0] - jTime[0] > 1 ? `${ctime[0] - jTime[0] - 1}年`
                : '不满一年';
              }
            }
          }
        })
        return this.userList
      }
    },
    onLoad(opt) {
      if(opt && opt.role) {
        this.infoRole = opt.role
      }
      if(opt && opt.push_id) {
        this.push_id = opt.push_id
      }
      // 获取推送列表
      this.getPushList()
    },
    onUnload() {
    },
    methods: {
      // 获取推送列表
      getPushList() {
        const params = {}
        if(this.msgRole) {
          params['push_type'] = this.msgRole == 'talents' ? 1:2
        }
        if(this.push_id) {
          params['push_id'] = this.push_id
        }
        applet_jdBoard_pushDetail(params)
        .then((res) => {
          // 人才订阅职位 对格式进行整理
          if(res.push_type == 1) {
            const mapList = new Map()
            for(let i of res.push_content) {
              if(mapList.has(i.enterpriseId)) {
                mapList.set(i.enterpriseId,[...mapList.get(i.enterpriseId),i])
              }else {
                mapList.set(i.enterpriseId,[i])
              }
            }
            this.positionList = [...mapList.values()]
          }else {
            // 企业订阅人才
            this.userList = res.push_content
            this.subPostion = res.pos
          }
        }).catch((err) => {
          console.log(err);
        });
      },
      // 前往用户主页
      toUser(info) {
        this.navToUser(info)
      },
      // 前往聊天
      toContactUser(info) {
        uni.navigateTo({
          url:`/message/TUI-Chat/chat?conversationID=C2C${info.userid}`
        })
      },
      // 前往企业主页
      toMainPage(item) {
        uni.navigateTo({
          url:`/company-pages/business-mainpage?enterpriseId=${item[0].enterpriseId}`
        })
      },
      // 跳转hr会话
      toContactHr(info) {
        if(!info.entdoc[0].hrUserId) return
        const jdInfo = {
          title: info.jdPosition,
          year: info.jdYear,
          education: info.jdDegree,
          salary: info.jdSalaryMin == -1 ? '面议' : (parseInt(info.jdSalaryMin/1000)+'k'+'-'+parseInt(info.jdSalaryMax/1000)+'k'),
          city: info.jdPlace
        }
        uni.navigateTo({
          url:`/message/TUI-Chat/chat?conversationID=C2C${info.entdoc[0].hrUserId}&jobInfo=${JSON.stringify(jdInfo)}`
        })
      },
      // 跳转职位详情
      toJdDetail(info) {
        if(info.entdoc[0].hrUserId) {
          uni.navigateTo({
            url: `/pages/enterprise/jd?enterpriseJdId=${info._id}`
          })
        }else {
          uni.navigateTo({
            url: `/me-pages/jobDetail?id=${info._id}`
          })
        }
      },
      // 选择联系客服的方式
      toContact(type) {
        if (type == 0) {
          // 拨打电话
          uni.makePhoneCall({
            phoneNumber: '021-6351 6663',
            fail: () => {
              uni.setClipboardData({
                data: '021-6351 6663',
                success() {
                  uni.showModal({
                    content: '拨号失败，已为您复制客服号码',
                    showCancel: false
                  });
                }
              })
            }
          })
        } else if (type == 1) {
          uni.setClipboardData({
            data: 'lingtkefu@chinaver.cn',
            success() {
              uni.showModal({
                content: '已为您复制反馈邮箱，请前往邮箱应用粘贴使用',
                showCancel: false
              });
            }
          })
        } else {
          let id = '62e39ed9ea789590e8cd2610'
          const url = `/message/TUI-Chat/chat?conversationID=C2C${id}&realName=零碳客服`;
          uni.navigateTo({
            url
          })
        }
      },
    },
  }
</script>

<style lang='scss'>
  page {
    background-color: #F7F7F7;
  }
  .blockChat {
    color: #5c5c5c;
  }
  .body {
    width: 684.78rpx;
    margin: 32.61rpx;

    .title {
      width: 100%;
      margin: 28.99rpx auto 30.8rpx;

      .top {
        margin-bottom: 10.87rpx;
        margin-left: 18.12rpx;

        .Circle {
          width: 21.74rpx;
          height: 21.74rpx;
          background-color: #FF6C6C;
          border-radius: 50%;
          margin-right: 10.87rpx;
        }

        text {
          font-size: 27.17rpx;
          color: #333333;
          font-weight: bold;
        }
      }

      .bottom {
        width: 619.57rpx;
        line-height: 36.23rpx;
        font-family: PingFang SC;
        font-size: 26rpx;
        margin: 0 19.93rpx 0 45.29rpx;
        color: #333333;
      }
    }

    .info {
      width: 684.78rpx;
      margin: 0 auto 30.8rpx;
      background-color: #FFFFFF;
      border-radius: 10.87rpx;

      .about {
        width: 619.57rpx;
        margin: 0 32.61rpx;
        color: #333333;

        .about_title {
          margin: 23.55rpx 0;
          font-size: 28.99rpx;
          font-weight: bold;
        }

        .about_content {
          line-height: 39.86rpx;
          font-size: 25.36rpx;
        }
      }
    }

    .userList,
    .positionList {
      box-sizing: border-box;
      /* min-height: 543.47rpx; */
      padding: 20.23rpx 25.23rpx;

      .item-card {
        width: 100%;
        min-height: 125.15rpx;
        margin-bottom: 27.17rpx;
        box-sizing: border-box;

        .item-info {
          width: calc(100% - 88.84rpx - 27.17rpx);
          overflow: hidden;
          padding: 18.11rpx 0 25rpx;
          border-bottom: 1.81rpx solid #dedede;
        }

        .item-avatar {
          width: 88.84rpx;
          height: 88.84rpx;
          border-radius: 50%;
          background-color: #CCCCCC;
          font-size: 22px;
          margin-right: 27.17rpx;
          overflow: hidden;
          box-shadow: 2px 3px 9px 1px #e4e4e4;
          image {
            display: block;
            width: 100%;
            height: 100%;
          }
        }

        .item-name {
          width: 60%;
          overflow: hidden;
        }

        .item-name text {
          display: block;
          font-size: 12px;
          color: #5c5c5c;
          margin-top: 9.05rpx;
        }

        .item-tool {
          width: 30%;
          overflow: hidden;
          color: red;

          .salary {
            font-size: 14px;
            width: 100%;
          }

          .tool {
            color: #007AFF;
            font-size: 12px;
            margin-top: 9.05rpx;
          }
        }
      }
    }

    .positionList {
      .item-card {
        flex-direction: column;
        border-bottom: 1.81rpx solid #dedede;
        margin-bottom: 18.11rpx;
        padding-bottom: 12.68rpx;

        .item-info {
          width: 100%;
          overflow: unset;
          border: none;
        }

        .postion-name {
          width: 70%;
        }

        .enterpriseName {
          width: calc(100% - 88.84rpx - 27.17rpx);
        }

        .item-tool {
          width: 25%;
        }
      }

    }

    .contact-icon {
      flex-direction: column;
      font-size: 12px;
      margin-right: 36.23rpx;
    }

    .contact-info {
      font-size: 12px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
  }
</style>
