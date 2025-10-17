<template>
  <i
    :style="iconStyle"
    :class="`iconfont ${props.icon}`"
  />
</template>

<script setup>
const props = defineProps({
  icon: {
    type: String,
    default: "icon-setting-outlined"
  },
  style: {
    type: Object,
    default: () => ({})
  },
  color: {
    type: String,
    default: ""
  }
});

// 合并样式，确保是对象而不是数组
const iconStyle = computed(() => ({
  ...props.style,
  backgroundColor: props.color || 'currentColor'
}));
</script>

<style lang="less" scoped>
.iconfont {
  -webkit-background-clip: text !important;
  background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  background-color: currentColor;
  width: 20px;
  height: 20px;
  font-size: 20px;
  display: inline-block;
}
</style>
