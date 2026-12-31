<template>
  <div class="app-shell">
    <div class="app-frame">
      <main
        id="main-scroll"
        class="flex-1 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar"
      >
        <router-view v-slot="{ Component, route: currentRoute }">
          <Transition name="page" mode="out-in">
            <component :is="Component" :key="currentRoute.fullPath" />
          </Transition>
        </router-view>
      </main>

      <BottomNav v-if="route.path !== '/mosque'" />
      <AudioDock v-if="route.path !== '/mosque'" />
      <RamadanSplash :visible="bootLoading" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useRouter, useRoute } from "vue-router";
import BottomNav from "./components/BottomNav.vue";
import AudioDock from "./components/AudioDock.vue";
import RamadanSplash from "./components/RamadanSplash.vue";

const router = useRouter();
const route = useRoute();
const bootLoading = ref(true);
let splashTimer = null;

onMounted(async () => {
  await router.isReady();
  splashTimer = window.setTimeout(() => {
    bootLoading.value = false;
  }, 1400);
});

onBeforeUnmount(() => {
  if (splashTimer) {
    window.clearTimeout(splashTimer);
  }
});
</script>
