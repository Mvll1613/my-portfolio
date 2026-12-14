<template>
  <section id="projects" class="flex flex-col items-center pt-32 pb-20 background-black font-white min-h-screen">
    <div class="flex flex-col gap-6 items-center">
      <h1 class="text-5xl">My Projects</h1>
      <div class="border-2 h-0 w-84" />
    </div>

    <div class="flex justify-center w-full mt-20 gap-10 px-6 lg:px-20 flex-wrap">
      <div
        v-for="(data, index) in PROJECTS_DATA"
        :key="index"
        class="flex flex-col w-full max-w-136 border-2 p-6 rounded-sm"
      >
        <p class="text-sm mb-[16px]">
          [ {{ data.category }} ]
        </p>
        <h1 class="text-4xl mb-[24px]">
          {{ data.name }}
        </h1>
        <p class="text-xl mb-[48px]">
          {{ data.desc }}
        </p>

        <button
          class="flex gap-[10px] justify-center items-center w-[120px] h-[40px] bg-picton-blue text-white rounded-md cursor-pointer hover:bg-cerulean"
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

  const goToProjectPage = (link: string) => {
    window.open(link, '_blank')
  }
</script>
