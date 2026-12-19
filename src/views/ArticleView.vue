<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getArticleBySlug } from '@/lib/articles'
import { renderMarkdown } from '@/lib/markdown'
import Divider from '@/components/Divider.vue'

const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))
const article = computed(() => getArticleBySlug(slug.value))
const html = computed(() => (article.value ? renderMarkdown(article.value.content) : ''))
</script>

<template>
  <div class="page">
    <template v-if="article">
      <div class="header-wrapper">
        <div class="header">
          <h1>{{ article.title }}</h1>
          <p>{{ article.description }}</p>
          <div class="meta">
            <span v-for="t in article.tags" :key="t" class="tag">{{ t }}</span>
            <time>{{ article.date.toLocaleDateString() }}</time>
          </div>
        </div>
        <Divider />
      </div>

      <!-- eslint-disable-next-line vue/no-v-html -->
      <article v-html="html"></article>
    </template>

    <section v-else class="not-found">
      <span style="font-size: 4rem; opacity: 0.5">404</span>
      <p style="font-size: 1.3rem">你来到了没有信息的荒原</p>
      <p>也许这里曾经有过什么，但现在已经不在了。</p>
      <div style="height: 1rem"></div>
      <RouterLink to="/">← 返回</RouterLink>
    </section>
  </div>
</template>

<style scoped>
.header a,
.not-found a {
  color: var(--primary-color);
  text-decoration: none;
}

.header-wrapper {
  position: relative;
  display: flow-root;
}

.header {
  margin: 2rem 2rem 1rem;
  padding: 0;
}
.header h1 {
  font-size: 24pt;
  font-weight: 800;
  line-height: 1.2;
  margin: 0.5rem 0;
}
.header p {
  color: var(--label-color);
}
.meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
}
.meta time {
  margin-left: auto;
  font-size: 0.625rem;
  line-height: normal;
  color: var(--label-color);
}
.tag {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 4px;
  border: 1px solid var(--shadow-color);
  border-radius: 2px;
  font-size: 0.625rem;
  line-height: normal;
  color: var(--label-color);
}

hr {
  width: 75%;
  max-width: 42rem;
  border: none;
  border-top: 1px solid var(--shadow-color);
}

article {
  max-width: 42rem;
  margin: 2rem;
  padding: 0 1rem 3rem;
  line-height: 1.8;
}
article :deep(h1) {
  font-weight: 400;
  line-height: 1.2;
  margin: 2rem 0 1rem;
}
article :deep(h2) {
  font-weight: 400;
  line-height: 1.2;
  margin: 1.5rem 0 0.75rem;
}
article :deep(h3) {
  font-weight: 400;
  line-height: 1.2;
  margin: 1.25rem 0 0.5rem;
}
article :deep(strong),
article :deep(b) {
  font-weight: 600;
}
article :deep(p) {
  margin-bottom: 0.75rem;
}
article :deep(a) {
  color: var(--primary-color);
}
article :deep(code) {
  display: block;
  padding: 1rem;
  margin: 0.75rem 0;
  border-radius: 4px;
  border: 1px solid var(--shadow-color);
  background: var(--background-color);
  font-size: 0.875rem;
  white-space: pre-wrap;
  word-break: break-word;
}
article :deep(pre) {
  margin: 0;
}
article :deep(pre code) {
  display: block;
}
article :deep(blockquote) {
  margin: 0.75rem 0;
  padding: 0.5rem 1rem;
  border-left: 3px solid var(--primary-color);
  background: color-mix(in srgb, var(--shadow-color) 30%, transparent);
}
article :deep(ul),
article :deep(ol) {
  padding-left: 1.5rem;
  margin-bottom: 0.75rem;
}

.not-found {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-bottom: 4rem;
}
.not-found p {
  margin: 0.5rem 0;
}
.not-found a {
  text-decoration: none;
  background-color: var(--primary-color);
  color: white;
  border-radius: 4px;
  padding: 3px 14px;
  padding-bottom: 5px;
  box-shadow: inset 0 -3px 0 0 navy;
}
.not-found a:hover {
  background-color: navy;
}
</style>
