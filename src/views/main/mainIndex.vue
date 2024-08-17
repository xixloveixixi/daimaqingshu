<template>
  <div class="navbar">
    <h1 class="navbar-title">活出一个强大到温柔的小宇宙</h1>
    <div class="navbar-buttons">
      <el-button @click="navigate('/main/story')" type="warning" plain>17年</el-button>
      <el-button @click="navigate('/main/write')" type="warning" plain>写给你</el-button>
      <el-button @click="navigate('/main/storyline')" type="warning" plain>花有重开日</el-button>
      <el-button @click="navigate('/main/end')" type="warning" plain>人可再少年</el-button>
    </div>
  </div>
  <router-view></router-view>
</template>


<script>
export default {
  methods: {
    navigate(page) {
      // 使用 Vue Router 跳转页面
      this.$router.push(`${page}`);
    }
  }
}
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fff8c4; /* 淡黄色 */
  padding: 20px;
}

.navbar-title {
  color: #f57f20; /* 深黄色 */
  font-size: 24px;
}

.navbar-buttons .el-button {
  margin-left: 10px;
}
</style>

