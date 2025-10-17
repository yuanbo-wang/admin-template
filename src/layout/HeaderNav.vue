<template>
  <nav class="top-nav">
    <ul class="nav-list">
      <HeaderNavItem
        v-for="item in menus"
        :key="item.path || item.name"
        :item="item"
        :active-path="route.name ? String(route.name) : ''"
        @navigate="() => go(item.name)"
      />
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { defineProps, defineEmits } from 'vue'
import HeaderNavItem from './HeaderNavItem.vue'

const props = defineProps<{
  menus: Array<any>
}>()
const router = useRouter()
const route = useRoute()

const go = (name: string) => {
  console.log("🚀 ~ go ~ name:", name)
  if (name && route.name !== name) {
    router.push({name})
  }
}
</script>

<style scoped lang="scss">
.top-nav {
  flex: 1;
  .nav-list {
    display: flex;
    gap: 32px;
    margin: 0;
    padding: 0;
    list-style: none;
    li {
      color: #666;
      text-decoration: none;
      padding: 8px 12px;
      border-radius: 4px;
      transition: all 0.2s;
      cursor: pointer;
      // 鼠标移入和选中时样式一致
      &:hover,
      &.active {
        color: #1890ff;
        background: rgba(24, 144, 255, 0.12);
      }
    }
  }
}
</style>
