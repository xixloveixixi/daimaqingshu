# yuan-demo

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Customize configuration

See [Vite Configuration Reference](https://vitejs.dev/config/).

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Compile and Minify for Production

```sh
pnpm build
```

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```

## layout

#### 1、手风琴组件

```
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
ul li:hover {
  width: 400px;
}
ul li:hover span {
  text-align: center;
}
</style>
```

#### 2.音乐播放器

这个真的搞了很久，是git里面借鉴的别人的，然后修改了它的样式

```
<template>
  <!-- 两个 -->
  <div class="musicContainer isPlay">
    <!-- 多出来的那一截 -->
    <div class="musicInfo">
      <!-- 标题 -->
      <div class="musicTitle">{{ curMusic.title }}</div>
      <!-- 进度条 -->
      <div class="progressContainer" ref="progressContainerRef" @click="setProgress">
        <div class="progress" :style="{ width: curProgress }"></div>
      </div>
    </div>
    <!-- 图片 -->
    <div class="musicCover">
      <img :src="curMusic.cover" alt="" />
    </div>
    <!-- 控制台 -->
    <div class="musicControls">
      <div class="actionBtn" @click="changeSong('pre')">
        <el-icon><ArrowLeftBold /></el-icon>
      </div>
      <div class="actionBtn" @click="playSong">
        <el-icon><VideoPause /></el-icon>
      </div>
      <div class="actionBtn" @click="changeSong('next')">
        <el-icon><ArrowRightBold /></el-icon>
      </div>
    </div>
    <!-- 播放音乐的 -->
    <audio
      ref="audioRef"
      @timeupdate="updateProgress"
      @ended="changeSong('next')"
      :src="curMusic.link"
    ></audio>
  </div>
</template>
<style lang="less">
.musicContainer {
  position: relative;
  padding: 20px 30px;
  margin-top: 40px;
  height: 100px;
  width: 420px;
  background-color: #fff;
  border-radius: 15px;
  box-shadow: 0 20px 20px 0 rgba(8, 182, 212, 0.822);
  display: flex;
  z-index: 10;
}

.musicInfo {
  position: absolute;
  top: 0;
  left: 30px;
  width: 360px;
  background-color: rgba(255, 255, 255, 0.5);
  border-radius: 15px 15px 0 0;
  padding: 10px 10px 10px 150px;
  opacity: 0;
  transform: translateY(0%);
  transition: transform 0.3s ease-in, opacity 0.3s ease-in;

  .musicTitle {
    font-size: 16px;
    line-height: 22px;
  }

  .progressContainer {
    margin: 10px 0;
    height: 4px;
    width: 100%;
    background-color: #fff;
    border-radius: 5px;
    cursor: pointer;

    .progress {
      height: 100%;
      width: 0%;
      background-color: #0decfc;
      border-radius: inherit;
      transition: width 0.1s linear;
    }
  }
}

.musicCover {
  position: relative;
  top: -50px;
  width: 110px;
  height: 110px;
  margin-right: 30px;

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background-color: #fff;
  }

  img {
    height: inherit;
    width: inherit;
    border-radius: 50%;
    object-fit: cover;
    animation: rotate 3s linear infinite;
    animation-play-state: paused;
  }
}

.musicControls {
  width: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;

  .actionBtn {
    background-color: #fff;
    color: #0decfc;
    cursor: pointer;
    font-size: 20px;
    padding: 10px;
    margin: 0 20px;
  }

  .actionBtnBig {
    color: #0cdae9;
    font-size: 30px;
  }
}

// 播放状态
.musicContainer.isPlay {
  .musicInfo {
    opacity: 1;
    transform: translateY(-100%);
  }

  .musicCover {
    img {
      animation-play-state: running;
    }
  }
}

@keyframes rotate {
  from {
    transform: rotate(0);
  }

  to {
    transform: rotate(360deg);
  }
}
</style>
```

下面这一部分搞了很久，最开始是在list里面直接引入的，发现一直不行，然后像下面这个就可以了(后面很多都是无法直接引入的都要这样)

```

