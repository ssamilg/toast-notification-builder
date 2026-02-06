import { ref, onMounted } from 'vue'
import { nanoid } from 'nanoid'
import type { Preset, NotificationConfig } from '@/types'

const STORAGE_KEY = 'toast-presets'

export function usePresets() {
  const presets = ref<Preset[]>([])

  function loadPresets() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        presets.value = JSON.parse(stored)
      }
    } catch {
      presets.value = []
    }
  }

  function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(presets.value))
  }

  function savePreset(name: string, config: Omit<NotificationConfig, 'id'>) {
    const preset: Preset = {
      id: nanoid(),
      name,
      config,
      createdAt: Date.now(),
    }
    presets.value.push(preset)
    saveToStorage()
  }

  function deletePreset(id: string) {
    const index = presets.value.findIndex((p) => p.id === id)
    if (index !== -1) {
      presets.value.splice(index, 1)
      saveToStorage()
    }
  }

  onMounted(() => {
    loadPresets()
  })

  return {
    presets,
    loadPresets,
    savePreset,
    deletePreset,
  }
}
