import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import path from "path";
import AutoImport from "unplugin-auto-import/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv, type UserConfig } from "vite";
// import VueDevTools from 'vite-plugin-vue-devtools'
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers'
import Components from 'unplugin-vue-components/vite'
import { analyzer } from "vite-bundle-analyzer";

export default defineConfig(({ mode }) => {
  // 加载环境变量
  const env = loadEnv(mode, process.cwd(), "");

  const port = Number(env.VITE_DEV_PORT);
  console.log(`Vite 服务端口: ${port}`);
  console.log("当前模式:", mode);
  console.log("环境变量:", env.VITE_APP_HOST);
  return {
    plugins: [
      // VueDevTools(),
      mode === 'analyze' ? analyzer() : undefined,
      vue(),
      tailwindcss(),
      vueJsx(),
      AutoImport({
        dts: false,
        include: [/\.[tj]sx?$/, /\.vue$/, /\.vue\?vue/],
        imports: ["vue", "vue-router",{
           'naive-ui': [
            'useDialog',
            'useMessage',
            'useNotification',
            'useLoadingBar'
          ]
        }]
      }),
       Components({
      resolvers: [NaiveUiResolver()]
    })
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
        "@utils": path.resolve(__dirname, "src/utils"),
        "@components": path.resolve(__dirname, "src/components"),
        "@views": path.resolve(__dirname, "src/views"),
        "@hooks": path.resolve(__dirname, "src/hooks"),
        "@assets": path.resolve(__dirname, "src/assets"),
        "@types": path.resolve(__dirname, "src/types"),
        "@style": path.resolve(__dirname, "src/style"),
        "@layout": path.resolve(__dirname, "src/layout"),
        "@router": path.resolve(__dirname, "src/router"),
        "@store": path.resolve(__dirname, "src/store"),
        "@setup": path.resolve(__dirname, "src/setup"),
        "@api": path.resolve(__dirname, "src/api")
      }
    },
    build: {
      outDir: "dist"
    },
    base: "./",
    css: {
      preprocessorOptions: {
        less: {
          // modifyVars: {
          //   hack: `true; @import "./src/assets/css/common.less";`
          // },
          javascriptEnabled: true
        }
      }
    },
    esbuild: {
      charset: "ascii",
      drop: ["console", "debugger"] // 构建时移
    },
    server: {
      host: "127.0.0.1",
      port,
      open: true, // 启动后自动打开浏览器
      proxy: {
        "/web-api": {
          target: env.VITE_APP_HOST,
          changeOrigin: true,
          rewrite: path => {
            return path.replace(/^\/web-api/, "");
          }
        },
        "/file": {
          target: env.VITE_APP_HOST,
          changeOrigin: true,
          rewrite: path => {
            return path.replace(/^\/file/, "/file");
          }
        }
      }
    }
  };
});
