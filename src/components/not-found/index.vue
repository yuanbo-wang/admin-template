<template>
  <div
    class="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center"
  >
    <img src="@/assets/images/404.png" alt="" />
    <!-- 返回首页按钮 -->
    <router-link
      to="/"
      class="px-6 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition font-semibold inline-block"
    >
      <n-button> 返回首页 </n-button>
    </router-link>
  </div>
</template>

<script lang="ts">
export const meta = {
  title: "404",
  icon: "icon-error-warning",
  auth: false,
  name: "not-found"
};
</script>
<script setup lang="ts">
// 404 页面无需特殊逻辑
</script>
