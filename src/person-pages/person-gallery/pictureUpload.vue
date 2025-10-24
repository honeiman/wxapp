  /*
   * @Description: 相册上传页面
   * @Version: 1.0.0
   * LYW
   */
  <template>
	<view class="upload-page">
		<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="arrowleft" leftText="上传照片"
			@clickLeft="back()" color="#ffffff" :border="false" :status-bar="true"/>
		<view class="upload-form">
			<view class="form-con">
				<view class="flex card between">
					<view class="label">
            选择图片
            <text class="Required">*</text>
          </view>
          <view class="select-desc">
            最多可以上传9张
          </view>
				</view>
        <view class="uploadImgBox" style="margin-top: 27.17rpx;">
        	<view class="smallImgBox">
        		<block v-for="(item,idx) in imageArr" :key="idx">
        			<view class="logoinfo">
        				<image class='logoinfo' mode="aspectFill" :src="item" @tap="previewImg(idx)"
        					@longpress="deleteImg(idx)" name="headimage"></image>
        				<i class='del iconfont icon-qingchu' @tap="deleteImg(idx)"></i>
        			</view>
        		</block>
        		<image @tap='chooseMedia' class='moreImg' v-if="imageArr.length<9" src="https://qiniu.chinardr.net/zengjiatupian.png"></image>
        	</view>
        </view>
			</view>
      <view class="form-con">
        <view class="card">
        	<view class="flex center-v">
        		<view class="label flex center-v">
        			<view>
        				<view>描</view>
        				<view>述</view>
        			</view>
        			<text class="Required">*</text>
        		</view>
        		<view class="info">
        			<textarea maxlength="100" v-model="desc" placeholder="写一段精彩的描述吧,100字内" auto-height>
        			</textarea>
        		</view>
        	</view>
        </view>
        <view class="flex card between" @tap="handlePermSetShow(true)">
        	<view class="label">
        		<text class="videoType"> {{'相册权限'}} </text>
        	</view>
          <text class="permName">{{currentPerm.name}}</text>
          <uni-icons type="arrowright" color="#9b9b9b" size="18"></uni-icons>
        </view>
        <view class="city flex center-v">
        	<i class="rdr rdrweizhi"></i> {{location.city || ''}}
        </view>
        <view class="submit-box">
        	<bg-view>
        		<button @tap="submit" type="default">{{upModel == 'edit' ? '保存编辑':'确认上传'}}</button>
        	</bg-view>
        </view>
      </view>
     <!-- <view class="tips">
        选择的图片将自动生成轮相册播视频并同步至“个人主页-我的视频”。
        其他用户可以在您的主页点击下载以图片形式保存您发布的相册。
      </view> -->
      <view class="tips">
        tips：后续可在“我的-个人相册”查看已上传的图片，长按呼出菜单进行管理
      </view>
		</view>
    <privacy-set :privacy="showPrivacy" @handlePermSetShow="handlePermSetShow" :blackList="noPermUserNameList"
      @setPerm="handleSelectPrivacy" :permTypeNum="current" objType="picture"/>
	</view>
</template>

