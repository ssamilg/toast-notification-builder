<script setup lang="ts">
import { reactive, computed, watch, ref } from 'vue'
import { useToastStore } from '@/stores/toast'
import { usePresets } from '@/composables/usePresets'
import Toast from '@/components/Toast.vue'
import { TrashIcon, XMarkIcon, ClipboardDocumentIcon } from '@heroicons/vue/24/outline'
import type { NotificationType, Position, Preset } from '@/types'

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
}))

const typeOptions: { value: NotificationType; label: string }[] = [
  { value: 'success', label: 'Success' },
  { value: 'error', label: 'Error' },
  { value: 'warning', label: 'Warning' },
  { value: 'info', label: 'Info' },
]

const positionOptions: { value: Position; label: string }[] = [
  { value: 'top-left', label: 'Top Left' },
  { value: 'top-right', label: 'Top Right' },
  { value: 'bottom-left', label: 'Bottom Left' },
  { value: 'bottom-right', label: 'Bottom Right' },
]

const typeButtonStyles: Record<NotificationType, string> = {
  success: 'bg-green-100 text-green-800',
  error: 'bg-red-100 text-red-800',
  warning: 'bg-yellow-100 text-yellow-800',
  info: 'bg-blue-100 text-blue-800',
}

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
    })
  }
}

function closeExportDialog() {
  showExportDialog.value = false
}

