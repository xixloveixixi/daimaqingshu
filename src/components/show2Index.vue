<template>
  <div class="box2">
    <!-- 关于背景图的传递
    1、:style -->
    <div class="container" :style="containerStyle">
      <div class="text">
        <div class="inner">
          <slot name="title"></slot>
          <slot name="content"></slot>
        </div>
      </div>
    </div>
  </div>
</template>  
  
<script setup>  
import { defineProps, computed } from 'vue';

// 3、定义 props(父传子)  
const props = defineProps({
  background: {
    type: String,
    required: true, // 如果背景是必需的，可以添加 required 属性  
  }
});

// 2、使用 computed 来计算样式  
const containerStyle = computed(() => ({
  backgroundImage: `url(${props.background})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
}));  
</script>  
  
<style lang="less">
.box2 {
  .container {
    width: 400px;
    height: 250px;
    position: relative;
    overflow: hidden;
    border: 2px solid #fff;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
    &:hover {
      .text {
        transition-duration: 1s;
        bottom: -150px;
        p {
          opacity: 1;
        }
      }
    }
    .text {
      color: #666;
      overflow: hidden;
      position: absolute;
      bottom: -270px;
      left: 0;
      background-color: Lavender;
      padding: 0 10px;
      width: calc(100% - 20px); // 修正宽度的计算
      height: 300px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      .inner {
        position: absolute;
        top: 0;
        h3 {
          font-size: 24px;
          text-align: center;
        }
        p {
          font-size: 16px;
        }
      }
    }
  }
}
</style>