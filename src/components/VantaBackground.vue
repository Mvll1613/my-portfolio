<template>
  <div ref="vantaRef" class="vanta-bg background-black">
    <slot />
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onBeforeUnmount } from "vue"
  import * as THREE from "three"
  import NET from "vanta/dist/vanta.net.min"

  type VantaEffect = {
    resize: () => void
    destroy: () => void
  }

  const vantaRef = ref<HTMLElement | null>(null)
  let vantaEffect: VantaEffect | null = null
  let resizeObserver: ResizeObserver | null = null

  onMounted(() => {
    if (!vantaRef.value) return

    vantaEffect = NET.default({
      el: vantaRef.value,
      THREE,

      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200,
      minWidth: 200,
      scale: 1.00,
      scaleMobile: 1.00,
      color: 0x00a8e8,
      backgroundColor: 0x00171f,
      maxDistance: 15.00,
      points: 13,
      spacing: 15
    })

    // Vanta only resizes with the window, but the content can grow after load, e.g. once the portrait loads
    resizeObserver = new ResizeObserver(() => vantaEffect?.resize())
    resizeObserver.observe(vantaRef.value)
  })

  onBeforeUnmount(() => {
    resizeObserver?.disconnect()
    vantaEffect?.destroy()
  })
</script>

<style>
  .vanta-bg {
    width: 100%;
    height: 100%;
  }
</style>
