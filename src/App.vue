<template>
  <VantaBackground>
    <Header />
    <Landing />
  </VantaBackground>
  <About />
  <Projects />
  <Contact />
  <Footer />
</template>

<script setup lang="ts">
  import Header from './components/Header.vue'
  import Landing from './components/sections/Landing.vue'
  import VantaBackground from './components/VantaBackground.vue'
  import About from './components/sections/About.vue'
  import Projects from './components/sections/Projects.vue'
  import Contact from './components/sections/Contact.vue'
  import Footer from './components/Footer.vue'
</script>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Alata&display=swap');
  @import "tailwindcss";

  @theme {
    --color-prussian-blue: #003459;
    --color-cerulean: #007EA7;
    --color-picton-blue: #00A8E8;
  }

  body {
    font-family: 'Alata', sans-serif;
  }

  .background-black {
    background-color: rgba(0, 23, 31, 1);
  }

  .font-white {
    color: #E2E2E2;
  }
  
  .background-white {
    background-color: rgba(226, 226, 226, 1);
  }

  @media (prefers-reduced-motion: no-preference) {
    [data-reveal="hidden"] {
      opacity: 0;
    }

    [data-reveal="visible"] {
      animation: reveal 0.7s cubic-bezier(0.22, 1, 0.36, 1) backwards;
    }
  }

  @keyframes reveal {
    from {
      opacity: 0;
      translate: 0 1.5rem;
    }
  }
</style>