<script>
	import {
		mapState
	} from "vuex";
	import {
		baseURL
	} from '@/utils/const.js';
  import {
    applet_qqMap_getMapGeocoder
  } from "@/api/common";
  import {
    person_createAlbum,
    person_editAlbum
  } from '@/api/person/index.js'
	import wxauth from '@/utils/wxauth.js'
	import qiniuUploader from "@/utils/qiniuUploader";
	import dayjs from 'dayjs';

	export default {
		data() {
			return {
        // 图片列表
        imageArr:[],
        // 描述
        desc:'',
        // 上传模式
        upModel:'upload',
        // 编辑模式下图片列表
        editImg:[],
        // 位置信息
        location: uni.getStorageSync('location') || '',
        showPrivacy: false,
        current: 0,
        noPermUserNameList:[],
        currentPerm:''
			};
		},
    computed:{
      ...mapState({
        albumDetail: state =>state.common.albumDetail,
      })
    },
    onLoad(e) {
      this.initQiniu()
      if(e.type) {
        // let acceptItem = JSON.parse(decodeURIComponent(e.item))
        this.editImg.push(...this.albumDetail.albumUrl)
        this.imageArr.push(...this.albumDetail.albumUrl)
        this.desc = this.albumDetail.albumDesc
        this.upModel = e.type
        this.current = this.albumDetail.permSet
        this.noPermUserNameList = this.albumDetail.blackList
      }
      this.getLocation()
    },
    methods:{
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
      	let list = await qiniuUploader.upfile(event,'photoalbum')
      	return list
      },
      // 选择目标文件
      chooseMedia() {
      	uni.chooseImage({
      	  count:9-this.imageArr.length,
          success: (e) => {
           //console.log(e.tempFilePaths)
            this.imageArr.push(...e.tempFilePaths)
          }
      	})
      },
      // 删除已选图片或者视频
      deleteImg(idx, type) {
        // 编辑模式下先剔除已上传列表，再删除本地展示图片
        if(this.upModel == 'edit') {
          this.editImg.map((item,index) => {
            if(item == this.imageArr[idx]) {
              this.editImg.splice(index,1)
            }
          })
          this.imageArr.splice(idx, 1)
        }else {
          this.imageArr.splice(idx, 1)
        }
      },
      // 图片预览
      previewImg(id) {
        uni.previewImage({
          urls:this.imageArr,
          current:id
        })
      },
      // 控制隐私设置弹窗显示
      handlePermSetShow(status) {
        this.showPrivacy = status
      },
      handleSelectPrivacy(e) {
        this.currentPerm = e.currentPerm
        this.noPermUserNameList = e.blackList
        this.current = e.currentPerm.value
       //console.log(e);
      },
      // // 选择隐私设置的类别
      // privacyChange(e) {
      // 	// console.log(e.detail.value)
      //   this.current = e.detail.value;
      //   this.currentPerm = this.permTypeList[this.current]
      //   this.toPrivacy(0)
      // },
      // 获取定位
      getLocation(call) {
      	if (this.location) {
      		return false
      	}
      	uni.getLocation({
      		success: (result) => {
      			const {
      				latitude,
      				longitude
      			} = result
            //坐标反解析
            applet_qqMap_getMapGeocoder({lat:latitude,lng:longitude})
            .then(res => {
              this.location = res.geoInfo
              uni.setStorageSync('location', res.geoInfo)
            },
            err => {
             //console.log(err);
              this.toast('拒绝授权获取位置信息可能导致无法发布视频')
              this.auth = false
            })
      		},
      		fail: err => {
      			// 开启自定义授权
      			this.auth = false
      			this.toast('请检查小程序位置信息授权')
      		}
      	})
      },
      // 提交上传
      async submit() {
        // 检查参数合法性
        if(!this.imageArr.length || !this.desc.length) {
          this.toast('请完整填写！')
          return
        }
        // 敏感信息检测
        let textCheck = await this.sensitiveDetection(this.desc)
        if (!textCheck) {
          return
        }
        // 如果是编辑模式先剔除已上传的图片
        let upList
        if(this.upModel == 'edit') {
          upList = this.imageArr.filter((item,index) => {
            if(item.indexOf('qiniu') === -1) {
              return item
            }
          })
        }else {
          upList = this.imageArr
        }
        this.upload(upList).then(res => {
          let remoteUrlList = res.map(item => {
            return item.fileURL
          })
          let params = {}
          // 移动端编辑时会超出字符限制问题
          if(this.desc.length > 100) {
            this.desc = this.desc.substr(0,100)
          }
          if(this.upModel == 'edit') {
            let imgArr = this.editImg.concat(remoteUrlList)
            params = {
              photoAlbumId: this.albumDetail._id,
              albumDesc: this.desc,
              albumCover: this.editImg[0],
              albumUrl: imgArr,
              location: this.location.city||'',
              permSet: this.currentPerm.value || 0,
              blackList: this.noPermUserNameList
            }
            return person_editAlbum(params).then(res => {
              if(res) {
                this.toast('编辑成功')
                const eventChannel = this.getOpenerEventChannel()
                eventChannel.emit('postRefresh',{
                  data:res,
                });
                uni.navigateBack({
                	delta: 1
                });
              }
            })
          }else {
            params = {
              albumUrl: remoteUrlList,
              albumDesc: this.desc,
              albumCover: remoteUrlList[0],
              location: this.location.city||'',
              permSet: this.currentPerm.value,
              blackList: this.noPermUserNameList
            }
            return person_createAlbum(params).then(result => {
              if(result) {
                this.toast('上传成功')
                const eventChannel = this.getOpenerEventChannel()
                eventChannel.emit('postRefresh',{
                  data:result,
                });
                uni.navigateBack({
                	delta: 1
                });
              }
            })
          }
        })
				.catch (err => {
					console.log(err)
				})
      }
    }
	};
</script>

<style lang="scss">
	.Required {
		margin-left: 9.05rpx;
		color: red;
		padding-top: 7.24rpx;
	}
	.upload-page {
		min-height: 100vh;
		background: #f1f1f1;
		.city {
			margin-top: 20px;
			height: 24px;

			.rdr {
				font-size: 14px;
			}
			font-size: 12px;
		}

		.upload-form {
			padding: 0 28.98rpx;
			.form-con {
				width: 693.84rpx;
				height: auto;
        margin-top: 45.28rpx;
				box-sizing: border-box;
				padding: 36.23rpx 50.72rpx 36.23rpx;
				border-radius: 9.05rpx;
				background-color: #ffffff;
        .moreImg {
        	border-radius: 10rpx;
        	height: 188rpx;
        	width: 188rpx;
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
				.video-box {
					margin-top: 36.23rpx;
					position: relative;
					.video-obj{
						width: 100%;
						height: 225px;
					}
				}

				.card {
					padding: 15px 0;
					border-bottom: 1px solid #ececec;
          .select-desc {
            font-size: 12px;
            color: #707070;
          }
				}
				.label {
          position: relative;
					.videoType {
						width: 136rpx;
					}

					view{
						&:first-child  {
							display: flex;
							justify-content: space-between;
							width: 136rpx;
						}
					}
					width: 210rpx;
					font-size: 17px;
					line-height: 18px;
					font-weight: bold;
					color: #4a4a4a;
				}
        .permName {
          font-size: 13px;
          color: #707070;
        }
				.info {
					width: 391.3rpx;
					textarea {
						width: 100%;
						line-height: 18px;
						font-size: 13px;
					}
					input {
						font-size: 13px;
						width: inherit;
					}
				}
			}
			.tips {
        font-size: 12px;
        color: #707070;
        margin-top: 54.34rpx;
        line-height: 36.23rpx;
      }
      .submit-box {
				width: 326.08rpx;
				margin: 83.33rpx auto 0;
				border-radius: 36.23rpx;
				overflow: hidden;
				button {
					line-height: 72.46rpx;
					font-size: 16px;
				}
			}
		}
	}
</style>
