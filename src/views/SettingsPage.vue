<template>
  <main class="p-6 bg-white min-h-screen space-y-6">
    <!-- Top profile section -->
    <div class="flex flex-col md:flex-row items-center justify-between gap-6">
      <!-- Profile Summary -->
      <div
        class="bg-black text-white w-full md:w-1/2 rounded-3xl p-8 relative overflow-hidden"
      >
        <p class="text-sm text-gray-300 mb-6">Profile Summary</p>
        <div class="flex items-center gap-6 relative z-10">
          <img
            src="../assets/images/settings-profile.png"
            alt="Profile"
            class="w-32 h-32 rounded-full border-4 border-green object-cover"
          />
          <div>
            <h2 class="text-2xl font-light">
              {{ user.name }}
            </h2>
            <div class="flex gap-3 mt-2">
              <span
                class="bg-green text-black text-xs px-2 py-1 rounded-full flex items-center gap-2"
              >
                <div
                  class="bg-white rounded-full w-5 h-5 flex items-center justify-center"
                >
                  <img
                    src="../assets/images/profile-image.svg"
                    alt="icon"
                    class="w-3.5 h-3.5"
                  />
                </div>
                {{ user.legal_name || 'not recorded' }}
              </span>
              <span class="bg-white text-black text-xs px-4 py-1 rounded-full">
                {{ user.country || 'not recorded' }}</span
              >
            </div>
          </div>
        </div>

        <!-- Background vector line -->
        <div class="absolute inset-0 z-0 pointer-events-none">
          <img
            src="../assets/images/total-earnings.svg"
            alt="vector lines"
            class="w-full h-full object-cover opacity-100"
          />
        </div>
      </div>

      <!-- Subscription Plan -->
      <div
        class="bg-white border border-gray-200 w-full md:w-1/2 rounded-3xl p-6 z-0 relative overflow-hidden shadow-md"
      >
        <div class="flex items-center justify-between mb-2">
          <p class="text-sm text-gray-900 mb-1">Subscription plan</p>
          <span
            class="flex items-center gap-2 bg-[#EEF9DD] text-black text-xs font-semibold px-4 py-1 rounded-full"
          >
            <span class="w-2 h-2 bg-green rounded-full"></span> Active
          </span>
        </div>

        <div class="flex items-center justify-between mb-2 mt-10">
          <div class="relative w-96 h-2 bg-[#EEF9DD] rounded-full">
            <div class="h-full bg-green rounded-full" style="width: 64%"></div>
            <span
              class="absolute -right-10 -top-2 text-sm font-semibold text-gray-900"
              >64%</span
            >
          </div>
        </div>

        <h3 class="text-3xl text-gray-800 mb-2">
          Composer plan
          <span class="text-sm text-gray-600 font-normal">/Monthly</span>
        </h3>

        <div class="flex items-center justify-end mt-4">
          <button
            class="bg-green text-black text-sm font-medium px-6 py-2 rounded-full hover:bg-lime-600 transition"
          >
            Renew subscription
          </button>
        </div>

        <!-- Background vector line -->
        <div class="absolute inset-0 -z-10 pointer-events-none">
          <img
            src="../assets/images/plan-image.svg"
            alt="vector lines"
            class="w-full h-full object-cover opacity-100"
          />
        </div>
      </div>
    </div>

    <!-- Settings list -->
    <div class="space-y-4">
      <router-link
        v-for="item in settings"
        :key="item.label"
        :to="item.route"
        class="flex items-center justify-between p-4 border border-gray-200 rounded-3xl hover:bg-gray-100 transition"
      >
        <div class="flex items-center gap-4">
          <div
            class="w-10 h-10 rounded-full bg-green flex items-center justify-center"
          >
            <img :src="item.icon" :alt="item.label" class="w-6 h-6" />
          </div>
          <span class="text-sm font-medium">{{ item.label }}</span>
        </div>
        <svg
          class="w-7 h-7 text-black"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </router-link>
    </div>
  </main>
</template>

<script>
export default {
  data() {
    return {
      settings: [
        {
          label: "Profile Management",
          icon: require("@/assets/images/profile-icon.svg"),
          route: "/settings/profile-management",
        },
        {
          label: "Payment Settings",
          icon: require("@/assets/images/payment-icon.svg"),
          route: "/settings/payment-settings",
        },
        {
          label: "Change Language",
          icon: require("@/assets/images/change-icon.svg"),
          route: "/settings/change-language",
        },
        {
          label: "Support",
          icon: require("@/assets/images/support-icon.svg"),
          route: "/settings/support",
        },
        {
          label: "Legal information",
          icon: require("@/assets/images/legal-icon.svg"),
          route: "/settings/legal-information",
        },
      ],
      user: JSON.parse(localStorage.getItem("user")),
    };
  },
};
</script>

<style scoped></style>
