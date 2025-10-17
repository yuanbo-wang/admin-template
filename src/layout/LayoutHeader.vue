<template>
  <header
    class="layout-header"
    :style="{ height: headerHeight }"
    :class="{ 'with-sidebar': showSidebar }"
  >
    <div class="header-content">
      <div
        class="logo-section"
        v-if="showLogo"
        @click="goHome"
        style="cursor: pointer"
      >
        <slot name="logo">
          <div class="default-logo">{{ title }}</div>
        </slot>
      </div>
      <!-- 顶部导航组件 -->
      <HeaderNav
        v-if="layoutMode === 'horizontal' || layoutMode === 'mixed'"
        :menus="menus"
      />
    </div>
  </header>
</template>

<script setup lang="ts">
import HeaderNav from "./HeaderNav.vue";
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";

const props = defineProps<{
  layoutMode: string;
  title: string;
  username: string;
  showLogo: boolean;
  showBreadcrumb: boolean;
  showSidebar: boolean;
  headerHeight: string;
}>();
defineEmits(["logout"]);

const router = useRouter();
const goHome = () => {
  router.push("/");
};

// 这里根据路由自动生成菜单（示例，实际可根据需要调整）
const menus = computed(() => {
  // 递归生成多级菜单，带 icon
  function mapRoute(route: any) {
    return {
      path: route.path || "/",
      name: route.name,
      title: route.meta?.title || route.name,
      icon: route.meta?.icon, // 新增icon
      children: route.children ? route.children.map(mapRoute) : undefined
    };
  }
  return router.options.routes[0]?.children?.map(mapRoute) || [];
});
</script>

<style scoped lang="scss">
.layout-header {
  height: var(--header-height, 64px);
  background: #fff;
  border-bottom: 1px solid #e8e8e8;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  z-index: 1000;

  .header-content {
    display: flex;
    align-items: center;
    height: 100%;
    padding: 0 16px;
  }

  .logo-section {
    margin-right: 24px;
    width: 300px;
    display: flex;
    justify-content: center;
    cursor: pointer;

    .default-logo {
      font-size: 18px;
      font-weight: 600;
      color: #1890ff;
    }
  }

  .top-nav {
    flex: 1;

    .nav-placeholder {
      color: #666;
      font-size: 14px;
    }
  }

  .header-tools {
    .user-section {
      display: flex;
      align-items: center;
      gap: 12px;

      .username {
        color: #333;
        font-size: 14px;
      }

      .logout-btn {
        padding: 4px 12px;
        border: 1px solid #d9d9d9;
        border-radius: 4px;
        background: #fff;
        color: #666;
        cursor: pointer;
        transition: all 0.2s;

        &:hover {
          color: #1890ff;
          border-color: #1890ff;
        }
      }
    }
  }

  &.with-sidebar {
    .header-content {
      // padding-left: calc(var(--sidebar-width, 240px) + 16px);
      transition: padding-left var(--transition-duration, 0.3s);
    }
  }
}
</style>
