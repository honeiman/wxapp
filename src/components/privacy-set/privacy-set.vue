<template>
  <view class="privacy-cover" v-if="privacy" @tap.stop='handlePermSetShow(false)' catch:touchmove="stopMove">
    <view class="privacy-pannel" @tap.stop>
      <view class="pannel-title text-center">
        隐私设置
      </view>
      <view class="pannel-body flex between">
        <view class="pannel-left">
          <radio-group @change="privacyChange" style="width: 100%;">
            <label class="label flex center-v" v-for="(item, index) in permTypeList" :key="item.value">
              <radio :value="item.value" style="zoom: 0.8;" color="#034462" :checked="item.value == current" />
              <view class="privacyDetail">
                {{item.name}}
              </view>
            </label>
          </radio-group>
        </view>
        <view class="pannel-right">
          <view class="flex between center-v addBtn" style="line-height: 100rpx;">
            <text style="font-size: 14px;font-weight: bold;">不给谁看：</text>
            <button type="default" class="pannel-btn" @tap.stop="addTag">添加</button>
          </view>
          <input type="text" class="tag-info" value="" v-model="tagText" placeholder="请输入用户昵称或姓名" @confirm="addTag()"
            placeholder-style="font-size: 13px;" />
          <view class="tag-box">
            <view v-for="(tag,tdx) in currentBlackList" class="tag text-center" :key='tdx'
               @longpress="delTag(tdx)">
              <view class="text-ellipsis">{{tag}}</view>
              <view class="clear" @tap.stop="delTag(tdx)">
                <uni-icons type="clear" size="15" color="#9b9b9b"/>
              </view>
            </view>
          </view>
        </view>
      </view>
      <view class="subView text-center">
        <bg-view>
          <button type="default" class="subBtn" @tap.stop="savePermSet">保存设置</button>
        </bg-view>
      </view>
    </view>
  </view>
</template>
<script>
  import {
    applet_video_setPerm,
    applet_resume_setPerm
  } from '@/api/user'
  import {
	  mapState
	} from 'vuex';
  export default {
    data() {
      return {
        // 权限列表
        permTypeList: [{
            name: '所有人可见',
            value: 0
          },
          {
            name: '仅自己可见',
            value: 1
          },
          {
            name: '所有雇主可见',
            value: 2
          },
          {
            name: '仅认证雇主可见',
            value: 5
          },
          {
            name: '仅粉丝可见',
            value: 3
          },
          {
            name: '仅我关注可见',
            value: 4
          }
        ],
        // 选中的权限
        current: 0,
        // 屏蔽标签内容
        tagText:'',
        // 黑名单列表
        currentBlackList:[],
        // 当前权限详情
        currentPerm:''
      }
    },
    computed: {
      ...mapState({
        permSetPannal: state => state.components.permSetPannal
      })
    },
    watch: {
      privacy: {
        handler(n, o) {
         //debugger;
          if(n) {
            this.currentPerm = this.permTypeList[this.permTypeNum]
            this.current = this.permTypeNum
            this.currentBlackList = this.blackList.map(item => {
              return item.text || item
            })
          }
        },
        immediate: true,
        deep: true
      }
    },
    props: {
      // 展示pannal控制
      privacy: {
        type: Boolean,
        default: false
      },
      // 隐私类型
      permTypeNum: {
        type: Number,
        default: 0
      },
      // 黑名单列表
      blackList: {
        type: Array,
        default:[]
      },
      // 目标类型  默认：视频
      objType: {
        type: String,
        default: 'video'
      },
      // 目标id
      objId: {
        type: String,
        default: ''
      }
    },
    methods: {
      // 更改权限设置显示状态
      handlePermSetShow(status) {
        this.$emit('handlePermSetShow', status)
      },
      // 选择隐私设置的类别
      privacyChange(e) {
        this.current = e.detail.value;
        for(let item of this.permTypeList) {
          if(item.value == this.current) {
            this.currentPerm = item
          }
        }
      },
      // 添加隐私不给谁看标签
      async addTag() {
      	if(!this.tagText){
      		this.toast('描述不能为空!')
      		return
      	}
        // 输入用户检测
        await this.userNameCheck(this.tagText).then(res => { //敏感词检测
          this.stop = res
          if (!this.stop) {
            return false;
          }
          this.currentBlackList.unshift(this.tagText)
          this.tagText = ''
        })
      },
      // 删除选中的屏蔽标签
      delTag(id) {
      	this.currentBlackList.splice(id,1)
      },
      // 保存隐私设置
      savePermSet() {
        let postData = {
          objId: this.objId,
          blackList: this.currentBlackList,
          currentPerm: this.currentPerm
        }
        this.$emit('setPerm',postData)
        // 保存后关闭权限设置
        this.handlePermSetShow(false)
      },
    }
  }
</script>
<style lang='scss' scoped>
  ::-webkit-scrollbar {
    display: none;
  }
  .privacy-cover {
    z-index: 10001;
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
    height: 100vh;
    background-color: rgba(136, 136, 136, 0.56);

    .privacy-pannel {
      position: fixed;
      bottom: 0;
      width: 100vw;
      box-sizing: border-box;
      background-color: #FFF;
      border-radius: 9.05rpx;
      padding: 27.17rpx 18.11rpx 35.17rpx;
      animation: toslider 0.3s ease-in;

      @keyframes toslider {
        from {
          bottom: -905.79rpx;
        }

        to {
          bottom: 0;
        }
      }

      .pannel-title {
        color: #034462;
        font-size: 17px;
        font-weight: bold;
      }

      .pannel-body {
        margin-top: 27.17rpx;

        .pannel-left {
          height: 80%;
          width: 55%;
          overflow: hidden;
          .label {
            height: 85.57rpx;
            width: 100%;
            padding-left: 36.23rpx;
            box-sizing: border-box;

            .privacyDetail {
              font-size: 14px;
            }
          }
        }

        .pannel-right {
          width: 50%;
          .addBtn {
            line-height: 105.57rpx;
          }
          .pannel-btn {
            background-color: #034462;
            color: #fff;
            font-size: 14px;
            height: 55.23rpx;
            line-height: 55.23rpx;
            margin: 0;
          }

          .tag-info {
            border: 1.81rpx solid #034462;
            border-radius: 9.05rpx;
            height: 80.69rpx;
            padding: 9.05rpx;
          }

          .tag-box {
            display: inline-flex;
            flex-wrap: wrap;
            align-content:flex-start;
            height: calc(100% - 80.69rpx - 140.57rpx);
            overflow-y: scroll;

            .tag {
              position: relative;
              margin: 18.11rpx 18.11rpx 18.11rpx 0;
              padding: 9.05rpx;
              max-width: 135.92rpx;
              border: 1.81rpx solid #034462;
              border-radius: 9.05rpx;
              font-size: 13px;
              .clear {
                position: absolute;
                top: -19.92rpx;
                right: -19.92rpx;
              }
            }
          }
        }
      }
      .subView {
        margin-top: 36.23rpx;
        .subBtn {
          width: 180.57rpx;
          line-height: 60.34rpx;
          font-size: 14px;
        }
      }
    }
  }
</style>
