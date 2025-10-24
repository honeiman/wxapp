<template>
  <view>
    <view style="position: relative" v-if="isHide">
      <view class="dt-content">
        <text class="content text-ellipsis-3" @tap="unfold">
          <slot>{{ dt ? dt : '' }}</slot>
        </text>
      </view>
      <!-- <view class="button-show" >
        <text style="color: #1ee2ff;background-color: #fff;">{{ expandText }}</text>
      </view> -->
    </view>
    <view v-else>
      <view>
        <text class="content">
          <slot>{{ dt ? dt : '' }}</slot>
        </text>
      </view>
      <view class="fold-hint" v-if="foldHint">
        <view @tap="packUp">
          {{ foldHint }}
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  export default {
    data() {
      return {
        // 是否隐藏多余行。初始状态不隐藏
        isHide: true,
        isShowBtn: true,
        maxHeight:'',
      };
    },
    props: {
      // 文本
      dt: {
        type: [String],
        default: ''
      },
      // 自定义展开提示
      expandText: {
        type: String,
        default: "展开"
      },
      // 自定义收起提示
      foldHint: {
        type: String,
        default: "收起"
      }
    },
    mounted() {
      if (this.isShowBtn) {
        let query = uni.createSelectorQuery().in(this).select('.content');
        // 获取所有文本在html中的高度
        query.boundingClientRect(data => {
          this.textHeight = data.height
          console.log(this.textHeight, 'kkkkkkkk')
          console.log(data, 'kkkkkkkk')
        }).exec();
        query.fields({
          computedStyle:['font-size','height','max-height']
        }, data => {
          this.maxHeight = data.['max-height'].replace('px','') * 1
          console.log(data, 'kkkkkkkk')
          console.log(this.maxHeight, 'kkkkkkkk')
        }).exec();
      }
    },
    methods: {
      packUp() {
        this.isHide = true
      },
      unfold() {
        if(this.textHeight < this.maxHeight){

        }else{
          this.isHide = false
        }
      }
    }
  }
</script>

<style scoped>
  .dt-content {
    /* height: 112rpx; */
    width: 100%;
    overflow: hidden;
    text-overflow: clip;
    display: -webkit-box;
    -webkit-box-orient: vertical;
  }

  .fold-hint {
    width: 70rpx;
    /* background-color: #fff; */
    color: #00b26a;
    right: 0;
  }

  .content {
    font-size: 28rpx;
    max-height: 112rpx;
  }
</style>