<script setup>
import { ref, onMounted, nextTick } from 'vue';
import { ArrowLeftBold, ArrowRightBold, VideoPause } from '@element-plus/icons-vue';
import m1 from '@/assets/music/哼.mp3';
import m2 from '@/assets/music/侥幸者.mp3';
import p1 from '@/assets/picture/pic12.jpg';
import p2 from '@/assets/picture/pic2.jpg';
// 音乐列表
const musicList = [
  {
    title: '哼',
    link: m1,
    cover: p1,
  },
  {
    title: '侥幸者',
    link: m2,
    cover: p2,
  }
];

// 当前音乐、索引和进度
const curIndex = ref(0);
const curMusic = ref(musicList[curIndex.value]);
const curProgress = ref('0%');
const progressContainerRef = ref(null);
const isPlay = ref(false);
const audioRef = ref(null);
// 播放或暂停歌曲
const playSong = async () => {
  try {
    isPlay.value = !isPlay.value;
    if (isPlay.value) {
      await audioRef.value.play();
      console.log('成功播放');
    } else {
      audioRef.value.pause();
      console.log('成功暂停');
    }
  } catch (error) {
    console.error('播放音频时发生错误:', error);
  }
};

// 更改歌曲
const changeSong = async (cmd) => {
  try {
    if (cmd === 'pre') {
      curIndex.value--;
      if (curIndex.value < 0) curIndex.value = musicList.length - 1;
    } else if (cmd === 'next') {
      curIndex.value = (curIndex.value + 1) % musicList.length;
    }

    curMusic.value = musicList[curIndex.value];
    audioRef.value.src = curMusic.value.link;

    if (isPlay.value) { // 如果当前为播放状态，则切换歌曲后继续播放
      await audioRef.value.play();
    }
  } catch (error) {
    console.error('更改歌曲时发生错误:', error);
  }
};
// 进度条模块
const updateProgress = (e) => {
  const { duration, currentTime } = e.target;
  const progressPercent = (currentTime / duration) * 100;
  curProgress.value = `${progressPercent}%`;
};
// 设置进度条
const setProgress = (e) => {
  const width = progressContainerRef.value.clientWidth;
  const clickX = e.offsetX;
  audioRef.value.currentTime = (clickX / width) * audioRef.value.duration;
};

// 初始化时设置当前音乐
onMounted(async () => {
  try {
    audioRef.value.src = curMusic.value.link;
    await nextTick(); // 等待 DOM 更新
  } catch (error) {
    console.error('初始化时发生错误:', error);
  }
});
</script>
```

## story

### 1、组件1：具名插槽

```
<template>
  <div class="container">
    <div class="box1">
      <div class="picture"><slot name="image"></slot></div>
      <p><slot name="text"></slot></p>
    </div>
  </div>
</template>

<script setup>

</script>


<style lang="less">
.box1 {
  width: 300px;
  height: 200px;
  background-color: #fff;
  position: relative;
  padding: 0 10px;
  &:hover {
    transition-duration: 1s;
    height: 400px;
    .picture {
      top: -100px;
    }
    p {
      opacity: 1;
    }
  }
  .picture {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 250px;
    height: 250px;
    img {
      width: 100%;
      height: 100%;
    }
  }
  p {
    width: 90%;
    position: absolute;
    padding: 0 15px;
    text-align: left;
    top: 80px;
    left: 0;
    opacity: 0;
  }
}
</style>
```

### 2、组件2：涉及到背景这样的属性值在组件与主页面之间的传递

```
<template>
  <div class="box2">
    <!-- 关于背景图的传递
    1、:style -->
    <div class="container" :style="containerStyle">
      <div class="text">
        <div class="inner">
          <slot name="title"></slot>
          <slot name="content"></slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, computed } from 'vue';

// 3、定义 props(父传子)
const props = defineProps({
  background: {
    type: String,
    required: true, // 如果背景是必需的，可以添加 required 属性
  }
});

