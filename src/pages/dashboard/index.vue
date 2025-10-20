<template>
  <pro-search-form
    class="mt-[20px]"
    :form="form"
    :loading="loading"
    :columns="columns"
    :label-placement="layout"
  />
</template>
<script lang="ts">
export const meta = {
  title: "面板",
  icon: "icon-appstore-outlined",
  auth: true,
  name: "dashboard"
};
</script>
<script setup lang="ts">
import type { ProSearchFormColumns } from "pro-naive-ui";
import { createProSearchForm } from "pro-naive-ui";
import { ref } from "vue";

interface Info {
  appName: string;
  appStatus: string;
  createTime: number;
  responseDate: number;
  endTime: number;
}

const loading = ref(false);
const layout = ref<"left" | "top">("left");

const form = createProSearchForm<Partial<Info>>({
  defaultCollapsed: true, // 默认收起
  onReset: console.log,
  onSubmit: async values => {
    console.log(values);
    loading.value = true;
    await delay(1500);
    loading.value = false;
  }
});

const columns: ProSearchFormColumns<Info> = [
  {
    title: "应用名称",
    path: "appName"
  },
  {
    title: "创建时间",
    path: "createTime",
    field: "date"
  },
  {
    title: "应用状态",
    path: "appStatus"
  },
  {
    title: "响应日期",
    path: "responseDate",
    field: "date-time"
  },
  {
    title: "结束日期",
    path: "endTime",
    field: "date"
  }
];

function delay(time: number) {
  return new Promise(resolve => setTimeout(resolve, time));
}
</script>

<style lang="less" scoped></style>
