<template>
  <main class="">
    <!-- Logo -->
    <div class="px-10">
      <div class="flex items-center justify-start">
        <img
          src="../assets/images/glmp-logo.svg"
          alt="Logo"
          class="w-12 h-12 mb-8"
        />
      </div>

      <!-- Navigation -->
      <nav class="flex flex-col items-start space-y-9">
        <router-link
          v-for="item in navItems"
          :key="item.name"
          :to="item.path"
          class="relative gap-4 flex items-center text-sm font-medium text-gray-700 hover:text-green-500 pr-4"
          :class="{ 'text-green': $route.path === item.path }"
        >
          <!-- Right indicator bar -->
          <div
            class="absolute right-[-40px] top-1/2 -translate-y-1/2 w-1 h-10 bg-green rounded-full"
            v-if="$route.path === item.path"
          ></div>

          <div class="w-full flex items-center gap-4">
            <img :src="item.icon" :alt="item.name" class="w-5 h-5" />
            <span class="inline-block w-20 truncate">{{ item.name }}</span>
          </div>
        </router-link>
      </nav>
    </div>

    <!-- Bottom Section -->
    <div class="flex flex-col justify-between flex-1 mt-8">
      <!-- Notification & Settings Links with bottom border -->
      <div class="flex flex-col items-start space-y-6 pb-6">
        <!-- Notifications -->
        <div class="w-full border-t border-gray-300 pt-6">
          <router-link
            to="/notifications"
            class="relative flex items-center px-6 space-x-3 text-sm text-gray-700 hover:text-green-500 w-full"
            :class="{ 'text-green': $route.path === '/notifications' }"
          >
            <!-- Always rendered, toggle visibility -->
            <div
              class="absolute right-[-2px] top-1/2 -translate-y-1/2 w-1 h-10 bg-green rounded-full transition-opacity"
              :class="{
                'opacity-100': $route.path === '/notifications',
                'opacity-0': $route.path !== '/notifications',
              }"
            ></div>

            <img
              src="../assets/images/notification-vector.svg"
              alt="Notification"
              class="w-5 h-5"
            />
            <span>Notifications</span>
          </router-link>
        </div>

        <!-- Settings -->
        <div class="w-full border-t border-gray-300 pt-6 pb-10">
          <router-link
            to="/settings"
            class="relative flex items-center px-6 space-x-3 text-sm text-gray-700 hover:text-green-500 w-full"
            :class="{ 'text-green': $route.path === '/settings' }"
          >
            <!-- Always rendered, toggle visibility -->
            <div
              class="absolute right-[-2px] top-1/2 -translate-y-1/2 w-1 h-10 bg-green rounded-full transition-opacity"
              :class="{
                'opacity-100': $route.path === '/settings',
                'opacity-0': $route.path !== '/settings',
              }"
            ></div>

            <img
              src="../assets/images/settings-vector.svg"
              alt="Settings"
              class="w-5 h-5"
            />
            <span>Settings</span>
          </router-link>
        </div>
      </div>

      <!-- Logout pushed to bottom -->
      <div class="mt-auto pt-6 w-full border-t border-gray-300">
        <button
          class="flex items-center px-10 space-x-4 text-sm font-semibold text-red-500"
        >
          <span>Log out</span>
          <img
            src="../assets/images/logout-vector.svg"
            alt="Logout"
            class="w-5 h-5"
          />
        </button>
      </div>
    </div>
  </main>
</template>

<script setup>
const navItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: require("../assets/images/dashboard-icon.svg"),
  },
  {
    name: "Catalogue",
    path: "/catalogue",
    icon: require("../assets/images/catalogue-vector.svg"),
  },
  {
    name: "Analytics",
    path: "/analytics",
    icon: require("../assets/images/analytics-vector.svg"),
  },
  {
    name: "Wallet",
    path: "/wallet",
    icon: require("../assets/images/wallet-vector.svg"),
  },
];
</script>

<style scoped></style>
