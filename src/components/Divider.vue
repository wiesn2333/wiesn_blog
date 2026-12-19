<script setup lang="ts"></script>

<template>
  <div class="divider" />
</template>

<style scoped>
.divider {
  --divider-offset: calc(var(--page-padding) + 1px);
  position: absolute;
  left: calc(-1 * var(--divider-offset));
  right: calc(-1 * var(--divider-offset));
  bottom: 0;
  height: 0;
  border-top: 1px solid var(--shadow-color);
  pointer-events: none;
}

.divider::before,
.divider::after {
  content: '';
  position: absolute;
  top: 0;
  width: 8px;
  height: 8px;
  box-sizing: border-box;
  border: 1px solid var(--shadow-color);
  background-color: var(--background-color);
  transform: translate(-50%, -50%) rotate(45deg);
}

.divider::before {
  left: var(--divider-offset);
}

.divider::after {
  left: calc(100% - var(--divider-offset));
}
</style>
