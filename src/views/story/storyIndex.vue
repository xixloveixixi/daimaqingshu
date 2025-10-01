<template>
  <div class="flex-container">
    <div class="first">
      <show1Index v-for="(item, index) in firstlist" :key="index">
        <template v-slot:image>
          <img :src="item.pic" alt="hi" />
        </template>
        <template v-slot:text>
          <p>{{ item.content }}</p>
        </template>
      </show1Index>
    </div>
    <div class="second">
      <show2Index
        v-for="(section, index) in secondSections"
        :key="index"
        :background="section.background"
      >
        <template v-slot:title>
          <h3>{{ section.title }}</h3>
        </template>
        <template v-slot:content>
          <p>{{ section.content }}</p>
          <!-- 使用数组中的内容 -->
        </template>
      </show2Index>
    </div>
    <div class="third">
      <show3Index>
        <template v-slot:title>
          <h2>三十来岁正是闯荡的年纪--披哥挑战自我</h2>
        </template>
        <template v-slot:image>
          <img src="@/assets/picture/pic32.jpg" alt="hi" />
        </template>
        <template v-slot:content>
          <p>
            一公《无数》张远唱演怯懦封闭的性格忧郁神经质的蓝色调；
            二公，张远特地去学戏腔带来《伶人》，舞美、舞蹈氛围都非常的对味，他的戏腔也是属于画龙点睛；
            三公合作的《joker》，“是小丑，也是王牌”，六种声线丝滑变换，也让张远将小丑的诙谐表现的淋漓尽致；
            四公《第一次做人》，这是一场唱哭了所有观众的一个舞台，拿下第一的成绩，张远也因为这次的舞台成为了MVP成员；
            五公《走麦田》超现实主义的舞台，超出预料的好听和易燃易爆炸风批示演唱杀疯了；
            总决赛《干杯》、《美好的事可不可以发生在我身上？》张远挣脱0713的组合力，给我们创造了更多可能，披荆斩棘展现自我。
          </p>
          <p>
            至上励合解体后，张远一直没有机会去展示唱跳的舞台，所以在二公组队时，他想和一位舞者合作，
            做自己想要的舞台。后来，徐良淘汰，张远所在的部落垫底，想着从哪里跌倒，从哪里爬起来，拒绝进入舒适圈，
            所以他也拒绝享受二公冠军队伍陈楚生部落庇护，选择继续留在王耀庆部落，观众也因为这件事情开始在网络上黑张远一直到总决赛，
            最后他也只是回应称“我当时选择谁都会被骂，选择陈楚生观众会以我总是想以0713捆绑营销骂我，
            不选择陈楚生，观众又会以我一个人总是想着单飞骂我，所以我选择顺从自己的内心。“
          </p>
          <p>
            "大家好，我是唱《伤城》的0713， 唱《棉花糖》的至上励合， 创造营的《侥幸者》，
            快乐再出发的“降智兄弟”，唱《嘉宾》的婚庆歌手，《第三季披荆斩棘的哥哥》，我是张远！"
          </p>
        </template>
      </show3Index>
      <musicIndex></musicIndex>
    </div>
  </div>
</template>

<script setup>
import show1Index from '@/components/show1Index.vue';
import show2Index from '@/components/show2Index.vue'
import show3Index from '@/components/show3Index.vue'
import musicIndex from '@/components/musicIndex.vue'
import p1 from '@/assets/picture/pic13.jpeg'
import p2 from '@/assets/picture/pic23.jpg'
import p3 from '@/assets/picture/pic29.jpg'
import p4 from '@/assets/picture/pic30.jpg'
import p5 from '@/assets/picture/pic31.jpg'

// 定义一个包含多个对象的数组 firstlist
const firstlist = [
  {
    pic: p3,
    content: `2007年，张远参加湖南卫视选秀节目《快乐男声》，作为南京赛区冠军进入全国总决赛，最终获得全国第9名。5月16日，作为“2007快乐男声”六位分唱区冠军之一录制《快乐大本营》，并于5月26日播出。比赛结束后他签约天娱传媒，并发行首支个人单曲《伤城》。`
  },
  {
    pic: p4,
    content: `2008年10月26日，至上励合成立， 张远担任队长、主唱与副领舞，并随组合发行首张EP《降临》，
              后凭借EP中的歌曲《棉花糖》获得中国歌曲排行榜的金曲奖、北京流行音乐典礼中歌榜2008年度金曲、Music
              Radio Top排行榜内地年度金曲。
              次年12月13日，张远随组合发行首张专辑《齐天大盛》，其中《和风说话的孩子》由张远作词作曲。`
  },
  {
    pic: p5,
    content: `2019年4月，张远作为踢馆歌手参加腾讯自制选秀综艺《创造营2019》，
              那年他34岁，面对平均年龄只有二十来岁的小弟弟，他站在熟悉而陌生的舞台上，显得突兀和尴尬
              ，既然别无选择，唯有背水一战。“我不是失败者，侥幸地唱着歌......”通过演唱《侥幸者》他
              成功留在《创造营2019》舞台。花有重开日，人可再少年，这是他留给34岁的自己最好的一句话。`
  }
];
const secondSections = [
  {
    title: '真诚成就再就业',
    background: p1,
    content: `时间回到2022年4月8日，再就业男团参与录制的向往的生活衍生治愈系慢综艺欢迎来到蘑菇屋在芒果TV播出，
    六个人沉寂多年互帮互助的困境与温暖，在这个节目中真实的展现了出来，尽管遇到困难，但是他们依旧对音
            乐充满赤诚，观众也被他们的真诚所打动`
  },
  {
    title: '春晚圆梦',
    background: p2,
    content: `春晚这个神圣的舞台是他们共同的梦想，张远的执念“我要上春晚”人尽皆知，
            他们在2022年凭借综艺欢迎来到蘑菇屋爆火后报复性接活，
            终于几乎用尽半生力气，他们踏上了春晚的舞台，
            从快乐再出发那个破破烂烂还会漏雨的舞台到春晚这个无比荣誉的舞台，他们终于得偿所愿`,
  }]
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
.third {
  display: flex; /* 使用 Flexbox */
  flex-direction: column; /* 垂直排列内容 */
  align-items: center; /* 横向居中对齐 */

  show3Index {
    display: flex;
    flex: 1;
  }
  musicIndex {
    display: flex;
    flex: 1;
  }
}
</style>
