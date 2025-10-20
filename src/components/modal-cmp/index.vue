<template>
  <div>
    <n-modal
      :show="visible"
      style="display: flex; align-items: center; justify-content: center"
      :mask-closable="true"
      @update:show="$emit('update:visible', $event)"
      :trap-focus="false"
      to="#app"
    >
      <!-- 关闭自动聚焦  避免无障碍的提示 -->
      <n-card
        size="huge"
        role="dialog"
        aria-modal="true"
        :style="{
          margin: '0 auto',
          width: typeof width === 'number' ? width + 'px' : width,
          height: typeof height === 'number' ? height + 'px' : height
        }"
      >
        <div
          class="flex w-full items-center justify-between card-top-title mb-[10px]"
        >
          <div class="detail-title-name">
            {{ title }}
          </div>
          <div class="flex items-center">
            <n-icon size="26px">
              <CloseSharp
                @click="$emit('update:visible', false)"
                class="cursor-pointer"
              />
            </n-icon>
          </div>
        </div>

        <!--  避免缓存组件 -->
        <slot name="default"></slot>
        <!-- <v-slot name="default" v-if="visible">
          <div class="modal-content">
            <slot />
          </div>
        </v-slot> -->
      </n-card>
    </n-modal>
  </div>
</template>

<script setup>
import CloseSharp from "@vicons/material/CloseSharp";
defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  width: {
    type: [String, Number],
    default: "800px"
  },
  height: {
    type: [String, Number],
    default: "500px"
  },
  title: {
    type: String,
    default: "标题"
  }
});
defineEmits(["update:visible"]);
const slots = defineSlots();
</script>

<style lang="less" scoped>
::v-deep(.n-card__content) {
  padding: 24px;
  padding-top: 0 !important;
  width: 100%;
}
.card-top-title {
  margin-top: 15px;
  //   margin-left: 10px;
  //   margin-right: 10px;
}
.detail-title-name {
  //   padding-left: 10px;
  height: 28px;
  font-family:
    PingFangSC,
    PingFang SC;
  font-weight: 500;
  font-size: 20px;
  color: rgba(0, 0, 0, 0.88);
  line-height: 28px;
}
</style>
