<template>
	<view>
		<view class="content">
			<scroll-view class="emoji-box" scroll-y :show-scrollbar="false" enhanced>
				<view class="emoji">
					<view class="item text-center" v-for="item in emojis" @tap.stop="emojiInfo(item)">{{item}}</view>
				</view>
			</scroll-view>
			<view class="emoji-del">
				删除
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				emojis:[]
			};
		},
		created() {
			this.attached()
		},
		methods:{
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
	.content {
		position: relative;
		.emoji-del {
			position: absolute;
			right: 0;
			bottom: 0;
			background-color: #FCF8E3;
			width: 90.57rpx;
			height: 36.23rpx;
		}
	}
.emoji-box {
	background-color: #F2F2F2;
	.emoji {
		height: 300px;
		display: grid;
		grid: auto / repeat(8,auto);
		padding-bottom: 90.57rpx;
		// overflow-y: scroll;
		grid-row-gap: 20px;
		.item {
			font-size: 27px;
		}
	}
}

</style>
