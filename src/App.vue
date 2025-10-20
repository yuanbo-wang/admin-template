<template>
  <n-config-provider
    :theme-overrides="commonStyle"
    :locale="zhCN"
    :date-locale="dateZhCN"
  >
    <pro-config-provider :locale="proZhCN">
      <n-dialog-provider>
        <n-message-provider>
          <router-view />
        </n-message-provider>
      </n-dialog-provider>
    </pro-config-provider>
  </n-config-provider>
</template>

<script setup lang="ts">
import {
  zhCN,
  dateZhCN,
  NConfigProvider,
  NDialogProvider,
  NMessageProvider
} from "naive-ui";
import { commonStyle } from "@utils/commonStyle";
import { ProConfigProvider, zhCN as proZhCN } from "pro-naive-ui";
import { useAutofit } from "@hooks/useAutofit";

// 使用 autofit hook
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
</script>

<style lang="less" scoped></style>
