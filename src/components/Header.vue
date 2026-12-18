<template>
  <header class="flex w-full justify-between items-center px-6 py-3.5 md:px-20 md:py-6 background-black fixed z-100">
    <img
      src="/logo-white.png"
      alt="logo"
      class="w-11 h-11 md:w-12 md:h-12"
    >

    <nav class="hidden md:flex gap-16 text-white">
      <a
        v-for="link in NAV_LINKS"
        :key="link.id"
        :href="`#${link.id}`"
        :class="['text-2xl hover:text-picton-blue transition-colors duration-200 ease-in-out', { 'text-picton-blue': activeSection === link.id }]"
      >
        {{ link.label }}
      </a>
    </nav>

    <button
      type="button"
      class="flex justify-center items-center w-11 h-11 -mr-2 font-white cursor-pointer md:hidden"
      :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
      :aria-expanded="isMenuOpen"
      @click="isMenuOpen = !isMenuOpen"
    >
      <svg
        viewBox="0 0 28 28"
        class="w-7 h-7"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <path :d="isMenuOpen ? CLOSE_ICON_PATH : MENU_ICON_PATH" />
      </svg>
    </button>

    <Transition
      enter-from-class="opacity-0 -translate-y-2"
      enter-active-class="motion-safe:transition motion-safe:duration-300 motion-safe:ease-out"
      leave-active-class="motion-safe:transition motion-safe:duration-200 motion-safe:ease-in"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <MobileMenu
        v-if="isMenuOpen"
        :active-section="activeSection"
        @close="isMenuOpen = false"
      />
    </Transition>
  </header>
</template>

<script setup lang="ts">
  import { ref, onMounted, onBeforeUnmount } from 'vue'
  import MobileMenu from './MobileMenu.vue'
  import { NAV_LINKS } from '@/data/nav-data'

  const MENU_ICON_PATH = 'M1.5 4.5h25M1.5 14h25M1.5 23.5h25'
  const CLOSE_ICON_PATH = 'M3 3l22 22M25 3L3 25'

  const activeSection = ref('home')
  const isMenuOpen = ref(false)

  const isScrolledToBottom = () => {
    return window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
  }

  const handleScroll = () => {
    // On phones the last section is shorter than the screen, so it never reaches the header
    if (isScrolledToBottom()) {
      activeSection.value = 'contact'
      return
    }

    const scrollPosition = window.scrollY + 100 // 100 is the number of the approx Header's height

    for (const { id } of NAV_LINKS) {
      const element = document.getElementById(id)
      if (element) {
        const { offsetTop, offsetHeight } = element
        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          activeSection.value = id
          break
        }
      }
    }
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll)
    handleScroll()
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll)
  })
</script>
