/*
 * @Description: 	活动列表页
 * @Version: 1.0.0
 * LYW
 */
<template>
	<view class="active">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="小程序与活动推广"
			@clickLeft="back2(doBack,extra)" color="#ffffff" :border="false" :status-bar="true"/>
		<!-- <view class="marketing">
			<view class="list-title flex between">小程序推广 <text class="iconfont icon-zhuanfa"></text> </view>
			<image src="https://qiniu.chinardr.net/257d2f1b654869cffbd95e4576cb677c.jpg" mode="aspectFill" style="width: 100%;margin-top: 24.34rpx;"></image>
		</view> -->
		<view class="content">
			<view class="marketting">
				<view class="list-title flex between">
					<view class="flex center-v">
						<view class="" style="width: 7.24rpx;height: 36.23rpx; border-radius: 5.43rpx;background-color: #62A1D7;margin-right: 18.11rpx;"></view>
						小程序分享推广
					</view>
					<button class="iconfont icon-zhuanfa" type="default" open-type="share" >
						<!-- <text class="iconfont icon-zhuanfa"></text> -->
					</button>
				</view>
				<view class="flex center-h"  @tap="tomarketting">
					<image src="https://qiniu.chinardr.net/static/poster/tg001.png?t=20220919" mode="aspectFill"></image>
				</view>
			</view>
     <view class="marketting">
      	<view class="list-title flex between">
      		<view class="flex center-v">
      			<view class="" style="width: 7.24rpx;height: 36.23rpx; border-radius: 5.43rpx;background-color: #62A1D7;margin-right: 18.11rpx;"></view>
      			小程序海报推广
      		</view>
      	</view>
      	<view class="flex center-h"  @tap="toposter">
      		<image src="https://qiniu.chinardr.net/static/poster/tg002.jpg?t=20220919" mode="aspectFill"></image>
      	</view>
      </view>
    <view class="marketting">
       	<view class="list-title flex between">
       		<view class="flex center-v">
       			<view class="" style="width: 7.24rpx;height: 36.23rpx; border-radius: 5.43rpx;background-color: #62A1D7;margin-right: 18.11rpx;"></view>
       			职前培训
       		</view>
       	</view>
       	<view class="flex center-h"  @tap="toCurriculum">
       		<image src="https://qiniu.chinardr.net/photoalbum_63004e806e37904cf6c3514f_202212281504210.jpg" mode="aspectFill"></image>
       	</view>
       </view>

			<view class="" v-if="activity.length" style="margin-top: 36.23rpx;background-color: #FFFFFF; border-radius: 9.05rpx;">
				<view class="list-title flex center-v" style="padding-left: 23.55rpx;padding-top: 16.23rpx;">
					<view class="" style="width: 7.24rpx;height: 36.23rpx; border-radius: 5.43rpx;background-color: #62A1D7;margin-right: 18.11rpx;"></view>
					活动推广
				</view>
				<view class="activity-box" v-for="(item,index) in activity" @tap.stop="toactivity(item)">
					<view class="activity-title flex between center-v">
						<view class="title text-ellipsis">
							{{item.theme}}
						</view>
                        <!-- <button class="iconfont icon-zhuanfa" type="default" :data-item='item' open-type="share" @tap.stop v-if="!item.isDirectJump"> -->



						<!-- <button class="iconfont icon-zhuanfa" type="default" :data-item='item' @tap.stop="doShowShareBox(item)"> -->
              <!-- <button class="iconfont icon-zhuanfa" type="default" :data-item='item' @tap.stop="doShowShareBox(item)" v-if="!item.isDirectJump"> -->

<!--            <button class="iconfont icon-zhuanfa" type="default" :data-item='item' @tap.stop="doShowShareBox(item)" v-if="!item.isDirectJump"> -->
                          <button class="iconfont icon-zhuanfa" type="default" :data-item='item' @tap.stop="doShowShareBox(item)">

						</button>
					</view>
					<view class="activity-detail">
						<view class="detail flex between">
							<view class="location flex">
								<text class="weizhi rdr rdrweizhi" style="display: block;"></text>
								{{item.address}}
							</view>
							<view class="date flex">
								<text class="weizhi iconfont icon-shichang"></text>
								{{item.startDate | formatTime('YYYY年MM月DD日 HH:mm')}}-
								{{item.endDate | formatTime('YYYY年MM月DD日 HH:mm')}}
							</view>
						</view>
						<view class="desc flex">
							<view class="text">
								{{item.desc}}
							</view>
						</view>
					</view>
				</view>
			</view>

     <view class="dialog" v-if="isShareShow">
        <view class="mask"></view>
        <view class="bottom-box">
          <view class="bottom-box-title">分享到</view>
          <view class="flex center bottom-share-box">
            <view class="saveBtn" @tap.stop='postFriendCircle()'>
              <view class="menuIcon flex center">
                <image mode="aspectFit" src="/static/tabbar/kanban.svg" role="img"></image>
              </view>
              校友圈
            </view>
            <view class="shareBtn" >
              <button open-type="share" class="iconfont" :data-item="currentItem" @tap.stop type="default">
              <view class="menuIcon flex center">

                <uni-icons type="weixin" size="100rpx" color="rgb(7,193,96)" style="display: block;"></uni-icons>

              </view>
              </button>
              分享给朋友
            </view>
          </view>
          <view class="cancelBtn" @tap.stop='isShareShow=false'>
            取消
          </view>
        </view>
      </view>


		</view>
	</view>
