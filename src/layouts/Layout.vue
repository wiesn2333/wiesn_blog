<script setup lang="ts">
import { watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import Header from '@/layouts/components/Header.vue'
import Footer from '@/layouts/components/Footer.vue'
import Divider from '@/components/Divider.vue'
import FrameBorder from '@/components/FrameBorder.vue'
import HeroBackdrop from '@/components/HeroBackdrop.vue'

const props = defineProps<{
  title: string
}>()

const route = useRoute()

watchEffect(() => {
  document.title = props.title
})
</script>

<template>
  <div class="container">
    <div class="header-container">
      <div class="header-inner">
        <Header />
        <FrameBorder />
        <Transition name="frame-fade">
          <Divider :key="route.fullPath" />
        </Transition>
      </div>
    </div>
    <div class="content-container">
      <div class="content">
        <FrameBorder />
        <HeroBackdrop :class="{ visible: !!route.meta.hasHero }" />
        <slot />
      </div>
    </div>
  </div>
  <Footer />
</template>

<style>
.container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header-container {
  display: flex;
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: var(--background-color);
}

.header-inner {
  position: relative;
  flex: 1;
  min-width: 0;
  margin-inline: var(--page-padding);
  border-inline: 1px solid transparent;
  display: flex;
}

.content-container {
  flex: 1;
  display: flex;
  position: relative;
}

.content {
  position: relative;
  flex: 1;
  min-width: 0;
  margin-inline: var(--page-padding);
  border-inline: 1px solid transparent;
  display: flex;
  flex-direction: column;
}
</style>
