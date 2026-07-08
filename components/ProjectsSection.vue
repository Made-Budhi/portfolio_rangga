<template>
  <section id="works" class="relative bg-ink-950/85 px-6 py-28 lg:px-8 lg:py-36">
    <div class="hairline absolute inset-x-0 top-0" />
    <div class="mx-auto max-w-6xl">
      <div class="flex flex-wrap items-end justify-between gap-8">
        <SectionHeading eyebrow="Selected Works" index="/ 03">
          Projects worth<br />
          <em class="gold-text font-normal italic">a closer look</em>
        </SectionHeading>
        <a
          v-reveal
          :href="profile.socials.github"
          target="_blank"
          rel="noopener"
          class="group mb-14 font-mono text-[11px] uppercase tracking-luxe text-smoke transition-colors hover:text-gold-200 lg:mb-20"
        >
          All 27 repositories
          <span class="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1.5">→</span>
        </a>
      </div>

      <div class="grid gap-6 md:grid-cols-2 lg:gap-8">
        <a
          v-for="(project, i) in projects"
          :key="project.name"
          v-reveal="(i % 2) * 140"
          :href="project.url"
          target="_blank"
          rel="noopener"
          class="card-luxe group block p-8 lg:p-10"
        >
          <div class="mb-10 flex items-start justify-between">
            <span class="font-display text-5xl font-light italic text-gold-500/25 transition-colors duration-500 group-hover:text-gold-400/50 lg:text-6xl">
              {{ project.index }}
            </span>
            <div class="flex items-center gap-4">
              <span v-if="project.stars" class="flex items-center gap-1.5 font-mono text-[11px] text-gold-300">
                ✦ {{ project.stars }}
              </span>
              <span class="font-mono text-[11px] text-smoke/60">{{ project.year }}</span>
            </div>
          </div>

          <h3 class="font-display text-3xl font-light text-cream transition-colors duration-500 group-hover:text-gold-100 lg:text-4xl">
            {{ project.name }}
          </h3>
          <p class="mt-4 max-w-md text-[15px] font-light leading-relaxed text-smoke">
            {{ project.description }}
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-2.5">
            <span class="border border-gold-400/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-gold-200">
              {{ project.language }}
            </span>
            <span
              v-for="tag in project.tags"
              :key="tag"
              class="border border-gold-500/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-smoke"
            >
              {{ tag }}
            </span>
            <span
              v-if="project.live"
              class="border border-gold-500/15 bg-gold-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-gold-200"
            >
              ● Live
            </span>
          </div>

          <div class="mt-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-luxe text-smoke/50 transition-colors duration-500 group-hover:text-gold-300">
            View repository
            <span class="h-px w-10 bg-current transition-all duration-500 group-hover:w-16" />
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { profile, projects } from '~/data/profile'
</script>
