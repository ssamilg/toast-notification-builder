<script setup lang="ts">
import ToastContainer from './components/ToastContainer.vue'
import ToastBuilder from './components/ToastBuilder.vue'
</script>

<template>
  <ToastContainer />
  <div class="w-full h-screen flex items-center justify-center">
    <div class="basis-11/12">
      <ToastBuilder />
    </div>
  </div>
</template>

<style scoped></style>
