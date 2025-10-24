/*
* @Description: 留言板发布
* @Version: 1.0.0
* LYW
*/
<template>
  <view class="publishPost">
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" leftText="发布帖子" @clickLeft="back()"
      color="#ffffff" :border="false" :status-bar="true" />
    <view class="body">
      <view class="postTitle">
        <input type="text" v-model="post.title" placeholder="帖子主题">
      </view>
      <view class="publish-form">
        <textarea name="" id="" v-model="post.desc" maxlength="5000" cols="30" rows="10" auto-height placeholder="分享你此刻的想法..."></textarea>
        <!-- 链接显示区域 -->
        <view class="linkView" v-show="linkUrl.url.length">
          <uni-link :href="linkUrl.url" :text="linkUrl.linkText || linkUrl.url" color="#034462"></uni-link>
        </view>
        <!-- 文档显示区域 -->
        <view class="docView flex">
          <view class="doc flex center-v" v-for="(item,index) in linkDoc" :key='index'>
            <i class="iconfont icon-wendangwenjian" style="color: #034462; font-size: 40px;"></i>
            <view class="docName text-ellipsis">{{item.key}}</view>
            <uni-icons type="trash" size="25" class="docDelIcon" @click="delDoc(index)"></uni-icons>
          </view>
        </view>
        <!-- 图片区域 -->
        <view class="uploadImgBox">
        	<view class="smallImgBox">
        		<block v-for="(item,idx) in pic_arr" :key="idx">
        			<view class="logoinfo">
        				<image class='logoinfo' mode="aspectFill" :src="item" @tap="previewImg(idx)"
        					@longpress="delImg(idx)" name="headimage"></image>
        				<i class='del iconfont icon-qingchu' @tap="delImg(idx)"></i>
        			</view>
        		</block>
        		<image @tap='choosePic' class='moreImg' src="https://qiniu.chinardr.net/zengjiatupian.png"
        		v-if="ablePicNum"></image>
        	</view>
        </view>
      </view>
      <view class="typePicker">
        <picker @change="bindPickerChange" :value="index" :range="typeArray" range-key="desc">
          <view class="flex between">
            <view :class="[inputType ? 'postType':'', 'pickerholder']">帖子类型</view>
            <view :class="[inputType ? 'postType':'', 'pickerholder']">{{typeArray[inputType].desc || '请选择帖子类型>'}}</view>
          </view>
        </picker>
      </view>
      <view class="otherTool flex between">
        <!-- <view class="tool emoji">
          <i class="iconfont icon-tianjiabiaoqing"></i>
        </view> -->
        <view class="tool picture" @tap="choosePic">
          <i class="iconfont icon-tupian"></i>
        </view>
        <view class="tool link" @tap="controlPop(1)">
          <i class="iconfont icon-lianjie"></i>
        </view>
        <view class="tool doc" @tap="chooseDoc">
          <i class="iconfont icon-wendang"></i>
        </view>
      </view>
      <view class="submit">
        <bg-view>
          <button type="default" :disabled="subDisable" class="subBtn" @tap="subPost">发布帖子</button>
        </bg-view>
      </view>
    </view>
    <!-- 添加链接弹窗 -->
    <view class="popCover flex center" v-show="linkPop" @tap.stop="controlPop(0)">
      <view class="popView">
        <view class="inputBox" @tap.stop>
          <uni-title title="插入超链接" type="h3"></uni-title>
          <view class="inputItem flex center-v">
            <input type="text" v-model="linkUrl.url" placeholder="输入链接地址(必选)"/>
          </view>
          <view class="inputItem flex center-v">
            <input type="text"  v-model="linkUrl.linkText" placeholder="输入链接文本(可选)"/>
          </view>
        </view>
        <view class="toolButton flex between">
          <button type="default" @tap.stop="controlPop(0,0)">取消</button>
          <view class="flag"></view>
          <button type="default" @tap.stop="controlPop(0,1)">确定</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  import qiniuUploader from "@/utils/qiniuUploader";
  import {
    applet_bbs_createMessage,
    applet_bbs_createEnterpriseMessage
  } from '@/api/user/index.js'
  import {
  	baseURL
  } from '@/utils/const.js';
  import dayjs from 'dayjs';
  export default {
    data() {
      return {
        // 帖子内容(必选)
        post:{
          title:'',
          desc:''
        },
        // 留言板主人id
        ownerUserId:'',
        // 帖子类型
        typeArray: [{id:1,desc:'留言'}, {id:2,desc:'话题'}, {id:3,desc:'讨论'}, {id:4,desc:'问答'}, {id:5,desc:'爱好'}],
        // 选中的类型index
        inputType: null,
        // 图片列表
        pic_arr: [],
        // 附加链接
        linkUrl:{
          url:'',
          linkText:''
        },
        // 附件文档
        linkDoc:[],
        // 链接弹窗控制
        linkPop:false,
        // 留言板类型 企业/个人
        ownerType:'',
        ownerEnterpriseId:''
      };
    },
    computed: {
      // 添加图片按钮控制
      ablePicNum() {
        return 9 - this.pic_arr.length
      },
      // 提交按钮控制
      subDisable() {
        let {
          post,
          inputType,
          linkDoc,
          linkUrl,
          pic_arr
        } = this
        if(!post.title.length || !post.desc.length || !this.typeArray[inputType]) {
          return true
        }
        if(!linkDoc.length && !linkUrl.url.length && !pic_arr.length) {
          return true
        }
        return false
      }
    },
    onShow() {
      this.initQiniu()
    },
    onLoad(options) {
     //console.log(options);
      if(options.type && options.type == 'enterprise') {
        this.ownerType = options.type
        this.ownerEnterpriseId = options.enterpriseId
      } else {
        this.ownerUserId = options.userid || options.personid
      }
    },
    methods: {
      // 类型选择控制
      bindPickerChange(e) {
       //console.log(e.detail.value);
        this.inputType = e.detail.value
      },
      // 添加图片
      choosePic() {
        if(!this.ablePicNum) return
      	uni.chooseImage({
      		count: this.ablePicNum,
      		// mediaType: this.openType,
      		success: (e) => {
           //console.log(e);
            e.tempFilePaths.map(n => {
              this.pic_arr.push(n)
            })
      			uni.hideLoading()
      		},
      		fail: (err) => {
      			// this.toast('选择失败')
      			console.log(err)
      			// uni.hideLoading()
      		}
      	})
      },
      // 添加文档
      chooseDoc() {
        if(this.linkDoc.length > 5) {
          this.toast('最多上传五个文件！')
          return
        }
        uni.chooseMessageFile({
					count: 1, // 文件总数
					type: 'file', // 文件类型
					extension: ['doc', 'docx', 'pdf','pptx','ppt','xls','xlsx'], // 指定后缀名
					success: (e) => {
						//console.log('选择成功', e, e.tempFiles, e.tempFiles[0].path)
            this.uploadDocument(e.tempFiles[0])
					},
					fail: (e) => {
						// 取消上传
           //console.log(e);
					}
				});
      },
      // 删除文档
      delDoc(id) {
        this.linkDoc.splice(id,1)
      },
      // 上传文档
      uploadDocument(file) {
        let {
          path,
          size,
          name
        } = file
        // 文档不能大于100MB
        if(size > 1024*1024*100) {
          this.toast('文件过大，请重试！')
          return
        }
        uni.showLoading({
          title:'上传中...',
          mask:true
        })
        let userid = uni.getStorageSync('userid')
        let suffix = path.split('.')[1]
        let _uploadFileNameKey = "bbs_" + userid + "_" + dayjs().format('YYYYMMDDHHmmss') + '.'+ suffix;
       //console.log(path);
        qiniuUploader.upload(path,res =>{
         //console.log(res.fileURL);
          this.linkDoc.push({
            fileUrl: res.fileURL,
            key: name
          })
          uni.hideLoading()
        },
        err => {
          uni.hideLoading()
          this.toast('上传失败，请重试！')
          getApp().logTrack.track('error',{errorType:'documentUpload',errorDesc:'对象存储fileURL异常',errorMsg:JSON.stringify(err)});
        },
        {
          key:_uploadFileNameKey
        },
        progress => {
         //console.log(progress);
        },
        cancelTask => {

        })
      },
      //初始化七牛云上传接口
      initQiniu() {
      	qiniuUploader.getQiniuToken(function(uptoken){
      		var options = {
      			//bucket所在区域，这里是华北区。ECN, SCN, NCN, NA, ASG，分别对应七牛云的：华东，华南，华北，北美，新加坡 5 个区域
      			region: 'ECN',
      			domain: 'https://qiniu.chinardr.net',
      			uptoken:uptoken,
      			shouldUseQiniuFileName: false
      		};
      		//将七牛云相关配置初始化进本sdk
      		qiniuUploader.init(options);
      	},baseURL + 'applet/upload/getQiniuUploadToken')
      },

      //前端直传视频到七牛云
      async upload(event){
      	let list = await qiniuUploader.upfile(event, "bbs")
      	//console.log(list)
      	return list
      },
      // 删除已选图片或者视频
      delImg(idx) {
      	this.pic_arr.splice(idx, 1)
      },
      // 控制添加弹窗 type：关闭/打开 confirm：保存/清除
      controlPop(type,confirm) {
        if(type) {
          this.linkPop = true
        }else {
          if(!confirm) {
            // 清除数据
            let obj = this.linkUrl
            obj.url = ''
            obj.linkText = ''
          }else if(confirm && !this.linkUrl.url.length) {
            this.toast('请填入链接!')
            return
          }
          this.linkPop = false
        }
      },
      // 提交帖子
      subPost() {
        let {
          post,
          inputType,
          linkDoc,
          linkUrl,
          pic_arr,
          ownerUserId
        } = this
        // 违禁词校验
        let checkText = post.title+post.desc
        let isPassed = this.sensitiveDetection(checkText)
        if(!isPassed) return
        // 上传图片
        this.upload(this.pic_arr).then((res) => {
        	const picList = []
        	res.map(item => {
        		picList.push(item.imageURL)
        	})
          let params = {
            title: post.title,
            content: post.desc,
            msgType: this.typeArray[inputType].id,
            files: linkDoc,
            images: picList,
            links: linkUrl,
          }
          if(this.ownerType && this.ownerType == 'enterprise') {
            params.ownerEnterpriseId = this.ownerEnterpriseId
            applet_bbs_createEnterpriseMessage(params).then(res => {
             //console.log(res);
              this.$store.state.common.eBbsUpdateFlag = true
              uni.showModal({
                content: '发布成功！',
                showCancel: false,
                success: res => {
                  uni.navigateBack()
                }
              });
            })
            .catch(err => {
             //console.log(err);
            })

          }else {
            params.ownerUserId = this.ownerUserId
            applet_bbs_createMessage(params).then(res => {
             //console.log(res);
              this.$store.state.common.bbsUpdateFlag = {
                isChanged:true,
                bbsOwner:this.ownerUserId,
                type:''
              }
              uni.showModal({
                content: '发布成功！',
                showCancel: false,
                success: res => {
                  uni.navigateBack()
                }
              });
            })
            .catch(err => {
             //console.log(err);
            })
          }
        })
      }
    }
  }
