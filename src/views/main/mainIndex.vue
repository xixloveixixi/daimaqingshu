<template>
  <div class="navbar">
    <h1 class="navbar-title">活出一个强大到温柔的小宇宙</h1>
    <div class="navbar-buttons">
      <el-button
        :class="{ active: activeButton === 'story' }"
        @click="navigate('/main/story', 'story')"
        type="warning"
        plain
        >17年
      </el-button>
      <el-button
        :class="{ active: activeButton === 'write' }"
        @click="navigate('/main/write', 'write')"
        type="warning"
        plain
        >写给你
      </el-button>
      <el-button
        :class="{ active: activeButton === 'storyline' }"
        @click="navigate('/main/storyline', 'storyline')"
        type="warning"
        plain
        >花有重开日
      </el-button>
      <el-button
        :class="{ active: activeButton === 'end' }"
        @click="navigate('/main/end', 'end')"
        type="warning"
        plain
        >人可再少年
      </el-button>
    </div>
  </div>
  <router-view></router-view>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
const activeButton = ref('');

const navigate = (page, button) => {
  router.push(page);
  activeButton.value = button;
}

// 在组件加载时根据当前路由设置 activeButton
onMounted(() => {
  const currentPath = route.path; // 获取当前路由路径
  if (currentPath === '/main/story') {
    activeButton.value = 'story';
  } else if (currentPath === '/main/write') {
    activeButton.value = 'write';
  } else if (currentPath === '/main/storyline') {
    activeButton.value = 'storyline';
  } else if (currentPath === '/main/end') {
    activeButton.value = 'end';
  }
});
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fff8c4;
  padding: 20px;
  z-index: 999;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* 添加阴影 */
}

.navbar-title {
  color: #f57f20; /* 深黄色 */
  font-size: 24px;
}

.navbar-buttons .el-button {
  margin-left: 10px;
}

/* 新增样式使激活按钮显得与众不同 */
.active {
  background-color: #f57f20; /* 高亮背景色 */
  color: white; /* 高亮字体颜色 */
}
</style>
