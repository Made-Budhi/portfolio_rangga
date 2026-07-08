<template>
  <section id="about" class="relative bg-ink-950/85 px-6 py-28 lg:px-8 lg:py-36">
    <div class="hairline absolute inset-x-0 top-0" />
    <div class="mx-auto max-w-6xl">
      <SectionHeading eyebrow="About" index="/ 01">
        The craft behind<br />
        <em class="gold-text font-normal italic">the code</em>
      </SectionHeading>

      <div class="grid gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <!-- portrait -->
        <div v-reveal class="relative mx-auto w-full max-w-sm lg:mx-0">
          <div class="absolute -inset-4 border border-gold-500/20" aria-hidden="true" />
          <div
            class="absolute -inset-4 translate-x-3 translate-y-3 border border-gold-500/10 transition-transform duration-700 group-hover:translate-x-1"
            aria-hidden="true"
          />
          <div class="group relative overflow-hidden bg-ink-800">
            <img
              :src="profile.avatar"
              :alt="`Portrait of ${profile.name}`"
              class="aspect-square w-full object-cover saturate-[0.85] transition-all duration-700 group-hover:scale-[1.04] group-hover:saturate-100"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
            <div class="absolute bottom-4 left-4 right-4 flex items-end justify-between">
              <div>
                <p class="font-display text-lg italic text-gold-100">{{ profile.alias }}</p>
                <p class="font-mono text-[10px] uppercase tracking-luxe text-smoke">{{ profile.location }}</p>
              </div>
              <span class="animate-spin-slow font-display text-2xl text-gold-400/60">✳</span>
            </div>
          </div>
        </div>

        <!-- bio + stats -->
        <div class="flex flex-col justify-between gap-12">
          <div class="space-y-6">
            <p
              v-for="(para, i) in profile.bio"
              :key="i"
              v-reveal="i * 120"
              class="text-lg font-light leading-relaxed text-smoke first:text-xl first:text-cream/90"
            >
              {{ para }}
            </p>
            <p v-reveal="240" class="font-mono text-xs uppercase tracking-[0.2em] text-gold-400">
              {{ profile.education }} — Informatics
            </p>
          </div>

          <dl class="grid grid-cols-2 gap-px border border-gold-500/15 bg-gold-500/15">
            <div
              v-for="(stat, i) in profile.stats"
              :key="stat.label"
              v-reveal="i * 100"
              class="bg-ink-950 p-6 transition-colors duration-500 hover:bg-ink-900 lg:p-8"
            >
              <dd class="font-display text-4xl font-light text-gold-200 lg:text-5xl">
                <AnimatedNumber :value="stat.value" />{{ stat.suffix }}
              </dd>
              <dt class="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-smoke">{{ stat.label }}</dt>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { profile } from '~/data/profile'
</script>