</script>

<style lang="scss">
  .publishPost {
    background-color: #F1F1F1;
    padding-bottom: 271.73rpx;
    .body {
      min-height: 100vh;
      box-sizing: border-box;

      .postTitle,
      .publish-form,
      .typePicker,
      .otherTool {
        width: 100%;
        box-sizing: border-box;
        padding: 20px;
        background-color: #fff;
      }

      .postTitle {
        margin: 10px 0;
      }

      .publish-form {
        textarea {
          width: 100%;
          min-height: 271.73rpx;
          margin-bottom: 36.23rpx;
        }
        .smallImgBox {
        	display: grid;
        	grid-template-columns: repeat(3, 1fr);
        	grid-template-rows: repeat(1, 180rpx);
        	grid-gap: 33rpx 0rpx;

        	.logoinfo {
        		height: 188rpx;
        		width: 188rpx;
        		border-radius: 10rpx;
        		position: relative;

        		.del {
        			color: #CFCFCF;
        			position: absolute;
        			top: -12.05rpx;
        			right: -12.68rpx;
        		}
        	}
        }
        .moreImg {
        	border-radius: 10rpx;
        	height: 188rpx;
        	width: 188rpx;
        }
        .linkView,.docView {
          margin-bottom: 36.23rpx;
        }
        .docView {
          width: 100%;
          flex-direction: column;
          .doc {
            overflow: hidden;
            position: relative;
            margin-bottom: 27.17rpx;
            .docName {
              max-width: 70%;
              margin-left: 27.17rpx;
            }
            .docDelIcon {
              position: absolute;
              right: 0;
            }
          }
        }
      }

      .typePicker {
        margin-top: 10px;

        .pickerholder {
          color: #999999;
          font-size: 14px;

          &.postType {
            color: #000;
          }
        }
      }

      .otherTool {
        margin-top: 10px;
        .tool {
          color: #034462;
          i {
            font-size: 60.28rpx;
          }
        }
      }

      .submit {
        position: fixed;
        width: 100%;
        bottom: 5%;

        .subBtn {
          width: 40%;
          border-radius: 10px;
        }
      }
    }
    .popCover{
      z-index: 1000;
      position: fixed;
      left: 0;
      right: 0;
      top: 0;
      height: 100vh;
      background-color: rgba(136,136,136,0.56);
      .popView {
        width: 70vw;
        box-sizing: border-box;
        background-color: #FFF;
        border-radius: 9.05rpx;
        padding: 27.17rpx 18.11rpx 0;
        .inputBox {
          // margin-bottom: 25.34rpx;
          .inputItem {
            height: 90.57rpx;
            border-bottom: 1px solid #E6E6E6;
          }
        }

        .toolButton {
          button {
            background-color: #FFF;
            margin: 0;
            width: 49%;
          }
          button::after {
            border: none;
          }
          button:last-child {
            color: #034462;
          }
          .flag {
            width: 1px;
            background-color: #E6E6E6;
          }
        }
      }
    }
  }
</style>
