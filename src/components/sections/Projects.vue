<template>
  <section
    id="projects"
    class="relative overflow-hidden background-black font-white px-6 py-16 md:px-10 md:py-24 lg:py-30"
  >
    <div class="glow absolute top-5 right-0 size-95 lg:top-10 lg:size-130" />
    <div class="glow absolute bottom-5 left-0 size-95 lg:left-5 lg:size-120" />
    <DecorativeRings
      :gap="40"
      class="hidden top-[55%] -left-70 size-100 -translate-y-1/2 text-platinum/10 min-[91rem]:block"
    />
    <div class="dot-grid absolute top-16.25 right-4.25 w-17.5 h-10.5 bg-size-[14px_14px] text-platinum/20 lg:hidden" />

    <div class="relative max-w-150 mx-auto md:max-w-300">
      <div class="dot-grid absolute top-0 -right-2 hidden w-32 h-16 text-platinum/20 lg:block" />

      <div
        v-reveal
        class="-mt-1"
      >
        <h2 class="text-[2.5rem]/12 lg:text-5xl/14.5">My Projects</h2>
        <div class="w-16 h-1 mt-2.5 rounded-full bg-picton-blue lg:mt-2.75" />
        <p class="mt-5.75 font-inter text-base/6.5 text-platinum/74 lg:mt-7.5 lg:text-lg/7.5">
          A few things I've designed and built, from Figma prototypes to working web apps.
        </p>
      </div>

      <div class="grid gap-5 mt-7.25 md:grid-cols-2 lg:gap-8 lg:mt-10">
        <article
          v-for="(data, index) in PROJECTS_DATA"
          :key="data.name"
          v-reveal="getCardRevealDelay(index)"
          class="flex flex-col bg-platinum/5 border border-platinum/16 rounded-2xl"
        >
          <div class="flex justify-center items-center aspect-video m-1.75 mb-0 overflow-hidden rounded-[10px] bg-linear-to-br from-[#0E3A4C] to-prussian-blue lg:m-2.75 lg:mb-0">
            <img
              v-if="data.thumbnail"
              :src="data.thumbnail"
              :alt="`${data.name} preview`"
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
              class="size-full object-cover"
            >
            <div
              v-else
              class="flex justify-center items-center size-13.75 rounded-full bg-platinum/10 lg:size-22.5"
            >
              <img
                :src="data.btn_logo"
                alt=""
                class="h-7 brightness-0 invert-[.89]"
              >
            </div>
          </div>

          <div class="flex flex-col flex-1 px-4.75 pt-3.75 pb-4.75 lg:px-7.75 lg:pt-6.75 lg:pb-7.75">
            <p class="font-inter font-medium text-[13px]/5 tracking-[1.2px] uppercase text-picton-blue">
              {{ data.category }}
            </p>
            <h3 class="mt-0.75 text-2xl lg:mt-1 lg:text-3xl">
              {{ data.name }}
            </h3>
            <p class="mt-3 font-inter text-[15px]/6 text-platinum/74 lg:mt-3.5 lg:text-[17px]/7">
              {{ data.desc }}
            </p>
            <ul class="flex flex-wrap gap-2 mt-4 lg:mt-3.5">
              <li
                v-for="tag in data.tags"
                :key="tag"
                class="flex items-center h-7 px-3 font-inter font-medium text-xs text-platinum/88 bg-platinum/9 rounded-full lg:h-7.5 lg:text-[13px]"
              >
                {{ tag }}
              </li>
            </ul>

            <div class="pt-6 mt-auto">
              <a
                :href="data.link"
                target="_blank"
                rel="noopener"
                class="flex justify-center items-center gap-2.5 h-11.5 px-7 text-[17px] text-white bg-cerulean rounded-lg hover:bg-prussian-blue transition-colors duration-200 ease-in-out lg:w-fit"
              >
                <img
                  :src="data.btn_logo"
                  alt=""
                  class="size-5 object-contain"
                >
                {{ data.btn_text }}
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import DecorativeRings from '@/components/decorations/DecorativeRings.vue'
  import { PROJECTS_DATA } from '@/data/projects-data'
  import { vReveal } from '@/directives/reveal'

  const CARDS_PER_ROW = 2
  const CARD_STAGGER_MS = 150

  const getCardRevealDelay = (index: number) => {
    return (index % CARDS_PER_ROW) * CARD_STAGGER_MS
  }
</script>
