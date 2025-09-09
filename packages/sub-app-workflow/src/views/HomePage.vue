<script lang="ts" setup>
const props = withDefaults(defineProps<{}>(), {})

const emit = defineEmits<{}>()
</script>

<template>
  <div class="home">工作流首页</div>
</template>

<style lang="scss" scope>
.home {
  font-size: 20px;
  font-weight: bold;
  color: #409eff;
  text-align: center;
  margin-top: 20px;
}
</style>
