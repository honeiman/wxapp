<template>
	<view v-if="display" class="tui-cards-container">
		<view class="tui-cards-box">
			<view class="tui-cards-title">
				<view>请选择你要发送的简历</view>
				<view style="color: #006EFF; font-family: PingFangSC-Regular;" class="tui-cards-close" @tap="handleClose">关闭</view>
			</view>
      <view>
        <view class="sendResumeBox" :animation="animationData">
          <view>
            <scroll-view scroll-y class="sendResumeBoxScroll">
              <template v-if="myResumeList.traditionalList.length">
                <view class="resumeType">传统简历</view>
                <view v-for="(item,index) in myResumeList.traditionalList" :key="index">
                </view>
                <checkbox-group @change="traditionalListRadioChange">
                    <label v-for="(item,index) in myResumeList.traditionalList" :key="index">
                        <view class="flex center-v listItem">
                            <checkbox :value="item.resumeId" :checked="index === radioCurrent1"/>
                            <text>{{item.resumeName}}</text>
                        </view>
                    </label>
                </checkbox-group>
              </template>
              <template v-if="myResumeList.videoList.length">
                <view class="resumeType">视频简历</view>
                <checkbox-group @change="videoListRadioChange">
                    <label v-for="(item,index) in myResumeList.videoList" :key="index">
                        <view class="flex center-v listItem">
                            <checkbox :value="item.videoid" :checked="index === radioCurrent"/>
                            <text>{{item.videoDesc}}</text>
                        </view>
                    </label>
                </checkbox-group>
              </template>
            </scroll-view>
          </view>
        </view>
		</view>
	</view>
  </view>
</template>

<script>
import {baseURL} from "@/utils/const";
import {applet_resume_List,applet_resume_videoResumeList} from '@/api/user'
import {mapState} from "vuex";


export default {
	data() {
		return {
			words: '',
      radioCurrent1:-1,
      radioCurrent:-1
			//orderMatch: orderList
		};
	},
  computed: {
    ...mapState({
      myResumeList: state => state.user.myResumeList, //两种简历列表

    }),

  },
	components: {},
	props: {
		display: {
			type: Boolean,
			default: false
		},
		conversation: {
			type: Object,
			default: () => {}
		}
	},
  mounted(){
    this.getData() //获取简历数据
  },
	watch: {
		display: {
			handler: function(newVal) {
				// this.setData({
				//   display: newVal
				// });
			},
			immediate: true
		},
		conversation: {
			handler: function(newVal) {
				this.setData({
					conversation: newVal
				});
			},
			immediate: true,
			deep: true
		}
	},
	methods: {
    traditionalListRadioChange({detail}){ //发送传统简历
      const vthis = this
      this.myResumeList.traditionalList.map( (item,index) => {
        if(item.resumeId == detail.value){
          let resumeUrl = item.resumeUrl
          const realName = this.getMyCardInfo().realName
          const extType = resumeUrl.split(".").pop();
          const filePath = resumeUrl
          const fileName = realName + "的简历." + extType;
          this.radioCurrent1 = index
         //console.log(this.radioCurrent1)
          uni.showModal({
            title: '提示',
            content: '确定要发送您的简历给对方?',
            success: function (res) {
              if (res.confirm) {
                vthis.$emit('sendCustomMessage', {
                	detail: {
                		payload: {
                			// data 字段作为表示，可以自定义
                			data: 'resume',
                			// 获取骰子点数
                			extension: JSON.stringify({
                				title: fileName,
                				resumeUrl: filePath
                			})
                		}
                	}
                });
              }else {
                //console.log(vthis.radioCurrent1)
                 vthis.radioCurrent1 = -1
                //console.log(vthis.radioCurrent1)
              }
            }
          })
        }
      })

    },
    videoListRadioChange({detail}) { //发送视频简历
      const vthis = this
      const pid = this.id
     //console.log(this.myResumeList)
      this.myResumeList.videoList.map( (item,index) => {
       //console.log(item+"--"+detail)
       //console.log(item)
       //console.log(detail.value)
        if(item.videoid == detail.value) {
          this.radioCurrent = index
          const tempFilePath = this.qiniuUrlDecrypt(item.videoUrl);
         //console.log(tempFilePath)
          uni.showModal({
            title: '提示',
            content: '确定要发送您的视频简历给对方?',
            success: function (res) {
              if (res.confirm) {
                vthis.$emit('sendCustomMessage', {
                	detail: {
                		payload: {
                			// data 字段作为表示，可以自定义
                			data: 'videoresume',
                			// 获取骰子点数
                			extension: JSON.stringify({
                				title: '视频简历',
                				videoUrl: tempFilePath
                			})
                		}
                	}
                });

              }
              else
              {
                vthis.radioCurrent=-1
              }
            }
          })
        }
      })
    },
    //获取简历数据
    getData(){
      if(this.myResumeList.traditionalList.length || this.myResumeList.videoList.length) { //如果存在则不必请求
        return
      }
      const myid = uni.getStorageSync('userid')
      let params={
        personid:myid,
        currentPage: 1,
        pageSize: 9
      }
      applet_resume_List({personid:myid}).then(res => {
        let arr = res
        if(arr.length){
          // 获取文件后缀名
          arr.map((item)=>{
            let minSuffix=item.resumeUrl.slice(item.resumeUrl.length-6,item.resumeUrl.length)
            item.suffix=minSuffix.slice(minSuffix.search(/\./)+1,minSuffix.length)
          })
         //console.log(arr)
          this.$store.commit('user/setMyResumeList',{list:arr,type:1})
        }
      })
      applet_resume_videoResumeList(params).then(res=>{
       //console.log(res.list)
        this.$store.commit('user/setMyResumeList',{list:res.list,type:2})
      })
    },
		handleClose() {
			this.$emit('close', {
				detail: {
					key: '1'
				}
			});
		},

		wordsInput(e) {
			(this.orderMatch = []),
				orderList.forEach(item => {
					if (item.title.indexOf(e.detail.value) > -1 || item.orderNum === ~~e.detail.value) {
						this.orderMatch.push(item);
					}
				});
			this.setData({
				words: e.detail.value,
				orderMatch: this.orderMatch
			});
		},

		sendMessage(e) {
			const { order } = e.currentTarget.dataset;
			this.$emit('sendCustomMessage', {
				detail: {
					payload: {
						// data 字段作为表示，可以自定义
						data: 'order',
						description: order.description,
						// 获取骰子点数
						extension: JSON.stringify({
							title: order.title,
							imageUrl: order.imageUrl,
							price: order.price
						})
					}
				}
			});
		}
	}
};
</script>
<style>
@import './index.css';

</style>
