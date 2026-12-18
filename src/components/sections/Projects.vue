<template>
  <section id="projects" class="flex flex-col items-center pt-16 pb-16 md:pt-32 md:pb-20 background-black font-white min-h-screen">
    <div
      v-reveal
      class="flex flex-col gap-3 items-center md:gap-6"
    >
      <h1 class="text-[2.5rem] md:text-5xl">My Projects</h1>
      <div class="border-2 h-0 w-60 md:w-84" />
    </div>

    <div class="grid auto-rows-fr justify-items-center w-full mt-10 gap-5 px-6 md:flex md:flex-wrap md:justify-center md:mt-20 md:gap-10 lg:px-20">
      <div
        v-for="(data, index) in PROJECTS_DATA"
        :key="index"
        v-reveal="getCardRevealDelay(index)"
        class="flex flex-col w-full max-w-136 border-2 p-6 rounded-sm"
      >
        <p class="text-sm mb-2 md:mb-[16px]">
          [ {{ data.category }} ]
        </p>
        <h1 class="text-2xl mb-2 md:text-4xl md:mb-[24px]">
          {{ data.name }}
        </h1>
        <p class="mb-6 md:text-xl md:mb-[48px]">
          {{ data.desc }}
        </p>

        <button
          class="flex gap-[10px] justify-center items-center w-[132px] h-11 mt-auto md:w-[120px] md:h-[40px] md:mt-0 bg-picton-blue text-white rounded-md cursor-pointer hover:bg-cerulean transition-colors duration-200 ease-in-out"
          @click="goToProjectPage(data.link)"
        >
          <img
            :src="data.btn_logo"
            alt="btn logo"
          >
          <p>{{ data.btn_text }}</p>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { PROJECTS_DATA } from '@/data/projects-data'
  import { vReveal } from '@/directives/reveal'

  const CARDS_PER_ROW = 2
  const CARD_STAGGER_MS = 150

  const getCardRevealDelay = (index: number) => {
    return (index % CARDS_PER_ROW) * CARD_STAGGER_MS
  }

  const goToProjectPage = (link: string) => {
    window.open(link, '_blank')
  }
</script>
