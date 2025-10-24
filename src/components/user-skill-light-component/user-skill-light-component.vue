/*
* @Description: 	用户点亮技能组件
* @Version: 1.0.0
* 李松阳
*/
<template>
  <view class="user-skill-light-component" style="padding-bottom: 81.15rpx;">
    <view class="middle-box">
      <loading
        class="loading-box"
        v-model="loading"
        v-if="loading === 'loading'"
      ></loading>
      <skill-light-card
        :skillLightList="dataList"
        @toggleLight="toggleLight"
        @todelete="todelete"
        :loading="loading"
      ></skill-light-card>
      <view
        :class="[isMySelf ? '' : 'hei', 'no-data-page flex center']"
        v-if="dataList.length == 0 && loading == 'noMore'"
      >
        <no-data title="暂无技能"></no-data>
      </view>
      <view class="post-form" v-show="isMySelf">
        <view class="tips-title">添加技能</view>
        <view class="form-con">
          <view class="flex card center-v">
            <view class="label">技能名称</view>
            <view class="info">
              <textarea
                v-model="skillName"
                placeholder="请填写技能名称"
                auto-height
                :adjust-position="false"
                @focus="inputSkill"
                @blur="inputBlur"
              ></textarea>
            </view>
          </view>
          <view class="submit-box">
            <bg-view>
              <button @tap="addSkill" :disabled="disabled">+ 添加</button>
            </bg-view>
          </view>
        </view>
      </view>
      <view  v-show="isMySelf" class="tips-box">
        <view class="tips">使用说明</view>
        <view class="tips indent" id="addFlag">
          您可以添加您所拥有的各项技能。添加的技能可以被其他用户点亮，
          被点亮的技能代表着其他人认可用户本人的该项技能，技能被越多的人点亮，意味着更多的人认可该项技能。
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import {
  mapState
} from 'vuex';
import {
  person_add_skill,
  person_get_skillList,
  person_toggleLight,
  person_delete_skill
} from "@/api/person"
export default {
  data() {
    return {
      focus_status: false,
      stop: true,//敏感词控制
      loading: "more",//加载显示控制
      isMySelf: true,//是否是自己
      dataList: [], //点亮技能列表
      disabled: false,//控制敏感词不可点亮
      skillName: "",//技能名称
      paddingControl: false
    }
  },
  computed: {
    ...mapState({
      role: (state) => state.user.role,//用户的角色
      userid: state => state.user.userid,//用户的id
    })
  },
  props: {
    lightSkillInfo: {
      type: Object
    },
    personid: {
      type: String
    }
  },
  watch: {
    lightSkillInfo(n){  //监测props的点亮技能的数据变化（自己给自己点亮）
      this.dataList = []
      this.getDataList()
    }
  },
  mounted() {//页面加载后请求点亮技能数据列表
    const userid = uni.getStorageSync('userid')
    if(userid == this.personid) {
      this.isMySelf = true
    }else {
      this.isMySelf = false
    }
    this.getDataList()
  },
  methods: {
    //请求点亮技能数据列表
    getDataList() {
      this.loading = "loading";
      this.personid
      //向后台请求点亮技能数据列表
      return person_get_skillList({
        personid: this.personid,
      }).then(res => {
        // if (res.list && res.list.length) {
        // 	this.dataList = res.list;
        // }
        this.dataList = res.list;
        this.loading = "noMore";
      });
    },
    // 捕获焦点滚动到底部
    inputSkill(e) {
      // debugger
      // this.$set(this.$data,'paddingControl',true)
      setTimeout(()=> {
        this.$emit('upScroll')
      },200)
    },
    // 失去焦点恢复
    inputBlur() {
      // this.$set(this.$data,'paddingControl',false)
      this.$emit('reScroll')
    },
    //增加点亮技能
    async addSkill() {

      let skillName = this.skillName.trim();
      if (!skillName) {
        this.toast('技能名称不能为空');
        return false
      }
      let skillLen = [...skillName].length;
      if(skillLen > 10){
       this.toast('技能名称过长');
       return false;
      }
      if(this.dataList.length == 8) {
        this.toast('技能添加过多');
        return
      }
      // this.disabled = true
      //查看输入的点亮技能和已有的点亮技能列表是否重复
      let repeat = this.dataList.some(item => {
        return item.skillName == skillName
      })
      if (repeat) {
        this.toast('技能名称不能重复');
        return
      }
      this.disabled = true;
      //敏感词检测
      await this.sensitiveDetection(skillName).then(res => {
        this.stop = res
      })
      if (!this.stop) {
        this.disabled = false;
        return false;
      }
      //敏感词检测通过后向后台增加点亮技能数据
      return person_add_skill({
        skillName
      }).then(() => {
        this.skillName = "";
        this.toast('添加成功');
        this.disabled = false
        //重新请求点亮技能数据列表
        this.getDataList();
      });
    },
    //删除点亮技能
    todelete(item) {
      const skillid = item.skillid
      return person_delete_skill({
        skillid
      }).then(res => {
        this.toast('删除成功');
        this.getDataList();
      });
    },
    //点击点亮技能，增加点亮数的事件
    toggleLight(item) {
      uni.showLoading({
        title: '请稍后'
      })
      //向后台发送点亮技能的请求
      return person_toggleLight({
        skillid: item.skillid,
        skillName: item.skillName
      }).then(res => {
        //点亮技能数据增加或减少的显示控制
        if (res && res.lightedItem) {
          item.amount = res.lightedItem.amount;
          item.lighted = res.lightedItem.lighted;
          item.userList = res.lightedItem.userList;
          this.$store.commit('video/set_lightSkill_by_id', {...item,id:this.personid,res})
        }
      }).finally(() => uni.hideLoading());
    },
    //获取点亮技能数据
    getData() {
      if (this.dataList.length) {
        return false
      }
      return this.getDataList();
    }
  },
  //下拉刷新数据列表
  onPullDownRefresh: function () {
    this.dataList = [];
    this.getDataList()
    uni.stopPullDownRefresh();
  }
}
</script>

