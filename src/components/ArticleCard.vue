<script setup lang="ts">
import type { ArticleMeta } from '@/lib/articles'

defineProps<{
  article: ArticleMeta
  link: string
}>()
</script>

<template>
  <RouterLink :to="link" class="card">
    <div style="line-height: 0">
      <span v-for="t in article.tags" :key="t" class="tag">{{ t }}</span>
    </div>
    <h2 class="title">{{ article.title }}</h2>
    <p class="description">{{ article.description }}</p>
    <time class="date">{{ article.date.toLocaleDateString() }}</time>
  </RouterLink>
</template>

<style scoped>
.card {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  max-width: 48rem;
  margin-inline: auto;
  flex-direction: column;
  padding: 0.75rem;
  border: 1px solid var(--shadow-color);
  border-radius: 4px;
  text-decoration: none;
  color: inherit;
  transition: border-color 0.15s, box-shadow 0.15s;
  background-color: var(--background-color);
  box-shadow: inset 0 -3px 0 0 var(--shadow-color), 0 0 0 0 var(--shadow-color);
}

.card:hover {
  border-color: color-mix(in srgb, var(--shadow-color), #888888);
  box-shadow: inset 0 0 0 0 var(--shadow-color), 4px 4px 0 0 var(--shadow-color);
}

.tag {
  display: inline-block;
  padding: 0 4px;
  margin-right: 4px;
  border: 1px solid var(--shadow-color);
  border-radius: 2px;
  font-size: 0.625rem;
  line-height: normal;
  color: var(--label-color);
}

.title {
  margin: 0.25rem 0;
  font-size: 16pt;
  font-weight: 400;
  line-height: 1.2;
}
.description {
  margin: 0 0 0.25rem;
  font-size: 0.9rem;
  color: var(--label-color);
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
}

.date {
  font-size: 0.625rem;
  line-height: normal;
  color: var(--label-color);
  text-align: right;
}
</style>