function handleSavePreset() {
  if (!presetName.value.trim()) {
    return
  }
  savePreset(presetName.value.trim(), getConfigFromFormState())
  presetName.value = ''
  toastStore.addToast({
    type: 'success',
    title: 'Preset Saved',
    message: `"${presetName.value || 'Preset'}" has been saved.`,
    duration: 3000,
    position: 'top-right',
    backgroundColor: '',
    textColor: '',
    showIcon: true,
    showCloseButton: true,
  })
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
}
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
    <div class="space-y-6">
      <h2 class="text-xl font-semibold text-gray-900">Configuration</h2>

      <div class="space-y-4">
        <div>
          <span class="block text-sm font-medium text-gray-700 mb-2">Type</span>
          <div class="grid grid-cols-4 gap-2">
            <button
              v-for="option in typeOptions"
              :key="option.value"
              type="button"
              class="rounded-md px-3 py-2 text-sm font-medium transition-all"
              :class="
                formState.type === option.value
                  ? 'ring-2 ring-offset-1 ring-blue-500 ' + typeButtonStyles[option.value]
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              "
              @click="formState.type = option.value"
            >
              {{ option.label }}
            </button>
          </div>
        </div>

        <div>
          <label for="title" class="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            id="title"
            v-model="formState.title"
            type="text"
            class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div>
          <label for="message" class="block text-sm font-medium text-gray-700 mb-1">
            Message
          </label>
          <textarea
            id="message"
            v-model="formState.message"
            rows="3"
            class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
          />
        </div>

        <div>
          <div class="flex items-center justify-between mb-1">
            <label for="duration" class="block text-sm font-medium text-gray-700">
              Duration: {{ formState.isPersistent ? 'Persistent' : `${formState.duration}ms` }}
            </label>
            <label class="flex items-center gap-2 text-sm text-gray-600">
              <input
                v-model="formState.isPersistent"
                type="checkbox"
                class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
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
            class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <div class="flex justify-between text-xs text-gray-500 mt-1">
            <span>1s</span>
            <span>10s</span>
          </div>
        </div>

        <div>
          <span class="block text-sm font-medium text-gray-700 mb-2">Position</span>
          <div class="grid grid-cols-2 gap-2">
            <button
              v-for="option in positionOptions"
              :key="option.value"
              type="button"
              class="rounded-md px-3 py-2 text-sm font-medium transition-all"
              :class="
                formState.position === option.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              "
              @click="formState.position = option.value"
            >
              {{ option.label }}
            </button>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label for="backgroundColor" class="block text-sm font-medium text-gray-700 mb-1">
              Background Color
            </label>
            <div class="flex items-center gap-2">
              <input
                id="backgroundColor"
                v-model="formState.backgroundColor"
                type="color"
                class="h-10 w-14 rounded border border-gray-300 cursor-pointer"
              />
              <input
                v-model="formState.backgroundColor"
                type="text"
                class="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label for="textColor" class="block text-sm font-medium text-gray-700 mb-1">
              Text Color
            </label>
            <div class="flex items-center gap-2">
              <input
                id="textColor"
                v-model="formState.textColor"
                type="color"
                class="h-10 w-14 rounded border border-gray-300 cursor-pointer"
              />
              <input
                v-model="formState.textColor"
                type="text"
                class="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <div class="flex items-center gap-6">
          <label class="flex items-center gap-2 text-sm text-gray-700">
            <input
              v-model="formState.showIcon"
              type="checkbox"
              class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            Show Icon
          </label>

          <label class="flex items-center gap-2 text-sm text-gray-700">
            <input
              v-model="formState.showCloseButton"
              type="checkbox"
              class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            Show Close Button
          </label>
        </div>

        <div class="flex gap-2">
          <button
            type="button"
            class="flex-1 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            @click="showNotification"
          >
            Show Notification
          </button>
          <button
            type="button"
            class="rounded-lg bg-gray-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            @click="exportJson"
          >
            Export JSON
          </button>
        </div>
      </div>
    </div>

    <div class="space-y-4">
      <h2 class="text-xl font-semibold text-gray-900">Live Preview</h2>

      <div
        class="relative min-h-96 rounded-lg border-2 border-dashed border-gray-300 bg-gray-100 p-4"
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
        <h2 class="text-xl font-semibold text-gray-900">Saved Presets</h2>

        <div class="flex gap-2">
          <input
            v-model="presetName"
            type="text"
            placeholder="Preset name..."
            class="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            @keyup.enter="handleSavePreset"
          />
          <button
            type="button"
            :disabled="!presetName.trim()"
            class="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
            @click="handleSavePreset"
          >
            Save
          </button>
        </div>

        <div class="max-h-48 overflow-y-auto rounded-lg border border-gray-200 bg-white">
          <div v-if="presets.length === 0" class="p-4 text-center text-sm text-gray-500">
            No presets saved yet.
          </div>
          <ul v-else class="divide-y divide-gray-200">
            <li
              v-for="preset in presets"
              :key="preset.id"
              class="flex items-center justify-between gap-2 px-4 py-3"
            >
              <span class="truncate text-sm font-medium text-gray-900">{{ preset.name }}</span>
              <div class="flex shrink-0 gap-2">
                <button
                  type="button"
                  class="rounded-md bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-200"
                  @click="loadPreset(preset)"
                >
                  Load
                </button>
                <button
                  type="button"
                  class="rounded-md p-1 text-gray-400 transition-colors hover:bg-red-100 hover:text-red-600"
                  @click="deletePreset(preset.id)"
                >
                  <TrashIcon class="h-4 w-4" />
                </button>
              </div>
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
          <div class="w-full max-w-lg rounded-lg bg-white shadow-xl">
            <div class="flex items-center justify-between border-b border-gray-200 px-4 py-3">
              <h3 class="text-lg font-semibold text-gray-900">Export JSON</h3>
              <button
                type="button"
                class="rounded-md p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                @click="closeExportDialog"
              >
                <XMarkIcon class="h-5 w-5" />
              </button>
            </div>

            <div class="p-4">
              <pre
                class="max-h-80 overflow-auto rounded-lg bg-gray-900 p-4 text-sm text-gray-100"
              ><code>{{ exportedJson }}</code></pre>
            </div>

            <div class="flex justify-end gap-2 border-t border-gray-200 px-4 py-3">
              <button
                type="button"
                class="rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200"
                @click="closeExportDialog"
              >
                Close
              </button>
              <button
                type="button"
                class="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                @click="copyToClipboard"
              >
                <ClipboardDocumentIcon class="h-4 w-4" />
                {{ showCopied ? 'Copied!' : 'Copy to Clipboard' }}
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
