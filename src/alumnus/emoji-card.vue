<template>
	<view>
		<view>
			<uni-nav-bar class="nav-bar-top"  :fixed="true" leftIcon="" color="#ffffff" :border="false" :status-bar="true" title="校友圈"  titleAlign="center">
				<view slot="left" class="icon-up">
					<uni-icons type="arrowleft" @tap="back" color="#ffffff" size="24"></uni-icons>
				</view>
			</uni-nav-bar>
		</view>
		<view class="">
			<input type="text" value="" v-model="content"/>
		</view>
		<view class="">
			<scroll-view scroll-y :show-scrollbar="false" enhanced >
				<view class="emoji">
					<view class="item text-center" v-for="item in emojis" @tap="emojiInfo(item)">{{item}}</view>
				</view>
			</scroll-view>
			<view class="flex between">
				<view class="text-center" v-for="(item1,idx) in emojiType" @tap='swtichEmoji(idx)'>{{item1}}</view>
			</view>
		</view>
	</view>
</template>

<script>
// import emoji from '@/fonts/emojis.json'
	export default {
		data() {
			return {
				emojis:[],
				content:'',
				emojiType:['人物','车辆','植物']
			};
		},
		onLoad() {
			// this.attached()
			this.emojis = emoji
			//console.log(emoji)
		},
		methods:{
			// 表情切换
			swtichEmoji(id) {
				// this.emojis = []
				let high,low,nums
				switch(id){
					case 1 :
					high=55356
					low = 57124
					nums = 111
					break
					case 2:
					high=55356
					low = 57098
					nums = 23
					break
				}
				this.attached(high,low,nums,id)
			},
			// emoji表情生成解析
			attached(_high = 55357,_low=56832,_nums=180,id=0) {
			  // const _high = 55357;
			  // const _low = 56832
				
				// 55356 57155 🍕🍃 80
				
				// const _high = 55356;
				// const _low = 57155
			  // const _nums = 211;
			  // const emojis = [];
			  for (let i = 0; i < _nums; i++) {
					if((i>=80&&i<128) || (i>198&&i<207) ){
						if (id!=0) {
							const U_high = "%u" + _high.toString(16)
							const U_low = "%u" + (_low + i).toString(16)
							this.emojis.push(unescape(U_high + U_low))
						}
					} else {
						const U_high = "%u" + _high.toString(16)
						const U_low = "%u" + (_low + i).toString(16)
						this.emojis.push(unescape(U_high + U_low))
					}
				 
				}
				//console.log(this.emojis)
			},
			emojiInfo(item) {
				this.content+=item
				this.$emit('clickEmoji',item)
			}
		}
	}
</script>

<style lang="scss">
.emoji {
	background-color: #646566;
	height: 40vh;
	display: grid;
	grid: auto / repeat(8,auto);
	overflow-y: scroll;
	grid-row-gap: 20px;
	.item {
		font-size: 27px;
	}
}
</style>
