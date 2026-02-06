<script setup lang="ts">
interface Props {
  title: string
}

defineProps<Props>()
</script>

<template>
  <section class="rounded-lg border border-border-base bg-bg-panel">
    <header class="border-b border-border-base px-4 py-3">
      <h2 class="text-lg font-semibold text-text-primary">{{ title }}</h2>
    </header>
    <div class="p-4">
      <slot />
    </div>
  </section>
</template>
