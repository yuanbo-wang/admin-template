import {
    createDiscreteApi
} from "naive-ui";

// 创建 Naive UI 的全局 API 实例
export const { dialog, message, notification } = createDiscreteApi([
  "dialog",
  "message",
  "notification",
]);

