<template>
  <section
    id="home"
    class="relative isolate flex min-h-svh overflow-hidden px-6 pt-18 md:h-svh md:min-h-168 md:px-10 md:pt-24 lg:h-auto lg:min-h-screen"
  >
    <div class="hero-fade absolute inset-0 -z-10" />
    <div class="glow absolute right-0 bottom-2.5 size-95 -z-10 [--glow-opacity:22%] lg:hidden" />

    <div class="flex flex-col w-full max-w-300 mx-auto lg:flex-row lg:justify-between lg:gap-10">
      <div class="flex flex-col flex-1 w-full max-w-150 font-white md:flex-none md:pt-7 lg:flex-1 lg:justify-center lg:max-w-180 lg:pt-20 lg:pb-16 xl:pl-5">
        <div class="relative flex-1 min-h-10 md:hidden">
          <DecorativeRings
            :gap="16"
            class="top-1/2 -right-26 size-30 -translate-y-1/2 text-platinum/10"
          />
        </div>

        <p
          v-reveal
          class="text-xl lg:text-2xl"
        >
          Hi, my name is
        </p>
        <h1
          v-reveal="100"
          class="mt-0.5 text-[2.125rem]/11 lg:mt-2 lg:text-5xl/15 xl:text-[3.5rem]/16.5"
        >
          MARVELL CHRISTIAN<br>WIDYASANA
        </h1>
        <p
          v-reveal="150"
          class="mt-2.5 text-lg/6.5 text-picton-blue lg:mt-4 lg:text-[1.375rem]/7.5"
        >
          Software Engineer<span class="hidden lg:inline"> · </span><br class="lg:hidden">UI/UX &amp; Full-Stack Web
        </p>
        <p
          v-reveal="200"
          class="mt-3 font-inter text-base/6.5 lg:mt-5.5 lg:max-w-145 lg:text-lg/7.5"
        >
          I'm a Software Engineer passionate about crafting intuitive user experiences and building modern full-stack applications. I enjoy turning ideas into clean, scalable, and impactful digital products.
        </p>
        <div
          v-reveal="300"
          class="flex flex-col gap-3 mt-6 sm:flex-row lg:gap-4 lg:mt-9"
        >
          <a
            href="#contact"
            class="flex justify-center items-center h-13 px-7 text-lg text-white bg-cerulean rounded-lg hover:bg-prussian-blue transition-colors duration-200 ease-in-out"
          >
            Contact Me
          </a>
          <a
            href="#projects"
            class="flex justify-center items-center h-13 px-7 text-lg border-2 border-platinum rounded-lg hover:bg-platinum/10 transition-colors duration-200 ease-in-out"
          >
            View Projects
          </a>
        </div>

        <div class="relative flex-1 min-h-10 md:hidden">
          <div class="dot-grid absolute top-1/2 -left-1.75 w-21 h-10.5 -translate-y-1/2 bg-size-[14px_14px] text-platinum/20" />
        </div>
      </div>

      <div class="relative hidden flex-col items-center flex-1 min-h-0 overflow-hidden md:flex lg:flex-none lg:overflow-visible">
        <div class="glow absolute left-1/2 bottom-100 hidden size-165 -translate-x-1/2 translate-y-1/2 [--glow-opacity:24%] lg:block" />
        <img
          v-reveal="150"
          class="relative w-96 mt-auto xl:w-105"
          loading="lazy"
          src="/profile-pic-1.png"
          alt="Profile Picture"
        >
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import DecorativeRings from '@/components/decorations/DecorativeRings.vue'
  import { vReveal } from '@/directives/reveal'
</script>

<style scoped>
  .hero-fade {
    background-image: linear-gradient(rgb(0 23 31 / 0.3), rgb(0 23 31 / 0.88) 25% 75%, rgb(0 23 31 / 0.3));
  }

  @media (width >= 64rem) {
    .hero-fade {
      background-image: linear-gradient(to right, rgb(0 23 31 / 0.97), rgb(0 23 31 / 0.9) 42%, transparent 70%);
    }
  }
</style>
