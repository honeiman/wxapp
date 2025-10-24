 /*
  * @Description: 粉丝列表
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view class="fans-list-component">
		<view v-if="fansList.length">
			<view v-for="(item,index) in fansList" :key="item.id">
				<person-info-card  usedPlace="fanslist" :personid="personid" :dataSource="item"></person-info-card>
			</view>
		</view>
		<view v-if="fansList.length == 0 && loading == 'noMore'" class="no-data-page">
			<no-data title="没有数据"></no-data>
		</view>
	</view>
</template>




<script>
  import personInfoCard from '@/person-pages/components/person-info-card/person-info-card.vue'
	export default {
		name:"fans-list",
		props:{
			personid: {
				type: String,
				default: uni.getStorageSync('personid')
			},
			loading:{                //从父级获取加载中的状态
			  type: String,
			  default: "more"
			},
			fansList:{               //从父级获取粉丝列表
				type:Array,
				default:() => ([])
			}
		},
		data() {
			return {

			};
		},
    components: {
      personInfoCard
    },
		methods: {
		}
	}
</script>

<style lang="scss" scoped>
	.fans-list-component{
		.no-data-page {
			height: 80vh;
		}
	}
</style>
