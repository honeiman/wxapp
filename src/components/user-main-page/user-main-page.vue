/*
 * @Description: 	个人主页组件
 * @Version: 1.0.0
 * LYW
 */
 <template>
	<view class="user-page">
		<view class="swiper-item-out" v-if="modelName == 'list'">
      <scroll-view scroll-y="true" @scrolltolower="loadNext" v-if="loadedVideo && videoList.length"
      	style="height: 100%;background-color: #f1f1f1;">
        <user-video-card :videoList = "videoList" ref="video_card" :isLoginUser="isLoginUser"></user-video-card>
      </scroll-view>
				<loading v-model="loading" v-if="loading === 'loading'"></loading>
				<no-data v-if="!videoList.length" background="linear-gradient(#034462 30% ,#034462)"></no-data>
		</view>
		<view class="swiper-item-out" v-if="modelName == 'swiper'">
				<video-list :ref="'video_list' + channel" :channel="channel" v-if="loadedVideo && videoList.length" :usercurrent ="usercurrent" :class="[videoList.length ? '' : 'pt-30','videoBox']"
         :video-list="videoList" @change="changeVideo" @mainPageCheck="mainPageCheck" />
				<loading v-model="loading" v-if="loading === 'loading'"></loading>
				<no-data v-if="!videoList.length" background="linear-gradient(#034462 30% ,#034462)"></no-data>
		</view>
</view>
</template>

<script>


	import {mapState} from 'vuex';

	export default {
		data(){
			return {
				current:0,
				item:{},
				userParams:{},
				params: {  // 请求接口参数
					currentPage: 1,
					pageSize: 6,
					videoType: "tadezhuye"
				},
				loading:'more',  // 页面loading
				loadedVideo: false,
			}
		},
		props: {
			personid: {
				type: String
			},
			usercurrent: {
				type:Number
			},
			channel: {  // 进入的途径标识
				type: String,
				default: ""
			},
		},
		computed:{
			...mapState({ // ios tabbar高度
			  deletedMyVideoId: state => state.video.deletedMyVideoId,
				userParamsList: state => state.video.userParamsList,
				iostabbarHeight: state => state.common.iostabbarHeight,
				modelName: state => state.common.model.model, // 当前模式
        delAllPageVideoFlag: state => state.video.delAllPageVideoFlag
			}),
			isLoginUser(){
				const personid = this.personid;
				const userid = uni.getStorageSync('userid');
				return personid == userid;
			},
			userParam(){
				if(this.personid){
          const a = this.$store.state.video.userParamsList[this.personid]
					if(!a) {
						this.params.currentPage = 1
						this.$store.commit('video/setUserParamsList',{personid:this.personid,params:this.params})
						this.getPageData()
					}else {
            this.loadedVideo = true
          }
					return a
				}
			},
			videoList(){
				return this.$store.getters['video/get_videoList_by_id'](this.personid)
			}
		},
		watch: {
			userParamsList: {
				handler(n){
					if(this.personid) {
						this.userParams = n[this.personid]
						this.loadedVideo = true
					}
				},
				immediate: true,
				deep: true
			},
			personid:{
				handler(id){
					this.userParams = this.userParamsList[id]
				},
				immediate:true
			},
      delAllPageVideoFlag: {
        handler(n,o) {
          if(n.flag && n.userid == this.personid) {
            this.resetParams()
            this.getPageData()
            this.$store.state.video.delAllPageVideoFlag = {
              userid:'',
              flag:false
            }
          }
        },
        deep:true
      }
		},
		methods:{
			// 主页视频未加载完成时切换串音
      mainPageCheck() {
        if(this.usercurrent !== 0) {
          let app = getApp();
          for(let key in app.globalData.videoContextChannel){
            app.globalData.videoContextChannel[key] && app.globalData.videoContextChannel[key].pause();
          }
        }
      },
			// 多次切换页面时无法加载视频
			refreshVideo() {
				// 当视频无法加载时刷新handler
        let videoObj = this.$refs['video_list'+this.channel]
				if(videoObj?.playHander && videoObj.loading) {
          videoObj.updateVideo(0)
				}
			},
			resetParams(){
				this.loadStatus = true
				this.params.currentPage = 1
				this.$store.commit('video/setUserParamsList',{personid:this.personid,params:{}})
			},
			//隐藏暂停按钮
			PauseVideo(){
				this.$refs['video_list'+this.channel]?.PauseVideo()
				if(this.$refs['video_card']) {
					this.$refs['video_card'].showVideo = null
				}
			},
			isme(){ // 判断是否是当前用户
				const userid = uni.getStorageSync('userid')
				const personid = this.personid
				if(personid){
					return personid === userid
				}
				return true
			},
			// 获取视频列表
			async getPageData(videoId){
				const userid = uni.getStorageSync('userid')
				this.loading = 'loading'
				const {params} = this
        const mainTopVideoId = uni.getStorageSync('mainTopVideoId');
        if(mainTopVideoId) {
          if(params.currentPage == 1){  // 置顶视频id
          	params.mainTopVideoId = mainTopVideoId;
          }
          uni.removeStorageSync("mainTopVideoId");
        }
       //console.log('params:',params);
				if(userid == this.personid){
					params.personid = uni.getStorageSync('userid')
					// this.params.personid = userid
				}else {
					params.personid = this.personid
				}
				// 禁止多次重复无用请求
				if (!this.loadStatus && this.params.currentPage !=1) {
					this.loading = 'more'
					return
				}
				let reqFlag
				if(userid !== this.personid) {
					reqFlag = 'video/get_personVideoList'
				}else {
					reqFlag = 'video/get_myVideoList'
				}
				if(this.userParams) {
					params.currentPage = this.userParams.currentPage
				}
				this.$store.dispatch(reqFlag,params).then(res => {
					const {list} = res
					this.params.currentPage = res.page.currentPage+1
          if(this.params.currentPage>1 && params.mainTopVideoId) {
            delete this.params.mainTopVideoId;
          }
					this.$store.commit('video/setUserParamsList',{personid:this.personid,params:this.params})
					if(list.length) {
						this.loadedVideo = true
						this.loadStatus = true
					}else {
						this.loadStatus = false
					}
					this.loading = 'more'
				})
			},
      // 加载更多视频
      loadNext() {
        // console.log('加载更多');
        this.getPageData()
      },
			// 主页视频的swiper change事件
			changeVideo(e){
				let {
					current,
					len
				} = e.detail;
				if (len >= 6 && (len - current < 2)) {
					this.getPageData();
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.user-page {
		background-color: #f1f1f1;
		height: 100%;
		.swiper-item-out {
			height: 100%;
			.videoBox.pt-30 {
				padding-top: 72.46rpx;
			}
		}
	}
</style>

