 /*
  * @Description: 关注列表
  * @Version: 1.0.0
  * songrufeng
  */
<template>
	<view class="follow-list-component">
		<view v-if="followList.length">
			<view v-for="(item,index) in followList" :key="item.id">
			    <person-info-card  usedPlace="followlist" :personid="personid" :dataSource="item"></person-info-card>
				<!--  <enterprise-info-card  v-if="item.userType == 2" usedPlace="followlist" :personid="personid" :dataSource="item"></enterprise-info-card> -->
			</view>
		</view>
		<view v-if="followList.length == 0 && loading == 'noMore'" class="no-data-page">
			<no-data title="没有数据"></no-data>
		</view>
	</view>
</template>




<script>
  import personInfoCard from '@/person-pages/components/person-info-card/person-info-card.vue'
	Component({

	});
	export default {
		name:"follow-list",
		props:{
			personid: {
				type: String,
				default: uni.getStorageSync('personid')
			},
			enterpriseid: {
				type: String,
				default: ""
			},
			loading:{
			  type: String,
			  default: "more"
			},
			followList:{           //关注列表
				type:Array,
				default:() => ([])
			}
		},
    components: {
      personInfoCard
    },
		data() {
			return {

			};
		},
		methods: {
		}
	}
</script>

<style lang="scss" scoped>
	.follow-list-component{
		.no-data-page {
			height: 80vh;
		}
	}
</style>
