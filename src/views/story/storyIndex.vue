<template>
  <div class="flex-container">
    <div class="first">
      <show1Index>
        <template v-slot:image>
          <img src="@/assets/picture/pic29.jpg" alt="hi" />
        </template>
        <template v-slot:text>
          <p>
            2007年，张远参加湖南卫视选秀节目《快乐男声》，作为南京赛区冠军进入全国总决赛，最终获得全国第9名。
            5月16日，作为“2007快乐男声”六位分唱区冠军之一录制《快乐大本营》，并于5月26日播出。
            比赛结束后他签约天娱传媒，并发行首支个人单曲《伤城》。
          </p>
        </template>
      </show1Index>
      <show1Index>
        <template v-slot:image>
          <img src="@/assets/picture/pic30.jpg" alt="hi" />
        </template>
        <template v-slot:text>
          <p>
            2008年10月26日，至上励合成立， 张远担任队长、主唱与副领舞，并随组合发行首张EP《降临》，
            后凭借EP中的歌曲《棉花糖》获得中国歌曲排行榜的金曲奖、北京流行音乐典礼中歌榜2008年度金曲、Music
            Radio Top排行榜内地年度金曲。
            次年12月13日，张远随组合发行首张专辑《齐天大盛》，其中《和风说话的孩子》由张远作词作曲。
          </p>
        </template>
      </show1Index>
      <show1Index>
        <template v-slot:image>
          <img src="@/assets/picture/pic31.jpg" alt="hi" />
        </template>
        <template v-slot:text>
          <p>
            2019年4月，张远作为踢馆歌手参加腾讯自制选秀综艺《创造营2019》，
            那年他34岁，面对平均年龄只有二十来岁的小弟弟，他站在熟悉而陌生的舞台上，显得突兀和尴尬
            ，既然别无选择，唯有背水一战。“我不是失败者，侥幸地唱着歌......”通过演唱《侥幸者》他
            成功留在《创造营2019》舞台。花有重开日，人可再少年，这是他留个34岁的自己最好的一句话
          </p>
        </template>
      </show1Index>
    </div>
    <div class="second">
      <show2Index :background="p1">
        <template v-slot:title>
          <h3>真诚成就再就业</h3>
        </template>
        <template v-slot:content>
          <p>
            时间回到2022年4月8日，再就业男团参与录制的向往的生活衍生治愈系慢综艺欢迎来到蘑菇屋在芒果TV播出，
            六个人沉寂多年互帮互助的困境与温暖，在这个节目中真实的展现了出来，尽管遇到困难，但是他们依旧对音
            乐充满赤诚，观众也被他们的真诚所打动
          </p>
        </template>
      </show2Index>
      <show2Index :background="p2">
        <template v-slot:title>
          <h3>春晚圆梦</h3>
        </template>
        <template v-slot:content>
          <p>
            春晚这个神圣的舞台是他们共同的梦想，张远的执念“我要上春晚”人尽皆知，
            他们在2022年凭借综艺欢迎来到蘑菇屋爆火后报复性接活，
            终于几乎用尽半生力气，他们踏上了春晚的舞台，
            从快乐再出发那个破破烂烂还会漏雨的舞台到春晚这个无比荣誉的舞台，他们终于得偿所愿
          </p>
        </template>
      </show2Index>
    </div>
    <div class="third">
      <musicIndex></musicIndex>
    </div>
  </div>
</template>

<script setup>
import show1Index from '@/components/show1Index.vue';
import show2Index from '@/components/show2Index.vue'
import musicIndex from '@/components/musicIndex.vue'
import p1 from '@/assets/picture/pic13.jpeg'
import p2 from '@/assets/picture/pic23.jpg'
</script>

<style lang="less">
.flex-container {
  display: flex; /* 使用 Flexbox */
  justify-content: center; /* 在主轴上居中对齐 */
  align-items: flex-start; /* 垂直方向对齐方式 */
  height: auto;
  background: url(@/assets/picture/pic25.JPG);
  background-size: cover; /* 背景图像覆盖整个元素 */
  background-position: center; /* 居中对齐 */
  background-attachment: fixed; /* 背景图像随页面滚动 */
  background-repeat: no-repeat; /* 不重复 */
  padding-top: 20px; /* 顶部间距 */
  padding-bottom: 20px; /* 底部间距 */
  flex-wrap: wrap;

  .first {
    display: flex; /* 确保内部容器也是 Flexbox */
    justify-content: space-between; /* 在主轴上均匀分布 */
    width: 100%; /* 确保宽度占满 */
    margin: 100px;
    margin-bottom: 300px;
  }
  .second {
    display: flex; /* 确保内部容器也是 Flexbox */
    justify-content: space-between; /* 在主轴上均匀分布 */
    width: 100%; /* 确保宽度占满 */
    margin: 100px;
    show2Index {
      display: flex;
      flex: 1;
    }
  }
}
</style>
