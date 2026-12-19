<script setup lang="ts">
defineProps<{
  title: string
  description: string
}>()
</script>

<template>
  <section class="hero">
    <div class="hero-title">{{ title }}</div>
    <div class="hero-description">{{ description }}</div>
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: var(--hero-height);
}
.hero-title {
  font-size: 24pt;
  font-weight: 800;
  line-height: 1.2;
  color: var(--primary-color);
}
.hero-description {
  margin-top: 0.5rem;
  color: grey;
}
</style>
