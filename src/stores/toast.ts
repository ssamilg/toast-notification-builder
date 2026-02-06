import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { nanoid } from 'nanoid'
import type { ActiveNotification, NotificationConfig } from '@/types'

interface TimerState {
  timerId: ReturnType<typeof setTimeout> | null
  startTime: number
  remainingTime: number
  duration: number
}

export const useToastStore = defineStore('toast', () => {
  const toasts = ref<ActiveNotification[]>([])
  const timerMap = new Map<string, TimerState>()

  const topLeft = computed(() => toasts.value.filter((t) => t.position === 'top-left'))
  const topRight = computed(() => toasts.value.filter((t) => t.position === 'top-right'))
  const bottomLeft = computed(() => toasts.value.filter((t) => t.position === 'bottom-left'))
  const bottomRight = computed(() => toasts.value.filter((t) => t.position === 'bottom-right'))

  function startTimer(id: string, duration: number) {
    const timerId = setTimeout(() => {
      removeToast(id)
    }, duration)

    timerMap.set(id, {
      timerId,
      startTime: Date.now(),
      remainingTime: duration,
      duration,
    })
  }

  function addToast(toast: Omit<NotificationConfig, 'id'>) {
    const id = nanoid()
    const activeToast: ActiveNotification = {
      ...toast,
      id,
      createdAt: new Date().toISOString(),
    }

    toasts.value.push(activeToast)

    if (toast.duration > 0) {
      startTimer(id, toast.duration)
    }
  }

  function removeToast(id: string) {
    const timerState = timerMap.get(id)
    if (timerState?.timerId) {
      clearTimeout(timerState.timerId)
    }
    timerMap.delete(id)

    const index = toasts.value.findIndex((t) => t.id === id)
    if (index !== -1) {
      toasts.value.splice(index, 1)
    }
  }

  function pauseTimer(id: string) {
    const timerState = timerMap.get(id)
    if (!timerState || !timerState.timerId) {
      return
    }

    clearTimeout(timerState.timerId)
    const elapsed = Date.now() - timerState.startTime
    timerState.remainingTime = Math.max(0, timerState.remainingTime - elapsed)
    timerState.timerId = null
  }

  function resumeTimer(id: string) {
    const timerState = timerMap.get(id)
    if (!timerState || timerState.timerId || timerState.remainingTime <= 0) {
      return
    }

    const timerId = setTimeout(() => {
      removeToast(id)
    }, timerState.remainingTime)

    timerState.timerId = timerId
    timerState.startTime = Date.now()
  }

  return {
    toasts,
    topLeft,
    topRight,
    bottomLeft,
    bottomRight,
    addToast,
    removeToast,
    pauseTimer,
    resumeTimer,
  }
})
