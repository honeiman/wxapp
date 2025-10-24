 /*
  * @Description: 小程序推广海报生成
  * @Version: 1.0.0
  */
<template>
	<view class="app-poster">
    <uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" :leftText="'小程序推广海报生成'"
    	@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true" />
      <view class="body">
              <view class="item item3">
                <view class="detail-title">Step 1:获取您的专属小程序推广码</view>
                <view class="form-con">
                  <view class="flex card">
                    <view class="info flex center-v">
                        <view class="wxacode-img-btn" @tap="getWxaCodeImage" v-if="!wxaCodeImageUrl">
                           <view class="iconfont icon-xiazai"></view>
                        </view>
                        <view class="wxacode-img-box" v-if="wxaCodeImageUrl">
                           <image :src="wxaCodeImageUrl" mode="aspectFit" @tap.stop="previewImage(wxaCodeImageUrl)"></image>
                        </view>
                    </view>
                  </view>
                </view>
              </view>
              <view class="item item2">
                <view class="detail-title">Step 2:选择生成海报的底部模板</view>
                <view class="form-con">
                  <view class="flex card">
                    <view class="info flex center-v">
                      <view class="tpl-img-item" v-for="(item, idx) in tplImageList" :key="idx"  @tap="selectTpl(item, idx)">
                        <image :src="item" mode="widthFix"></image>
                        <view :class="[tplSelectedIndex == idx ? 'active' : '', 'iconfont icon-xuanzhong']"></view>
                      </view>
                    </view>
                  </view>
                </view>
              </view>

              <view class="item item1">
              	<view class="detail-title">Step 3:上传制作海报的图片素材</view>
              	<view class="form-con">
              		<view class="flex card">
              			<view class="info flex center-v"  @tap="chooseImage">
                        <view class="upload-btn" v-if="!posterImageUrl">
                           <uni-icons custom-prefix="custom-icon" type="plusempty" color="#fff" size="30"></uni-icons>
                        </view>
                        <view style="position: relative; width: 700rpx;">
                      	<image v-if="posterImageUrl" :src="posterImageUrl" mode="widthFix" style="display:block; width: 700rpx;"></image>
                      	<image v-if="tplImageUrl" :src="tplImageUrl" mode="widthFix" style="display:block;width: 700rpx;" @tap.stop="chooseTplImage"></image>
                        <image v-if="wxaCodeImageUrl" :src="wxaCodeImageUrl" mode="widthFix" style="display:block; width: 150rpx; position: absolute; right: 50rpx; bottom: 40rpx;" @tap.stop="chooseTplImage"></image>
                        </view>
              			</view>
              		</view>
              	</view>
              </view>

              <canvas id="myCanvas" type="2d" :style="{width: cvsWidth + 'px', height: cvsHeight + 'px', margin: 'auto', 'margin-bottom': '36.23rpx', position: 'fixed', right: '-8000px'}"/>
              <view class="bottom-box flex center">
                <view class="saveBtn" @tap='savePoster'>
                  <view class="menuIcon flex center">
                    <uni-icons type="download" color="#000" size="36.23rpx" style="display: block;"></uni-icons>
                  </view>
                  保存到相册
                </view>
                <view class="shareBtn" @tap="sharePoster">
                  <view class="menuIcon flex center">
                    <uni-icons type="redo-filled" size="36.23rpx" color="rgb(7,193,96)" style="display: block;"></uni-icons>
                  </view>
                  分享给朋友
                </view>
              </view>
      </view>
	</view>
</template>

