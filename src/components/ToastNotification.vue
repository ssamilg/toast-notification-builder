<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useToastStore } from '@/stores/toast'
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
    animationType: 'slide',
  }),
  static: false,
})

const emit = defineEmits<{
  close: [id: string]
}>()

const toastStore = useToastStore()
const isVisible = ref(false)
const isPaused = ref(false)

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
    'relative',
    'overflow-hidden',
    'w-full',
    'max-w-56',
    'sm:max-w-80',
    'rounded-lg',
    'p-3',
    'sm:p-4',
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

const isPersistent = computed(() => props.notification.duration <= 0)

const progressBarStyle = computed(() => ({
  animationDuration: `${props.notification.duration}ms`,
  animationPlayState: isPaused.value ? 'paused' : 'running',
}))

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

function handleMouseEnter() {
  if (props.static || isPersistent.value) {
    return
  }
  isPaused.value = true
  toastStore.pauseTimer(props.notification.id)
}

function handleMouseLeave() {
  if (props.static || isPersistent.value) {
    return
  }
  isPaused.value = false
  toastStore.resumeTimer(props.notification.id)
}

onMounted(() => {
  requestAnimationFrame(() => {
    isVisible.value = true
  })
})
</script>

<template>
  <div
    :class="containerClasses"
    :style="containerStyles"
    role="alert"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <div class="flex items-start gap-2 sm:gap-3">
      <component
        v-if="notification.showIcon"
        :is="currentTypeStyle.icon"
        class="h-4 w-4 sm:h-5 sm:w-5 shrink-0"
        :class="textClasses"
        :style="textStyles"
      />

      <div class="flex-1 min-w-0">
        <p
          class="text-sm sm:text-base font-semibold"
          :class="textClasses"
          :style="textStyles"
        >
          {{ notification.title }}
        </p>
        <p
          class="mt-0.5 sm:mt-1 text-xs sm:text-sm opacity-90"
          :class="textClasses"
          :style="textStyles"
        >
          {{ notification.message }}
        </p>
      </div>

      <button
        v-if="notification.showCloseButton"
        type="button"
        class="shrink-0 rounded-md p-0.5 sm:p-1 transition-colors hover:bg-black/10 cursor-pointer"
        :class="textClasses"
        :style="textStyles"
        aria-label="Close notification"
        @click="handleClose"
      >
        <XMarkIcon class="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </button>
    </div>

    <div
      v-if="!isPersistent"
      class="progress-bar absolute bottom-0 left-0 h-1 bg-gray-500 opacity-80"
      :style="progressBarStyle"
    />
  </div>
</template>

<style scoped>
@keyframes progress {
  from {
    width: 100%;
  }
  to {
    width: 0%;
  }
}

.progress-bar {
  animation-name: progress;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}
</style>
