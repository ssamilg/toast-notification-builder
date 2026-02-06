<script setup lang="ts">
import ToastContainer from './components/ToastContainer.vue'
import ToastBuilder from './components/ToastBuilder.vue'
import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <div class="min-h-screen bg-bg-app text-text-primary">
    <AppHeader />
    <ToastContainer />
    <main class="flex w-full items-center justify-center px-4 pb-8 pt-20">
      <div class="w-full xl:max-w-7xl">
        <ToastBuilder />
      </div>
    </main>
  </div>
</template>
