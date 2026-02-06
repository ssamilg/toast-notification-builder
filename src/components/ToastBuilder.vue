<script setup lang="ts">
import { reactive, computed, watch, ref } from 'vue'
import { useToastStore } from '@/stores/toast'
import { usePresets } from '@/composables/usePresets'
import Toast from '@/components/Toast.vue'
import BaseButton from '@/components/BaseButton.vue'
import {
  TrashIcon,
  XMarkIcon,
  ClipboardDocumentIcon,
  CheckCircleIcon,
  XCircleIcon,
  InformationCircleIcon,
  ExclamationTriangleIcon,
} from '@heroicons/vue/24/outline'
import type { Component } from 'vue'
import type { NotificationType, Position, AnimationType, Preset } from '@/types'

const toastStore = useToastStore()
const { presets, savePreset, deletePreset } = usePresets()

const presetName = ref('')
const showExportDialog = ref(false)
const exportedJson = ref('')
const showCopied = ref(false)

const typeColors: Record<NotificationType, { bg: string; text: string }> = {
  success: { bg: '#dcfce7', text: '#166534' },
  error: { bg: '#fee2e2', text: '#991b1b' },
  warning: { bg: '#fef9c3', text: '#854d0e' },
  info: { bg: '#dbeafe', text: '#1e40af' },
}

const formState = reactive({
  type: 'success' as NotificationType,
  title: 'Notification',
  message: 'This is a sample notification message.',
  duration: 3000,
  position: 'top-right' as Position,
  backgroundColor: typeColors.success.bg,
  textColor: typeColors.success.text,
  showIcon: true,
  showCloseButton: true,
  isPersistent: false,
  animationType: 'slide' as AnimationType,
})

const previewConfig = computed(() => ({
  id: 'preview',
  type: formState.type,
  title: formState.title,
  message: formState.message,
  duration: 0,
  position: formState.position,
  backgroundColor: formState.backgroundColor,
  textColor: formState.textColor,
  showIcon: formState.showIcon,
  showCloseButton: formState.showCloseButton,
  animationType: formState.animationType,
}))

const typeOptions: { value: NotificationType; label: string; icon: Component }[] = [
  { value: 'success', label: 'Success', icon: CheckCircleIcon },
  { value: 'error', label: 'Error', icon: XCircleIcon },
  { value: 'warning', label: 'Warning', icon: ExclamationTriangleIcon },
  { value: 'info', label: 'Info', icon: InformationCircleIcon },
]

const positionOptions: { value: Position; label: string }[] = [
  { value: 'top-left', label: 'Top Left' },
  { value: 'top-right', label: 'Top Right' },
  { value: 'bottom-left', label: 'Bottom Left' },
  { value: 'bottom-right', label: 'Bottom Right' },
]

const animationOptions: { value: AnimationType; label: string }[] = [
  { value: 'fade', label: 'Fade' },
  { value: 'slide', label: 'Slide' },
  { value: 'bounce', label: 'Bounce' },
]

watch(
  () => formState.type,
  (newType) => {
    formState.backgroundColor = typeColors[newType].bg
    formState.textColor = typeColors[newType].text
  },
)

watch(
  () => formState.isPersistent,
  (isPersistent) => {
    if (isPersistent) {
      formState.duration = 0
    } else if (formState.duration === 0) {
      formState.duration = 3000
    }
  },
)

function getConfigFromFormState() {
  return {
    type: formState.type,
    title: formState.title,
    message: formState.message,
    duration: formState.isPersistent ? 0 : formState.duration,
    position: formState.position,
    backgroundColor: formState.backgroundColor,
    textColor: formState.textColor,
    showIcon: formState.showIcon,
    showCloseButton: formState.showCloseButton,
    animationType: formState.animationType,
  }
}

function showNotification() {
  toastStore.addToast(getConfigFromFormState())
}

function exportJson() {
  const config = getConfigFromFormState()
  exportedJson.value = JSON.stringify(config, null, 2)
  showExportDialog.value = true
  showCopied.value = false
}

async function copyToClipboard() {
  try {
    await navigator.clipboard.writeText(exportedJson.value)
    showCopied.value = true
    setTimeout(() => {
      showCopied.value = false
    }, 2000)
  } catch {
    toastStore.addToast({
      type: 'error',
      title: 'Copy Failed',
      message: 'Could not copy to clipboard.',
      duration: 3000,
      position: 'top-right',
      backgroundColor: '',
      textColor: '',
      showIcon: true,
      showCloseButton: true,
      animationType: 'slide',
    })
  }
}

function closeExportDialog() {
  showExportDialog.value = false
}

function isPresetNameTaken(name: string) {
  return presets.value.some((p) => p.name.toLowerCase() === name.toLowerCase())
}

