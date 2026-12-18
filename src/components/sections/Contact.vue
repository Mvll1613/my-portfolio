<template>
  <section id="contact" class="flex justify-center items-center background-white px-6 py-16 md:min-h-screen md:py-28">
    <div class="flex flex-col gap-6 w-full max-w-150 xl:flex-row xl:items-center xl:gap-14 xl:w-auto xl:max-w-none">
      <h1
        v-reveal
        class="text-4xl/12 xl:text-7xl/25 xl:w-[500px]"
      >
        Let's start a project together!
      </h1>

      <div
        v-reveal="100"
        class="border-2 w-full h-0 xl:w-0 xl:h-100"
      />

      <div v-reveal="200">
        <h2 class="text-2xl xl:text-3xl">Feel free to contact me via:</h2>
        <ul class="flex flex-col mt-3 text-lg divide-y divide-black/20 xl:gap-7 xl:mt-8 xl:text-2xl xl:divide-y-0">
          <li
            v-for="contact in CONTACT_DATA"
            :key="contact.alt"
          >
            <a
              :href="contact.url"
              target="_blank"
              rel="noopener"
              class="flex items-center gap-4 h-17 xl:gap-6 xl:h-10 hover:text-cerulean transition-colors duration-200 ease-in-out"
            >
              <img
                :src="contact.src"
                :alt="contact.alt"
                class="w-10"
              >
              <span>{{ contact.label }}</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { CONTACT_DATA } from '@/data/profile-data'
  import { vReveal } from '@/directives/reveal'
</script>
