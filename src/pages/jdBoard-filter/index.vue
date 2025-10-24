<template>
  <view>
    <uni-nav-bar class="nav-bar-top" :fixed="true" leftIcon="arrowleft" title="筛选" @clickLeft="back()" color="#ffffff"
      :border="false" :status-bar="true" />
    <view class="filterConditionBox">
      <view class="filter-item">
        <view class="item-title">学历要求</view>
        <view class="item-content">
          <view class="degree flex center" :class="{active:item.selected ? 'active' : ''}"
            v-for="(item,index) in degree" :key="index" @tap="selectTag('degree',index)">
            {{item.desc}}
          </view>
        </view>
      </view>
      <view class="filter-item">
        <view class="item-title">薪资待遇</view>
        <view class="item-content">
          <view class="degree flex center" :class="{active:item.selected==true ? 'active' : ''}"
            v-for="(item,index) in salarySelection" :key="index" @tap="selectTag('salarySelection',index)">
            {{item.desc}}
          </view>
        </view>
      </view>
      <view class="filter-item">
        <view class="item-title">经验要求</view>
        <view class="item-content">
          <view class="degree flex center" :class="{active:item.selected ? 'active' : ''}"
            v-for="(item,index) in experienceRequirements" :key="index"
            @tap="selectTag('experienceRequirements',index)">
            {{item.desc}}
          </view>
        </view>
      </view>
      <view class="filter-item">
        <view class="item-title">发布日期</view>
        <view class="item-content">
          <view class="degree flex center" :class="{active:item.selected ? 'active' : ''}"
            v-for="(item,index) in dateSelection" :key="index" @tap="selectTag('dateSelection',index)">
            {{item.desc}}
          </view>
        </view>
      </view>
    </view>
    <view class="sub-box flex center-v between">
      <view class="clear flex center" @tap="resetTag">
        清除
      </view>
      <view class="sub flex center" @tap="submit">
        确定
      </view>
    </view>
  </view>
</template>
<script>
  export default {
    data() {
      return {
        // parameterList: {
        // 学历
        degree: [{
            desc: "不限",
            value: "",
            selected: true
          },
          {
            desc: "专科以下",
            value: "高职"
          },
          {
            desc: "专科",
            value: "专科"
          },
          {
            desc: "本科",
            value: "本科"
          },
          {
            desc: "硕士",
            value: "硕士"
          },
          {
            desc: "博士",
            value: "博士"
          },
        ],
        // 薪资
        salarySelection: [{
            desc: "不限",
            selected: true
          },
          {
            desc: "2K以下",
            minSalary: 0,
            maxSalary: 1999
          },
          {
            desc: "2-5K",
            minSalary: 2000,
            maxSalary: 5000
          },
          {
            desc: "5-8K",
            minSalary: 5000,
            maxSalary: 8000
          },
          {
            desc: "8-10K",
            minSalary: 8000,
            maxSalary: 10000
          },
          {
            desc: "10-15K",
            minSalary: 10000,
            maxSalary: 15000
          },
          {
            desc: "15-20K",
            minSalary: 15000,
            maxSalary: 20000
          },
          {
            desc: "20-30K",
            minSalary: 20000,
            maxSalary: 30000
          },
          {
            desc: "30-50K",
            minSalary: 30000,
            maxSalary: 50000
          },
          {
            desc: "50K以上",
            minSalary: 50000,
            maxSalary: "以上"
          },
        ],
        // 日期
        dateSelection: [{
            desc: "不限",
            value: 0,
            selected: true
          },
          {
            desc: "24小时内",
            value: 1
          },
          {
            desc: "近三天",
            value: 3
          },
          {
            desc: "近一周",
            value: 7
          },
          {
            desc: "近一月",
            value: 30
          },
          // { desc: "近三月", value: 90 },
        ],
        // 经验
        experienceRequirements: [{
            desc: '不限',
            selected: true
          },
          {
            desc: '在校生'
          },
          {
            desc: '应届生'
          },
          {
            desc: '1-3年'
          },
          {
            desc: '3-5年'
          },
          {
            desc: '5-10年'
          },
          {
            desc: '10年以上'
          }
        ],
        keyList: ['degree', 'salarySelection', 'dateSelection', 'experienceRequirements'],
        selectList: {},
        type: '',
        linkType: ''
        // }
      };
    },
    onLoad(e) {
      this.selectList = JSON.parse(decodeURIComponent(e?.selectList))
      if (this.selectList) {
        // debugger
        this.selectedEcho(this.selectList)
      }
      this.linkType = e.type
    },
    methods: {
      // 选中项回显
      selectedEcho(list) {
        for (let key in list) {
          this[key].map(item => {
            if (item.desc == list[key].desc) {
              item.selected = true
            } else {
              item.selected = false
            }
          })
        }
        this.$forceUpdate()
      },
      // 清除选中项
      resetTag() {
        const {
          keyList
        } = this
        keyList.map(item => {
          console.log(item);
          this.selectTag(item, 0)
        })
      },
      // 选择标签
      selectTag(key, index) {
        this[key].map((item, id) => {
          if (id == index) {
            item.selected = true
          } else {
            item.selected = false
          }
        })
        this.$forceUpdate()
      },
      // 提交筛选数据
      submit() {
        const {
          keyList
        } = this
        const params = {}
        keyList.map(item => {
          let selected = this[item].filter(child => {
            return child?.selected == true && child?.desc.indexOf('不限') == -1
          })
          if (selected.length) {
            params[item] = selected[0]
          }
          // debugger
        })
        const eventChannel = this.getOpenerEventChannel();
        // params = 'hello,我是传送数据'
        if (this.linkType == 'map') {
          eventChannel.emit('mapPostFilterData', {
            params
          });
        } else {
          eventChannel.emit('postFilterData', {
            params
          });
        }
        uni.navigateBack({
          delta: 1
        });
      }
    }
  }
</script>

<style lang="scss">
  .filterConditionBox {
    height: calc(100vh - 159.42rpx - 108.69rpx);
    overflow: scroll;
    padding: 27.17rpx;
    box-sizing: border-box;

    .filter-item {
      width: 100%;
      margin-bottom: 36.23rpx;
      box-sizing: border-box;

      .item-title {
        font-size: 19px;
        color: #034462;
        margin-bottom: 36.23rpx;
      }

      .item-content {
        display: grid;
        grid-template-columns: repeat(3, 33%);
        justify-content: space-between;
        grid-row-gap: 18.11rpx;

        .degree {
          font-size: 14px;
          width: 30vw;
          box-sizing: border-box;
          // margin-bottom: 18.11rpx;
          height: 60.23rpx;
          border-radius: 9.05rpx;
          background-color: #ececec;

          &.active {
            border: 1px solid #034462;
          }
        }
      }
    }
  }

  .sub-box {
    position: fixed;
    bottom: 0;
    width: 100vw;
    height: 108.69rpx;
    border-top: 1px solid #F1F1F1;
    padding: 0 27.17rpx;
    box-sizing: border-box;
    background-color: #FFF;

    .clear {
      width: 32%;
      height: 70%;
      background-color: #ececec;
      color: #000;
      border-radius: 5px;
    }

    .sub {
      width: 66%;
      height: 70%;
      border-radius: 5px;
      background-color: #034462;
      color: #fff;
    }
  }
</style>