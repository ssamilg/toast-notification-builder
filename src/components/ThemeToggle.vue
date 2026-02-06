<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'
import { SunIcon, MoonIcon } from '@heroicons/vue/24/outline'

const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <button
    type="button"
    class="rounded-lg p-2 text-text-secondary transition-colors hover:bg-bg-muted"
    aria-label="Toggle theme"
    @click="toggleTheme"
  >
    <SunIcon v-if="isDark" class="h-5 w-5" />
    <MoonIcon v-else class="h-5 w-5" />
  </button>
</template>
