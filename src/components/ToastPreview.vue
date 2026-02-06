<script setup lang="ts">
import Toast from '@/components/Toast.vue'
import type { NotificationConfig, Position } from '@/types'

interface Props {
  config: NotificationConfig
  position: Position
}

defineProps<Props>()
</script>

<template>
  <div class="space-y-4">
    <h2 class="text-xl font-semibold text-text-primary">Live Preview</h2>

    <div
      class="relative min-h-96 rounded-lg border-2 border-dashed border-border-base bg-bg-preview p-4"
    >
      <div
        class="absolute transition-all duration-300"
        :class="{
          'top-4 left-4': position === 'top-left',
          'top-4 right-4': position === 'top-right',
          'bottom-4 left-4': position === 'bottom-left',
          'bottom-4 right-4': position === 'bottom-right',
        }"
      >
        <Toast :notification="config" static />
      </div>
    </div>
  </div>
</template>
