Component({
	data: {
		selected: null,
		color: "#5a5a5a",
		backGroundColor: wx.globalData.store.state.common.model.model === 'swiper' ? "#034462" : '#034462',
		selectedColor: "#d24630",
		list: [{
				// "pagePath": "/tabBar/home/index",
				// "iconPath": "/static/tabbar/0/index.svg",
				// "selectedIconPath": "/static/tabbar/0/index-select.svg",
				// "writeIconPath": "/static/tabbar/0/index-write.svg",
				"pagePath": "/tabBar/home/index",
				"iconPath": "/static/tabbar/0/index-2.svg",
				"selectedIconPath": "/static/tabbar/0/index-select-2.svg",
				"writeIconPath": "/static/tabbar/0/index-write-2.svg",
				"text": "首页"
			},
			{
				// "pagePath": "/tabBar/message/index",
				// "iconPath": "/static/tabbar/1/index.png",
				// "selectedIconPath": "/static/tabbar/1/index-select.png",
				// "writeIconPath": "/static/tabbar/1/index-write.svg",
				"pagePath": "/tabBar/message/index",
				"iconPath": "/static/tabbar/1/index-1.svg",
				"selectedIconPath": "/static/tabbar/1/index-1-select.svg",
				"writeIconPath": "/static/tabbar/1/index-1.svg",
				"text": "消息"
			},
			{
				"pagePath": "/tabBar/rdr/index",
				"iconPath": "/static/tabbar/kanban",
				"selectedIconPath": "/static/tabbar/kanban.svg",
				"writeIconPath": "/static/tabbar/kanban.svg",
				"text": "公益招聘"
			},
			{
				// "pagePath": "/tabBar/upload/index",
				// "iconPath": "/static/tabbar/3/index.png",
				// "selectedIconPath": "/static/tabbar/3/index-select.png",
				// "writeIconPath": "/static/tabbar/3/index-write.svg",
				"pagePath": "/tabBar/upload/index",
				"iconPath": "/static/tabbar/3/index-2.png",
				"selectedIconPath": "/static/tabbar/3/index-select-2.png",
				"writeIconPath": "/static/tabbar/3/index-write-3.svg",
				"text": "主页"
			}, {
				// "pagePath": "/tabBar/me/index",
				// "iconPath": "/static/tabbar/4/index.svg",
				// "selectedIconPath": "/static/tabbar/4/index-select.svg",
				// "writeIconPath": "/static/tabbar/4/index-write.svg",
				"pagePath": "/tabBar/me/index",
				"iconPath": "/static/tabbar/4/index-4.svg",
				"selectedIconPath": "/static/tabbar/4/index-4-select.svg",
				"writeIconPath": "/static/tabbar/4/index-4.svg",
				"text": "我的"
			}
		]
	},
	attached() {},
	methods: {
		switchTab(e) {
			const data = e.currentTarget.dataset
			const role = wx.getStorageSync('role')
			const url = data.path
			// console.log(role)
			// if (role == 'recruiter' && url =="/tabBar/rdr/index") {
			// 	return false
			// }
			wx.switchTab({
				url
			})
			// this.setData({
			// 	selected: data.index
			// })

		},

	}
})
