<!-- 李松阳 2021年6月8日 选择地点组件 筛选改造后废弃 -->
/*
* @Description: 	选择地点组件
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
          <view class="active card" >
            <color-view >所有地区</color-view>
          </view>
        </skeleton>
      </scroll-view>
      <scroll-view class="flex-2 right" scroll-y>
        <view class="position-header">
<!--          <view @tap="resetPlace">重置</view>-->
        </view>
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
                <link-view class="tag text-ellipsis" v-for="(item, idx) in list" :key="idx"
                           @tap="checkTag(idx)" :click="idx===placeTagIndex ? true :false">
                  {{ item.name }}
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
  data() {
    return {
      list: [], //地区的列表
      loading:true, //加载动画
      tagIndex: NaN //地区选中下标
    };
  },
  computed: {
    ...mapState({
      placeTagIndex: state => state.components.placeTagIndex, //地点筛选的选中下标
      placeList: state => state.common.placeList, //地点列表
      statusBarHeight(state) { //页面顶部条
        return state.common.systemInfo.statusBarHeight || 0;
      },
    }),
  },
  watch: {
    placeList: { //地点列表变化的回调
      handler(n, o) {
        //如果新的值长度不为零
        if (n.length) {
          this.list = [...n];
          //将城市数据转换为接口和页面需要的数据格式
          // this.list.forEach(item=>{
          //   item.name = item.name+'省';
          // })
          const cities = this.list.shift();
          //给城市名的后缀加上市
          cities.c.forEach(item=>{
            item.name = item.name+'市';
            this.list.unshift(item);
          })

          //控制选中的显示逻辑
          this.$forceUpdate()
          uni.removeStorageSync('place');
          //拿到已确认选中的地点
          const place = this.$store.state.components.placeFilterSelect;
          //令已确认选中的地点项高亮
          this.list.forEach((item,index) => {
            if(item.name === place) {
              this.tagIndex = index;
              return;
            }
          })
        }
      }
    },
    immediate: true,
  },
  methods: {
    //如果没有选中的地点则设置确认选中地点为空，如果有选中地点则设置其为相应的地点名称
    confirmPlace(){
      this.$store.commit('components/confirm_place',isNaN(this.placeTagIndex)?'':this.list[this.placeTagIndex].name);
    },
    //点击单个地点标签
    checkTag(index){
      //如果该标签已经被点击则设置高亮项为空
      if(this.placeTagIndex===index){
        this.$store.commit('components/update_placeTagIndex', NaN);
      } else { //如果没有被点击则设置高亮项为该项
        this.$store.commit('components/update_placeTagIndex', index);
      }
    }
  },
  //组件创建时获取地点列表
  created(){
    //通过vuex获取地点列表
    this.$store.dispatch('common/get_place_list', (list) => {
      //得到列表数据后开启loading动画
      if (!list.length) {
        this.loading = true;
      }
    }).finally(() => this.loading = false)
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
      .position-header{
        padding: 0rpx 40rpx;
        justify-content: flex-end;
        display: flex;
        height: 88rpx;
        line-height: 88rpx;
        font-size: 26rpx;
        color: #5A5A5A;
        .confirm{
          color: #034462;
          margin-left: 48rpx;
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
