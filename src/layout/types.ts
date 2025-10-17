// Layout 组件相关类型定义

export type LayoutMode = 'horizontal' | 'vertical' | 'mixed'

export interface LayoutProps {
  /** 布局模式: horizontal(顶部导航) | vertical(侧边导航) | mixed(混合模式) */
  layoutMode?: LayoutMode
  /** 系统标题 */
  title?: string
  /** 用户名 */
  username?: string
  /** 是否显示Logo */
  showLogo?: boolean
  /** 是否显示面包屑 */
  showBreadcrumb?: boolean
  /** 是否显示底部 */
  showFooter?: boolean
  /** 侧边栏是否可折叠 */
  sidebarCollapsible?: boolean
  /** 侧边栏初始折叠状态 */
  sidebarCollapsed?: boolean
  /** 侧边栏宽度 */
  sidebarWidth?: string
  /** 折叠后侧边栏宽度 */
  collapsedSidebarWidth?: string
  /** 顶部导航栏高度 */
  headerHeight?: string
}

export interface LayoutEmits {
  logout: []
  sidebarToggle: [collapsed: boolean]
}

export interface LayoutExpose {
  toggleSidebar: () => void
  collapsed: boolean
}

// 面包屑项目类型
export interface BreadcrumbItem {
  title: string
  path?: string
  icon?: string
}

// 菜单项类型
export interface MenuItem {
  key: string
  title: string
  icon?: string
  path?: string
  children?: MenuItem[]
  disabled?: boolean
}

// 用户信息类型
export interface UserInfo {
  id: string | number
  name: string
  avatar?: string
  email?: string
  role?: string
}

// 布局配置类型
export interface LayoutConfig {
  mode: LayoutMode
  theme: 'light' | 'dark'
  primaryColor: string
  sidebarConfig: {
    width: string
    collapsedWidth: string
    collapsible: boolean
    defaultCollapsed: boolean
  }
  headerConfig: {
    height: string
    fixed: boolean
    showLogo: boolean
    showBreadcrumb: boolean
  }
  footerConfig: {
    show: boolean
    height?: string
    content?: string
  }
}

// 导出默认配置
export const defaultLayoutConfig: LayoutConfig = {
  mode: 'mixed',
  theme: 'light',
  primaryColor: '#1890ff',
  sidebarConfig: {
    width: '240px',
    collapsedWidth: '64px',
    collapsible: true,
    defaultCollapsed: false
  },
  headerConfig: {
    height: '64px',
    fixed: true,
    showLogo: true,
    showBreadcrumb: true
  },
  footerConfig: {
    show: false,
    height: '64px',
    content: '© 2024 后台管理系统'
  }
}