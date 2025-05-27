<template>
  <div class="h-screen flex flex-col">
    <main class="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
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
            v-for="item in visibleNavItems"
            :key="item.name"
            :to="item.path"
            class="relative gap-4 flex items-center text-sm font-medium text-gray-700 hover:text-green-500 pr-4"
            :class="{ 'text-green': $route.path.startsWith(item.path) }"
          >
            <div
              class="absolute right-[-45px] top-1/2 -translate-y-1/2 w-1 h-10 bg-green rounded-full"
              v-if="$route.path.startsWith(item.path)"
            ></div>

            <div class="w-full flex items-center gap-4">
              <img :src="item.icon" :alt="item.name" class="w-5 h-5" />
              <span class="inline-block w-20 truncate">{{ item.name }}</span>
            </div>
          </router-link>
        </nav>
      </div>

      <!-- Bottom Section -->
      <div class="flex flex-col justify-between flex-1 mt-10">
        <!-- Notification & Settings Links with bottom border -->
        <div class="flex flex-col items-start space-y-6 pb-6">
          <!-- Notifications -->
          <div class="w-full border-t border-gray-300 pt-6">
            <router-link
              to="/notifications"
              class="relative flex items-center px-6 space-x-3 text-sm text-gray-700 hover:text-green-500 w-full"
              :class="{ 'text-green': $route.path === '/notifications' }"
            >
              <div
                class="absolute right-[-1px] top-1/2 -translate-y-1/2 w-1 h-10 bg-green rounded-full transition-opacity"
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
              :class="{ 'text-green': $route.path.startsWith('/settings') }"
            >
              <div
                class="absolute right-[-1px] top-1/2 -translate-y-1/2 w-1 h-10 bg-green rounded-full transition-opacity"
                :class="{
                  'opacity-100': $route.path.startsWith('/settings'),
                  'opacity-0': !$route.path.startsWith('/settings'),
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
        <div class="mt-auto pt-6 w-full border-t border-gray-300 bottom-0">
          <button
            @click="logout"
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
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from "vue";
import Swal from "sweetalert2";
import { useRouter } from "vue-router";
import { showSuccessToast, showInfoToast } from "@/services/toastService";

const userRole = ref("");
const router = useRouter();

onMounted(() => {
  userRole.value = localStorage.getItem("userRole") || "";
});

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
    name: "Composer",
    path: "/composers",
    icon: require("../assets/images/icon-composer.svg"),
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

const visibleNavItems = computed(() => {
  if (userRole.value === "composer") {
    return navItems.filter((item) => item.name !== "Composer");
  }
  return navItems;
});

const logout = () => {
  Swal.fire({
    title: "Are you sure?",
    text: "Are you sure you want to logout",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, log me out",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#7ED407",
    cancelButtonColor: "#ff4d4f",
    customClass: {
      confirmButton: "bg-green text-black px-4 py-2 rounded",
      cancelButton: "text-black px-4 py-2 rounded",
    },
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.clear();
      showSuccessToast("Logged out successfully.");
      router.push("/auth/sign-in");
    } else {
      showInfoToast("Logout cancelled.");
    }
  });
};
</script>

<style scoped></style>
