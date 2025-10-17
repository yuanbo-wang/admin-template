import type { RouteRecordRaw } from "vue-router";

// 自动扫描 src/pages 下所有 vue 文件（带layout）
const pageModules = import.meta.glob("@/pages/**/*.vue", { eager: true });
// 自动扫描 src/views 下所有 vue 文件（不带layout）
const viewModules = import.meta.glob("@/views/**/*.vue", { eager: true });

function getRoutePath(meta: any, fallback: string) {
  return meta?.name ? meta.name : fallback;
}

// 生成带layout的子路由
function generatePageRoutes() {
  const routeMap: Record<string, RouteRecordRaw> = {};
  const childrenMap: Record<string, RouteRecordRaw[]> = {};

  Object.entries(pageModules).forEach(([file, mod]: any) => {
    let relPath = file.replace(/^\/src\/pages/, "").replace(/\.vue$/, "");
    if (relPath.endsWith("/index")) relPath = relPath.slice(0, -6) || "/";
    const segments = relPath.split("/").filter(Boolean);

    const meta = mod.meta || {};
    const name = meta.name || (segments.length ? segments.join("-") : "root");
    const route: RouteRecordRaw = {
      path: segments.length
        ? getRoutePath(meta, segments[segments.length - 1])
        : "",
      name,
      component: mod.default,
      meta
    };

    if (segments.length > 1) {
      const parentSegments = segments.slice(0, -1);
      const parentPath = "/" + parentSegments.join("/");
      if (!childrenMap[parentPath]) childrenMap[parentPath] = [];
      childrenMap[parentPath].push(route);
    } else {
      routeMap["/" + (segments[0] || "")] = route;
    }
  });

  Object.entries(childrenMap).forEach(([parentPath, children]) => {
    if (routeMap[parentPath]) {
      routeMap[parentPath].children = children;
    } else {
      routeMap[parentPath] = {
        path: parentPath === "/" ? "" : parentPath.replace(/^\//, ""),
        name: parentPath.replace(/^\//, "").replace(/\//g, "-"),
        component: { render: () => null },
        children
      };
    }
  });

  return Object.values(routeMap);
}

// 生成不带layout的顶级路由
function generateViewRoutes() {
  return Object.entries(viewModules).map(([file, mod]: any) => {
    let relPath = file.replace(/^\/src\/views/, "").replace(/\.vue$/, "");
    if (relPath.endsWith("/index")) relPath = relPath.slice(0, -6) || "/";
    const segments = relPath.split("/").filter(Boolean);
    const meta = mod.meta || {};
    const name = meta.name || (segments.length ? segments.join("-") : "root");
    return {
      path: relPath || "/",
      name,
      component: mod.default,
      meta
    };
  });
}

const layoutRoutes = generatePageRoutes();
const routes: RouteRecordRaw[] = [];
// layout 注册的路由页面
if (layoutRoutes.length) {
  routes.push({
    path: "/",
    redirect: "/dashboard",
    component: () => import("@/layout/index.vue"),
    children: layoutRoutes
  });
}
// 不依赖 layout 的路由页面
routes.push(...generateViewRoutes());

// 404   最后注册
routes.push({
  path: "/:pathMatch(.*)*",
  name: "not-found",
  component: () => import("@components/not-found/index.vue"),
  meta: {
    title: "404",
    icon: "icon-error-warning"
  }
});

console.log(routes, "routes");

export default routes;
