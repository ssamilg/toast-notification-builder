<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import type { NotificationConfig, NotificationType } from '@/types'
import {
  CheckCircleIcon,
  XCircleIcon,
  InformationCircleIcon,
  ExclamationTriangleIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'
import type { Component } from 'vue'

interface Props {
  notification: NotificationConfig
  static?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  notification: () => ({
    id: '1',
    type: 'info',
    title: 'Notification',
    message: 'This is a notification',
    duration: 300000000,
    position: 'top-left',
    backgroundColor: '#000000',
    textColor: '#ffffff',
    showIcon: true,
    showCloseButton: true,
  }),
  static: false,
})

const emit = defineEmits<{
  close: [id: string]
}>()

const isVisible = ref(false)
let timeoutId: ReturnType<typeof setTimeout> | null = null

const typeStyles: Record<NotificationType, { bg: string; text: string; icon: Component }> = {
  success: {
    bg: 'bg-green-50 border-green-500',
    text: 'text-green-800',
    icon: CheckCircleIcon,
  },
  error: {
    bg: 'bg-red-50 border-red-500',
    text: 'text-red-800',
    icon: XCircleIcon,
  },
  warning: {
    bg: 'bg-yellow-50 border-yellow-500',
    text: 'text-yellow-800',
    icon: ExclamationTriangleIcon,
  },
  info: {
    bg: 'bg-blue-50 border-blue-500',
    text: 'text-blue-800',
    icon: InformationCircleIcon,
  },
}

const currentTypeStyle = computed(() => typeStyles[props.notification.type])

const containerStyles = computed(() => {
  if (props.notification.backgroundColor) {
    return { backgroundColor: props.notification.backgroundColor }
  }
  return {}
})

const textStyles = computed(() => {
  if (props.notification.textColor) {
    return { color: props.notification.textColor }
  }
  return {}
})

const containerClasses = computed(() => {
  const baseClasses = [
    'pointer-events-auto',
    'w-80',
    'rounded-lg',
    'border-l-4',
    'p-4',
    'shadow-lg',
    'transition-all',
    'duration-300',
    'ease-in-out',
  ]

  if (!props.notification.backgroundColor) {
    baseClasses.push(currentTypeStyle.value.bg)
  }

  if (isVisible.value) {
    baseClasses.push('translate-x-0', 'opacity-100')
  } else {
    baseClasses.push('translate-x-full', 'opacity-0')
  }

  return baseClasses.join(' ')
})

const textClasses = computed(() => {
  if (props.notification.textColor) {
    return ''
  }
  return currentTypeStyle.value.text
})

function handleClose() {
  if (props.static) {
    return
  }
  isVisible.value = false
  setTimeout(() => {
    emit('close', props.notification.id)
  }, 300)
}

function startAutoClose() {
  if (props.notification.duration > 0) {
    timeoutId = setTimeout(() => {
      handleClose()
    }, props.notification.duration)
  }
}

function clearAutoClose() {
  if (timeoutId) {
    clearTimeout(timeoutId)
    timeoutId = null
  }
}

onMounted(() => {
  requestAnimationFrame(() => {
    isVisible.value = true
  })
  startAutoClose()
})

onUnmounted(() => {
  clearAutoClose()
})
</script>

<template>
  <div
    :class="containerClasses"
    :style="containerStyles"
    role="alert"
    @mouseenter="clearAutoClose"
    @mouseleave="startAutoClose"
  >
    <div class="flex items-start gap-3">
      <component
        v-if="notification.showIcon"
        :is="currentTypeStyle.icon"
        class="h-5 w-5 shrink-0"
        :class="textClasses"
        :style="textStyles"
      />

      <div class="flex-1 min-w-0">
        <p
          class="text-sm font-semibold"
          :class="textClasses"
          :style="textStyles"
        >
          {{ notification.title }}
        </p>
        <p
          class="mt-1 text-sm opacity-90"
          :class="textClasses"
          :style="textStyles"
        >
          {{ notification.message }}
        </p>
      </div>

      <button
        v-if="notification.showCloseButton"
        type="button"
        class="shrink-0 rounded-md p-1 transition-colors hover:bg-black/10"
        :class="textClasses"
        :style="textStyles"
        aria-label="Close notification"
        @click="handleClose"
      >
        <XMarkIcon class="h-4 w-4" />
      </button>
    </div>
  </div>
</template>
