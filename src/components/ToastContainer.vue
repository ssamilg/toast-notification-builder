<script setup lang="ts">
import { useToastStore } from '@/stores/toast'
import Toast from '@/components/Toast.vue'

const toastStore = useToastStore()

function handleClose(id: string) {
  toastStore.removeToast(id)
}
</script>

<template>
  <div class="fixed inset-0 z-50 pointer-events-none flex flex-col justify-between p-4 sm:p-6">
    <div class="flex justify-between items-start">
      <div class="flex flex-col gap-3">
        <TransitionGroup
          enter-active-class="transition ease-out duration-300"
          enter-from-class="opacity-0 -translate-x-4"
          enter-to-class="opacity-100 translate-x-0"
          leave-active-class="transition ease-in duration-200"
          leave-from-class="opacity-100 translate-x-0"
          leave-to-class="opacity-0 -translate-x-4"
          move-class="transition duration-500"
        >
          <Toast
            v-for="toast in toastStore.topLeft"
            :key="toast.id"
            :notification="toast"
            @close="handleClose"
          />
        </TransitionGroup>
      </div>

      <div class="flex flex-col gap-3 items-end">
        <TransitionGroup
          enter-active-class="transition ease-out duration-300"
          enter-from-class="opacity-0 translate-x-4"
          enter-to-class="opacity-100 translate-x-0"
          leave-active-class="transition ease-in duration-200"
          leave-from-class="opacity-100 translate-x-0"
          leave-to-class="opacity-0 translate-x-4"
          move-class="transition duration-500"
        >
          <Toast
            v-for="toast in toastStore.topRight"
            :key="toast.id"
            :notification="toast"
            @close="handleClose"
          />
        </TransitionGroup>
      </div>
    </div>

    <div class="flex justify-between items-end">
      <div class="flex flex-col-reverse gap-3">
        <TransitionGroup
          enter-active-class="transition ease-out duration-300"
          enter-from-class="opacity-0 -translate-x-4"
          enter-to-class="opacity-100 translate-x-0"
          leave-active-class="transition ease-in duration-200"
          leave-from-class="opacity-100 translate-x-0"
          leave-to-class="opacity-0 -translate-x-4"
          move-class="transition duration-500"
        >
          <Toast
            v-for="toast in toastStore.bottomLeft"
            :key="toast.id"
            :notification="toast"
            @close="handleClose"
          />
        </TransitionGroup>
      </div>

      <div class="flex flex-col-reverse gap-3 items-end">
        <TransitionGroup
          enter-active-class="transition ease-out duration-300"
          enter-from-class="opacity-0 translate-x-4"
          enter-to-class="opacity-100 translate-x-0"
          leave-active-class="transition ease-in duration-200"
          leave-from-class="opacity-100 translate-x-0"
          leave-to-class="opacity-0 translate-x-4"
          move-class="transition duration-500"
        >
          <Toast
            v-for="toast in toastStore.bottomRight"
            :key="toast.id"
            :notification="toast"
            @close="handleClose"
          />
        </TransitionGroup>
      </div>
    </div>
  </div>
</template>
