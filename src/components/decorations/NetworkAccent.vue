<template>
  <svg
    class="absolute pointer-events-none"
    :width="width"
    :height="height"
    :viewBox="`0 0 ${width} ${height}`"
    fill="none"
    aria-hidden="true"
  >
    <path
      :d="network.linesPath"
      stroke="currentColor"
      stroke-opacity="0.3"
    />
    <circle
      v-for="([x, y], index) in network.points"
      :key="index"
      :cx="x"
      :cy="y"
      r="2.5"
      fill="currentColor"
      fill-opacity="0.66"
    />
  </svg>
</template>

<script setup lang="ts">
  import { computed } from 'vue'

  type Point = [number, number]

  const props = defineProps<{
    width: number
    height: number
    count: number
    seed: number
    reach: number
  }>()

  const EDGE_PADDING = 3
  const RANDOM_MULTIPLIER = 16807
  const RANDOM_MODULUS = 2147483647

  // Seeded so the pattern matches the Figma design on every load
  const createRandom = (seed: number) => {
    let state = seed
    return () => {
      state = state * RANDOM_MULTIPLIER % RANDOM_MODULUS
      return state / RANDOM_MODULUS
    }
  }

  const network = computed(() => {
    const random = createRandom(props.seed)
    const isNear = (a: Point, b: Point) => a !== b && Math.hypot(a[0] - b[0], a[1] - b[1]) < props.reach

    const allPoints = Array.from({ length: props.count }, (): Point => [
      EDGE_PADDING + random() * (props.width - EDGE_PADDING * 2),
      EDGE_PADDING + random() * (props.height - EDGE_PADDING * 2)
    ])
    const points = allPoints.filter(point => allPoints.some(other => isNear(point, other)))
    const linesPath = points
      .flatMap((a, index) => points.slice(index + 1).filter(b => isNear(a, b)).map(b => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`))
      .join('')

    return { points, linesPath }
  })
</script>
