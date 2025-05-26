<template>
  <div class="dashboard-layout flex h-screen">
    <!-- Sidebar -->
    <aside
      class="w-[220px] h-screen bg-white bg-cover shadow-lg flex-col justify-between py-6 hidden md:flex overflow-hidden"
      :style="{
        backgroundImage: `url(${require('@/assets/images/sidebar-background.svg')})`,
      }"
    >
      <SidebarSection />
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Topbar (with toggle buttons on mobile) -->
      <div class="flex items-center justify-between bg-white md:hidden">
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
</style>
