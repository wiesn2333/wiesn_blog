<script setup lang="ts">
import Hero from '@/components/Hero.vue'
import ArticleList from '@/components/ArticleList.vue'
import { articles } from '@/lib/articles'
</script>

<template>
  <div class="page">
    <Hero title="From The Bookshelf" description="Keep up with notes and stories." />
    <ArticleList :articles="articles" />
  </div>
</template>
