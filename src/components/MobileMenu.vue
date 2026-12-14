<template>
  <div class="flex flex-col justify-between gap-10 absolute top-full left-0 w-full h-[calc(100dvh-100%)] px-6 pt-8 pb-12 overflow-y-auto background-black font-white md:hidden">
    <nav class="flex flex-col">
      <a
        v-for="link in NAV_LINKS"
        :key="link.id"
        :href="`#${link.id}`"
        :class="['py-4 text-4xl/12 border-b border-white/20', { 'text-picton-blue': activeSection === link.id }]"
        @click="emit('close')"
      >
        {{ link.label }}
      </a>
    </nav>

    <div>
      <p class="text-xl">FIND ME ON</p>
      <div class="flex gap-6 mt-3">
        <a
          v-for="social in SOCIAL_MEDIA_DATA"
          :key="social.alt"
          :href="social.url"
          target="_blank"
          rel="noopener"
        >
          <img
            :src="social.src"
            :alt="social.alt"
            class="w-10 brightness-0 invert-[.89]"
          >
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { onMounted, onBeforeUnmount } from 'vue'
  import { NAV_LINKS } from '@/data/nav-data'
  import { SOCIAL_MEDIA_DATA } from '@/data/profile-data'

  defineProps<{ activeSection: string }>()
  const emit = defineEmits<{ close: [] }>()

  const SCROLL_LOCK_CLASS = 'max-md:overflow-hidden'

  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape') emit('close')
  }

  onMounted(() => {
    document.body.classList.add(SCROLL_LOCK_CLASS)
    window.addEventListener('keydown', closeOnEscape)
  })

  onBeforeUnmount(() => {
    document.body.classList.remove(SCROLL_LOCK_CLASS)
    window.removeEventListener('keydown', closeOnEscape)
  })
</script>