<style lang="scss">
.user-skill-light-component {
  background-color: #f1f1f1;
  min-height: 100%;
  .no-data-page.hei {
    height: 60vh;
  }
  .middle-box {
    width: 688.4rpx;
    margin: 0 auto 0;
    height: 100%;
    padding: 18.11rpx 0 36.23rpx;
    box-sizing: border-box;
    .loading-box {
      height: 80vh;
      display: block;
    }
    .tips-box {
      margin-top: 30rpx;
      .tips {
        font-size: 12px;
        color: #8a8a8a;
        line-height: 38rpx;
        &.indent {
          text-indent: 24px;
        }
      }
    }

    .post-form {
      .tips-title {
        line-height: 45.28rpx;
        font-size: 12px;
        font-weight: 600;
        padding-top: 18.11rpx;
        color: #5a5a5a;
        margin-bottom: 20rpx;
      }

      .form-con {
        width: 688.4rpx;
        height: auto;
        box-sizing: border-box;
        padding: 0 50.72rpx 36.23rpx;
        border-radius: 9.05rpx;
        background-color: #ffffff;

        .card {
          padding: 27.17rpx 0;
          border-bottom: 1px solid #ececec;
        }

        .label {
          width: 197.46rpx;
          font-size: 12px;
          line-height: 32.6rpx;
          font-weight: 600;
          color: #000;
        }

        .info {
          width: 391.3rpx;

          textarea {
            width: 100%;
            line-height: 32.6rpx;
            font-size: 12px;
          }
        }
      }

      .submit-box {
        width: 326.08rpx;
        margin: 83.33rpx auto 0;
        border-radius: 36.23rpx;
        overflow: hidden;

        button {
          line-height: 72.46rpx;
          font-size: 16px;
        }
      }
    }
  }
}
</style>
