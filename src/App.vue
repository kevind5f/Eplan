<script setup>
import Sidebar from './components/Sidebar.vue';
import { useRoute } from 'vue-router';
import { computed } from 'vue';

const route = useRoute();
// Ensure Sidebar is hidden on Login page, checking route meta
const showSidebar = computed(() => {
  return !route.meta.hideSidebar && route.name !== 'Login';
});
</script>

<template>
  <div class="app-container">
    <Sidebar v-if="showSidebar" />
    <div class="main-content" :class="{ 'full-width': !showSidebar }">
      <router-view />
    </div>
  </div>
</template>

<style>
/* Global styles for robust layout */
html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  width: 100%;
  overflow: hidden; /* Prevent body scroll, handle in app-container or main-content */
}
#app {
  height: 100%;
  width: 100%;
}
</style>

<style scoped>
.app-container {
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}
.main-content {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  background-color: #f4f7f6;
  position: relative;
  min-width: 0; /* Prevents flex item from overflowing */
}
.full-width {
  padding: 0;
}
</style>
