<script setup>
import { useRouter } from 'vue-router'
import musicIndex from '@/components/musicIndex.vue'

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
      <div class="piano">
        <ul>
          <li><img src="@/assets/picture/pic2.jpg" alt="" /><span>山外</span></li>
          <li><img src="@/assets/picture/pic5.jpg" alt="" /><span>青春无恙</span></li>
          <li><img src="@/assets/picture/pic7.jpg" alt="" /><span>仰望星云</span></li>
          <li><img src="@/assets/picture/pic8.jpg" alt="" /><span>南方秋野，北方春茶</span></li>
          <li><img src="@/assets/picture/pic9.jpg" alt="" /><span>有生之年</span></li>
          <li><img src="@/assets/picture/pic12.jpg" alt="" /><span>嘉宾</span></li>
        </ul>
      </div>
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
  font-size: 2.5rem;
  background: linear-gradient(to right, #ffcc00, #ff9900);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.accordion {
  width: 400px;
  padding: 20px;
  text-align: center;
}
.piano ul {
  width: 900px;
  height: 200px;
  margin: 0 auto;
  background-color: red;
  /* 消去出去的部分 */
  overflow: hidden;
}
.piano ul li {
  float: left;
  width: 100px;
  height: 200px;
  transition: width 0.5s;
  position: relative;
}
ul li span {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 400px;
  height: 10px;
  background-color: rgba(0, 0, 0, 0.6);
  color: #fff;
  padding: 10px;
}
.btn {
  margin: 30px auto;
  text-align: center;
}
ul li img {
  width: 400px;
  height: 200px;
}
/* ul:hover li {
  width: 100px;
} */
ul li:hover {
  width: 400px;
}
ul li:hover span {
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