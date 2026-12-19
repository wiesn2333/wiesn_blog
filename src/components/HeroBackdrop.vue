<script setup lang="ts">
import Divider from '@/components/Divider.vue'
</script>

<template>
  <div class="hero-backdrop" aria-hidden="true">
    <svg class="grid" width="100%" height="100%">
      <defs>
        <pattern id="hero-grid" width="10" height="10" patternUnits="userSpaceOnUse" x="50%" y="-1">
          <path class="grid-line" d="M 10 0 L 0 0 L 0 10" />
        </pattern>
        <linearGradient id="hero-grid-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="white" stop-opacity="1" />
          <stop offset="50%" stop-color="white" stop-opacity="0.6" />
          <stop offset="100%" stop-color="white" stop-opacity="0" />
        </linearGradient>
        <mask id="hero-grid-mask">
          <rect width="100%" height="100%" fill="url(#hero-grid-fade)" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="url(#hero-grid)" mask="url(#hero-grid-mask)" />
    </svg>
    <Divider />
  </div>
</template>

<style scoped>
.hero-backdrop {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 0;
  height: var(--hero-height);
  pointer-events: none;
  opacity: 0;
  transition: opacity var(--page-transition-duration) ease;
}

.hero-backdrop.visible {
  opacity: 1;
}

.grid {
  display: block;
  width: 100%;
  height: 100%;
}

.grid-line {
  fill: none;
  stroke: var(--shadow-color);
  stroke-width: 1;
}

@media (prefers-reduced-motion: reduce) {
  .hero-backdrop {
    transition: none;
  }
}
</style>
