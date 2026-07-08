<template>
  <section id="stack" class="relative overflow-hidden bg-ink-950/85 px-0 py-28 lg:py-36">
    <div class="hairline absolute inset-x-0 top-0" />
    <div class="mx-auto max-w-6xl px-6 lg:px-8">
      <SectionHeading eyebrow="Arsenal" index="/ 02">
        Technologies I<br />
        <em class="gold-text font-normal italic">work with daily</em>
      </SectionHeading>
    </div>

    <!-- double marquee -->
    <div v-reveal class="space-y-5">
      <div class="group relative flex overflow-hidden border-y border-gold-500/10 py-6" style="mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent)">
        <div class="flex shrink-0 animate-marquee-l items-center gap-14 pr-14 group-hover:[animation-play-state:paused]">
          <span
            v-for="(item, i) in row1x2"
            :key="`a${i}`"
            class="flex items-center gap-14 whitespace-nowrap font-display text-3xl font-light text-cream/70 transition-colors hover:text-gold-200 lg:text-4xl"
          >
            {{ item }}
            <span class="text-base text-gold-500/50">✦</span>
          </span>
        </div>
      </div>

      <div class="group relative flex overflow-hidden border-b border-gold-500/10 py-6" style="mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent)">
        <div class="flex shrink-0 animate-marquee-r items-center gap-14 pr-14 group-hover:[animation-play-state:paused]">
          <span
            v-for="(item, i) in row2x2"
            :key="`b${i}`"
            class="flex items-center gap-14 whitespace-nowrap font-display text-3xl font-light italic text-smoke/60 transition-colors hover:text-gold-200 lg:text-4xl"
          >
            {{ item }}
            <span class="text-base text-gold-500/50">✦</span>
          </span>
        </div>
      </div>
    </div>

    <!-- categorised grid -->
    <div class="mx-auto mt-20 grid max-w-6xl gap-px border border-gold-500/15 bg-gold-500/15 px-0 sm:grid-cols-2 lg:grid-cols-4" style="margin-left:auto;margin-right:auto">
      <div
        v-for="(group, i) in groups"
        :key="group.label"
        v-reveal="i * 110"
        class="bg-ink-950 p-7 transition-colors duration-500 hover:bg-ink-900"
      >
        <h3 class="mb-5 flex items-center gap-3">
          <span class="font-mono text-[10px] text-gold-400">0{{ i + 1 }}</span>
          <span class="font-mono text-[11px] uppercase tracking-luxe text-cream">{{ group.label }}</span>
        </h3>
        <ul class="space-y-2.5">
          <li
            v-for="item in group.items"
            :key="item"
            class="text-sm font-light text-smoke transition-colors duration-300 hover:text-gold-200"
          >
            {{ item }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { stack } from '~/data/profile'

const groups = [
  { label: 'Frameworks', items: stack.frameworks },
  { label: 'Languages', items: stack.languages },
  { label: 'Databases', items: stack.data },
  { label: 'Tooling', items: stack.tools },
]

const row1 = [...stack.frameworks]
const row2 = [...stack.languages, ...stack.data]
// duplicated for a seamless -50% loop
const row1x2 = [...row1, ...row1]
const row2x2 = [...row2, ...row2]
</script>
