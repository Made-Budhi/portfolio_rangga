<template>
  <div v-reveal class="mb-14 lg:mb-20">
    <div class="mb-5 flex items-center gap-4">
      <span class="eyebrow">{{ eyebrow }}</span>
      <span class="h-px w-16 bg-gold-500/40" />
      <span class="font-mono text-[11px] text-smoke/60">{{ index }}</span>
    </div>
    <h2 class="font-display text-4xl font-light leading-[1.08] text-cream sm:text-5xl lg:text-6xl">
      <slot />
    </h2>
  </div>
</template>

<script setup lang="ts">
defineProps<{ eyebrow: string; index: string }>()
</script>
