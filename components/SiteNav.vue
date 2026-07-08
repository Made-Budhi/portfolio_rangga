<template>
  <header
    class="fade-late fixed inset-x-0 top-0 z-50 transition-all duration-500"
    :class="scrolled ? 'bg-ink-950/80 backdrop-blur-md border-b border-gold-500/10' : 'bg-transparent'"
    style="--d: 1.6s"
  >
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 lg:px-8">
      <a href="#top" class="group flex items-baseline gap-2">
        <span class="font-display text-xl font-medium text-cream transition-colors group-hover:text-gold-200">R</span>
        <span class="font-mono text-[10px] uppercase tracking-luxe text-smoke">Casper</span>
      </a>

      <ul class="hidden items-center gap-9 md:flex">
        <li v-for="link in links" :key="link.href">
          <a
            :href="link.href"
            class="group relative font-mono text-[11px] uppercase tracking-[0.2em] text-smoke transition-colors duration-300 hover:text-gold-200"
          >
            {{ link.label }}
            <span
              class="absolute -bottom-1.5 left-0 h-px w-0 bg-gold-400 transition-all duration-400 group-hover:w-full"
            />
          </a>
        </li>
      </ul>

      <a
        :href="`mailto:${profile.email}`"
        class="hidden border border-gold-500/30 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-gold-200 transition-all duration-300 hover:border-gold-400 hover:bg-gold-400/10 md:block"
      >
        Hire me
      </a>

      <button
        class="flex flex-col gap-1.5 md:hidden"
        aria-label="Toggle menu"
        @click="open = !open"
      >
        <span class="h-px w-6 bg-cream transition-transform" :class="open && 'translate-y-[3.5px] rotate-45'" />
        <span class="h-px w-6 bg-cream transition-transform" :class="open && '-translate-y-[3px] -rotate-45'" />
      </button>
    </nav>

    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-200 ease-in"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <ul v-if="open" class="border-t border-gold-500/10 bg-ink-950/95 px-6 py-6 backdrop-blur-md md:hidden">
        <li v-for="link in links" :key="link.href" class="py-2.5">
          <a
            :href="link.href"
            class="font-mono text-xs uppercase tracking-luxe text-smoke hover:text-gold-200"
            @click="open = false"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { profile } from '~/data/profile'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Works', href: '#works' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
]

const open = ref(false)
const scrolled = ref(false)
const onScroll = () => (scrolled.value = window.scrollY > 40)

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>
