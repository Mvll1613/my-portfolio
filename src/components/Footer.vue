<template>
  <footer class="px-6 background-black font-white md:px-10">
    <div class="flex justify-center items-center h-30 max-w-300 mx-auto lg:justify-between">
      <div class="flex items-center gap-3 lg:gap-4">
        <img
          src="/logo-white.png"
          alt="logo"
          class="size-9 lg:size-10"
        >
        <p class="font-inter text-[15px] lg:text-base">Made by Marvell, powered by Vue.js</p>
      </div>

      <a
        href="#home"
        class="hidden items-center gap-2 font-inter hover:text-picton-blue transition-colors duration-200 ease-in-out lg:flex"
      >
        Back to top
        <svg
          viewBox="0 0 24 24"
          class="size-5"
          fill="none"
          stroke="currentColor"
          stroke-width="2.4"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </a>
    </div>
  </footer>
</template>
