<template>
  <main>
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
      <!-- Total Earnings -->
      <div
        class="bg-black text-white rounded-3xl p-6 relative z-0 overflow-hidden md:col-span-2 h-full"
      >
        <div class="text-sm mb-2">Total Earnings</div>
        <div class="text-3xl font-bold absolute bottom-4">
          ₦200,000,000<sup class="text-xs">.02</sup>
        </div>
        <div class="absolute top-4 right-4">
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M17 7l-10 10M7 7h10v10"
            />
          </svg>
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
        <!-- Payouts -->
        <div
          class="bg-white text-black rounded-3xl p-6 relative z-10 overflow-hidden flex-1 border"
        >
          <div class="text-sm mb-2">Payouts</div>
          <div class="text-xl font-bold">₦200,000,000,000.02</div>

          <!-- Background vector line implementation -->
          <div class="absolute inset-0 -z-10">
            <img
              src="../assets/images/pay-icon.svg"
              alt="vector lines"
              class="w-full h-full object-cover opacity-100 pointer-events-none"
            />
          </div>
        </div>

        <!-- Pending payment -->
        <div
          class="bg-[#404040] text-white rounded-3xl p-6 relative z-0 overflow-hidden flex-1 border"
        >
          <div class="text-sm mb-2">Pending Payment</div>
          <div class="text-xl font-bold">₦200,000,000,000.02</div>

          <!-- Background vector line implementation -->
          <div class="absolute inset-0 -z-10">
            <img
              src="../assets/images/pend-icon.svg"
              alt="vector lines"
              class="w-full h-full object-cover opacity-100 pointer-events-none"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Add Catalogue Button Section -->
    <div class="relative my-10">
      <div
        class="border-t border-gray-300 absolute left-0 right-0 top-1/2 transform -translate-y-1/2"
      ></div>
      <div class="relative z-10 flex justify-center">
        <button
          class="bg-green text-black py-2 px-6 rounded-full flex items-center gap-2 shadow"
        >
          Withdraw funds
          <span
            class="bg-[#a2e14c] w-6 h-6 flex items-center justify-center rounded-full text-white"
            >+</span
          >
        </button>
      </div>
    </div>

    <!-- Transaction History Section -->
    <transactionHistory />
  </main>
</template>

<script>
import transactionHistory from "../components/transactionHistory.vue";

export default {
  name: "WalletPage",
  components: {
    transactionHistory,
  },
};
</script>

<style scoped>
sup {
  vertical-align: super;
  font-size: 0.6em;
}
</style>
