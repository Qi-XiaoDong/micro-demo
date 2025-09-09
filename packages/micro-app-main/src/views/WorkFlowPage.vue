<script lang="ts" setup>
const created = () => {
  console.log('micro-app元素被创建')
}
const beforemount = () => {
  console.log('即将被渲染')
}
const mounted = () => {
  console.log('已经渲染完成')
}
const unmount = () => {
  console.log('已经卸载')
}
const error = () => {
  console.log('渲染出错')
}
</script>

<template>
  <div>
    <micro-app
      name="work-flow"
      url="http://localhost:9521/"
      baseroute="/work-flow"
      @created="created"
      @beforemount="beforemount"
      @mounted="mounted"
      @unmount="unmount"
      @error="error"
    ></micro-app>
  </div>
</template>

<style lang="scss" scope></style>