</template>

<script>
	import {get_activity,shareToFriendCircle} from '../api/common/index.js'
	import {
		mapState
	} from 'vuex';
	export default {
		data() {
			return {
				activity:[] ,// 接收活动列表数据
				currentPage: 1, // 列表当前页
				pageSize: 10, // 分页数据量
        isShareShow:false,
        currentItem:{},
        upUser:'',//推广人id
			};
		},
		onLoad(options) {
			this.getActivityList()
      uni.hideShareMenu()
      this.upUser = uni.getStorageSync('userid')
		},

		onShareAppMessage(res) {
      let path,imageUrl,theme,title;
      let item = res.target.dataset.item
      console.log('item',item);
      if(item?._id) {
        path = this.makeSharePath({
         jumpUrl:`/util_pages/${item.isFromNew?'activity-detail':'marketing'}?actId=${item._id}&ID=${this.upUser}`,
         upchannel:"weixin_share" ,
		 });
        imageUrl = item.bannerPicPath+'?imageView2/1/w/235/h/235' || 'http://qiniu.chinardr.net/center-top_2.jpg'
        title = item.title || item.theme || '公益招聘平台'
      }else {
        path = this.makeSharePath({
          jumpUrl:`/tabBar/home/index`,
          upchannel:"weixin_share" ,
        });
        imageUrl = 'https://qiniu.chinardr.net/60347c5ad754736721e4c691_202203241049242.png'
        title = '公益招聘平台'
      }
			let upid = uni.getStorageSync('userid');
			return {
				title,
				path,
				imageUrl,
				type: 1,
			}
		},
		methods:{
			// 点击对应活动前往活动页
			toactivity(item) {
        //测试
        item = item.$orig||item;

				this.$store.commit("common/setAct",item);


				let inApplet = item.link&&item.link.indexOf('http') >= 0 ? false : true
				if(item.isDirectJump) {
					if(inApplet) {
						uni.navigateTo({
							url:item.link
						})
					}else {
						// let activityUrl = item.link.indexOf("?") >= 0 ? item.link.split('?')[0] : item.url;
						// let actId = item.link.indexOf("=") >= 0 ? (item.link.split('='))[1] : 0;
						uni.navigateTo({
							url:`../me-pages/about?actId=${item._id}`
						})
					}
					return
				}
				uni.navigateTo({
          //如果是 新活动走新地址
					url: `${item.isFromNew?'activity-detail':'marketing'}?actId=${item._id}`
				})
			},

      doBack(){
          uni.switchTab({
          	url: `/tabBar/me/index`
          })

      },
			tomarketting() {
				uni.navigateTo({
					url: 'marketing'
				})
			},
      toposter() {
				uni.navigateTo({
					url: '/util_pages/appPoster'
				})
			},
      toCurriculum(){
        uni.navigateTo({
        	url: '/util_pages/curriculum-page'
        })
      },
			// 获取活动数据
			getActivityList() {
				uni.showLoading({
					mask:true,
					title:'加载中'
				})
				let {
					currentPage,
					pageSize
					} = this
				let params =  {
					currentPage,
					pageSize
				}
				return get_activity(params).then(res => {
					this.activity.push(...res.data)
					this.currentPage+=1
				}).finally(() => {
				 //console.log("list: ", this.activity)
					// this.loading = "noMore";
					uni.hideLoading()
				});
			},
      doShowShareBox(item){
        console.log('item',item);
        this.currentItem = item
        this.isShareShow = true;
      },
      postFriendCircle(){
        if (this.currentItem.isDirectJump) {
          shareToFriendCircle({
            content:this.currentItem.theme,
            images:this.currentItem.bannerPicPath,
            activityId:this.currentItem._id,
            msgType:2,
            extData:{activitySignUpLink:'https://baidu.com', activityDate:"2022-11-13 12:00:00", activityPromotionPage:"推广页" , activityAddress:"地址",link:this.currentItem.link}
            }).then(res=>{
              this.isShareShow = false;
                this.toast('已分享！');
            })
        } else{
          shareToFriendCircle({
            content:this.currentItem.theme,
            images:this.currentItem.bannerPicPath,
            activityId:this.currentItem._id,
            msgType:2,
            extData:{activitySignUpLink:'https://baidu.com', activityDate:"2022-11-13 12:00:00", activityPromotionPage:"推广页" , activityAddress:"地址"}
            }).then(res=>{
              this.isShareShow = false;
                this.toast('已分享！');
            })
        }
        // shareToFriendCircle({
        //   content:this.currentItem.theme,
        //   images:this.currentItem.bannerPicPath,
        //   activityId:this.currentItem._id,
        //   msgType:2,
        //   extData:{activitySignUpLink:'https://baidu.com', activityDate:"2022-11-13 12:00:00", activityPromotionPage:"推广页" , activityAddress:"地址"}
        //   }).then(res=>{
        //     this.isShareShow = false;
        //       this.toast('已分享！');
        //   })
      }
		},
		onReachBottom (){
			this.getActivityList()
		}

	}
