import { createApp } from "vue";
// import naive from "naive-ui";
import { createPinia } from "pinia";
import router from "@router/index";
import proNaive from 'pro-naive-ui'
import App from "./App.vue";
import SchemaComponents from "oceanx-components";
import "oceanx-components/oceanx-components/style.css";
import { setupApp } from "@/setup";
import '@/assets/fonts/commonfont2/iconfont.css'  // 临时使用别的项目的图标库  后续可以自己更改
import './assets/css/index.css'; // 
import 'reset-css';
// 实例化 Pinia
const pinia = createPinia();
const app = createApp(App);

setupApp(app);

app.use(proNaive).use(router).use(SchemaComponents).use(pinia).mount("#app");
