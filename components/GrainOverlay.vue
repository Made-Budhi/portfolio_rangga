<template>
  <!-- filmic grain: keeps the shader gradients from banding, adds texture -->
  <div class="pointer-events-none fixed inset-0 z-40 opacity-[0.05] mix-blend-overlay" :style="{ backgroundImage: noise }" aria-hidden="true" />
</template>

<script setup lang="ts">
const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`
</script>
