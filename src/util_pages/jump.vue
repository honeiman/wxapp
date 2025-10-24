/*
* @Description: 检查token的跳转loading页面
* @Version: 1.0.0
* mikahuang
*/
<template>
	<view class="content">
		<!-- <w-loading ref="loading" :isMask="false"></w-loading> -->
		<image mode="aspectFill" :src="transitImage"></image>
	</view>
</template>

<script>
	import store from "@/store";
	const {
		commit,
		state
	} = store;
	import {
		mapState
	} from "vuex";
	import {
		applet_wxAuth_checkLoginUserAuthInfo
	} from '@/api/common'
	import {
		applet_wxAuth_getShortLinkInfo,
		applet_getStartPage
	} from '@/api/user'
	export default {
		/*
		 *跳转loading页onload事件,检查token合法性跳转到传入的jumpUrl
		 * params object options
		 */
		data() {
			return {
				transitImage: ''
			}
		},
		onLoad(options) {
			applet_getStartPage({
				code: "TransitPage"
			}).then(res => {
				try {
					this.transitImage = res.retValue.value.images;
				} catch (ex) {
					//默认跳转图片
					this.transitImage = 'https://qiniu.chinardr.net/static/assets/rdrloading_a.png?t=20230105';
				}
				console.log(res, 'res')
			})
			console.log("jump.options:", options);
			options = options || {};
			//跳转地址jumpUrl
			let jumpUrl = "";
			//小程序推广员userid
			let upid = "";
			//小程序推广渠道,微信分享weixin_share,微信二维码weixin_qrcode,微信菊花码weixin_wxacode,微信朋友圈weixin_timeline,第三方平台合作up_third_xxx
			let upchannel = "";
			//页内传参进入
			if (options.jumpUrl) {
				jumpUrl = decodeURIComponent(options.jumpUrl);
				upid = options.upid || "";
				upchannel = options.upchannel || options.channel || "weixin_share";
				this.jump({
					jumpUrl,
					upid,
					upchannel
				});
				return;
			}

			//二维码进入,有q
			if (options.q) {
				let queryAll = decodeURIComponent(options.q);
				jumpUrl = this.getQueryString('jumpUrl', queryAll);
				upid = this.getQueryString('upid', queryAll);
				upchannel = this.getQueryString('upchannel', queryAll) || "weixin_qrcode";
				this.jump({
					jumpUrl,
					upid,
					upchannel
				});
				return;
			}

			//菊花码进入,有scene,目前用做朋友圈分享图片
			if (options.scene) {
				let slCode = "";
				let scene = decodeURIComponent(options.scene);
				if (scene && scene.indexOf("slcode_") > -1) {
					slCode = scene.replace("slcode_", "");
				}
				//短码有值
				if (slCode) {
					applet_wxAuth_getShortLinkInfo({
						slCode
					}).then(shortLinkInfoResult => {
						let longLink = shortLinkInfoResult.longLink || "";
						if (longLink) {
							jumpUrl = longLink;
							upid = this.getQueryString('upid', longLink);
							upchannel = this.getQueryString('upchannel', longLink) || "weixin_timeline";
							this.jump({
								jumpUrl,
								upid,
								upchannel
							});
							return;
						}
					});
				}
				return;
			}


		},
		methods: {
			jump({
				jumpUrl,
				upid,
				upchannel
			}) {
				upid && uni.setStorageSync("upid", upid);
				upchannel && uni.setStorageSync("upchannel", upchannel);
				//检查token是否合法
				this.$store.dispatch('user/checkToken').then(tokenResult => {
					//移除部分数据
					uni.removeStorageSync("upid");
					uni.removeStorageSync("upchannel");
					this.$store.dispatch('user/get_userCardInfo').then(cardInfoResult => {
						let myCardInfo = cardInfoResult.myCardInfo;
						let authInfo = myCardInfo.authInfo;
						//检查授权手机号信息弹出授权手机号
						this.$store.commit('user/setAuthInfo', authInfo);
						uni.setStorageSync('privacyAuth', authInfo.privacyAuth);
					}).catch(err => {
						getApp().logTrack.track('error', {
							errorType: 'jumpFail',
							errorDesc: 'get_userCardInfo失败！',
							errorMsg: JSON.stringify(err)
						});
					});
					//延时跳转
					setTimeout(() => {
						//跳转tabbar
						if (jumpUrl) {
							if (/^\/tabBar\//.test(jumpUrl)) {
								// if (/^\/rdr\//.test(jumpUrl)) {
								let arr = jumpUrl.split('=')
								this.$store.commit('user/setFromApp', arr[1])
								// }
								wx.switchTab({
									url: jumpUrl
								});


							} else {
								//跳转页面
								wx.redirectTo({
									url: jumpUrl,
									success: (res) => {
										console.log(res);
									},
									fail: (err) => {
										getApp().logTrack.track('error', {
											errorType: 'jumpFail',
											errorDesc: '跳转失败',
											errorMsg: JSON.stringify(err)
										});
									}
								})
							}
						}
					}, Math.round(Math.random() * 1000 + 1000));
				}).catch(err => {
					getApp().logTrack.track('error', {
						errorType: 'jumpFail',
						errorDesc: 'checkToken失败！',
						errorMsg: JSON.stringify(err)
					});
				});
			}
		}
	}
</script>

<style lang="scss">
	.content {
		width: 100vw;
		height: 100vh;

		// width: 100%;
		// height: 100vh;
		// display: flex;
		// flex-wrap: wrap;
		// flex-direction: row;
		// justify-content: space-around;
		// align-content: flex-start;
		// background-color: #034462;
		image {
			width: 100%;
			height: 100%;
		}
	}
</style>