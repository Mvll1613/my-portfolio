<template>
  <section id="about" class="flex items-center justify-center background-white px-6 py-16 md:min-h-screen md:py-28">
    <div class="flex flex-col gap-7 w-full max-w-100 xl:flex-row xl:gap-15 xl:w-auto xl:max-w-none">
      <div class="contents xl:flex xl:flex-col xl:gap-8">
        <div
          v-reveal
          class="order-1"
        >
          <h1 class="text-[2.5rem] xl:text-5xl pb-3">About Me</h1>
          <div class="border-2 h-0 w-full xl:w-150" />
        </div>

        <ul
          v-reveal="100"
          class="flex flex-col gap-4.5 order-3 text-xl xl:gap-8 xl:text-2xl"
        >
          <li
            v-for="item in ABOUT_ME_DATA"
            :key="item.label"
            class="flex flex-col xl:flex-row"
          >
            <span class="text-sm text-prussian-blue xl:w-40 xl:text-2xl xl:text-inherit">{{ item.label }}</span>
            <span class="hidden xl:inline xl:w-8">:</span>
            <span>{{ item.value }}</span>
          </li>
        </ul>

        <div
          v-reveal="200"
          class="order-4 mt-2"
        >
          <h1 class="text-2xl xl:text-3xl">FIND ME ON</h1>
          <div class="flex gap-6 mt-4 xl:gap-7">
            <img
              v-for="social in SOCIAL_MEDIA_DATA"
              :key="social.alt"
              :src="social.src"
              :alt="social.alt"
              class="w-10 xl:w-9 cursor-pointer"
              @click="handleSocMedClick(social.url)"
            >
          </div>
        </div>
      </div>

      <picture
        v-reveal="150"
        class="order-2"
      >
        <source
          media="(min-width: 80rem)"
          srcset="/profile-pic-2.png"
        >
        <img
          class="w-full rounded-lg xl:w-84 xl:rounded-none"
          src="/profile-pic-2-mobile.png"
          alt="Profile Picture"
        >
      </picture>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { ABOUT_ME_DATA, SOCIAL_MEDIA_DATA } from '@/data/profile-data'
  import { vReveal } from '@/directives/reveal'

  const handleSocMedClick = (url: string) => {
    window.open(url, '_blank')
  }
</script>

