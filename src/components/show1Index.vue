<template>
  <div class="container">
    <div class="box1">
      <!-- 利用slot具名插槽来放置图片以及文字 -->
      <div class="picture"><slot name="image"></slot></div>
      <p><slot name="text"></slot></p>
    </div>
  </div>
</template>

<script setup>

</script>


<style lang="less">
.box1 {
  width: 300px;
  height: 200px;
  background-color: #fff;
  position: relative;
  padding: 0 10px;
  &:hover {
    transition-duration: 1s;
    height: 400px;
    .picture {
      top: -100px;
    }
    p {
      opacity: 1;
      transition-duration: 2s;
    }
  }
  .picture {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 250px;
    height: 250px;
    img {
      width: 100%;
      height: 100%;
    }
  }
  p {
    width: 90%;
    position: absolute;
    padding: 0 15px;
    text-align: left;
    top: 80px;
    left: 0;
    opacity: 0;
  }
}
</style>