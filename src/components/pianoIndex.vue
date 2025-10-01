<template>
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
</template>

<script>
export default {

}
</script>

<style>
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
</style>