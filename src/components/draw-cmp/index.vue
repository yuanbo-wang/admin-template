<template>
  <div>
    <n-drawer
      :show="visible"
      :width="width"
      :placement="placement"
      :mask-closable="true"
      @update:show="$emit('update:visible', $event)"
      to="#app"
    >
      <n-drawer-content>
        <div class="flex w-full items-center justify-between card-top-title mb-[10px]">
          <div class="detail-title-name">
            {{ title }}
          </div>
          <div class="flex items-center">
            <n-icon size="26px">
              <CloseSharp @click="$emit('update:visible', false)" class="cursor-pointer" />
            </n-icon>
          </div>
        </div>
        <slot name="default"></slot>
      </n-drawer-content>
    </n-drawer>
  </div>
</template>

<script setup>
import  CloseSharp  from '@vicons/material/CloseSharp';
defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  width: {
    type: [String, Number],
    default: '400px',
  },
  placement: {
    type: String,
    default: 'right',
  },
  title: {
    type: String,
    default: '标题',
  },
});
defineEmits(['update:visible']);
const slots = defineSlots();
</script>

<style lang="less" scoped>
::v-deep(.n-drawer-content__body) {
  padding: 24px;
  padding-top: 0 !important;
  width: 100%;
}
.card-top-title {
  margin-top: 15px;
}
.detail-title-name {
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
