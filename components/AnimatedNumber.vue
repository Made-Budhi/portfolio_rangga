<template>
  <span ref="el">{{ display }}</span>
</template>

<script setup lang="ts">
const props = defineProps<{ value: number }>()
const el = ref<HTMLElement | null>(null)
const display = ref(0)

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    display.value = props.value
    return
  }
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const dur = 1600
      const tick = (now: number) => {
        const p = Math.min((now - start) / dur, 1)
        display.value = Math.round(props.value * (1 - Math.pow(1 - p, 4)))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    },
    { threshold: 0.5 },
  )
  if (el.value) observer.observe(el.value)
})
</script>
