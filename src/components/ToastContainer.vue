<script setup lang="ts">
import { useToastStore } from '@/stores/toast'
import ToastNotification from '@/components/ToastNotification.vue'
import type { ActiveNotification } from '@/types'

const toastStore = useToastStore()

function handleClose(id: string) {
  toastStore.removeToast(id)
}

function getToastClasses(toast: ActiveNotification) {
  return [
    'toast-item',
    `anim-${toast.animationType}`,
    toast.position.includes('right') ? 'pos-right' : 'pos-left',
  ]
}
</script>

<template>
  <div class="fixed inset-0 z-50 pointer-events-none flex flex-col justify-between p-4 sm:p-6">
    <div class="flex justify-between items-start">
      <div class="flex flex-col gap-3">
        <TransitionGroup name="toast">
          <div
            v-for="toast in toastStore.topLeft"
            :key="toast.id"
            :class="getToastClasses(toast)"
          >
            <ToastNotification :notification="toast" @close="handleClose" />
          </div>
        </TransitionGroup>
      </div>

      <div class="flex flex-col gap-3 items-end">
        <TransitionGroup name="toast">
          <div
            v-for="toast in toastStore.topRight"
            :key="toast.id"
            :class="getToastClasses(toast)"
          >
            <ToastNotification :notification="toast" @close="handleClose" />
          </div>
        </TransitionGroup>
      </div>
    </div>

    <div class="flex justify-between items-end">
      <div class="flex flex-col-reverse gap-3">
        <TransitionGroup name="toast">
          <div
            v-for="toast in toastStore.bottomLeft"
            :key="toast.id"
            :class="getToastClasses(toast)"
          >
            <ToastNotification :notification="toast" @close="handleClose" />
          </div>
        </TransitionGroup>
      </div>

      <div class="flex flex-col-reverse gap-3 items-end">
        <TransitionGroup name="toast">
          <div
            v-for="toast in toastStore.bottomRight"
            :key="toast.id"
            :class="getToastClasses(toast)"
          >
            <ToastNotification :notification="toast" @close="handleClose" />
          </div>
        </TransitionGroup>
      </div>
    </div>
  </div>
</template>
