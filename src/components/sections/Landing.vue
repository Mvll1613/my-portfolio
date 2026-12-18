<template>
  <section id="home" class="flex min-h-svh py-18 md:h-svh md:min-h-168 md:pt-24 md:pb-0 lg:h-auto lg:min-h-screen">
    <div class="flex flex-col justify-center items-center w-full gap-6 px-6 md:justify-start lg:flex-row lg:items-stretch lg:self-end lg:justify-center lg:gap-20">
      <div class="font-white w-full max-w-150 md:pt-7 lg:w-auto lg:pt-25">
        <p
          v-reveal
          class="text-xl mb-1 lg:text-2xl lg:mb-2"
        >
          Hi, my name is
        </p>
        <h1
          v-reveal="100"
          class="text-[2rem]/11 mb-4 lg:text-5xl/15 lg:mb-10"
        >
          MARVELL CHRISTIAN WIDYASANA
        </h1>
        <p
          v-reveal="200"
          class="text-base/6.5 mb-6 lg:text-lg lg:mb-12"
        >
          I'm a Software Engineer passionate about crafting intuitive user experiences and building modern full-stack applications. I enjoy turning ideas into clean, scalable, and impactful digital products.
        </p>
        <a
          v-reveal="300"
          href="#contact"
          class="flex justify-center items-center w-full h-12 text-lg lg:w-[160px] lg:h-[40px] lg:text-base bg-picton-blue text-white rounded-md hover:bg-cerulean transition-colors duration-200 ease-in-out"
        >
          Contact Me
        </a>
      </div>
      <div class="hidden flex-col flex-1 min-h-0 overflow-hidden md:flex lg:flex-none">
        <img
          v-reveal="150"
          class="w-96 mt-auto"
          loading="lazy"
          src="/profile-pic-1.png"
          alt="Profile Picture"
        >
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { vReveal } from '@/directives/reveal'
</script>
