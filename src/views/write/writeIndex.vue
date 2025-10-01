<template>
  <div class="wrap">
    <iframe ref="iframe" :src="htmlSrc" width="100%" height="680px" frameborder="0"></iframe>
  </div>
</template>

<script>
export default {
  data() {
    return {
      htmlSrc: '/public/love/writeIndex.html', // 注意: 直接写 static ,前面不需要加任何路径和字符。
    };
  },
}
</script>

<style lang="scss" scoped>
.wrap {
  height: 680px; /* 确保 wrap 有一个合理的高度 */
  overflow: hidden; /* 隐藏超出部分，如果需要的话 */
}
</style>
