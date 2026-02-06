<script setup lang="ts">
import { ref } from 'vue'
import { useToastStore } from '@/stores/toast'
import { usePresets } from '@/composables/usePresets'
import BasePanel from '@/components/BasePanel.vue'
import BaseButton from '@/components/BaseButton.vue'
import { TrashIcon } from '@heroicons/vue/24/outline'
import type { NotificationConfig, Preset } from '@/types'

const emit = defineEmits<{
  load: [config: Omit<NotificationConfig, 'id'>]
  'save-request': []
}>()

const toastStore = useToastStore()
const { presets, savePreset, deletePreset } = usePresets()

const presetName = ref('')

function isPresetNameTaken(name: string) {
  return presets.value.some((p) => p.name.toLowerCase() === name.toLowerCase())
}

function handleSavePreset(config: Omit<NotificationConfig, 'id'>) {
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
  savePreset(trimmedName, config)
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

function formatPosition(position: string) {
  return position.split('-').map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(' ')
}

function loadPreset(preset: Preset) {
  emit('load', preset.config)
}

defineExpose({
  saveCurrentConfig: handleSavePreset,
})
</script>

<template>
  <BasePanel title="Saved Presets">
    <div class="space-y-4">
      <div class="flex gap-2">
        <input
          v-model="presetName"
          type="text"
          placeholder="Preset name..."
          class="flex-1 rounded-md border border-border-input bg-bg-input px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          @keyup.enter="$emit('save-request')"
        />
        <BaseButton variant="success" :disabled="!presetName.trim()" @click="$emit('save-request')">
          Save
        </BaseButton>
      </div>

      <div class="max-h-96 overflow-y-auto rounded-lg border border-border-base bg-bg-muted">
        <div v-if="presets.length === 0" class="p-4 text-center text-sm text-text-muted">
          No presets saved yet.
        </div>
        <ul v-else class="divide-y divide-divider">
          <li
            v-for="preset in presets"
            :key="preset.id"
            class="flex items-center justify-between gap-2 bg-bg-panel px-4 py-3 cursor-pointer transition-colors hover:bg-bg-muted"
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
  </BasePanel>
</template>