<script>
	import { mapState } from "vuex";
  import {applet_wxAuth_getWxaCodeByLongLink} from "@/api/user/index"
	export default {
		data() {
			return {
        posterImageUrl:"",
        wxaCodeImageUrl:"",
        tplImageUrl:"",
        tplSelectedIndex:-1,
        tplImageList:[
         "https://qiniu.chinardr.net/static/poster/apphbtpl1.png",
         "https://qiniu.chinardr.net/static/poster/apphbtpl2.png",
         "https://qiniu.chinardr.net/static/poster/apphbtpl3.png",
         "https://qiniu.chinardr.net/static/poster/apphbtpl4.png",
         "https://qiniu.chinardr.net/static/poster/apphbtpl5.png",
         "https://qiniu.chinardr.net/static/poster/apphbtpl6.png",
        ],
        cvsWidth: 350,
        cvsHeight: 350,
        tempPosterImage: ""
      };
		},
		computed: {

		},
    onLoad(){
      this.tplSelectedIndex = 0;
      this.tplImageUrl = this.tplImageList[this.tplSelectedIndex];
      this.getWxaCodeImage();
    },
		onShow(){

		},
		methods: {
    //选择海报素材
		chooseImage() {
        if (!this.wxaCodeImageUrl) {
          this.toast('请先获取专属推广菊花码');
          return;
        }
        if (!this.tplImageUrl) {
         this.toast('请先选择海报的底部模板');
         return;
        }
				uni.chooseImage({
					count: 1,
					sourceType: ['album'],
					success:(res) => {
            let {
              path,
              size,
              name
            } = res.tempFiles[0];
            //20m大了
            if (size > 1024 * 1024 * 20) {
              this.toast('文件过大，请重新选择')
              return
            }
            this.posterImageUrl = path;
            //获取图片宽度高度
            wx.getImageInfo({
              src: this.posterImageUrl,
              success:(res) => {
                //素材等比缩放+模板高度(350等比)
                this.cvsHeight = (res.height * 350 / res.width) + 116;
              },
              fail: (e) => {
              }
            })
					}
				})
			},
      //模板选择
      selectTpl(item, idx){
        this.tplSelectedIndex = idx;
        this.tplImageUrl = item;
      },
      chooseTplImage(){
        this.tplSelectedIndex++;
        if(this.tplSelectedIndex == this.tplImageList.length){
          this.tplSelectedIndex = 0;
        }
        this.tplImageUrl = this.tplImageList[this.tplSelectedIndex];
      },
      //菊花码获取
      getWxaCodeImage(){
        let upid = uni.getStorageSync('userid');
        let longLink = `/tabBar/home/index?upid=${upid}&upchannel=weixin_timeline`
        applet_wxAuth_getWxaCodeByLongLink({longLink}).then(result => {
          this.wxaCodeImageUrl = result.wxaCodeUrl;
        });
      },
      //长按保存二维码
      saveWxaCodeImage(e){
        let url = this.wxaCodeImageUrl;
        //用户需要授权
        wx.getSetting({
         success: (res) => {
          if (!res.authSetting['scope.writePhotosAlbum']) {
           wx.authorize({
            scope: 'scope.writePhotosAlbum',
            success:()=> {
             // 同意授权
             this.saveImageToPhotosAlbum(url);
            },
            fail: (res) =>{
             console.log(res);
            }
           })
          }else{
           // 已经授权了
           this.saveImageToPhotosAlbum(url);
          }
         },
         fail: (res) =>{
          console.log(res);
         }
        })
       },
       //保存到相册
       saveImageToPhotosAlbum(url){
         uni.getImageInfo({
          src: url,
          success:(res)=> {
           let path = res.path;
           uni.saveImageToPhotosAlbum({
            filePath:path,
            success:(res)=> {
             console.log(res);
            },
            fail:(res)=>{
             console.log(res);
            }
           })
          },
          fail:(res)=> {
           console.log(res);
          }
         })
        },
        //预览图片
        previewImage(url){
          uni.previewImage({
            urls: [url],
          })
        },
        //加载图片
        imgLoad(image) {
          return new Promise((resolve,reject) => {
            image.onload = ()=> {
              resolve()
            }
          })
          .catch(err => {
            console.log(err);
          })
        },
        //生成海报
        async drawPoster(){
          const query = await new Promise((resolve,reject) => {
            wx.createSelectorQuery()
              .select('#myCanvas') // 在 WXML 中填入的 id
              .fields({
                node: true,
                size: true
              })
              .exec(res => {
                resolve(res)
              })
          });
          let canvas = query[0].node;
          const ctx = canvas.getContext('2d');
          const dpr = wx.getSystemInfoSync().pixelRatio;
          canvas.width = query[0].width * dpr;
          canvas.height = query[0].height * dpr;
          ctx.scale(dpr,dpr);
          ctx.clearRect(0,0,canvas.width,canvas.height);

          // 绘制背景图
          const image1 = canvas.createImage();
          image1.src = this.posterImageUrl;
          await this.imgLoad(image1);
          ctx.drawImage(image1,0, 0, query[0].width, query[0].height - 116);
          ctx.save();

          // 绘制模板
          const image2 = canvas.createImage();
          image2.src = this.tplImageUrl;
          await this.imgLoad(image2);
           //模板缩放350*116
          ctx.drawImage(image2,0, query[0].height -116, 350, 116);
          ctx.save();



          // 绘制菊花码
          const image3 = canvas.createImage();
          image3.src = this.wxaCodeImageUrl;
          await this.imgLoad(image3);
          //菊花码缩放75*75
          ctx.drawImage(image3, query[0].width - 75- 25, query[0].height - 20 - 75, 75, 75);
          ctx.save();

          return wx.canvasToTempFilePath({
            canvas: canvas,
          });

        },
        // 保存海报
        savePoster() {
          uni.showLoading({
            title:'生成中...'
          })
          this.drawPoster().then(res => {
            this.tempPosterImage = res.tempFilePath
            uni.saveImageToPhotosAlbum({
              filePath:res.tempFilePath,
              success: () => {
                uni.showModal({
                  content:'保存成功',
                  showCancel:false
                })
              }
            })
          })
          .finally(() => {
            uni.hideLoading()
          })
        },
        // 分享海报
        sharePoster() {
          uni.showLoading({
            title:'生成中...'
          })
          this.drawPoster()
          .then(res => {
           
            this.tempPosterImage = res.tempFilePath
            wx.showShareImageMenu({
              path: res.tempFilePath
            })
          })
          .catch(err => {
            console.log(err);
          })
          .finally(() => {
            uni.hideLoading()
          })
        },
		}
	}
