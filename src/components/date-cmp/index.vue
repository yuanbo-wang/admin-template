<template>
  <n-date-picker
    v-model:value="innerValue"
    type="daterange"
    :format="displayFormat"
    @update:value="handleUpdate"
    v-bind="$attrs"
  />
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: Array,
  format: {
    type: String,
    default: 'yyyy-MM-dd HH:mm:ss'
  },
  displayFormat: {
    type: String,
    default: 'yyyy-MM-dd'
  }
})

const emit = defineEmits(['update:modelValue'])

// 内部值
const innerValue = ref(props.modelValue || null)

// 监听外部值变化，确保同步
watch(
  () => props.modelValue,
  (val) => {
    // 重点：确保当外部值为 null 时，内部值也为 null
    innerValue.value = val;
    console.log('日期组件接收到外部值变化:', val);
  },
  { immediate: true, deep: true }
)


// 格式化为 yyyy-MM-dd HH:mm:ss
function formatDate(date, isEnd = false) {
  const d = new Date(date)
  const yyyy = d.getFullYear()
  const MM = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  const HH = isEnd ? '23' : '00'
  const mm = isEnd ? '59' : '00'
  const ss = isEnd ? '59' : '00'
  return `${yyyy}-${MM}-${dd} ${HH}:${mm}:${ss}`
}

function handleUpdate(val) {
  if (Array.isArray(val) && val.length === 2 && val[0] && val[1]) {
    // 转换为要求的格式，并调整时间
    const startStr = formatDate(val[0], false)
    const endStr = formatDate(val[1], true)
    
    // 发送格式化后的字符串数组给父组件
    emit('update:modelValue', [startStr, endStr])
  } else {
    // 处理清空或其他特殊情况
    emit('update:modelValue', val)
    innerValue.value = val;
  }
}
</script>
