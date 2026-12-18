<template>
  <section
    id="contact"
    class="relative overflow-hidden background-white px-6 py-16 md:px-10 md:py-24 lg:py-30"
  >
    <div class="dot-grid absolute top-4.25 right-4.25 w-17.5 h-10.5 bg-size-[14px_14px] text-prussian-blue/28 lg:top-8 lg:right-6 lg:size-20 lg:bg-size-[16px_16px]" />
    <DecorativeRings
      :gap="40"
      class="hidden bottom-5 -left-55 size-80 text-prussian-blue/14 min-[91rem]:block"
    />

    <div class="relative grid max-w-150 mx-auto lg:grid-cols-2 lg:items-center lg:gap-x-12 lg:max-w-300 xl:gap-x-20">
      <NetworkAccent
        :width="380"
        :height="72"
        :count="7"
        :seed="5"
        :reach="170"
        class="hidden left-0 -top-23 text-cerulean lg:block"
      />

      <div
        v-reveal
        class="-mt-1 lg:mt-0"
      >
        <h2 class="text-4xl/11.5 text-rich-black lg:text-5xl/15 xl:text-[3.5rem]/17">
          Let's start a project together!
        </h2>
        <div class="w-16 h-1 mt-1.75 rounded-full bg-picton-blue lg:mt-3.25" />
        <p class="max-w-120 mt-5.25 font-inter text-base/6.5 text-rich-black/82 lg:mt-7.5 lg:text-lg/7.5">
          Have a project, a role or a question in mind? Reach out on any of these channels.
        </p>
      </div>

      <ul
        v-reveal="200"
        class="mt-5.75 border-b border-rich-black/18 lg:mt-0"
      >
        <li
          v-for="contact in CONTACT_DATA"
          :key="contact.name"
        >
          <a
            :href="contact.url"
            target="_blank"
            rel="noopener"
            class="group grid grid-cols-[40px_1fr_20px] items-center gap-x-4 h-19 border-t border-rich-black/18 lg:grid-cols-[40px_1fr_24px] lg:gap-x-6 lg:h-22"
          >
            <img
              :src="contact.src"
              alt=""
              class="size-10 object-contain"
            >
            <span class="min-w-0">
              <span class="block font-inter font-medium text-[11px]/4 tracking-[1.2px] uppercase text-prussian-blue lg:text-xs/4">
                {{ contact.name }}
              </span>
              <span class="block mt-0.25 text-[17px]/6 text-rich-black wrap-anywhere group-hover:text-cerulean transition-colors duration-200 ease-in-out lg:text-[22px]/7">
                {{ contact.label }}
              </span>
            </span>
            <svg
              viewBox="0 0 24 24"
              class="size-5 text-rich-black group-hover:text-cerulean transition-colors duration-200 ease-in-out lg:size-6"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
  import DecorativeRings from '@/components/decorations/DecorativeRings.vue'
  import NetworkAccent from '@/components/decorations/NetworkAccent.vue'
  import { CONTACT_DATA } from '@/data/profile-data'
  import { vReveal } from '@/directives/reveal'
</script>
