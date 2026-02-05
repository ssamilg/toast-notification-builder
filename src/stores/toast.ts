import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { nanoid } from 'nanoid'
import type { ActiveNotification, NotificationConfig } from '@/types'

export const useToastStore = defineStore('toast', () => {
  const toasts = ref<ActiveNotification[]>([])
  const timerMap = new Map<string, ReturnType<typeof setTimeout>>()

  const topLeft = computed(() => toasts.value.filter((t) => t.position === 'top-left'))
  const topRight = computed(() => toasts.value.filter((t) => t.position === 'top-right'))
  const bottomLeft = computed(() => toasts.value.filter((t) => t.position === 'bottom-left'))
  const bottomRight = computed(() => toasts.value.filter((t) => t.position === 'bottom-right'))

  function addToast(toast: Omit<NotificationConfig, 'id'>) {
    const id = nanoid()
    const activeToast: ActiveNotification = {
      ...toast,
      id,
      createdAt: new Date().toISOString(),
    }

    toasts.value.push(activeToast)

    if (toast.duration > 0) {
      const timerId = setTimeout(() => {
        removeToast(id)
      }, toast.duration)
      timerMap.set(id, timerId)
    }
  }

  function removeToast(id: string) {
    const timerId = timerMap.get(id)
    if (timerId) {
      clearTimeout(timerId)
      timerMap.delete(id)
    }

    const index = toasts.value.findIndex((t) => t.id === id)
    if (index !== -1) {
      toasts.value.splice(index, 1)
    }
  }

  return {
    toasts,
    topLeft,
    topRight,
    bottomLeft,
    bottomRight,
    addToast,
    removeToast,
  }
})