</script>

<style lang="scss">
	.app-poster {
		min-height: 100vh;
		background: #1b2330;
		padding-bottom: 150rpx;
    .body {
    	.item {
        padding: 0 25rpx;
        margin-top: 35rpx;
    		margin-bottom: 35rpx;

    		.detail-title {
    			font-size: 16px;
    			font-weight: 600;
    			color: #5a5a5a;
    		}

    		.form-con {
    			width: 700rpx;
    			height: auto;
    			box-sizing: border-box;
    			padding: 0;
          margin: 50rpx 0;
    			.card {
    				padding:0;
    			}
    			.info {
    				width: 100%;
            flex-wrap: wrap;
            justify-content: center;
    				.upload-btn {
              padding: 200rpx 150rpx;
    				}
            .tpl-img-item{
             display: flex;
             flex-direction: column;
             justify-content: center;
             align-items: center;
             padding:10rpx;
             image{
              width: 320rpx;
              height: 100rpx;
             }
             .iconfont{
               display: flex;
               justify-content: center;
               align-items: center;
               font-size: 36px;
               color: #666;
               width: 64rpx;
               height: 64rpx;
               padding: 20rpx;
               border-radius: 50%;
             }
             .iconfont.active{
              //color: #00425f;
              color: #fff;
             }
            }

            .wxacode-img-box{
              image{
               width: 320rpx;
               height: 320rpx;
               display: block;
              }
            }

            .wxacode-img-btn{
              height: 320rpx;
              display: flex;
              flex-direction: column;
              justify-content: center;
              .iconfont{
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 24px;
                color: #fff;
                width: 40rpx;
                height: 40rpx;
                padding: 20rpx;
                border-radius: 50%;
                 //color: #00425f;
                background: #666;
              }
            }
    			}
    		}
    	}


      .bottom-box {
          position: fixed;
          bottom: 0;
          width: 100%;
          height: 158.69rpx;
          background-color: rgb(55,58,77);
          .shareBtn,.saveBtn {
            flex:1;
            text-align: center;
            color: #FFF;
            font-size: 25.36rpx;
            .menuIcon {
              width: 75.15rpx;
              height: 75.15rpx;
              margin: auto;
              margin-bottom: 14.49rpx;
              background-color: #FFF;
              border-radius: 14.49rpx;
            }
          }
      }


    }
  }

</style>
