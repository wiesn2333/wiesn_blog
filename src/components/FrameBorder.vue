<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <Transition name="frame-fade">
    <div class="frame-border" :key="route.fullPath" />
  </Transition>
</template>

<style scoped>
.frame-border {
  position: absolute;
  inset: -1px;
  border-inline: 1px solid var(--shadow-color);
  pointer-events: none;
}
</style>
