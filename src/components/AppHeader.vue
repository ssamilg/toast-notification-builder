<script setup lang="ts">
import ThemeToggle from '@/components/ThemeToggle.vue'
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-40 flex items-center justify-between border-b border-border-base bg-glass px-4 py-3"
  >
    <div class="flex items-center gap-2">
      <div class="flex h-8 w-8 items-center justify-center rounded-lg">
        <img src="@/assets/tostcu_logo.png" alt="Tostcu" class="h-8 w-8" />
      </div>
      <span class="text-lg font-semibold text-text-primary">Tostcu - Toast Notification Builder</span>
    </div>

    <span class="hidden md:block absolute left-1/2 -translate-x-1/2 text-sm text-text-muted">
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

    <ThemeToggle />
  </header>
</template>
