<template>
  <section id="top" class="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 lg:px-8">
    <div class="mx-auto w-full max-w-6xl pt-28 pb-20">
      <p class="mask-line mb-8">
        <span class="eyebrow" style="--d: 0.2s">Fullstack Developer — Bali, Indonesia</span>
      </p>

      <h1 class="font-display font-light leading-[0.98] text-cream">
        <span class="mask-line text-[clamp(3rem,9vw,7.5rem)]">
          <span style="--d: 0.35s">M. Irfan</span>
        </span>
        <span class="mask-line text-[clamp(3rem,9vw,7.5rem)]">
          <span class="gold-text pb-3 font-normal italic" style="--d: 0.5s">Rangganata</span>
        </span>
      </h1>

      <div class="mt-10 flex max-w-xl flex-col gap-8 sm:mt-12">
        <p class="mask-line">
          <span class="text-lg font-light leading-relaxed text-smoke sm:text-xl" style="--d: 0.75s">
            Known as <em class="font-display italic text-gold-200">Rangga Casper</em> — building modern,
            scalable &amp; secure web applications, from seamless interfaces to efficient server logic.
          </span>
        </p>

        <div class="fade-late flex flex-wrap items-center gap-5" style="--d: 1.1s">
          <a
            href="#works"
            class="group relative overflow-hidden border border-gold-400/60 px-8 py-3.5 font-mono text-[11px] uppercase tracking-luxe text-gold-100 transition-colors duration-500 hover:text-ink-950"
          >
            <span class="absolute inset-0 -translate-x-full bg-gold-300 transition-transform duration-500 ease-out group-hover:translate-x-0" />
            <span class="relative">Selected works</span>
          </a>
          <a
            :href="`mailto:${profile.email}`"
            class="group font-mono text-[11px] uppercase tracking-luxe text-smoke transition-colors hover:text-gold-200"
          >
            Get in touch
            <span class="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </a>
        </div>
      </div>
    </div>

    <div class="fade-late absolute bottom-8 left-1/2 -translate-x-1/2" style="--d: 1.8s">
      <div class="flex flex-col items-center gap-3">
        <span class="font-mono text-[10px] uppercase tracking-luxe text-smoke/60">Scroll</span>
        <span class="block h-12 w-px overflow-hidden bg-gold-500/20">
          <span class="block h-4 w-px animate-pulse-soft bg-gold-300" />
        </span>
      </div>
    </div>

    <!-- oversized ghost monogram -->
    <span
      class="fade-late pointer-events-none absolute -right-10 top-1/2 hidden -translate-y-1/2 select-none font-display text-[38vh] font-light italic leading-none text-gold-100/[0.04] lg:block"
      style="--d: 1.4s"
      aria-hidden="true"
    >RC</span>
  </section>
</template>

<script setup lang="ts">
import { profile } from '~/data/profile'
</script>
