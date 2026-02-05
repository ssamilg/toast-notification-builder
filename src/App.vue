<script setup lang="ts">
import ToastContainer from './components/ToastContainer.vue'
import type { NotificationConfig } from './types'
import { useToastStore } from './stores/toast'

const toastStore = useToastStore()

const notification: NotificationConfig = {
  id: '1',
  type: 'info',
  title: 'Notification',
  message: 'This is a notification',
  duration: 1000,
  position: 'bottom-left',
  backgroundColor: '',
  textColor: '',
  showIcon: true,
  showCloseButton: true,
}

function addToast() {
  toastStore.addToast(notification)
}
</script>

<template>
  <div class="w-full h-screen flex flex-col items-center justify-center">
    <button class="bg-blue-500 text-white p-2 rounded-md" @click="addToast">Add Toast</button>
    <ToastContainer />
  </div>
</template>

<style scoped></style>