// 2、使用 computed 来计算样式
const containerStyle = computed(() => ({
  backgroundImage: `url(${props.background})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
}));
</script>

<style lang="less">
.box2 {
  .container {
    width: 400px;
    height: 250px;
    position: relative;
    overflow: hidden;
    border: 2px solid #fff;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
    &:hover {
      .text {
        transition-duration: 1s;
        bottom: -150px;
        p {
          opacity: 1;
        }
      }
    }
    .text {
      color: #666;
      overflow: hidden;
      position: absolute;
      bottom: -270px;
      left: 0;
      background-color: Lavender;
      padding: 0 10px;
      width: calc(100% - 20px);
      height: 300px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      .inner {
        position: absolute;
        top: 0;
        h3 {
          font-size: 24px;
          text-align: center;
        }
        p {
          font-size: 16px;
        }
      }
    }
  }
}
</style>
```

## write

这里是扒的源代码，但是它是html,vue3里面有些js的语法好像不能正确识别，所以这里是写好html后，直接在vue里面引用的

```
<template>
  <div class="wrap">
    <iframe ref="iframe" :src="htmlSrc" width="100%" height="680px" frameborder="0"></iframe>
  </div>
</template>

<script>
export default {
  data() {
    return {
      htmlSrc: '/public/love/writeIndex.html', // 注意: 直接写 static ,前面不需要加任何路径和字符。
    };
  },
}
</script>

<style lang="scss" scoped>
.wrap {
  height: 680px; /* 确保 wrap 有一个合理的高度 */
  overflow: hidden; /* 隐藏超出部分，如果需要的话 */
}
</style>

```

这也是我找到比较简便的方式了嘿嘿

## storyline

#### 1、时间线组件

就是用的element自带的组件

```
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
```

#### 2、标题部分

最开始重合，后面飘出来字

新样式 letter-spacing

```

  @keyframes textMove {
    0% {
      letter-spacing: -30px;
    }
    100% {
      letter-spacing: 0;
    }
  }
```

#### 3、打字机样式

[Vue3 打字机特效 | LKaiLi (liukaili.netlify.app)](https://liukaili.netlify.app/blogs/docs/vue3/1.4_vue3_typewriter.html#vue3%E5%AE%9E%E7%8E%B0%E6%89%93%E5%AD%97%E6%9C%BA%E7%9A%84%E7%BB%84%E4%BB%B6)

1、下载插件

```
npm i vue3typed
```

2、main.js

```
// 导入打字机
import vuetyped from 'vue3typed'
// 设置Vue3的全局方法实例
// 代替Vue2的 Vue.use的全局方法
const app = createApp(App)
// 挂载打字机的全局方法 .use(vuetyped) 请无视.use(store).use(router)
app.use(vuetyped).use(store).use(router)
// 挂载实例
app.mount('#app')
```

3、使用

```
<template>
  <div>
      <vuetyped :strings="['面试官你好', '我叫刘凯利', '来自天津']" :loop="true" :smart-backspace="true">
        <div class="typing" />
      </vuetyped>
  </div>
</template>

```

注意！！！这样子的输入只会删除前一句，才能打印后一句，要想输入多句可以看以下代码

用的vue3自带的打字机组件

```
<VueTyped
      :strings="typedStrings1"          <!-- 要打字的字符串数组 -->
      :typeSpeed="50"                   <!-- 每个字符之间的打字速度，单位为毫秒 -->
      :backSpeed="30"                   <!-- 删除字符时的速度，单位为毫秒 -->
      :loop="false"                     <!-- 是否循环显示字符串，false 表示只显示一次 -->
      :smartBackspace="false"           <!-- 是否智能删除，仅删除当前单词，false 表示逐个字符删除 -->
      :showCursor="true"                <!-- 是否显示光标，true 表示显示 -->
      :contentType="'html'"             <!-- 内容类型，'html' 允许使用 HTML 标签 -->
      :cursorChar="'|'"                 <!-- 自定义光标字符，这里使用竖线符号 -->
      class="vue-typed"                 <!-- 为组件添加自定义 CSS 类 -->
    ></VueTyped>
```

```
const typedStrings1 = ref([
  " 飞机掠过整个城市里其实没人有关系 <br> 不管慢慢熟 点点头 停停走 ......"
]);
```

这样才能多段输入

#### 4、3d立体旋转

烟花也是引入的html

3d旋转就是先排布好正方体然后让它们旋转

## end

点击图片传递图片的地址，这里也是直接引入没有效果，如下图才有效果

```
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

```

## main

1、点击按钮，按钮变化样式

2、从layout进去，第一个按钮默认自带样式

```
const activeButton = ref('story');
```

但是这样刷新的话，页面与按钮无法对应

可以使用 Vue Router 提供的路由信息来确定当前激活的按钮

```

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
```
