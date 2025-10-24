<!-- 李松阳 2021年6月8日 行业选择组件 -->
/*
* @Description: 	行业选择组件
* @Version: 1.0.0
* 李松阳
*/
<template>
  <view class="business-page">
    <view class="business-list flex">
      <scroll-view class="flex-1 left" scroll-y>
        <skeleton
            avatar=""
            :row="18"
            title
            animate
            :loading="loading"
        >
          <view v-for="(item, idx) in list" :key="idx" :class="[activeIdx === idx ? 'active' : '', 'card']" @tap="tapBusiness(item, idx)">
            <view v-if="activeIdx !== idx">{{ item.industry.name }}</view>
            <color-view v-else>{{ item.industry.name }}</color-view>
          </view>
        </skeleton>
      </scroll-view>
      <scroll-view class="flex-2 right" scroll-y>
        <skeleton
            avatar=""
            :row="18"
            title
            animate
            :loading="loading"
        >
          <view class="list">
            <view class="card" >
              <view class="card-list">
                <link-view class="tag text-ellipsis" v-for="(item, idx) in list[activeIdx].industry.c"
                           :key="idx" @tap="tapTag(item, idx)" theme="position-filter" :click="item.check ? true :false">
                  {{ item.value }}
                </link-view>
              </view>
            </view>
          </view>
        </skeleton>
      </scroll-view>
    </view>

  </view>
</template>

<script>
import {
  mapState
} from "vuex";
export default {
  name:'business-card',
  props: {},
  data() {
    return {
      list: [], // 行业
      activeIdx: 0, //行业类别的高亮
      loading:true, //加载动画
      single:false, // 单选/多选模式
      checkList:[], //选中的职位列表
    };
  },
  components:{
  },
  watch: {
    //行业数据条目从vuex中取，获取数据后执行回调
    businessList:{
      handler(n,o){
        if(n.length){
          this.list = [...n];
          //处理行业标签的选择显示，已选择的职位数据高亮显示
          const arr = this.$store.state.common.businessCheckList;
          //如果存在已选择的职位列表
          if(arr && arr.length){
            //遍历每一个职位
            this.list.forEach((item,idx) => {
              item.industry.c.forEach(c => {
                arr.forEach((child,i) => {
                  //如果当前值为已经选择，则修改其check
                  if(c.id === child.id){
                    c.check = true
                  }
                })
              })
            })
            //更新选中数组
            this.calcCheckList()
            this.$forceUpdate()
          }
        }
      },
      immediate: true
    },
  },
  onLoad({single}) {//控制职位选择是单选还是多选
    single ? this.single = single:''
  },
  computed: {
    ...mapState({
      //vuex中的行业数据条目
      businessList: state => state.common.businessList,
      //小程序页面首部的高度
      statusBarHeight(state) {
        return state.common.systemInfo.statusBarHeight || 0;
      },
    }),
  },
  methods: {
    //行业类别标签的点击显示控制
    tapBusiness(item, idx) {
      this.activeIdx = idx;
    },
    //行业选中的重置控制
    resetCheckList(){
      this.checkList = [];
      //遍历列表，取消其选中控制
      this.list.forEach(item=>{
        item.industry.c.forEach(c => {
          c.check = false;
        })
      })
      //重置已选择的职位列表
      this.$store.commit('common/change_business_checkList',{list:[]});
      this.$forceUpdate()
    },
    //更新选中数组
    calcCheckList(){
      const arr = [];
      //遍历职位数据，将选中的职位加入arr数组
      this.list.forEach((item, idx) => {
        item.industry.c.forEach((child, i) => {
          if (child.check && child.check === true) {
            child.idxs = [idx, i]
            arr.push(child);
          }
        })
      })
      //将arr数组同步到vuex已选择职位列表
      this.checkList = [...arr];
      this.$store.commit('common/change_business_checkList',{list: [...arr]});
    },
    //具体行业标签的选中控制
    tapTag(item, i) {
      const {
        activeIdx,
        list,
        single
      } = this;
      if(single){
        return false;
      }
      // 判断当前按钮是否选中，如果选中则反选
      if(list[activeIdx].industry.c[i].check){
        list[activeIdx].industry.c[i].check = false;
        //更新选中的数组
        this.calcCheckList()
        return false
      }
      // 判断checkList 长度 如果为5 则中断执行
      const {checkList} = this
      if(checkList.length === 5){
        this.toast('最多可选5个')
        return false
      }
      // 将当前选择的list 对应下标的item.check 置为true
      list[activeIdx].industry.c[i].check = !list[activeIdx].industry.c[i].check;
      this.list = list
      this.$forceUpdate()
      //更新选中数组
      this.calcCheckList()
    },
    //根据已选中的数组checkList更新List
  },
  created() {
    //从vuex中获取行业数据条目，
    this.$store.dispatch('common/get_business_list',(list) => {
      if(!list.length){
        this.loading = true;
      }
    }).finally(() => this.loading = false)
  },
  onShow() {

  },
};
</script>
<style lang='scss'>
.business-page {
  .business-list {
    width: 100%;
    box-sizing: border-box;
    .check-list {
      height: 54.34rpx;
      background: #ffffff;
    }
    .right {
      height: 100%;
    }

    .left {
      background-color: #D0D0D0;
      width: 20vw;
      box-sizing: border-box;
      .active{
        color: #034462;
        font-weight: bold;
        background-color: #ffffff;
      }
      .card {
        font-size: 12px;
        min-height: 72rpx;
        display: flex;
        align-items: center;
        padding: 0rpx 30rpx;
      }
    }
    .right {
      .title {
        font-weight: 600;
        padding-left: 18.11rpx;
        line-height: 72.46rpx;
      }
      .card-list {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-top: 36.23rpx;
        .tag {
          background: #ececec;
          width: 384rpx;
          height: 78rpx;
          display: inline-block;
          // padding: 0 18.11rpx;
          margin-bottom: 18.11rpx;
          text-align: center;
          overflow: hidden;
          border-radius: 20rpx;
          view {
            border-radius: 20rpx;
            font-size: 12px;
            line-height: 78rpx;
            height: 78rpx;
          }
        }
      }
    }
  }
  .checked-box {
    white-space: nowrap;
  }
  .checked-list {
    height: 30px;
    .checked-card {
      display: inline-block;
      height: 30px;
      margin-right: 18.11rpx;
      padding: 0 9.05rpx;
      border-radius: 27.17rpx;
      font-size: 14px;
      line-height: 30px;
      icon {
        font-size: 24px;
      }
      text {
        height: 30px;
        line-height: 30px;
        display: inline-block;

      }
    }
  }

  .check-list {
    height: 50px;
    box-sizing: border-box;
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    padding: 18.11rpx 27.17rpx;
    border-top: 1px solid #F1F1F1;
    background-color: #fff;
    .checked-box {
      width: 60vw;
    }
    .btn-group {
      width: 20vw;
    }
    .btn-box {
      height: 30px;
      border-radius: 5.43rpx;
      overflow: hidden;
      button {
        font-size: 14px;
        line-height:30px;
        padding: 0;
      }
    }
  }

}
</style>
