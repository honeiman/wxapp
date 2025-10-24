/*
 * @Description: 	评论弹窗
 * @Version: 1.0.0
 * LYW
 */
<template>
  <view class="slider-bottom-pannal">
    <view
      class="slider-bottom-pannal-top"
      v-if="sliderBottomPannal.show === true"
      @tap="close"
    ></view>
    <view
      :class="[
        sliderBottomPannal.show === true ? 'box-animation-in' : '',
        sliderBottomPannal.show === false ? 'box-animation-out' : '',
        'slider-bottom-pannal-bottom',
      ]"
    >
      <view class="flex center title">
        <text>{{ updata ? totalCom+' 条评论'  : sliderBottomPannal.title  }}</text>
        <view class="close flex center" @tap="close">
			<i class="rdr rdrguanbi"></i>
		</view>
      </view>
      <view class="scroll-view-info">
        <skeleton
          v-if="sliderBottomPannal.loading"
          avatar="left"
          avatarAlign="left"
          :row="8"
          title
          animate
          :loading="true"
        >
          <slot> </slot>
        </skeleton>
        <slot v-else> </slot>
      </view>
    </view>
  </view>
</template>
<script>
/**
 * 从底部弹出的pannal组件
 */
import { mapState } from "vuex";
//import skeleton from "@/components/xinyi-skeleton/skeleton.vue";
export default {
  name: "slider-bottom-pannal",
  data() {
    return {
			updata:false, // 更新标记
			totalCom:0,  // 更新后的评论总数
      className: "",
      // openHeight:'0' //点击输入框之后评论弹窗高度
    };
  },
  //components: { skeleton },
  computed: {
    ...mapState({
	  sliderBottomPannal:(state) => state.components.sliderBottomPannal, // 弹窗数据
	  show:(state) => state.components.sliderBottomPannal.show, // 是否显示
  	totalTalkList: (state) => state.video.talkList.length,  // 评论列表
    currentClickVideo: state => state.video.currentClickVideo ,//当前点击视频信息
    system: state => state.common.systemInfo
    }),
  },
  watch:{
    // totalTalkList(n){ //监听评论数据变化，别人评论的时候，动态改变数据
    //   const params = {
    //     ...this.currentClickVideo,
    //     total: n
    //   }
    //   if(n > params.commentCount) { //如果当前评论数小于接口请求的评论数则不重置数据大于则重置
    //     this.$store.commit('video/update_talk_replayTotal', params)
    //   }
    // },
	  show(n,o){// 监听控制显示变化，用于开启/关闭评论
		  if(n){
			  this.$emit('open')
		  }else {
        this.$store.commit('video/deleteCurrentClickVideo') //关闭后清空点击当前视频的信息
      }
	  }
  },
  beforeDestroy() {
    if(this.show) {
      this.close()
    }
  },
  methods: {
    close() { // 关闭评论弹窗
    //清除视频简历的videoId
    uni.setStorageSync('videoResumeId',null)
    this.$store.dispatch("components/closePannal");
	  this.$emit('close')
		this.updata = false
    },
  },
};
</script>
<style lang="scss">
.slider-bottom-pannal {
  position: fixed;
  bottom: 0;
  height: 0;
  z-index: 10001;

  &-top {
    height: 30vh;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;

  }
  &-bottom {
	box-shadow:0 5.43rpx 14.49rpx 0 #999;
  height: 70vh;
    background: #fff;
    border-top-right-radius: 18.11rpx;
    border-top-left-radius:18.11rpx;
    bottom: -70vh;
    position: fixed;
    left: 0;
    right: 0;
    z-index: 1000;
    &.box-animation-in {
      bottom: 0;
      animation: box-ani 0.3s ease-in-out;
      // -webkit-animation-fill-mode: forwards;
    }
    &.box-animation-out {
      bottom: -70vh;
      animation: box-ani2 0.3s ease-in-out;
      // -webkit-animation-fill-mode: forwards;
    }
    & .title {
      height: 72.46rpx;
      position: relative;
      font-size: 14px;
      .close {
        width: 30px;
        height: 30px;
        position: absolute;
        right: 5px;
        top: 5px;
      }
    }
    .scroll-view-info {
      height: calc(70vh - 40px);
    }
  }

  @keyframes box-ani {
    from {
      bottom: -70vh;
    }
    to {
      bottom: 0;
    }
  }
  @keyframes box-ani2 {
    from {
      bottom: 0vh;
    }
    to {
      bottom: -70vh;
    }
  }
}
</style>