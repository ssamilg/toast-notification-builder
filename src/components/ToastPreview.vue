<script setup lang="ts">
import BasePanel from '@/components/BasePanel.vue'
import ToastNotification from '@/components/ToastNotification.vue'
import type { NotificationConfig, Position } from '@/types'

interface Props {
  config: NotificationConfig
  position: Position
}

defineProps<Props>()
</script>

<template>
  <BasePanel title="Live Preview">
    <div
      class="relative min-h-80 rounded-lg border-2 border-dashed border-border-base bg-bg-preview"
    >
      <div
        class="absolute transition-all duration-300"
        :class="{
          'top-2 left-2 sm:top-4 sm:left-4': position === 'top-left',
          'top-2 right-2 sm:top-4 sm:right-4': position === 'top-right',
          'bottom-2 left-2 sm:bottom-4 sm:left-4': position === 'bottom-left',
          'bottom-2 right-2 sm:bottom-4 sm:right-4': position === 'bottom-right',
        }"
      >
        <ToastNotification :notification="config" static />
      </div>
    </div>
  </BasePanel>
</template>
