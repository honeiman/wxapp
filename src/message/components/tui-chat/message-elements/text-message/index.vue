<template>
	<view :class="'text-message ' + (isMine ? 'my-text' : '')">
		<view v-for="(item, index) in renderDom" :key="index" class="message-body-span">
			<span class="message-body-span-text" :class={showMore:recommanObj} v-if="item.name === 'span'" @tap.stop="toRecomman()">
        {{ recommanObj.text || item.text }}
      </span>
			<image v-if="item.name === 'img'" class="emoji-icon" :src="item.src"></image>
		</view>
	</view>
</template>

<script>
import { parseText } from '../../../../components/base/message-facade';

export default {
	data() {
		return {
			renderDom: []
		};
	},
	computed: {
		recommanObj() {
      if(!this.message?.payload?.text) return null
      let testedText = this.message.payload['text']
			if(testedText.match(/\/message.+?(?=\>)/g)) {
        let matchText = testedText.match(/\/message.+?(?=\>)/g)[0]
        let resetText = matchText.indexOf('talents') != -1 ? '我们是RDR视聘，系统自动为您推荐合适岗位，'
        : '我们是RDR视聘，系统自动为您推荐合适人才，'
				return {
					text:resetText,
					url:matchText
				}
			}else {
				return null
			}
		}
	},
	components: {},
	props: {
		message: {
			type: Object
		},
		isMine: {
			type: Boolean,
			default: true
		}
	},
	watch: {
		message: {
			handler: function(newVal) {
				if(newVal.type == 'GPTTextElem'){
					// console.log('newVal：', newVal)
					let item = {
						payload: {
							text: newVal.text
						}
					}
					this.setData({
						renderDom: parseText(item)
					});
				}else{
					this.setData({
						renderDom: parseText(newVal)
					});
				}
			},
			immediate: true,
			deep: true
		}
	},

	beforeMount() {
		// 在组件实例进入页面节点树时执行
	},

	destroyed() {
		// 在组件实例被从页面节点树移除时执行
	},

	methods: {
    toRecomman(item) {
			if(this.recommanObj && this.recommanObj.url) {
				return uni.navigateTo({
					url:this.recommanObj.url
				})
			}
    }
  }
};
</script>
<style>
@import './index.css';
.showMore::after {
  content: '点击前往查看>>';
  color: #006EFF;
}
</style>
