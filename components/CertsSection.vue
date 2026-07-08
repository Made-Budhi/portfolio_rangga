<template>
  <section id="credentials" class="relative bg-ink-950/85 px-6 py-28 lg:px-8 lg:py-36">
    <div class="hairline absolute inset-x-0 top-0" />
    <div class="mx-auto max-w-6xl">
      <SectionHeading eyebrow="Credentials" index="/ 04">
        Certifications &amp;<br />
        <em class="gold-text font-normal italic">recognitions</em>
      </SectionHeading>

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        <article
          v-for="(cert, i) in certifications"
          :key="i"
          v-reveal="i * 130"
          class="card-luxe group flex flex-col p-8"
        >
          <!-- engraved seal -->
          <div class="mb-8 flex items-center justify-between">
            <svg viewBox="0 0 64 64" class="h-14 w-14 text-gold-400/70 transition-colors duration-500 group-hover:text-gold-300" fill="none" stroke="currentColor" stroke-width="1">
              <circle cx="32" cy="32" r="30" stroke-dasharray="3 4" />
              <circle cx="32" cy="32" r="22" />
              <path d="M32 18l4.1 8.3 9.2 1.3-6.6 6.5 1.5 9.1L32 39l-8.2 4.2 1.5-9.1-6.6-6.5 9.2-1.3z" />
            </svg>
            <span class="font-mono text-[11px] text-smoke/60">{{ cert.year }}</span>
          </div>

          <h3 class="font-display text-2xl font-light text-cream">{{ cert.title }}</h3>
          <p class="mt-2 text-sm font-light text-smoke">{{ cert.issuer }}</p>

          <div class="mt-auto pt-8">
            <span
              v-if="cert.placeholder"
              class="inline-block border border-dashed border-gold-500/30 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-smoke/70"
            >
              Placeholder — edit data/profile.ts
            </span>
          </div>
        </article>
      </div>

      <p v-reveal class="mt-10 max-w-2xl text-sm font-light leading-relaxed text-smoke/70">
        LinkedIn does not expose certifications publicly — the cards above are elegant placeholders.
        Replace them with the real entries from
        <a :href="profile.socials.linkedin" target="_blank" rel="noopener" class="text-gold-300 underline decoration-gold-500/40 underline-offset-4 hover:text-gold-200">
          linkedin.com/in/m-irfan-rangganata</a>.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { certifications, profile } from '~/data/profile'
</script>
