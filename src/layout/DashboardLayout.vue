<template>
  <div class="dashboard-layout flex h-screen">
    <!-- Sidebar -->
    <aside
      class="w-[200px] bg-white shadow-lg flex-col justify-between py-6 hidden md:flex"
    >
      <SidebarSection />
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Topbar (with toggle buttons on mobile) -->
      <div
        class="flex items-center justify-between bg-white md:hidden"
      >
        <button @click="sidebarOpen = !sidebarOpen">☰</button>
        <span class="text-sm font-semibold">GLMP</span>
        <button @click="headerOpen = !headerOpen">☰</button>
      </div>

      <!-- Full Header for Desktop -->
      <HeaderSection :headerOpen="headerOpen" />

      <!-- Main Content Area -->
      <main class="flex-1 p-6 overflow-y-auto h-screen">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import HeaderSection from "./HeaderSection.vue";
import SidebarSection from "./SidebarSection.vue";

const sidebarOpen = ref(false);
const headerOpen = ref(false);
</script>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}
.bg-gradient {
  background: linear-gradient(
    to bottom,
    rgba(247, 247, 247, 1) 0%,
    /* Softer white (#f7f7f7) */ rgba(126, 212, 7, 0.3) 25%,
    /* Introduce green earlier */ rgba(126, 212, 7, 0.8) 35%,
    /* Strengthen green */ rgba(126, 212, 7, 0.4) 45%,
    /* Peak green */ rgba(247, 247, 247, 0.8) 55%,
    /* Transition back to softer white */ rgba(247, 247, 247, 0.7) 70%,
    /* More blur effect */ rgba(247, 247, 247, 1) 100%
      /* Keep bottom soft white */
  );
  position: absolute;
  inset: 0;
  z-index: -2;
}
</style>
