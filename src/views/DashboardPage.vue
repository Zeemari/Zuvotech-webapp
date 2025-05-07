<template>
  <main class="">
    <div class="grid grid-cols-1 md:grid-cols-8 gap-4 items-start">
      <!-- Total Earnings -->
      <div
        class="bg-black text-white rounded-3xl p-6 relative z-0 overflow-hidden md:col-span-4 h-full earnings-background"
      >
        <div class="text-sm mb-2">Total Earnings</div>
        <div class="text-3xl font-bold absolute bottom-4 w-full">
          ₦200,000,000<sup class="text-xs">.02</sup>
        </div>
        <div class="absolute top-4 right-4">
          <img src="../assets/images/up-arrow.svg" alt="" class="h-6" />
        </div>

        <!-- Background vector line implementation -->
        <div class="absolute inset-0 -z-10">
          <img
            src="../assets/images/total-earnings.svg"
            alt="vector lines"
            class="w-full h-full object-cover opacity-100 pointer-events-none"
          />
        </div>
      </div>

      <!-- Middle Column -->
      <div class="flex flex-col gap-4 md:col-span-2">
        <!-- Overall Amount -->
        <div
          class="bg-black text-white rounded-3xl p-6 relative z-0 overflow-hidden flex-1"
        >
          <div class="text-sm mb-2">Overall Amount</div>
          <div class="text-base font-bold w-full text-left mt-6">
            ₦200,000,000,000,000<span class="align-baseline text-xs">.02</span>
          </div>

          <!-- Background vector line implementation -->
          <div class="absolute inset-0 -z-10">
            <img
              src="../assets/images/overall-amount (2).svg"
              alt="vector lines"
              class="w-50 h-full object-cover opacity-100 pointer-events-none"
            />
          </div>
        </div>

        <!-- Withdrawn Amount -->
        <div
          class="bg-black text-white rounded-3xl p-6 relative z-0 overflow-hidden flex-1"
        >
          <div class="text-sm mb-2">Withdrawn Amount</div>
          <div class="text-base font-bold w-full text-left mt-6">
            ₦1,000,000,000,000<span class="align-baseline text-xs">.02</span>
          </div>

          <!-- Background vector line implementation -->
          <div class="absolute inset-0 -z-10">
            <img
              src="../assets/images/overall-amount (2).svg"
              alt="vector lines"
              class="w-50 h-full object-cover opacity-100 pointer-events-none"
            />
          </div>
        </div>
      </div>

      <!-- No. of Catalogue -->
      <div
        class="bg-white rounded-3xl p-6 relative z-10 overflow-hidden border border-gray-200 flex flex-col justify-between h-full md:col-span-2"
      >
        <div>
          <div class="text-sm mb-2">No. of Catalogue</div>
          <div class="text-2xl font-bold absolute bottom-4">60</div>
        </div>
        <div class="absolute bottom-4 right-4">
          <img src="../assets/images/vector-arrow.svg" alt="" class="h-6">
        </div>

        <!-- Background vector line implementation -->
        <div class="absolute inset-0 -z-10">
          <img
            src="../assets/images/no-of-catalogue.svg"
            alt="vector lines"
            class="w-50 h-full object-cover opacity-100 pointer-events-none"
          />
        </div>
      </div>
    </div>

    <!-- Add Catalogue Button Section -->
    <div class="relative my-10">
      <div
        class="border-t border-gray-300 absolute left-0 right-0 top-1/2 transform -translate-y-1/2"
      ></div>
      <div class="relative z-10 flex justify-center">
        <router-link
          to="/catalogue/add-catalogue"
          class="bg-green font-medium text-black py-2 px-6 rounded-full flex items-center gap-2 shadow text-xs"
        >
          Add Catalogue
          <span
            class="bg-[#a2e14c] w-8 h-8 flex items-center justify-center rounded-full text-white"
            >
              <img src="../assets/images/plus-sign.svg" alt="" class="h-4">
            </span
          >
        </router-link>
      </div>
    </div>

    <!-- Recent Transaction section -->
    <recentTransaction />
  </main>
</template>

<script>
import recentTransaction from "../components/recentTransaction.vue";

export default {
  name: "DashboardPage",
  components: {
    recentTransaction,
  },
};
</script>

<style scoped>
sup {
  vertical-align: super;
  font-size: 0.6em;
}
</style>
