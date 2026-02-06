import { ref, watch, onMounted } from 'vue'

const STORAGE_KEY = 'theme-preference'

const isDark = ref(false)

function applyTheme() {
  if (isDark.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
  localStorage.setItem(STORAGE_KEY, isDark.value ? 'dark' : 'light')
}

function initTheme() {
  const stored = localStorage.getItem(STORAGE_KEY)

  if (stored) {
    isDark.value = stored === 'dark'
  } else {
    isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  }

  applyTheme()
}

export function useTheme() {
  onMounted(() => {
    initTheme()
  })

  watch(isDark, () => {
    applyTheme()
  })

  function toggleTheme() {
    isDark.value = !isDark.value
  }

  return {
    isDark,
    toggleTheme,
  }
}
