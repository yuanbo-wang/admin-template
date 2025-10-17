import { type App } from "vue";
export function injectCmp(app: App) {
  // 手动导入所有组件
  const modules = import.meta.glob("@components/*/*.{vue,jsx,tsx}", {
    eager: true
  });
  // 手动注册组件 - 使用 /components/ 和文件扩展名之间的路径作为组件名
  Object.keys(modules).forEach(key => {
    const module = modules[key] as { default: any };
    // 提取 /components/ 和文件扩展名之间的部分
    const match = key.match(/\/components\/(.*)\.\w+$/);
    if (match) {
      // 获取匹配的部分
      let componentPath = match[1];
      // 处理路径分隔符，将路径转换为组件名
      const pathParts = componentPath.split("/");
      // 这里只处理最外层文件
      const componentName = pathParts[0].split("-").reduce((pre, cur) => {
        pre += cur.charAt(0).toUpperCase() + cur.slice(1);
        return pre;
      }, "");
      if (module.default) {
        app.component(componentName, module.default);
      }
    }
  });
}
