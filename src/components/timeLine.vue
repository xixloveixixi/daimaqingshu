<template>
  <el-timeline style="max-width: 600px">
    <el-timeline-item timestamp="2007" placement="top" color="yellow">
      <el-card>
        <p>参加湖南卫视《快乐男声》比赛而出道，获得南京赛区冠军、全国第九名。</p>
      </el-card>
    </el-timeline-item>
    <el-timeline-item timestamp="2008" placement="top" color="yellow">
      <el-card>
        <p>进入至上励合组合担任队长、主唱</p>
      </el-card>
    </el-timeline-item>
    <el-timeline-item timestamp="2012" placement="top" color="yellow">
      <el-card>
        <p>所在组合获得第19届东方风云榜“最佳舞台演绎奖”。后随组合参加中央电视台春晚。</p>
      </el-card>
    </el-timeline-item>
    <el-timeline-item timestamp="2019" placement="top" color="yellow">
      <el-card>
        <p>
          张远作为踢馆歌手，参加腾讯综艺《创造营2019》演唱《侥幸者》，并成功留在《创造营2019》舞台。
        </p>
      </el-card>
    </el-timeline-item>
    <el-timeline-item timestamp="2022" placement="top" color="yellow">
      <el-card>
        <p>张远与“0713快男”参加了《欢迎来到蘑菇屋》</p>
      </el-card>
    </el-timeline-item>
    <el-timeline-item timestamp="2023" placement="top" color="yellow">
      <el-card>
        <p>张远参与音乐竞演节目《披荆斩棘的哥哥第三季》，最终成为全能唱演家族的一员。</p>
      </el-card>
    </el-timeline-item>
    <el-timeline-item timestamp="2024" placement="top" color="yellow">
      <el-card>
        <p>
          参加2024年中央广播电视总台春节联欢晚会，演唱歌曲《像你这样的朋友》，
          参加湖南卫视音乐真人秀《歌手·2024》
        </p>
      </el-card>
    </el-timeline-item>
  </el-timeline>
</template>

<script>
export default {

}
</script>

<style lang="less" scoped>
.el-timeline {
  float: right;
  margin-right: 100px;
  margin-top: 100px;

  .el-timeline-item {
    color: yellow;
    font-size: 20px; // 假设你想设置字体大小，使用 font-size 属性
  }

  .timeline-card {
    width: 45%; /* 控制卡片宽度 */
    margin-bottom: 20px; /* 卡片间距 */
    background-color: Moccasin;
  }
}
</style>