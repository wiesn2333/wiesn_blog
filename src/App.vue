<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Layout from '@/layouts/Layout.vue'
import { getArticleBySlug } from '@/lib/articles'

const route = useRoute()

const title = computed(() => {
  if (route.name === 'article') {
    const article = getArticleBySlug(String(route.params.slug ?? ''))
    return article ? `${article.title} — Wiesn's Bookshelf` : "404 - Wiesn's Bookshelf"
  }
  return (route.meta.title as string | undefined) ?? "Wiesn's Bookshelf"
})
</script>

<template>
  <Layout :title="title">
    <RouterView v-slot="{ Component, route: currentRoute }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :key="currentRoute.fullPath" />
      </Transition>
    </RouterView>
  </Layout>
</template>
