<script setup lang="ts">
import ToastContainer from './components/ToastContainer.vue'
import ToastBuilder from './components/ToastBuilder.vue'
import ThemeToggle from './components/ThemeToggle.vue'
</script>

<template>
  <div class="min-h-screen bg-bg-app text-text-primary transition-colors">
    <header class="flex justify-end p-4">
      <ThemeToggle />
    </header>
    <ToastContainer />
    <main class="flex w-full items-center justify-center px-4 pb-8">
      <div class="w-full max-w-6xl">
        <ToastBuilder />
      </div>
    </main>
  </div>
</template>
