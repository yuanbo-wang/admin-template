<template>
  <main class="layout-main" :class="{ 'with-sidebar': showSidebar, 'sidebar-collapsed': collapsed && showSidebar }">
    <div v-if="showBreadcrumb" class="breadcrumb-section">
      <slot name="breadcrumb">
        <div class="default-breadcrumb">首页 / 当前页面</div>
      </slot>
    </div>
    <div class="main-content">
      <slot />
    </div>
  </main>
</template>

<script setup lang="ts">
defineProps<{
  showBreadcrumb: boolean
  showSidebar: boolean
  collapsed: boolean
}>()
</script>

<style scoped lang="scss">
// ...可复用原有main样式...
</style>
