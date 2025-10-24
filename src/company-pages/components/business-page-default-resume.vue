/*
 * @Description: 公司图文介绍 工作时间和休息日的图标没有 需要后续加上
 * @Version: 1.0.0
 * songrufeng
 */
 <template>
   <view class="default-resume">
     <view class="middle-box">
       <view class="top-box">
         <view class="flex">
           <view class="head-portrait">
             <image
               :src="companyInfo.enterpriseInfo.avatar?companyInfo.enterpriseInfo.avatar:'https://qiniu.chinardr.net/static/jdLogo.jpg'"
               alt="" mode="aspectFill"></image>
           </view>
           <view class="top-left-box">
             <view class="businessShortName" v-if="companyInfo.enterpriseInfo.enterpriseName">
               {{companyInfo.enterpriseInfo.enterpriseName}}
              </view>
             <view class="businessName text-ellipsis" v-if="!companyInfo.enterpriseInfo.enterpriseName">
               {{companyInfo.enterpriseInfo.businessLicEnterpriseName}}
              </view>
             <view class="scale">{{companyInfo.enterpriseInfo.industry}} · {{companyInfo.enterpriseInfo.scale}}</view>
           </view>
         </view>
         <view class="top-bottom-box">
           <view class="icontime iconfont icon-shichang"></view>
           <view class="worktime " v-if="companyInfo.enterpriseInfo.workTime[0]">{{''}}
             {{companyInfo.enterpriseInfo.workTime[0]}} - {{companyInfo.enterpriseInfo.workTime[1]}} </view>
           <view class="worktime " v-if="!companyInfo.enterpriseInfo.workTime[0]">{{''}} 暂无</view>
           <view class="icontime iconfont icon-gonggao1"> </view>
           <view class="restType">{{''}}
             {{companyInfo.enterpriseInfo.restType.name?companyInfo.enterpriseInfo.restType.name:"暂无"}}</view>
         </view>
       </view>
       <view class="bottom-box">
         <view class="fuli">公司福利</view>
         <view class="fuli-detail " v-if="companyInfo.enterpriseInfo.welfare.length">
           <view class="welfare" v-for="(item,idx) in companyInfo.enterpriseInfo.welfare"
              :key="idx">
             <text class="welfarestyle text-ellipsis">
               {{companyInfo.enterpriseInfo.welfare[idx].value}}
             </text>
           </view>
           <view v-if="!companyInfo.enterpriseInfo.welfare.length">
             暂无
           </view>
         </view>
         <view class="address">公司地址</view>
         <view class="address-detail">
           {{companyInfo.enterpriseInfo.address ? companyInfo.enterpriseInfo.address:companyInfo.enterpriseInfo.addressArea}}
         </view>
         <view class="address1">公司简介</view>
         <view class="address-detail desc">
           {{companyInfo.enterpriseInfo.profile ? companyInfo.enterpriseInfo.profile:"暂无"}}
         </view>
         <template v-if="featureList.length">
           <view class="address flex between">
             公司相册
             <view class="allPictag" @tap="gotoAlbum">
               查看全部 >
             </view>
            </view>
           <scroll-view scroll-x="true" class="scrollView" @touchmove.stop enable-flex="true">
             <view class="picBox" v-for="(n,index) in featureList" :key="index">
               <image :src="n" mode="aspectFill" @tap="preView(index)"></image>
             </view>
             <view class="viewMore" v-if="featureList.length>=3" @tap="gotoAlbum">查看更多</view>
           </scroll-view>
         </template>
         <template v-if="fileList.length">
           <view class="address1" style="font-weight: 500;">附件</view>
           <view class="address-detail desc">
             <view class="file_item flex" v-for="n in fileList" :key="n._id" @tap="previewFile(n)">
               <i class='file_icon iconfont' :class="n.iconInfo.tag" :style="{color:n.iconInfo.color}"></i>
               <view class="file_detail text-ellipsis">
                 <view class="file_name">{{n.albumName}}</view>
               </view>
             </view>
           </view>
         </template>
       </view>
     </view>
   </view>
 </template>

 <script>
   import {
     enterprise_albumFeature_get,
     enterprise_getAppendixList
   } from '@/api/enterprise'
   export default {
     data() {
       return {
         // 精选图片列表
        featureList:[],
        // icon图标的map数据
        fileIcons: [
          ['pdf',{tag:'icon-a-pdf',color:'rgb(255,112,69)'}],
          ['ppt',{tag:'icon-a-ppt',color:'rgb(253,70,59)'}],
          ['pptx',{tag:'icon-a-pptx',color:'rgb(253,70,59)'}],
          ['doc',{tag:'icon-a-doc',color:'rgb(69,142,243)'}],
          ['docx',{tag:'icon-a-docx',color:'rgb(69,142,243)'}],
          ['xls',{tag:'icon-a-xls',color:'rgb(21,190,122)'}],
          ['xlsx',{tag:'icon-a-xlsx',color:'rgb(21,190,122)'}]
        ],
        // 附件文件列表
        fileList:[]
       }
     },
     props: {
       //父级传值获取公司信息
       companyInfo: {
         type: Object,
         default:() => {
           return {}
         }
       },
       enterpriseId: {
         default:''
       },
       userRoleForEnter: {
         default:{}
       }
     },
     mounted() {
       // 获取相册列表
       this.getFeatureList()
       // 获取附件列表
       this.getAppendixList()
       // 相册/附件列表数据监听，数据变动后及时更新数据
       uni.$on("refreshFeature",()=> {
         this.getFeatureList()
       })
       uni.$on("refreshAppendix",()=> {
         this.getAppendixList()
       })
     },
     beforeDestroy() {
       uni.$off()
     },
     methods: {
      gotoAlbum() {
        uni.navigateTo({
          url:`/company-pages/bussiness-albums?enterpriseId=${this.enterpriseId}&userRoleForEnter=${JSON.stringify(this.userRoleForEnter)}`,
          events:{
            refreshFeature: res => {
              // 设置精选/删除照片后刷新列表
              this.getFeatureList()
            }
          }
        })
      },
      // 图片预览
      preView(idx) {
        uni.previewImage({
          current: idx,
          urls: this.featureList,
          success: (res) => {
            // console.log(res);
          }
        })
      },
      // 获取精选图片列表
      getFeatureList(){
        let enterpriseId = this.enterpriseId
        return enterprise_albumFeature_get({
          albumEnterpriseId:enterpriseId
        })
        .then(res => {
          this.featureList = res.albumUrlsList
        })
      },
      // 设置文件的图标样式信息
      getFileIocn(file) {
        let list = file.split('.')
        let fileFormat = list[list.length-1]
        const iconMap = new Map(this.fileIcons)
        return iconMap.get(fileFormat)
      },
      // 获取企业附件列表
      getAppendixList() {
        uni.showLoading({
          mask:true,
          title:'数据获取中...'
        })
        return enterprise_getAppendixList({
          albumEnterpriseId:this.enterpriseId
        })
        .then(res => {
          if(res.length) {
            this.fileList = res.map((item,index)=> {
              item.iconInfo = this.getFileIocn(item.albumName)
              return item
            })
          }
        })
        .catch(err => {
          console.log(err);
        })
        .finally(() => {
          uni.hideLoading()
        })
      },
      // 预览附件
      previewFile(item) {
        try{
          this.downloadAndOpenDocument(item.albumUrl)
        }catch(err) {
          this.toast('打开失败，请重试！')
        }
      },
     }
   }
 </script>

 <style lang="scss">
   .icontime {
     margin-right: 16.3rpx;
     display: inline-block;
   }
  .scrollView {
    margin-top: 25.36rpx;
    display: flex;
    height: 252.81rpx;
    ::-webkit-scrollbar{
      display: none;
    }
    .picBox {
      margin-right: 17.17rpx;
      image {
        width: 252.81rpx;
        height: 252.81rpx;
        border-radius: 14.49rpx;
      }
    }
    .viewMore {
      display: flex;
      flex-direction: column;
      justify-content: center;
      flex-wrap: nowrap;
      font-size: 14px;
    }
  }
   .default-resume {
     background-color: #f1f1f1;
     padding-bottom: 36.23rpx;

     .middle-box {
       width: 700rpx;
       margin: 20px auto;
       background-color: #ffffff;
       border-radius: 3%;
       box-sizing: border-box;
       padding: 28.98rpx;

       .top-box {
         min-height: 208rpx;

         .head-portrait {
           display: inline-block;
           padding-left: 15rpx;

           image {
             width: 137.68rpx;
             height: 137.68rpx;
             border-radius: 50%;
           }
         }

         .top-left-box {
           display: inline-block;
           padding-left: 15rpx;

           .businessName {
             font-size: 16px;
             font-weight: bold;
           }

           .businessShortName {
             font-size: 24px;
             font-weight: bold;
           }

           .scale {
             margin-top: 7px;
             font-size: 16px;
             color: #8a8a8a;
           }
         }

         .top-bottom-box {
           font-size: 28.98rpx;
           padding-left: 34rpx;
           margin-top: 38.04rpx;

           .worktime {
             color: #8a8a8a;
             display: inline-block;
             margin-right: 90.57rpx;
           }

           .restType {
             color: #8a8a8a;
             display: inline-block;
           }
         }
       }

       .bottom-box {
         border-top: 1rpx solid #ECECEC;
         margin-top: 50rpx;
         .fuli-detail {
           width: 581.52rpx;
           min-height: 50.15rpx;
         }

         .fuli {
           margin-top: 18.11rpx;
           margin-bottom: 16px;
           font-size: 16px;
           font-weight: bold;
         }

         .welfare {
           display: inline-flex;
           margin: 10rpx 16.3rpx 10rpx 5.43rpx;
           border-radius: 10%;
           background-color: #e9e9e9;

           .welfarestyle {
             font-size: 12px;
             margin: 10rpx 15rpx;
             color: #5f5f5f;
             text-align: center;
           }
         }

         .address {
           margin-top: 30rpx;
           font-size: 16px;
           font-weight: bold;
           .allPictag {
             font-weight: 500;
             font-size: 14px;
           }
         }

         .address1 {
           margin-top: 50.72rpx;
           font-size: 16px;
           font-weight: bold;
         }

         .address-detail {
           margin-top: 25.36rpx;
           color: #5f5f5f;
           .file_item {
             position: relative;
             border-bottom: 1.81rpx solid #F1F1F1;
             box-sizing: border-box;
             padding: 26.23rpx 9.05rpx;
           }
           .file_detail {
             width: 80%;
             text {
               font-size: 12px;
               color: #5a5a5a;
               display: block;
               margin-top: 9.05rpx;
             }
           }
           .file_icon {
             font-size: 86.46rpx;
             color: #006FFF;
             margin-right: 18.11rpx;
           }
           .file_name {
             overflow: hidden;
             text-overflow: ellipsis;
             line-height: 86.46rpx;
           }
         }

         .desc {
           margin-bottom: 20rpx;
           word-break: break-all;
           overflow-wrap: anywhere;
         }
       }
     }
   }
 </style>
