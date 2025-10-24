/*
 * @Description: 	获取用户登录信息的按钮
 * @Version: 1.0.0
 * LYW
 */
<template>
  <button class="auth-button" @tap.stop="getAuth">
    <slot></slot>
  </button>
</template>

<script>
import wxAuth from '@/utils/wxauth'
import store from '@/store'

export default {
  methods: {
    getAuth() {
      this.checkAuth().then(() => {
       //console.log('全局监听')
        this.$emit("success")
			}).catch(() => {
          this.getAuthorization().then(() => {
              this.$emit("success");
            })
            .catch((err) => {
             //console.log("fail", err);
              this.$emit("fail");
            });
        });
    },
  },
};
</script>

<style lang="scss">
.auth-button {
  background-color: transparent;
  border: none;
  padding: 0;
  height: 100%;
  width: 100%;
  &:after {
    display: none;
  }
}
</style>

