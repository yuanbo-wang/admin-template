# Layout 组件使用说明

这是一个灵活的后台管理系统布局组件，支持多种导航结构配置。

## 功能特性

- 🎨 **多布局模式**：支持顶部导航、侧边导航、混合导航三种模式
- 🎯 **高度可配置**：通过 props 灵活配置各种布局选项
- 📱 **响应式设计**：自适应移动端和桌面端
- 🔧 **插槽系统**：提供丰富的插槽支持自定义内容
- 🎭 **主题友好**：使用 CSS 变量，易于主题定制

## 布局模式

### 1. 水平导航模式 (horizontal)
```vue
<Layout 
  layout-mode="horizontal"
  title="管理后台"
  username="管理员"
>
  <template #top-nav>
    <!-- 顶部导航菜单 -->
  </template>
  <template #default>
    <!-- 页面内容 -->
  </template>
</Layout>
```

### 2. 垂直导航模式 (vertical)
```vue
<Layout 
  layout-mode="vertical"
  title="管理后台"
  username="管理员"
  :show-breadcrumb="true"
>
  <template #sidebar-nav>
    <!-- 侧边导航菜单 -->
  </template>
  <template #default>
    <!-- 页面内容 -->
  </template>
</Layout>
```

### 3. 混合导航模式 (mixed)
```vue
<Layout 
  layout-mode="mixed"
  title="管理后台"
  username="管理员"
  :sidebar-collapsible="true"
  sidebar-width="260px"
>
  <template #top-nav>
    <!-- 顶部导航菜单 -->
  </template>
  <template #sidebar-nav>
    <!-- 侧边导航菜单 -->
  </template>
  <template #default>
    <!-- 页面内容 -->
  </template>
</Layout>
```

## Props 配置

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| layoutMode | `'horizontal' \| 'vertical' \| 'mixed'` | `'mixed'` | 布局模式 |
| title | `string` | `'后台管理系统'` | 系统标题 |
| username | `string` | `'用户'` | 当前用户名 |
| showLogo | `boolean` | `true` | 是否显示Logo |
| showBreadcrumb | `boolean` | `true` | 是否显示面包屑 |
| showFooter | `boolean` | `false` | 是否显示底部 |
| sidebarCollapsible | `boolean` | `true` | 侧边栏是否可折叠 |
| sidebarCollapsed | `boolean` | `false` | 侧边栏初始折叠状态 |
| sidebarWidth | `string` | `'240px'` | 侧边栏宽度 |
| collapsedSidebarWidth | `string` | `'64px'` | 折叠后侧边栏宽度 |
| headerHeight | `string` | `'64px'` | 顶部导航栏高度 |

## 插槽 (Slots)

| 插槽名 | 说明 | 适用布局模式 |
|--------|------|--------------|
| `logo` | 自定义Logo区域 | 所有模式 |
| `top-nav` | 顶部导航菜单 | horizontal, mixed |
| `header-tools` | 顶部工具栏 | horizontal, mixed |
| `sidebar-logo` | 侧边栏Logo | vertical |
| `sidebar-nav` | 侧边栏导航菜单 | vertical, mixed |
| `breadcrumb` | 自定义面包屑 | 所有模式 |
| `default` | 主要内容区域 | 所有模式 |
| `footer` | 底部内容 | 所有模式 |

## 事件 (Events)

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `logout` | - | 点击退出按钮时触发 |
| `sidebarToggle` | `collapsed: boolean` | 侧边栏折叠状态改变时触发 |

## 暴露的方法

| 方法名 | 参数 | 返回值 | 说明 |
|--------|------|--------|------|
| `toggleSidebar` | - | `void` | 切换侧边栏折叠状态 |
| `collapsed` | - | `ComputedRef<boolean>` | 获取当前折叠状态 |

## 完整使用示例

