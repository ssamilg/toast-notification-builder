<script setup lang="ts">
import ToastContainer from './components/ToastContainer.vue'
import ToastBuilder from './components/ToastBuilder.vue'
import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <div class="min-h-screen bg-bg-app text-text-primary">
    <AppHeader />
    <ToastContainer />
    <main class="flex w-full items-center justify-center px-4 pb-16 pt-20 md:pb-8">
      <div class="w-full xl:max-w-7xl">
        <ToastBuilder />
      </div>
    </main>

    <footer
      class="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-center border-t border-border-base bg-glass px-4 py-2 md:hidden"
    >
      <span class="text-sm text-text-muted">
        Created by
        <a
          href="https://github.com/ssamilg"
          target="_blank"
          rel="noopener noreferrer"
          class="font-medium text-text-secondary hover:text-text-primary transition-colors"
        >
          SSG
        </a>
        with ❤️
      </span>
    </footer>
  </div>
</template>