function handleSavePreset() {
  const trimmedName = presetName.value.trim()
  if (!trimmedName) {
    return
  }
  if (isPresetNameTaken(trimmedName)) {
    toastStore.addToast({
      type: 'error',
      title: 'Duplicate Name',
      message: `A preset named "${trimmedName}" already exists.`,
      duration: 3000,
      position: 'top-right',
      backgroundColor: '',
      textColor: '',
      showIcon: true,
      showCloseButton: true,
      animationType: 'slide',
    })
    return
  }
  savePreset(trimmedName, getConfigFromFormState())
  toastStore.addToast({
    type: 'success',
    title: 'Preset Saved',
    message: `"${trimmedName}" has been saved.`,
    duration: 3000,
    position: 'top-right',
    backgroundColor: '',
    textColor: '',
    showIcon: true,
    showCloseButton: true,
    animationType: 'slide',
  })
  presetName.value = ''
}

function formatPresetDate(timestamp: number) {
  return new Date(timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

function formatPosition(position: string) {
  return position.split('-').map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(' ')
}

function loadPreset(preset: Preset) {
  formState.type = preset.config.type
  formState.title = preset.config.title
  formState.message = preset.config.message
  formState.duration = preset.config.duration
  formState.position = preset.config.position
  formState.backgroundColor = preset.config.backgroundColor
  formState.textColor = preset.config.textColor
  formState.showIcon = preset.config.showIcon
  formState.showCloseButton = preset.config.showCloseButton
  formState.isPersistent = preset.config.duration === 0
  formState.animationType = preset.config.animationType || 'slide'
}
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
    <div class="space-y-6">
      <h2 class="text-xl font-semibold text-text-primary">Configuration</h2>

      <div class="space-y-4">
        <div>
          <span class="block text-sm font-medium text-text-secondary mb-2">Type</span>
          <div class="grid grid-cols-4 gap-2">
            <BaseButton
              v-for="option in typeOptions"
              :key="option.value"
              :variant="formState.type === option.value ? `${option.value}-soft` : 'ghost'"
              :selected="formState.type === option.value"
              @click="formState.type = option.value"
            >
              <component :is="option.icon" class="h-4 w-4" />
              {{ option.label }}
            </BaseButton>
          </div>
        </div>

        <div>
          <label for="title" class="block text-sm font-medium text-text-secondary mb-1">
            Title
          </label>
          <input
            id="title"
            v-model="formState.title"
            type="text"
            class="w-full rounded-md border border-border-input bg-bg-input px-3 py-2 text-sm text-text-primary focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div>
          <label for="message" class="block text-sm font-medium text-text-secondary mb-1">
            Message
          </label>
          <textarea
            id="message"
            v-model="formState.message"
            rows="3"
            class="w-full rounded-md border border-border-input bg-bg-input px-3 py-2 text-sm text-text-primary focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
          />
        </div>

        <div>
          <div class="flex items-center justify-between mb-1">
            <label for="duration" class="block text-sm font-medium text-text-secondary">
              Duration: {{ formState.isPersistent ? 'Persistent' : `${formState.duration}ms` }}
            </label>
            <label class="flex items-center gap-2 text-sm text-text-secondary">
              <input
                v-model="formState.isPersistent"
                type="checkbox"
                class="h-4 w-4 rounded border-border-input bg-bg-input text-blue-600 focus:ring-blue-500"
              />
              Persistent
            </label>
          </div>
          <input
            id="duration"
            v-model.number="formState.duration"
            type="range"
            min="1000"
            max="10000"
            step="500"
            :disabled="formState.isPersistent"
            class="w-full h-2 bg-bg-muted rounded-lg appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <div class="flex justify-between text-xs text-text-muted mt-1">
            <span>1s</span>
            <span>10s</span>
          </div>
        </div>

        <div>
          <span class="block text-sm font-medium text-text-secondary mb-2">Position</span>
          <div class="grid grid-cols-2 gap-2">
            <BaseButton
              v-for="option in positionOptions"
              :key="option.value"
              :variant="formState.position === option.value ? 'primary' : 'ghost'"
              @click="formState.position = option.value"
            >
              {{ option.label }}
            </BaseButton>
          </div>
        </div>

        <h2 class="text-xl font-semibold text-text-primary">Style</h2>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label for="backgroundColor" class="block text-sm font-medium text-text-secondary mb-1">
              Background Color
            </label>
            <div class="flex items-center gap-2">
              <input
                id="backgroundColor"
                v-model="formState.backgroundColor"
                type="color"
                class="h-10 w-14 rounded border border-border-input cursor-pointer"
              />
              <input
                v-model="formState.backgroundColor"
                type="text"
                class="flex-1 rounded-md border border-border-input bg-bg-input px-3 py-2 text-sm text-text-primary focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label for="textColor" class="block text-sm font-medium text-text-secondary mb-1">
              Text Color
            </label>
            <div class="flex items-center gap-2">
              <input
                id="textColor"
                v-model="formState.textColor"
                type="color"
                class="h-10 w-14 rounded border border-border-input cursor-pointer"
              />
              <input
                v-model="formState.textColor"
                type="text"
                class="flex-1 rounded-md border border-border-input bg-bg-input px-3 py-2 text-sm text-text-primary focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <div class="my-4">
          <span class="block text-sm font-medium text-text-secondary mb-2">Animation Style</span>
          <div class="grid grid-cols-3 gap-2">
            <BaseButton
              v-for="option in animationOptions"
              :key="option.value"
              :variant="formState.animationType === option.value ? 'primary' : 'ghost'"
              @click="formState.animationType = option.value"
            >
              {{ option.label }}
            </BaseButton>
          </div>
        </div>

        <div class="flex items-center gap-6">
          <label class="flex items-center gap-2 text-sm text-text-secondary">
            <input
              v-model="formState.showIcon"
              type="checkbox"
              class="h-4 w-4 rounded border-border-input bg-bg-input text-blue-600 focus:ring-blue-500"
            />
            Show Icon
          </label>

          <label class="flex items-center gap-2 text-sm text-text-secondary">
            <input
              v-model="formState.showCloseButton"
              type="checkbox"
              class="h-4 w-4 rounded border-border-input bg-bg-input text-blue-600 focus:ring-blue-500"
            />
            Show Close Button
          </label>
        </div>

        <div class="flex gap-2">
          <div class="basis-3/4">
            <BaseButton variant="primary" size="lg" block @click="showNotification">
              Show Notification
            </BaseButton>
          </div>
          <div class="basis-1/4">
            <BaseButton variant="secondary" size="lg" block @click="exportJson">
              Export JSON
            </BaseButton>
          </div>
          </div>
      </div>
    </div>

    <div class="space-y-4">
      <h2 class="text-xl font-semibold text-text-primary">Live Preview</h2>

      <div
        class="relative min-h-96 rounded-lg border-2 border-dashed border-border-base bg-bg-preview p-4"
      >
        <div
          class="absolute transition-all duration-300"
          :class="{
            'top-4 left-4': formState.position === 'top-left',
            'top-4 right-4': formState.position === 'top-right',
            'bottom-4 left-4': formState.position === 'bottom-left',
            'bottom-4 right-4': formState.position === 'bottom-right',
          }"
        >
          <Toast :notification="previewConfig" static />
        </div>
      </div>

      <div class="mt-8 space-y-4">
        <h2 class="text-xl font-semibold text-text-primary">Saved Presets</h2>

        <div class="flex gap-2">
          <input
            v-model="presetName"
            type="text"
            placeholder="Preset name..."
            class="flex-1 rounded-md border border-border-input bg-bg-input px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            @keyup.enter="handleSavePreset"
          />
          <BaseButton variant="success" :disabled="!presetName.trim()" @click="handleSavePreset">
            Save
          </BaseButton>
        </div>

        <div class="max-h-48 overflow-y-auto rounded-lg border border-border-base bg-bg-panel">
          <div v-if="presets.length === 0" class="p-4 text-center text-sm text-text-muted">
            No presets saved yet.
          </div>
          <ul v-else class="divide-y divide-divider">
            <li
              v-for="preset in presets"
              :key="preset.id"
              class="flex items-center justify-between gap-2 px-4 py-3 cursor-pointer transition-colors hover:bg-bg-muted"
              @click="loadPreset(preset)"
            >
              <div class="min-w-0 flex-1">
                <span class="block truncate text-sm font-medium text-text-primary">
                  {{ preset.name }}
                </span>
                <span class="block truncate text-xs text-text-muted">
                  {{ preset.config.type.charAt(0).toUpperCase() + preset.config.type.slice(1) }}
                  · {{ formatPosition(preset.config.position) }}
                  · {{ preset.config.duration === 0 ? 'Persistent' : `${preset.config.duration / 1000}s` }}
                </span>
              </div>

              <BaseButton
                variant="icon"
                class="text-text-error! hover:text-text-error-hover!"
                size="sm"
                @click.stop="deletePreset(preset.id)"
              >
                <TrashIcon class="h-4 w-4" />
              </BaseButton>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <Transition
        enter-active-class="transition ease-out duration-200"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition ease-in duration-150"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="showExportDialog"
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          @click.self="closeExportDialog"
        >
          <div class="w-full max-w-lg rounded-lg bg-bg-panel shadow-xl">
            <div class="flex items-center justify-between border-b border-border-base px-4 py-3">
              <h3 class="text-lg font-semibold text-text-primary">Export JSON</h3>
              <BaseButton variant="icon" size="sm" @click="closeExportDialog">
                <XMarkIcon class="h-5 w-5" />
              </BaseButton>
            </div>

            <div class="p-4">
              <pre
                class="max-h-80 overflow-auto rounded-lg bg-gray-900 p-4 text-sm text-gray-100"
              ><code>{{ exportedJson }}</code></pre>
            </div>

            <div class="flex justify-end gap-2 border-t border-border-base px-4 py-3">
              <BaseButton variant="ghost" @click="closeExportDialog">
                Close
              </BaseButton>
              <BaseButton variant="primary" @click="copyToClipboard">
                <ClipboardDocumentIcon class="h-4 w-4" />
                {{ showCopied ? 'Copied!' : 'Copy to Clipboard' }}
              </BaseButton>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
