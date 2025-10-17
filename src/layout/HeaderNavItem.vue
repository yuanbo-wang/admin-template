<template>
  <li :class="{ active: isActive, hasChildren: hasChildren }">
    <template v-if="hasChildren">
      <n-dropdown
        trigger="hover"
        placement="bottom-start"
        :options="dropdownOptions"
        @select="handleDropdownSelect"
      >
        <div class="nav-item-with-dropdown">
          <RenderIcon
            v-if="item.icon"
            :icon="item.icon"
            style="margin-right: 6px"
          />
          {{ item.title }}
        </div>
      </n-dropdown>
    </template>
    <template v-else>
      <div @click.stop="handleClick">
        <RenderIcon
          v-if="item.icon"
          :icon="item.icon"
          style="margin-right: 6px"
        />
        {{ item.title }}
      </div>
    </template>
  </li>
</template>

<script setup lang="ts">
import RenderIcon from "@/components/render-icon/index.vue";
import { computed, h } from "vue";
import { NDropdown } from "naive-ui";

const props = defineProps<{
  item: any;
  activePath: string;
}>();
const emit = defineEmits(["navigate"]);

const hasChildren = computed(
  () => Array.isArray(props.item.children) && props.item.children.length > 0
);
const isActive = computed(() => {
  // 只要当前路由 name 等于 item.name 就高亮
  return props.item.name === props.activePath;
});
const handleClick = () => {
  if (!hasChildren.value && props.item.path) {
    emit("navigate", props.item.path);
  }
};

// 递归生成 n-dropdown 的 options
const dropdownOptions = computed(() => {
  if (!hasChildren.value) return [];
  const mapOptions = (children: any[]) =>
    children.map((child) => ({
      label: child.title,
      key: child.path,
      icon: child.icon
        ? () => h(RenderIcon, { icon: child.icon,  style: "margin-right:6px;" })
        : undefined,
      children: Array.isArray(child.children) && child.children.length > 0 ? mapOptions(child.children) : undefined
    }));
  return mapOptions(props.item.children);
});

function handleDropdownSelect(key: string) {
  emit("navigate", key);
}
</script>

<style scoped lang="scss">
li {
  position: relative;
  color: #666;
  text-decoration: none;
  padding: 8px 12px;
  border-radius: 4px;
  transition: all 0.2s;
  cursor: pointer;
  // 鼠标移入和选中时样式一致
  &:hover,
  &.active {
    color: #1890ff;
    background: rgba(24, 144, 255, 0.12);
  }
  &.hasChildren > span:after {
    content: "▼";
    font-size: 10px;
    margin-left: 6px;
  }
  .nav-sub-list {
    position: absolute;
    left: 0;
    top: 100%;
    min-width: 120px;
    background: #fff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    border-radius: 4px;
    padding: 4px 0;
    z-index: 10;
    display: none;
  }
  &.hasChildren:hover > .nav-sub-list {
    display: block;
  }
}
</style>
