<template>
  <aside class="layout-sidebar" :class="{ collapsed, collapsible: sidebarCollapsible }" :style="{ width: collapsed ? collapsedSidebarWidth : sidebarWidth }">
    <div class="sidebar-header" v-if="layoutMode === 'vertical' && showLogo">
      <slot name="sidebar-logo">
        <div class="sidebar-logo">{{ title }}</div>
      </slot>
    </div>
    <nav class="sidebar-nav">
      <slot name="sidebar-nav">
        <div class="nav-placeholder">侧边导航</div>
      </slot>
    </nav>
    <button v-if="sidebarCollapsible" class="sidebar-toggle-btn" @click="$emit('toggle')">
      {{ collapsed ? '展开' : '折叠' }}
    </button>
  </aside>
</template>

<script setup lang="ts">
defineProps<{
  layoutMode: string
  title: string
  showLogo: boolean
  sidebarCollapsible: boolean
  collapsed: boolean
  sidebarWidth: string
  collapsedSidebarWidth: string
}>()
defineEmits(['toggle'])
</script>

<style scoped lang="scss">
// ...可复用原有sidebar样式...
</style>
