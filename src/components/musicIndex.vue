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

<script setup>
import { ref, onMounted, nextTick } from 'vue';
import { ArrowLeftBold, ArrowRightBold, VideoPause } from '@element-plus/icons-vue';
import m1 from '@/assets/music/哼.mp3';
import m2 from '@/assets/music/侥幸者.mp3';
import m3 from '@/assets/music/落魄.mp3';
import m4 from '@/assets/music/棉花糖.mp3';
import p1 from '@/assets/picture/pic15.jpg';
import p2 from '@/assets/picture/pic14.jpg';
import p3 from '@/assets/picture/pic19.jpg';
import p4 from '@/assets/picture/pic24.jpg';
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
  },
  {
    title: '落魄',
    link: m3,
    cover: p3,
  },
  {
    title: '棉花糖',
    link: m4,
    cover: p4,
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

<style lang="less">
.musicContainer {
  position: relative;
  padding: 10px 10px;
  margin-top: 55px;
  height: 100px;
  width: 400px;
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
  width: 400px;
  background-color: rgba(255, 255, 255, 0.5);
  border-radius: 15px 15px 0 0;
  padding: 10px 10px 10px 100px;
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