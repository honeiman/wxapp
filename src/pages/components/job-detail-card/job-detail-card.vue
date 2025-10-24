 /*
 * @Description: 职位详情页面职位信息卡片
 * @Version: 1.0.0
 * songrufeng
 */
 <template>
   <view class="job-detail-card-component">
     <view class="zw-info">
       <view class="zw-title">工作职责</view>
       <text class="zw-desc">{{jdInfo.jdDuty}}</text>
     </view>
     <view class="gw-info">
       <view class="gw-title">岗位要求</view>
       <text class="gw-desc">{{jdInfo.jdRequirements}}</text>
     </view>
     <view class="gw-info" v-if="jdInfo.otherInfo">
       <view class="gw-title">其他</view>
       <text class="gw-desc">{{jdInfo.otherInfo}}</text>
     </view>
     <view class="video-work-info" v-if="videoInfo.videoUrl">
       <video-work-card class="video-card" :isCard="false" :detail="videoInfo" :isJd="true"></video-work-card>
     </view>
   </view>
 </template>

 <script>
   // import videoWorkCard from "@/pages/components/video-work/video-work-card.vue";
   export default {
     name: "job-detail-card",
     props: {
       jdInfo: { //从父级获取所有的数据  本页面不获取数据
         type: Object,
         default: () => ({})
       },
       videoInfo: { //从父级获取所有的数据  本页面不获取数据
         type: Object,
         default: () => ({})
       },
     },
     methods: {

     },
     // components:{
     // 	videoWorkCard
     // }
   }
 </script>

 <style lang="scss">
   .job-detail-card-component {
     padding: 20rpx;
     border-radius: 15.11rpx;
     box-shadow: 0 5.43rpx 14.49rpx 0 #e9e9e9;
     background-color: #ffffff;

     .zw-info {
       .zw-title {
         font-size: 14px;
         font-weight: 600;
         color: #000000;
       }

       .zw-desc {
         display: block;
         font-size: 13px;
         line-height: 1.5;
         color: #5a5a5a;
         padding: 20rpx 10rpx;
       }
     }

     .gw-info {
       .gw-title {
         font-size: 14px;
         font-weight: 600;
         color: #000000;
       }

       .gw-desc {
         display: block;
         font-size: 13px;
         line-height: 1.5;
         color: #5a5a5a;
         padding: 20rpx 10rpx;
       }
     }

   }
 </style>