<script setup>
import { useRouter } from 'vue-router'
import musicIndex from '@/components/musicIndex.vue'
import pianoIndex from '@/components/pianoIndex.vue'
const router = useRouter()

const goToPage = () => {
  router.push('/')
}
</script>

<template>
  <div class="container">
    <header class="header">
      <h1 class="title">花有重开日，人可再少年</h1>
    </header>

    <main class="main-content">
      <piano-index></piano-index>
      <div class="btn">
        <el-button type="warning" plain style="width: 200px" @click="goToPage"
          >从这里开始</el-button
        >
      </div>
    </main>

    <footer class="footer">
      <music-index></music-index>
    </footer>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: url(@/assets/picture/pic25.JPG);
  background-size: cover; /* 背景图像覆盖整个元素 */
  background-position: center; /* 居中对齐 */
  background-repeat: no-repeat; /* 不重复 */
}

.header {
  margin-top: 20px;
  margin-bottom: 20px;
}

.title {
  color: #f0f182;
  font-size: 50px;
  font-weight: 800; /*设置字体粗细*/
  text-shadow: 1px 0px #ffd700, 1px 2px #fffacd, 3px 1px #ffd700, 2px 3px #fffacd, 4px 2px #ffd700,
    4px 4px #fffacd, 5px 3px #ffd700, 5px 5px #fffacd, 7px 4px #ffd700, 6px 6px #fffacd,
    8px 5px #ffd700, 7px 7px #fffacd, 9px 6px #ffd700, 9px 8px #fffacd, 11px 7px #ffd700; /*设置文字阴影*/
}
.btn {
  margin: 30px auto;
  text-align: center;
}
.accordion {
  width: 400px;
  padding: 20px;
  text-align: center;
}
.musicContainer {
  position: relative;
  padding: 20px 30px;
  height: 70px;
  width: 420px;
  background-color: #fff;
  border-radius: 15px;
  box-shadow: 0 20px 20px 0 rgba(8, 182, 212, 0.822);
  display: flex;
  z-index: 10;
}
</style>