```vue
<template>
  <Layout
    ref="layoutRef"
    layout-mode="mixed"
    title="我的管理系统"
    :username="currentUser.name"
    :sidebar-collapsible="true"
    :show-breadcrumb="true"
    sidebar-width="280px"
    @logout="handleLogout"
    @sidebar-toggle="handleSidebarToggle"
  >
    <!-- 自定义Logo -->
    <template #logo>
      <img src="/logo.png" alt="Logo" class="logo-img">
      <span class="logo-text">管理系统</span>
    </template>

    <!-- 顶部导航 -->
    <template #top-nav>
      <el-menu mode="horizontal" :default-active="activeTopMenu">
        <el-menu-item index="dashboard">仪表板</el-menu-item>
        <el-menu-item index="workspace">工作台</el-menu-item>
        <el-menu-item index="analysis">数据分析</el-menu-item>
      </el-menu>
    </template>

    <!-- 顶部工具栏 -->
    <template #header-tools>
      <el-space>
        <el-button type="text" @click="toggleFullscreen">
          <el-icon><FullScreen /></el-icon>
        </el-button>
        <el-dropdown @command="handleUserMenu">
          <span class="user-dropdown">
            <el-avatar :src="currentUser.avatar" />
            <span>{{ currentUser.name }}</span>
            <el-icon><ArrowDown /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">个人设置</el-dropdown-item>
              <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-space>
    </template>

    <!-- 侧边导航 -->
    <template #sidebar-nav>
      <el-menu
        :default-active="$route.path"
        :collapse="sidebarCollapsed"
        background-color="#001529"
        text-color="rgba(255, 255, 255, 0.65)"
        active-text-color="#1890ff"
        @select="handleMenuSelect"
      >
        <el-menu-item index="/dashboard">
          <el-icon><House /></el-icon>
          <span>仪表板</span>
        </el-menu-item>
        <el-sub-menu index="/system">
          <template #title>
            <el-icon><Setting /></el-icon>
            <span>系统管理</span>
          </template>
          <el-menu-item index="/system/users">用户管理</el-menu-item>
          <el-menu-item index="/system/roles">角色管理</el-menu-item>
        </el-sub-menu>
      </el-menu>
    </template>

    <!-- 自定义面包屑 -->
    <template #breadcrumb>
      <el-breadcrumb separator="/">
        <el-breadcrumb-item v-for="item in breadcrumbItems" :key="item.path">
          <router-link v-if="item.path" :to="item.path">{{ item.title }}</router-link>
          <span v-else>{{ item.title }}</span>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </template>

    <!-- 主要内容 -->
    <router-view />

    <!-- 底部 -->
    <template #footer>
      <div class="footer-content">
        <p>© 2024 我的管理系统. All rights reserved.</p>
        <p>
          <a href="/privacy">隐私政策</a> | 
          <a href="/terms">服务条款</a>
        </p>
      </div>
    </template>
  </Layout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import Layout from '@/layout/index.vue'

const layoutRef = ref()
const router = useRouter()

const currentUser = ref({
  name: '张三',
  avatar: '/avatar.jpg'
})

const sidebarCollapsed = computed(() => layoutRef.value?.collapsed || false)

const handleLogout = () => {
  // 处理登出逻辑
  console.log('用户退出')
  router.push('/login')
}

const handleSidebarToggle = (collapsed: boolean) => {
  console.log('侧边栏状态:', collapsed ? '折叠' : '展开')
}

const handleMenuSelect = (index: string) => {
  router.push(index)
}

const toggleFullscreen = () => {
  // 切换全屏
}

const handleUserMenu = (command: string) => {
  switch (command) {
    case 'profile':
      router.push('/profile')
      break
    case 'logout':
      handleLogout()
      break
  }
}
</script>

<style scoped>
.logo-img {
  height: 32px;
  margin-right: 8px;
}

.logo-text {
  font-weight: 600;
  color: #1890ff;
}

.user-dropdown {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.footer-content {
  color: #666;
  font-size: 12px;
  
  a {
    color: #1890ff;
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
}
</style>
```

## 样式定制

组件使用 CSS 变量，可以通过覆盖变量来定制样式：

```css
.layout-container {
  --header-height: 72px;
  --sidebar-width: 300px;
  --collapsed-sidebar-width: 80px;
  --transition-duration: 0.2s;
}
```

## 注意事项

1. **响应式**：在移动端，侧边栏会自动转换为抽屉模式
2. **性能**：使用了 CSS transitions 来提供平滑的动画效果
3. **扩展性**：所有关键区域都提供了插槽，方便集成第三方组件库
4. **类型安全**：使用 TypeScript 编写，提供完整的类型定义