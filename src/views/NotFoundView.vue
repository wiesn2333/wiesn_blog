<script setup lang="ts"></script>

<template>
  <div class="page">
    <section class="not-found">
      <span style="font-size: 4rem; opacity: 0.5">404</span>
      <p style="font-size: 1.3rem">你来到了没有信息的荒原</p>
      <p>也许这里曾经有过什么，但现在已经不在了。</p>
      <div style="height: 1rem"></div>
      <RouterLink to="/">← 返回</RouterLink>
    </section>
  </div>
</template>

<style scoped>
.not-found {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-bottom: 4rem;
}
p {
  margin: 0.5rem 0;
}

a {
  text-decoration: none;
  background-color: var(--primary-color);
  color: white;
  border-radius: 4px;
  padding: 3px 14px;
  padding-bottom: 5px;
  box-shadow: inset 0 -3px 0 0 navy;
}
a:hover {
  background-color: navy;
}
</style>
