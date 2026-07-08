<template>
  <section id="contact" class="relative overflow-hidden px-6 pt-32 pb-12 lg:px-8 lg:pt-44">
    <div class="hairline absolute inset-x-0 top-0" />
    <!-- deliberately translucent so the gold shader glows through -->
    <div class="absolute inset-0 -z-[1] bg-ink-950/60" aria-hidden="true" />

    <div class="mx-auto max-w-6xl text-center">
      <p v-reveal class="eyebrow mb-8">Available for new opportunities</p>

      <h2 v-reveal="120" class="font-display text-[clamp(2.6rem,7.5vw,6.5rem)] font-light leading-[1.02] text-cream">
        Let’s craft something<br />
        <em class="gold-text font-normal italic">amazing together</em>
      </h2>

      <div v-reveal="260" class="mt-14">
        <a
          :href="`mailto:${profile.email}`"
          class="group relative inline-block overflow-hidden border border-gold-400/60 px-12 py-5 font-mono text-xs uppercase tracking-luxe text-gold-100 transition-colors duration-500 hover:text-ink-950"
        >
          <span class="absolute inset-0 -translate-y-full bg-gold-300 transition-transform duration-500 ease-out group-hover:translate-y-0" />
          <span class="relative">{{ profile.email }}</span>
        </a>
      </div>

      <ul v-reveal="380" class="mt-16 flex items-center justify-center gap-10">
        <li v-for="(url, label) in socials" :key="label">
          <a
            :href="url"
            target="_blank"
            rel="noopener"
            class="group font-mono text-[11px] uppercase tracking-[0.2em] text-smoke transition-colors duration-300 hover:text-gold-200"
          >
            {{ label }}
            <span class="mt-1.5 block h-px w-0 bg-gold-400 transition-all duration-400 group-hover:w-full" />
          </a>
        </li>
      </ul>
    </div>

    <footer class="mx-auto mt-28 max-w-6xl border-t border-gold-500/10 pt-8">
      <div class="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-smoke/50">
          © {{ new Date().getFullYear() }} {{ profile.name }}
        </p>
        <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-smoke/50">
          Nuxt · Tailwind · WebGL — Bali, Indonesia
        </p>
      </div>
    </footer>
  </section>
</template>

<script setup lang="ts">
import { profile } from '~/data/profile'

const socials = {
  GitHub: profile.socials.github,
  LinkedIn: profile.socials.linkedin,
  YouTube: profile.socials.youtube,
}
</script>
