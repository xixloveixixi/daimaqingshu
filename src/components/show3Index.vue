<template>
  <div class="container clearfix">
    <slot name="title"></slot>
    <hr />
    <div class="image">
      <slot name="image"></slot>
      <!-- 添加一个插槽用于图片 -->
    </div>
    <div class="text">
      <slot name="content"></slot>
    </div>
  </div>
</template>

<script>
export default {}
</script>

<style lang="less" scoped>
.container {
  width: 1000px;
  height: auto; /* 不指定固定高度 */
  background-color: #f0e68c;
  padding: 20px;
  box-sizing: border-box;

  h2 {
    font-size: 24px;
    font-weight: 600;
    color: #333;
  }

  hr {
    width: 70%;
    height: 1px;
    background-color: #666;
    margin: 10px 0;
  }

  .image {
    float: right; /* 将图片浮动到右侧 */
    width: 300px;
    height: 300px;
    margin-top: -150px; /* 超出顶部100px */
    margin-right: -100px; /* 超出右侧50px */
    border-radius: 10%;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
    }
  }

  .text {
    p {
      font-size: 16px;
      color: #666;
    }
  }

  /* 清除浮动 */
  .clearfix::after {
    content: '';
    display: table;
    clear: both;
  }
}
</style>
