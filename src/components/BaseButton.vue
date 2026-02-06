<script setup lang="ts">
import { computed } from 'vue'

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'icon'
  | 'success'
  | 'error'
  | 'warning'
  | 'info'
  | 'success-soft'
  | 'error-soft'
  | 'warning-soft'
  | 'info-soft'
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

interface Props {
  variant?: ButtonVariant
  size?: ButtonSize
  disabled?: boolean
  block?: boolean
  selected?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  block: false,
  selected: false,
})

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-blue-600 text-white shadow-sm hover:bg-blue-700',
  secondary: 'bg-gray-600 text-white shadow-sm hover:bg-gray-700',
  ghost: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
  icon: 'text-gray-400 hover:bg-gray-100 hover:text-gray-600',
  success: 'bg-green-600 text-white shadow-sm hover:bg-green-700',
  error: 'bg-red-600 text-white shadow-sm hover:bg-red-700',
  warning: 'bg-yellow-500 text-white shadow-sm hover:bg-yellow-600',
  info: 'bg-blue-500 text-white shadow-sm hover:bg-blue-600',
  'success-soft': 'bg-green-100 text-green-800 hover:bg-green-200',
  'error-soft': 'bg-red-100 text-red-800 hover:bg-red-200',
  'warning-soft': 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200',
  'info-soft': 'bg-blue-100 text-blue-800 hover:bg-blue-200',
}

const sizeClasses: Record<ButtonSize, string> = {
  xs: 'px-2 py-1 text-xs',
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-4 py-3 text-sm font-semibold',
}

const iconSizeClasses: Record<ButtonSize, string> = {
  xs: 'p-0.5',
  sm: 'p-1',
  md: 'p-1.5',
  lg: 'p-2',
}

const buttonClasses = computed(() => {
  const classes = [
    'cursor-pointer',
    'inline-flex',
    'items-center',
    'justify-center',
    'gap-2',
    'rounded-md',
    'font-medium',
    'transition-all',
    'focus:outline-none',
    'disabled:cursor-not-allowed',
    'disabled:opacity-50',
    variantClasses[props.variant],
    props.variant === 'icon' ? iconSizeClasses[props.size] : sizeClasses[props.size],
  ]

  if (props.block) {
    classes.push('w-full')
  }

  if (props.selected) {
    classes.push('ring-2', 'ring-offset-1')
  }

  return classes.join(' ')
})
</script>

<template>
  <button
    type="button"
    :class="buttonClasses"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>
