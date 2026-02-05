<script setup lang="ts">
import Toast from './components/Toast.vue'
import type { NotificationConfig } from './types'

const notification: NotificationConfig = {
  id: '1',
  type: 'info',
  title: 'Notification',
  message: 'This is a notification',
  duration: 300000000,
  position: 'top-left',
  // backgroundColor: '#000000',
  // textColor: '#ffffff',
  showIcon: true,
  showCloseButton: true,
}
</script>

<template>
  <div>
    <!-- <h1 class="text-3xl font-bold underline">Hello world!</h1> -->
    <Toast :notification="notification" />
  </div>
</template>

<style scoped></style>
