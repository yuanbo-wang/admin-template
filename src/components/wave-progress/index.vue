<template>
  <div class="container">
    <div class="wave" :style="waveStyle"></div>
    <p>{{ percentage }}%</p>
  </div>
</template>

<script setup>
import { computed } from 'vue';

// 接收外部传入的进度百分比，默认90%
const props = defineProps({
  percentage: {
    type: Number,
    default: 90,
    validator: (value) => value >= 0 && value <= 100
  },
  // 可选配置项
  size: {
    type: Number,
    default: 200
  },
  color: {
    type: String,
    default: 'rgb(118, 218, 255)'
  },
  borderWidth: {
    type: Number,
    default: 5
  }
});

// 根据进度计算波浪的位置
const waveStyle = computed(() => {
  // 计算波浪顶部位置，进度越高，波浪越向上
  const top = 100 - props.percentage;
  return {
    clipPath: `inset(${top}% 0 0 0)`
  };
});
</script>

<style lang="less" scoped>
.container {
  position: relative;
  width: v-bind('size + 2 * borderWidth')px;
  height: v-bind('size + 2 * borderWidth')px;
  padding: v-bind('borderWidth')px;
  border: v-bind('borderWidth')px solid v-bind('color');
  border-radius: 50%;
  overflow: hidden;
}
.wave {
  position: relative;
  width: v-bind('size')px;
  height: v-bind('size')px;
  background-color: v-bind('color');
  border-radius: 50%;
  transform-origin: center;

  &::before,
  &::after {
    content: '';
    position: absolute;
    width: v-bind('size * 2')px;
    height: v-bind('size * 2')px;
    top: 0;
    left: 50%;
    background-color: rgba(255, 255, 255, 0.4);
    border-radius: 45%;
    transform: translate(-50%, -70%) rotate(0);
    animation: rotate 6s linear infinite;
    z-index: 1;
  }

  &::after {
    border-radius: 47%;
    background-color: rgba(255, 255, 255, 0.9);
    transform: translate(-50%, -70%) rotate(0);
    animation: rotate 10s linear -5s infinite;
    z-index: 2;
  }
}

p {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: v-bind('size * 0.18')px;
  color: #000;
  font-weight: bold;
  z-index: 10;
  margin: 0;
}

@keyframes rotate {
  50% {
    transform: translate(-50%, -73%) rotate(180deg);
  }
  100% {
    transform: translate(-50%, -70%) rotate(360deg);
  }
}
</style>