</script>

<style lang="scss">
.active{
	min-height: 100vh;
	background: #f1f1f1;
	.content {
		margin: 47.1rpx 30.79rpx 0;
		padding-bottom: 36.23rpx;
		.activity-box {
			margin-top: 18.11rpx;
			background-color: #FFFFFF;
			border-radius: 14.49rpx;
			width: 688.4rpx;
			min-height: 300.88rpx;
			border-bottom: 1px solid #ececec;
			.activity-title {
				padding-top: 25.36rpx;
				padding-right: 23.55rpx;
				.title {
					width: 380.5rpx;
					height: 52.53rpx;
					padding: 0 36.23rpx;
					text-align: center;
					line-height: 52.53rpx;
					background-color: #D99B32;
					border-bottom-right-radius: 28.11rpx;
					border-top-right-radius: 28.11rpx;
					font-size: 17px;
					color: #FFFFFF;
					&.notsign {
						background-color: #9B9B9B;
					}
				}
        button {
        	margin: 0;
        	padding: 0;
        	line-height: 100%;
        	background-color: rgba(0,0,0,0);
        }
        button::after{
        	 border:none;
        }
				.sign {
					width: 110.5rpx;
					height: 43.47rpx;
					background-color: #D99B32;
					color: #FFFFFF;
					font-size: 12px;
					border-radius: 27.17rpx;
					margin-right: 14.49rpx;
					&.notsigned {
						background-color: #9B9B9B;
					}
				}
			}
			.activity-detail {
				padding: 3.62rpx 23.55rpx 32.6rpx 23.55rpx;
				.detail {
					// border-bottom: 1px solid #ececec;
					padding-bottom: 18.11rpx;
					margin-top: 16.3rpx;
					.hot,.date,.location,.num {
						color: #9B9B9B;
						font-size: 12px;
						line-height: 27.17rpx;
						.weizhi {
							font-size: 12px;
							margin-right: 5.43rpx;
							line-height: 27.17rpx;
						}
					}
				}
				.desc {
					// margin-top: 28.98rpx;
					.text {
						// width: 445.65rpx;
						min-height: 108.69rpx;
						font-size: 12px;
						color: #5A5A5A;
					}
				}
			}
		}
		.marketting {
			padding: 23.55rpx 23.55rpx 80.55rpx;
			margin-top: 18.11rpx;
			background-color: #FFFFFF;
			border-radius: 14.49rpx;
			min-height: 300.88rpx;
			border-bottom: 1px solid #ececec;
			.list-title {
				height: 31.62rpx;
			}
			button {
				margin: 0;
				padding: 0;
				line-height: 100%;
				background-color: rgba(0,0,0,0);
			}
			button::after{
				 border:none;
			}
			image {
				margin-top: 36.23rpx;
				width: 98%;
				border-radius: 9.05rpx;
				height: 380rpx;
			}
		}
	}
}
.dialog{
  position: fixed;
  top: 0;
  padding-top:64px;
  left: 0;
  z-index: 11;
  width: 100%;
  height: calc(100% - 64px);
  display: flex;
  flex-direction: column;
  .mask{
    position: absolute;
    left: 0;
    top: 0;
    background:rgba(0,0,0,0.6);
    width: 100%;
    height: 100%;
  }

}

.bottom-box {
    position: absolute;
    z-index: 12;
    width: 100%;
    left: 0;
    bottom: 0;
    font-size: 32rpx;
    height: 450rpx;

    border-radius: 20rpx 20rpx 0 0;
    background-color: #fff;
    .bottom-box-title{
      padding-top: 20rpx;
      text-align: center;
    }
    .bottom-share-box{
      height: 280rpx;
    }
    .shareBtn,.saveBtn {
      flex:1;
      text-align: center;
      color:#333;
      font-size: 24rpx;
      button{
        background:none;
        &::after{border:0px;}
      }
      .menuIcon {
        width: 136rpx;
        height: 136rpx;
        margin: auto;
        background-color: #f0f0f0;
        margin-bottom: 14.49rpx;
        border-radius: 50%;
        image{
          width: 60%;
        }
      }
    }

    .cancelBtn{
      color: #333;
      font-size: 32rpx;
      height:80rpx;
      margin: 0 40rpx;
      text-align: center;
      line-height: 80rpx;
      background-color: #f0f0f0;
      border-radius: 40rpx;
    }
}
</style>
