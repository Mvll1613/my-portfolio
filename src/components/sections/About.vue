<template>
  <section
    id="about"
    class="relative overflow-hidden background-white px-6 py-16 md:px-10 md:py-24 lg:py-30"
  >
    <DecorativeRings
      :gap="20"
      class="top-5 -right-30 size-40 text-prussian-blue/14 lg:hidden"
    />
    <DecorativeRings
      :gap="40"
      class="hidden top-1/2 -right-70 size-100 -translate-y-1/2 text-prussian-blue/14 min-[91rem]:block"
    />
    <NetworkAccent
      :width="300"
      :height="84"
      :count="7"
      :seed="5"
      :reach="120"
      class="hidden right-5 bottom-5 text-cerulean lg:block"
    />

    <div class="relative flex flex-col max-w-150 mx-auto lg:grid lg:grid-cols-[11fr_17fr] lg:items-start lg:gap-x-12 lg:max-w-300 xl:gap-x-20">
      <div class="contents lg:flex lg:flex-col lg:col-start-2 lg:row-start-1">
        <div
          v-reveal
          class="order-1 -mt-1"
        >
          <h2 class="text-[2.5rem]/12 text-rich-black lg:text-5xl/14.5">About Me</h2>
          <div class="w-16 h-1 mt-2.5 rounded-full bg-picton-blue lg:mt-2.75" />
        </div>

        <p
          v-reveal="100"
          class="order-3 mt-6.25 font-inter text-base/6.5 text-rich-black/82 lg:mt-8.5 lg:text-lg/7.5"
        >
          {{ ABOUT_ME_BIO }}
        </p>

        <dl
          v-reveal="150"
          class="order-4 mt-5.25 border-b border-rich-black/18 lg:mt-7"
        >
          <div
            v-for="item in ABOUT_ME_DATA"
            :key="item.label"
            class="flex flex-col justify-center h-16 border-t border-rich-black/18 lg:grid lg:grid-cols-[180px_1fr] lg:items-center lg:h-14"
          >
            <dt class="font-inter font-medium text-xs/4 tracking-[1.2px] uppercase text-prussian-blue lg:text-[13px]/5">
              {{ item.label }}
            </dt>
            <dd class="mt-0.5 text-lg/6 text-rich-black lg:mt-0 lg:text-xl/7">
              {{ item.value }}
            </dd>
          </div>
        </dl>

        <div
          v-reveal="200"
          class="order-5 mt-7 lg:mt-8.25"
        >
          <h3 class="font-inter font-medium text-xs/4 tracking-[1.2px] uppercase text-prussian-blue lg:text-[13px]/5">
            Skills &amp; tools
          </h3>
          <ul class="flex flex-wrap gap-2 mt-3 lg:gap-2.5 lg:mt-3.25">
            <li
              v-for="skill in SKILLS"
              :key="skill"
              class="flex items-center h-8 px-3 font-inter font-medium text-[13px] text-rich-black bg-[#F3F4F4] border border-rich-black/14 rounded-full lg:h-9 lg:px-3.75 lg:text-[15px]"
            >
              {{ skill }}
            </li>
          </ul>
        </div>
      </div>

      <div
        v-reveal="150"
        class="relative isolate order-2 max-w-100 mt-8 lg:col-start-1 lg:row-start-1 lg:max-w-none lg:mt-0"
      >
        <div class="dot-grid absolute -top-5 -left-5.5 w-9 h-12 -z-10 bg-size-[12px_12px] text-prussian-blue/28 lg:-top-12 lg:-left-12 lg:size-24 lg:bg-size-[16px_16px]" />
        <div class="absolute inset-0 -z-10 translate-2.5 border-2 border-cerulean rounded-[10px] lg:translate-6 lg:rounded-2xl" />
        <picture>
          <source
            media="(min-width: 64rem)"
            srcset="/profile-pic-2.png"
          >
          <img
            class="w-full rounded-[10px] lg:rounded-2xl"
            src="/profile-pic-2-mobile.png"
            alt="Profile Picture"
          >
        </picture>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import DecorativeRings from '@/components/decorations/DecorativeRings.vue'
  import NetworkAccent from '@/components/decorations/NetworkAccent.vue'
  import { ABOUT_ME_BIO, ABOUT_ME_DATA, SKILLS } from '@/data/profile-data'
  import { vReveal } from '@/directives/reveal'
</script>
