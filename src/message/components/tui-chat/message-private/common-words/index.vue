<template>
  <view v-show="display" class="tui-common-words-container">
    <!-- 列表 -->
    <scroll-view v-if="commonWordsMatch!=undefined&&commonWordsMatch.length!=0" class="tui-common-words-list"
      scroll-y="true" enable-flex="true">
      <view class="tui-common-words-item" v-for="(item, index) in commonWordsMatch" :key="index">
        <view class="item-text" @tap="sendMessage(item.word)" :data-words="item">
          <text>{{ item.word }}</text>
        </view>
        <image v-show="editFlag" class="item-icon"
          src="https://qiniu.chinardr.net/im/delete-common-words.svg"
          @click="onClickDelteSomeone(index)"></image>
        <image v-show="editFlag" class="item-icon"
          src="https://qiniu.chinardr.net/im/edit-common-words.svg"
          @click="onClickEditSomeone(index)"></image>
      </view>
    </scroll-view>
    <view v-else class="tui-common-words-blank-list">
      <text>您还没有添加常用语</text>
    </view>
    <!-- 按钮 -->
    <view class="tui-common-words-button">
      <view v-show="!editFlag" class="button-item" style="border-right: 1px #fff solid;" @click="onClickAdd">
        <image class="button-item-icon" src="https://qiniu.chinardr.net/im/u101.svg"></image>
        <text class="button-item-text">新增</text>
      </view>
      <view v-show="!editFlag" class="button-item" @click="onClickEdit">
        <image class="button-item-icon" src="https://qiniu.chinardr.net/im/u100.svg"></image>
        <text class="button-item-text">编辑</text>
      </view>
      <view v-show="editFlag" class="button-item button-single" @click="onClickDown">
        <text class="button-item-text">完成</text>
      </view>
    </view>
    <!-- 新增/修改 遮罩 -->
    <view v-if="coverFlag" class="tui-common-words-cover">
      <view class="edit-container">
        <text class="edit-title">{{editTitle}}</text>
        <view class="edit-textarea-container">
          <textarea class="edit-textarea" :maxlength="maxWords" v-model="textareaContent"
            @input="onTextareaContentChange" :cursor-spacing="120" :show-confirm-bar="false"></textarea>
          <view class="edit-textarea-tip-number">
            <text>
              <text :class="{'over-number':nowWordsLengthBoolean}">{{nowWordsLength}}</text> / {{maxWords}}
            </text>
          </view>
        </view>
        <view class="edit-button">
          <button class="edit-button-item" @click="onClickCancel">取消</button>
          <button class="edit-button-item edit-button-save-item" :class="{'edit-button-item-disbale':nowWordsLengthBoolean}"
            @click="onClickSave">保存</button>
        </view>
      </view>
    </view>
    <!--上方透明遮罩-->
    <view v-if="!coverFlag" class="tui-common-words-bulr-cover" :style="{height:bulrCoverHeight+'px'}"
      @click="clickBulrCover"></view>
  </view>
</template>

