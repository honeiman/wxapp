 /*
  * @Description: 视频举报详情页面
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view class="report-pages">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="举报视频"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="title">请选择视频违规的类型</view>
	    	<view class="violations">
		    	<view class="describe">
		     		<text class="miaosu">描述</text>
		 		    <view>
				    <textarea class="describe-detail" v-model="describe" auto-height placeholder="不得超过200字"  placeholder-class = "placeholderStyle" focus-auto maxlength = "200"/>
			        </view>
		     	</view>
	    	</view>
		     
		    <view class="form-con">
		        <view class="flex card" :loading="loadingUpload">
		          	<view class="label" >违规图片上传(至多上传4张)</view>
		        </view>
		    </view>
		    <view class="uploadImgBox">
		        <view class="smallImgBox">
		            <block v-for="(item,idx) in img_arr" :key="idx">
		                <view class="logoinfo">
		                    <image class='logoinfo' mode="aspectFill" :src="img_arr[idx].path"  @tap="previewImg(idx)"  @longpress="deleteImg(idx)" name="headimage" ></image>
		                </view>
		            </block>
		            <image @tap='chooseAvatar' class='moreImg' src="https://qiniu.chinardr.net/zengjiatupian.png" v-if="img_arr.length < 4"></image>
		        </view>
		    </view>
			<view class="play">
		    <button class="button-tijiao" @tap="submit">提交举报</button>
			</view>
	</view>
</template>

<script>
	import {
		baseURL
	} from '@/utils/const.js';
	import {
		report_video
	} from "@/api/video"
	export default {
		data() {
			return {
				data: {},          //举报类型
				videoId: '',       //视频ID
				describe:'',       //举报描述
				img_arr: [],       //上传的图片
				reportPics : []    //提交的图片
			};
		},
		//接收的数据  
		onLoad({
			videoId,
			data        //接收举报类型
			
		}) {
			this.videoId = videoId		
	        this.data =JSON.parse(data) 
		},
		methods: {			
			  //删除图片 
			  deleteImg(idx) {			   
			    let img_arr = this.img_arr;				
			    uni.showModal({
			      title: '提示',
			      content: '确定要删除此图片吗？',
			      success(res) {
			        if (res.confirm) {
			          // console.log('点击确定了');					 
			          img_arr.splice(idx, 1);
			        } else if (res.cancel) {
			          // console.log('点击取消了');
			          return false;
			        }			      
			      }
			    })
			  },
			
			  //预览图片
			  previewImg(idx) {			 
			    wx.previewImage({
			      current: this.img_arr[idx].path,
			      urls: [this.img_arr[idx].path],
				  
			    })
			  },
			  //提交举报信息
			 submit(){
				const params = {videoId: this.videoId,
				                reportDesc: this.describe,
								reportPics: this.reportPics ,
								reportType:this.data }
			    return report_video(params).then(res =>{					
					//console.log(res.success)													  
				 }).finally(() => {
					 uni.navigateBack({
					 	 delta: 2
					 })	
					 this.toast('举报成功')
				 })
				
			 },
			  
			 //上传图片
			upload(){
				    const token = uni.getStorageSync('token')															
				    const uploadTask = uni.uploadFile({
				        url:`${baseURL}applet/upload/upload`, 
				        filePath: this.img_arr[0].path,						
				        name: 'file',
				        formData: {
				          type:'other'
				        },				
						header: {
								token
							},
				        success: (e) => {
							const {
								fileUrl
							} = JSON.parse(e.data).result;
							this.reportPics = this.reportPics.concat(fileUrl)				        		
				        	},
						fail: (e) => {
								this.toast('上传失败')
							},
				      })
				    
			},	  
			 //	选择图片  
			chooseAvatar() {	
				uni.showLoading({
					title: '请稍后!',
					mask: true
				})
				uni.chooseImage({		
					count:4 - this.img_arr.length ,
					success: (e) => {							
							if(this.img_arr.length > 3){   //上传限制判断
								uni.showToast({
								              title: "最多只能上传4张",
								              icon: 'none'
								           })
								          return;
							} else{
							this.img_arr = this.img_arr.concat(e.tempFiles)
							this.upload()						
						    uni.hideLoading()
						}
					},
					fail: (e) => {
						uni.showToast({
							title: '选择举报图片失败',
							icon: 'none'
						})
						uni.hideLoading()
					}
				});
			},
		},
	}
</script>

<style lang="scss">
	.placeholderStyle{
		font-size: 13px; 
		height: 23.55rpx;
		line-height:23.55rpx;
	}
	.logoinfo {
	  height: 190rpx;
	  width: 190rpx;
	  margin: 10rpx ;
	}
	.play{
		height: 197.11rpx;
	}
	.smallImgBox {
	  display: grid;
	  grid-template-columns: repeat(3,1fr);
	  grid-template-rows: repeat(2,180rpx);
	  grid-gap:20rpx 10rpx;
	  margin-left: 12.46rpx;
	}
	
	.moreImg {
	  border-radius: 10rpx;
	  height: 180rpx;
	  width: 180rpx;
	  margin: 20rpx ;
	}
	
	.button{  
	 height: 90rpx;  
	 width: 270rpx;  
	 font-size: 38rpx;  
	 background-color: rgba(146, 163, 45, 0.288);  
	 font-weight: 600;  
	 color: white;
	 } 
	 button::after {
	  border: none;
	} 
	
     .report-pages {
     	background-color: #f8f8f8;
     	
     }
	 .title{
	     font-size: 32.6rpx;
	 	font-weight: bold;
	     margin: 30.79rpx 0 23.55rpx 30.79rpx;
	 }
	 .violations {		
		 margin: 0 30.79rpx 10rpx 30.79rpx;
		 background-color: #ffffff;		
		 border-radius: 2%;
		 padding-bottom: 10px;
		 .describe{
			 display: flex;
			 margin: 23.55rpx;
			 border-bottom: 3.62rpx solid #ECECEC;
			 padding-top: 36.23rpx;
			 .miaosu {
				 display: block;
				 height: 13px;
				 line-height:16px;
				 margin-left: 26.47rpx;			 
				 font-size: 13px;
				 color: #4a4a4a;  
				 width: 81.52rpx;
				 margin-bottom: 181.15rpx;
			 }
			 .describe-detail {			
				 font-size:13px;
				 width:540.08rpx;				
				 margin-left: 10px;
				 margin-bottom: 181.15rpx;
			 }
		 }
	 }
	 .form-con {
	 	width: 693.84rpx;
	 	height: auto;
	 	box-sizing: border-box;
	 	padding: 36.23rpx 50.72rpx 36.23rpx;
	 	border-radius: 9.05rpx;
	 	background-color: #ffffff;
	 	margin-top: 38.04rpx;
		margin-left: 30.79rpx;
	 
	 	.card {
	 		padding: 15px 0;
	 		border-bottom: 1px solid #ececec;
	 	}
	 
	 	.label {
	 		font-size: 13px;
	 		line-height: 28px;
	 		font-weight: bold;
	 		color: #4a4a4a;
	 	}
		.button-shangchuan {
			height: 54.28rpx;
			width: 181.15rpx;
			font-size: 12px;
			
		}
		}
	.button-tijiao {
		margin-top: 257.56rpx;
		height: 96.46rpx;
		width: 317.02rpx;
		border-radius: 54.34rpx;
		background:transpent;
		background-color: #034462;
		color: #FFFFFF;
	}	
</style>
