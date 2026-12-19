<script setup lang="ts">
import Hero from '@/components/Hero.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import HatFactory from '@/assets/hat_factory.svg'
</script>

<template>
  <div class="page">
    <Hero title="Projects" description="Things I've built and tinkered with." />

    <section class="section">
      <div class="project-list">
          <ProjectCard
            href="https://github.com/wiesn2333/hat_factory"
            :icon="HatFactory"
            title="帽子工厂"
            description="大号、中号和小号的都有"
            :tags="['Preact', 'Web']"
          />
      </div>
    </section>
  </div>
</template>

<style scoped>
.section {
  padding: 0 1rem 3rem;
}
@media (min-width: 1024px) {
  .section {
    padding-bottom: 4rem;
  }
}
.project-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
  gap: 1rem;
  padding: 1rem;
}
</style>
