<template>
	<view class="page-info">
    <view class="bg-box" v-if="pageInfo && pageInfo.gbImageUrl" @click="gotoPage">
      <view class="box-logo">
      <image class="img-logo" src="/static/tabbar/kanban.svg"></image>RDR视聘</view>
      <view class="box-head">公益招聘平台 - {{ pageInfo.userName || ""}}</view>
      <view class="box-img"><image class="img-page" :src="pageInfo.gbImageUrl"></image></view>
      <view class="box-bottom">小程序</view>
    </view>
	</view>
</template>

<script>
	import {
		watch
	} from "vue";
	export default {
		name: "pageMessage",
		data() {
			return {
				pageInfo: {}
			};
		},
		props: {
			page: {
				type: Object,
				default: () => {}
			}
		},
    beforeMount() {
    	// 在组件实例进入页面节点树时执行

    },
mounted() {

		},
    destroyed() {
    	// 在组件实例被从页面节点树移除时执行
    },
		watch: {
			page: {
				handler: function(newVal) {
					if (newVal && newVal.payload && newVal.payload.text.indexOf("//主页信息:") > -1)
					{
            let text = newVal.payload.text.replace('//主页信息:',"");
            this.pageInfo = JSON.parse(text);
					}

				},
				immediate: true,
				deep: true
			},
		},
		methods: {
			gotoPage(){
        let item = this.pageInfo || {};

        if(item.isEnterpriseFounder && item.enterpriseId){
          this.navToEnterprise(item);
        }
        else{

          this.navToUser(item)

        }
      }
		}
	}
</script>

<style lang="scss">
  .page-info{
   .bg-box {
       width:480rpx;
       margin:30rpx auto;
       border: 1px solid #d9d9d9;
       font-size: 26rpx;
       background: #ffffff;
       .box-logo{
          padding:5rpx 15rpx;
          font-size: 22rpx;
          .img-logo{
            width:30rpx;
            height:30rpx;
            margin-right:20rpx;
          }
       }
       .box-head{
          padding:10rpx 15rpx;
          font-size: 28rpx;
       }
       .box-img{
         text-align: center;
         padding:10rpx 0;
         .img-page{
           width:450rpx;
           height:360rpx;
         }
       }
       .box-bottom{
         padding:10rpx 15rpx;
         border-top:1px solid #d9d9d9;
         background: #f2f2f2;
       }
   
   
   
   }
  }





</style>
