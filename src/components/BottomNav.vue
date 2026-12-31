<template>
  <nav class="bottom-nav" aria-label="Navigasi utama">
    <router-link
      v-for="item in navItems"
      :key="item.to"
      :to="item.to"
      class="nav-item"
      :class="{ 'is-active': isActive(item.to) }"
      :aria-current="isActive(item.to) ? 'page' : undefined"
    >
      <span class="nav-icon">
        <component :is="item.icon" class="w-5 h-5" />
      </span>
      <span class="nav-label">{{ item.label }}</span>
    </router-link>
  </nav>
</template>

<script setup>
import { useRoute } from "vue-router";
import {
  Home,
  BookOpen,
  ClipboardList,
  Calendar,
  LayoutGrid,
} from "lucide-vue-next";

const route = useRoute();

const navItems = [
  { to: "/quran", label: "Al-Quran", icon: BookOpen },
  { to: "/journal", label: "Jurnal", icon: ClipboardList },
  { to: "/", label: "Beranda", icon: Home },
  { to: "/history", label: "Riwayat", icon: Calendar },
  { to: "/menu", label: "Menu", icon: LayoutGrid },
];

const isActive = (path) => {
  if (path === "/") return route.path === "/";
  return route.path === path || route.path.startsWith(`${path}/`);
};
</script>
