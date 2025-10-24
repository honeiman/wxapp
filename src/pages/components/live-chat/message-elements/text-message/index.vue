<template>
  <view class="text-message">
    <view v-for="(item, index) in renderDom" :key="index" class="message">
      <mote-lines-divide class='message-body' :line="3" expandText="展开" foldHint="收起">
        {{nickName}}: {{item.text}}
      </mote-lines-divide>
    </view>
  </view>
</template>

<script>
  import {
    parseText
  } from '../../../../components/base/message-facade';
  import MoteLinesDivide from "../../../../components/mote-lines-divide/mote-lines-divide"
  export default {
    data() {
      return {
        renderDom: [],
        isShowZK: false,
        courseDetail: {}, //返回的数据
        nickName: ''
      };
    },

    components: {
      MoteLinesDivide
    },
    props: {
      message: {
        type: Object
      },
      isMine: {
        type: Boolean,
        default: true
      },
      nick: {
        type: String,
      }
    },
    watch: {
      message: {
        handler: function(newVal) {
          this.setData({
            renderDom: parseText(newVal)
          });
          console.log(this.renderDom, 'oooooo')
        },
        immediate: true,
        deep: true
      },
      nick: {
        handler: function(newVal) {
          console.log(newVal, 'lllllllllll')
          this.nickName = newVal
        },
        immediate: true,
        deep: true
      }
    },
    beforeMount() {
      // 在组件实例进入页面节点树时执行
    },

    destroyed() {
      // 在组件实例被从页面节点树移除时执行
    },

    methods: {}

  }
</script>
<style>
  @import './index.css';
</style>
