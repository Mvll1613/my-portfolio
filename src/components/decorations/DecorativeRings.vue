<template>
  <div
    class="absolute rounded-full border-[1.5px] border-current pointer-events-none"
    aria-hidden="true"
  >
    <div
      class="absolute rounded-full border-[1.5px] border-current"
      :style="{ inset: `${gap}px` }"
    />
  </div>
</template>

<script setup lang="ts">
  defineProps<{ gap: number }>()
</script>
