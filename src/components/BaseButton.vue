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
  ghost: 'bg-bg-muted text-text-secondary hover:opacity-80',
  icon: 'text-text-muted hover:bg-bg-muted hover:text-text-secondary',
  success: 'bg-btn-success text-white shadow-sm hover:bg-btn-success-hover',
  error: 'bg-btn-error text-white shadow-sm hover:bg-btn-error-hover',
  warning: 'bg-btn-warning text-white shadow-sm hover:bg-btn-warning-hover',
  info: 'bg-btn-info text-white shadow-sm hover:bg-btn-info-hover',
  'success-soft': 'bg-btn-success-soft text-text-success hover:bg-btn-success-soft-hover',
  'error-soft': 'bg-btn-error-soft text-text-error hover:bg-btn-error-soft-hover',
  'warning-soft': 'bg-btn-warning-soft text-text-warning hover:bg-btn-warning-soft-hover',
  'info-soft': 'bg-btn-info-soft text-text-info hover:bg-btn-info-soft-hover',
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