<script>
  import {
    get_recommend,
    set_recommend,
    modify_recommend
  } from "@/api/user/index.js";
  export default {
    data() {
      return {
        words: '',
        commonWordsMatch: [],
        commonWordsMatchBackUp: [],
        bulrCoverHeight: 0, //上方透明遮罩高度
        editFlag: false, // 编辑/正常模式 标记
        coverFlag: false, // 遮罩标记
        maxWords: 300, // 编辑框最大字符数
        editTitle: "", // 编辑框标题
        textareaContent: "", // 编辑框内容
        editIndex: null, // 当前编辑的常用语索引，null 表示新增
      };
    },
    props: {
      display: {
        type: Boolean,
        default: false
      },
      flagCommonWord: {
        type: Boolean,
        default: () => {}
      }
    },
    watch: {
      display: {
        handler: function(newVal) {

        },
        immediate: true
      },
      flagCommonWord: {
        handler: function(newVal) {
          get_recommend().then((res) => {
            console.log("更新常用语", res[0].commonWords);
            uni.setStorageSync("recommend", res[0].commonWords);
            this.commonWordsMatch = uni.getStorageSync("recommend");
            this.commonWordsMatchBackUp = this.commonWordsMatch;
          });
        }
      }
    },
    computed: {
      nowWordsStyle() {
        if (this.nowWords < 0 || this.nowWords > this.maxWords)
          return true;
        else
          return false;
      },
      nowWordsLength() {
        if (this.textareaContent.length != undefined)
          return this.textareaContent.length>300?300:this.textareaContent.length;
        else
          return 0;
      },
      nowWordsLengthBoolean(){
        if( this.textareaContent.length == undefined || this.textareaContent.length <= 0)
        return true;
        else{
			// 内容长度超出限制时，进行截取
			if(this.textareaContent.length>this.maxWords){
				this.textareaContent = this.textareaContent.slice(0, this.maxWords)
			}
			return false;
		}
      }
    },
    created() {
      this.bulrCoverHeight = uni.getSystemInfoSync().windowHeight - 215;
    },
    methods: {
      // 切换到编辑模式
      onClickEdit() {
        if (this.commonWordsMatch === undefined || this.commonWordsMatch.length === 0) {
          uni.showToast({
            title: "无常用语可供编辑",
            icon: "error",
            duration: 1000
          });
          return 0;
        } else
          this.editFlag = true;
      },
      // 切换到正常模式
      onClickDown() {
        this.editFlag = false;
      },
      // 新增常用语按钮
      onClickAdd() {
        this.editTitle = "新增常用语"
        this.textareaContent = "";
        this.editIndex = null;
        this.coverFlag = true;
      },
      // 取消编辑按钮
      onClickCancel() {
        this.editTitle = ""
        this.textareaContent = "";
        this.editIndex = null;
        this.coverFlag = false;
      },
      // 保存按钮
      onClickSave() {
        const recommendList = uni.getStorageSync("recommend");
        // 空字符串检查
        if (this.textareaContent == "")
          return;
        const regu = "^[ ]+$";
        const re = new RegExp(regu);
        if (re.test(this.textareaContent)) {
          uni.showToast({
            title: "常用语不能为空",
            duration: 1500,
            icon: "error"
          });
          return;
        }
        // 保存 修改
        if (this.editIndex == null) {
          recommendList.push({
            word: this.textareaContent
          });
          uni.setStorageSync("recommend", recommendList);
          set_recommend({
            commonWords: recommendList
          }).then((res) => {
            uni.showToast({
              title: "保存成功",
              duration: 1500
            });
            setTimeout(() => {
              this.textareaContent = "";
              this.editIndex = null;
              this.coverFlag = false;
            }, 1500);
            get_recommend().then((res) => {
              uni.setStorageSync("recommend", res[0].commonWords);
              this.commonWordsMatch = uni.getStorageSync("recommend");
              this.commonWordsMatchBackUp = this.commonWordsMatch;
            });
          });
        } else {
          recommendList[this.editIndex] = {
            word: this.textareaContent
          };
          uni.setStorageSync("recommend", recommendList);
          modify_recommend({
            commonWords: recommendList
          }).then((res) => {
            uni.showToast({
              title: "修改成功",
              duration: 1500
            });
            setTimeout(() => {
              this.textareaContent = "";
              this.editIndex = null;
              this.coverFlag = false;
            }, 1500);
            get_recommend().then((res) => {
              uni.setStorageSync("recommend", res[0].commonWords);
              this.commonWordsMatch = uni.getStorageSync("recommend");
              this.commonWordsMatchBackUp = this.commonWordsMatch;
            });
          });
        }
      },
      // 编辑某条常用语按钮
      onClickEditSomeone(index) {
        const recommendList = uni.getStorageSync("recommend");
        this.textareaContent = recommendList[index].word;
        this.editTitle = "编辑常用语";
        this.editIndex = index;
        this.coverFlag = true;
      },
      // 删除某条常用语按钮
      onClickDelteSomeone(index) {
        uni.showModal({
          title: "删除常用语",
          content: "您确定要删除该常用语吗？",
          success: (res) => {
            if (res.confirm == true) {
              const recommendList = uni.getStorageSync("recommend");
              recommendList.splice(index, 1);
              uni.setStorageSync("recommend", recommendList);
              modify_recommend({
                commonWords: recommendList
              }).then((res) => {
                uni.showToast({
                  title: "删除成功",
                  duration: 1500
                });
                setTimeout(() => {
                  this.textareaContent = "";
                  this.editIndex = null;
                  this.coverFlag = false;
                }, 1500);
                get_recommend().then((res) => {
                  uni.setStorageSync("recommend", res[0].commonWords);
                  this.commonWordsMatch = uni.getStorageSync("recommend");
                  this.commonWordsMatchBackUp = this.commonWordsMatch;
                });
              });
            } else if (res.cancel == true) {

            }
          }
        });
      },
      // 点击透明遮罩
      clickBulrCover() {
        // 关闭常用语
        this.$emit('close', {
          detail: {
            key: '0'
          }
        });
      },
      // 搜索常用语
      wordsInput(e) {
        this.words = e.detail.value;
        if (this.words == "" || this.words == undefined) {
          this.commonWordsMatch = this.commonWordsMatchBackUp
        } else {
          this.commonWordsMatch = [];
          this.commonWordsMatchBackUp.forEach(item => {
            if (item.word.indexOf(e.detail.value) > -1) {
              this.commonWordsMatch.push(item);
            }
          });
        }

      },
      // 点击某条常用语
      sendMessage(word) {
        this.$emit('sendMessage', {
          detail: {
            message: word
          }
        });
      },
      // 编辑框文本改变回调
      onTextareaContentChange(event) {
		// console.log('event:', event);
        // const value = event.detail.value;
        //this.nowWords = value.length;
      }
    }
  };
</script>
<style>
  @import './index.css';
</style>
