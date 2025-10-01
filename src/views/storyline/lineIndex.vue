<template>
  <div class="main">
    <div class="timeline">
      <timeLine></timeLine>
    </div>
    <div class="title">
      <h2 class="text">{{ text }}</h2>
    </div>

    <VueTyped
      :strings="typedStrings1"
      :typeSpeed="50"
      :backSpeed="30"
      :loop="false"
      :smartBackspace="false"
      :showCursor="true"
      :contentType="'html'"
      :cursorChar="'|'"
      class="vue-typed"
    ></VueTyped>
    <div class="btn float-gradient" @click="goToNextPage"><span>Let's go</span></div>
    <audio autoplay loop>
      <source src="@/assets/music/哼.mp3" type="audio/mpeg" />
      您的浏览器不支持音频播放。
    </audio>
  </div>
</template>
<script setup>
import timeLine from '@/components/timeLine.vue';
import { ref } from 'vue';
import { useRouter } from 'vue-router'; // 导入 useRouter
const router = useRouter(); // 使用 useRouter 钩子
const text = ref("哼--张远");
const typedStrings1 = ref([
  " 飞机掠过整个城市里其实没人有关系 <br> 不管慢慢熟 点点头 停停走 <br> 最后还是没接受 <br> 喜欢雨天发呆的我 <br> 喜欢看车窗外的你 <br> 外面没有别人只有自己 <br> 这世界唯一不变的就是一切 <br> 都会改变 <br> 加些命运指点不用太狗血 <br> 你我就分道两边 <br> 今天的我 明天的你 <br> 究竟会到哪里 <br> 努力无所谓你的无所谓 <br> 不安的世界 不慢的时间 <br> 还是给自己留一些 <br> 不爱的自己 不该的自省 <br> 我们都不太清醒 <br> 不堪的记忆 不甘的自己 <br> 不管他什么是曾经 <br> 不想起你吝啬只言片语 <br> 醍醐灌顶我不强求在 <br> 好几场大雨之后 <br> 这世界有点痛以后才懂慢点揉 <br> 才能快点走 <br> 今天的我 明天的你 <br> 究竟会到哪里 <br> 我无所谓你的无所谓 <br> 不安的世界 不慢的时间 <br> 还是给自己留一些 <br> 不爱的自己 不该的自省 <br> 我们都不太清醒 <br> 不堪的记忆 不甘的自己 <br> 不管他什么是曾经 <br> 不想起你吝啬只言片语 <br> 不一定原谅所有 <br> 不怕多少个白昼 <br> 跟自己和平分手 <br> 不管越不越过山丘"
]);

const goToNextPage = () => {
  router.push('/main/storyline/line'); // 使用 router 对象进行导航
}
</script>


<style lang="less" scoped>
.main {
  background-color: #fffff0; // 修正背景颜色属性的语法
  width: 100%;
  height: 2000px;
  .title {
    float: left;
    margin-top: 100px;
    margin-left: 200px;
    .text {
      font-size: 30px;
      letter-spacing: -16px;
      color: Yellow; /*设置文字颜色*/
      text-shadow: 0 8px 10px Orange; /*设置文字阴影*/
      font-weight: bolder; /*设置文字宽度*/
      animation: textMove 1s linear 1 forwards;
    }
  }
  .timeline {
    float: right;
    margin-right: 100px;
    // margin-top: 100px;
  }

  .vue-typed {
    float: left;
    color: #666;
    letter-spacing: 2px;
    margin-top: 50px;
    margin-left: 100px;
    width: 500px;
  }
  @keyframes textMove {
    0% {
      letter-spacing: -30px;
    }
    100% {
      letter-spacing: 0;
    }
  }
  .btn {
    display: block;
    width: 200px;
    height: 100px;
    border-radius: 10%;
    background-color: yellow;
    line-height: 100px;
    color: #fffff0;
    margin: 1200px auto;
    transform: translate(-50% 50%);
    text-align: center;
    font-size: 20px;
    padding: 0 30px;
  }
  .float-gradient {
    background: linear-gradient(-45deg, #990066, #ffcc00, #cc0033);
    background-size: 500% 500%;
    animation: moiveAnimation 15s infinite;
  }
  @keyframes moiveAnimation {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }
}
</style>

