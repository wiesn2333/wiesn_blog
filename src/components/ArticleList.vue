<script setup lang="ts">
import ArticleCard from '@/components/ArticleCard.vue'
import type { Article } from '@/lib/articles'

defineProps<{
  articles: Article[]
}>()
</script>

<template>
  <div class="article-list">
    <template v-if="articles.length > 0">
      <ArticleCard
        v-for="article in articles"
        :key="article.slug"
        :article="article"
        :link="`/article/${article.slug}`"
      />
    </template>
    <p v-else class="empty">No Articles Found</p>
  </div>
</template>

<style scoped>
.article-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
}
.empty {
  text-align: center;
  color: var(--text-color);
  padding: 2rem 0;
}
</style>
