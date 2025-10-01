<template>
  <div class="container">
    <div class="picture">
      <span>{{ title }}</span>
      <img :src="src" alt="" />
      <div class="select">
        <div class="img" @click="select(1)">
          <img :src="pic33" alt="" />
        </div>
        <div class="img" @click="select(2)">
          <img :src="pic34" alt="" />
        </div>
        <div class="img" @click="select(3)">
          <img :src="pic35" alt="" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
const pic33 = new URL('@/assets/picture/pic33.jpg', import.meta.url).href;
const pic34 = new URL('@/assets/picture/pic34.jpg', import.meta.url).href;
const pic35 = new URL('@/assets/picture/pic35.jpg', import.meta.url).href;

const piclist = [
  { pic: pic33, title: "花有重开日，人可再少年" },
  { pic: pic34, title: "有结束，开始才有意义" },
  { pic: pic35, title: "我哭了，我又哭了" }
];

const src = ref(pic33);
const title = ref("花有重开日，人可再少年");

const select = (imageNum) => {
  src.value = piclist[imageNum - 1].pic;
  title.value = piclist[imageNum - 1].title;
}
</script>

<style lang="less" scoped>
.container {
  width: 100%;
  height: 100%;

  .picture {
    width: 600px;
    margin: 70px auto;
    position: relative;
    height: 600px;

    span {
      font-size: 30px;
      display: block;
      position: absolute;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      color: #fff;
      font-weight: bold;
      width: 330px;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .select {
      position: absolute;
      bottom: 0;
      right: 0;

      .img {
        display: inline-block;

        img {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          border: 5px solid #fff;
          margin-right: 10px;

          &:hover {
            cursor: pointer;
            opacity: 0.8;
          }
        }
      }
    }
  }
}
</style>
