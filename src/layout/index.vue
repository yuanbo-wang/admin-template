<template>
  <div class="layout-container" :class="layoutClasses">
    <LayoutHeader
      v-if="showTopNav"
      :layout-mode="layoutMode"
      :title="title"
      :username="username"
      :show-logo="showLogo"
      :show-breadcrumb="showBreadcrumb"
      :show-sidebar="showSidebar"
      :header-height="headerHeight"
    >
    </LayoutHeader>

    <div class="layout-body">
      <LayoutSidebar
        v-if="showSidebar"
        :layout-mode="layoutMode"
        :title="title"
        :show-logo="showLogo"
        :sidebar-collapsible="sidebarCollapsible"
        :collapsed="collapsed"
        :sidebar-width="sidebarWidth"
        :collapsed-sidebar-width="collapsedSidebarWidth"
        @toggle="toggleSidebar"
      >
        <template #sidebar-logo><slot name="sidebar-logo" /></template>
        <template #sidebar-nav><slot name="sidebar-nav" /></template>
      </LayoutSidebar>

      <LayoutMain
        :show-breadcrumb="showBreadcrumb"
        :show-sidebar="showSidebar"
        :collapsed="collapsed"
      >
        <template #breadcrumb><slot name="breadcrumb" /></template>
        <router-view />
      </LayoutMain>
    </div>

    <LayoutFooter v-if="showFooter">
      <template #footer><slot name="footer" /></template>
    </LayoutFooter>
  </div>
</template>
<script lang="ts">

</script>
<script setup lang="ts">
import { computed, ref } from "vue";
import LayoutHeader from "./LayoutHeader.vue";
import LayoutSidebar from "./LayoutSidebar.vue";
import LayoutMain from "./LayoutMain.vue";
import LayoutFooter from "./LayoutFooter.vue";

// Props 定义
interface LayoutProps {
  /** 布局模式: horizontal(顶部导航) | vertical(侧边导航) | mixed(混合模式) */
  layoutMode?: "horizontal" | "vertical" | "mixed";
  /** 系统标题 */
  title?: string;
  /** 用户名 */
  username?: string;
  /** 是否显示Logo */
  showLogo?: boolean;
  /** 是否显示面包屑 */
  showBreadcrumb?: boolean;
  /** 是否显示底部 */
  showFooter?: boolean;
  /** 侧边栏是否可折叠 */
  sidebarCollapsible?: boolean;
  /** 侧边栏初始折叠状态 */
  sidebarCollapsed?: boolean;
  /** 侧边栏宽度 */
  sidebarWidth?: string;
  /** 折叠后侧边栏宽度 */
  collapsedSidebarWidth?: string;
  /** 顶部导航栏高度 */
  headerHeight?: string;
}
// 先只做了horizontal    遇到vertical和mixed再说 

const props = withDefaults(defineProps<LayoutProps>(), {
  layoutMode: "horizontal",
  title: "后台管理系统",
  username: "用户",
  showLogo: true,
  showBreadcrumb: false,
  showFooter: false,
  sidebarCollapsible: true,
  sidebarCollapsed: false,
  sidebarWidth: "240px",
  collapsedSidebarWidth: "64px",
  headerHeight: "64px"
});
// import { useAutofit } from "@hooks/useAutofit";
// useAutofit({
//   dh: 1080,
//   dw: 1920,
//   el: ".layout-main",
//   limit: 0.1,
//   ignore: [
//     'div[class*="context-menu"]',
//     'div[class*=".v-binder-follower-container"]'
//   ],
//   resize: true
// });
// Events
const emit = defineEmits<{
  logout: [];
  sidebarToggle: [collapsed: boolean];
}>();

// 响应式状态
const collapsed = ref(props.sidebarCollapsed);

// 计算属性
const showTopNav = computed(() => {
  return props.layoutMode === "horizontal" || props.layoutMode === "mixed";
});

const showSidebar = computed(() => {
  return props.layoutMode === "vertical" || props.layoutMode === "mixed";
});

const layoutClasses = computed(() => {
  return [
    `layout-${props.layoutMode}`,
    {
      "sidebar-collapsed": collapsed.value && showSidebar.value,
      "has-header": showTopNav.value,
      "has-sidebar": showSidebar.value,
      "has-footer": props.showFooter
    }
  ];
});

const toggleSidebar = () => {
  if (props.sidebarCollapsible) {
    collapsed.value = !collapsed.value;
    emit("sidebarToggle", collapsed.value);
  }
};

// 暴露方法供父组件调用
defineExpose({
  toggleSidebar,
  collapsed: computed(() => collapsed.value)
});
</script>

<style scoped lang="scss">
.layout-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;

  // CSS 变量定义
  --header-height: v-bind(headerHeight);
  --sidebar-width: v-bind(sidebarWidth);
  --collapsed-sidebar-width: v-bind(collapsedSidebarWidth);
  --transition-duration: 0.3s;
}

/* 顶部导航栏 */
.layout-header {
  height: var(--header-height);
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
      padding-left: calc(var(--sidebar-width) + 16px);
      transition: padding-left var(--transition-duration);
    }
  }
}

/* 主体容器 */
.layout-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}

/* 侧边栏 */
.layout-sidebar {
  width: var(--sidebar-width);
  background: #001529;
  transition: width var(--transition-duration);
  overflow-x: hidden;
  overflow-y: auto;

  .sidebar-header {
    height: var(--header-height);
    display: flex;
    align-items: center;
    padding: 0 16px;
    border-bottom: 1px solid #002140;

    .sidebar-logo {
      color: #fff;
      font-size: 18px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  .sidebar-nav {
    padding: 16px 0;

    .nav-placeholder {
      color: rgba(255, 255, 255, 0.65);
      padding: 0 16px;
      font-size: 14px;
    }
  }

  &.collapsed {
    width: var(--collapsed-sidebar-width);

    .sidebar-logo,
    .nav-placeholder {
      opacity: 0;
    }
  }
}

/* 主内容区域 */
.layout-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #f5f5f5;

  .breadcrumb-section {
    padding: 12px 16px;
    background: #fff;
    border-bottom: 1px solid #e8e8e8;

    .default-breadcrumb {
      color: #666;
      font-size: 14px;
    }
  }

  .main-content {
    flex: 1;
    padding: 16px;
    overflow: auto;

    .content-placeholder {
      padding: 48px;
      text-align: center;
      color: #999;
      font-size: 16px;
      background: #fff;
      border-radius: 6px;
      border: 1px dashed #d9d9d9;
    }
  }
}

/* 底部 */
.layout-footer {
  padding: 16px;
  text-align: center;
  background: #fff;
  border-top: 1px solid #e8e8e8;

  .default-footer {
    color: #666;
    font-size: 14px;
  }
}

/* 布局模式样式 */
.layout-horizontal {
  .layout-header {
    .header-content {
      padding-left: 16px;
    }
  }
}

.layout-vertical {
  .layout-body {
    padding-top: 0;
  }
}

.layout-mixed {
  .layout-body {
    padding-top: 0;
  }

  &.sidebar-collapsed {
    .layout-header.with-sidebar .header-content {
      padding-left: calc(var(--collapsed-sidebar-width) + 16px);
    }
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .layout-sidebar {
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    z-index: 1001;
    transform: translateX(-100%);

    &:not(.collapsed) {
      transform: translateX(0);
    }
  }

  .layout-header.with-sidebar .header-content {
    padding-left: 16px !important;
  }

  .layout-main.with-sidebar {
    margin-left: 0 !important;
  }
}
</style>
