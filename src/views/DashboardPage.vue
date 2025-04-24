<template>
    <main class="">
      <div class="grid grid-cols-1 md:grid-cols-8 gap-4 items-start">
        <!-- Total Earnings -->
        <div class="bg-black text-white rounded-3xl p-6 relative overflow-hidden md:col-span-4 h-full">
          <div class="text-sm mb-2">Total Earnings</div>
          <div class="text-3xl font-bold absolute bottom-4">₦200,000,000<sup class="text-xs">.02</sup></div>
          <div class="absolute top-4 right-4">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 7l-10 10M7 7h10v10" />
            </svg>
          </div>
        </div>
  
        <!-- Middle Column -->
        <div class="flex flex-col gap-4 md:col-span-2">
          <!-- Total Payouts -->
          <div class="bg-lime-200 text-black rounded-3xl p-6 relative overflow-hidden flex-1">
            <div class="text-sm mb-2">Total Payouts</div>
            <div class="text-xl font-bold">₦200,000,000,000<sup class="text-xs">.02</sup></div>
          </div>
  
          <!-- No. of Catalogue -->
          <div class="bg-black text-white rounded-3xl p-6 relative overflow-hidden flex-1">
            <div class="text-sm mb-2">No. of Catalogue</div>
            <div class="text-xl font-bold">100</div>
          </div>
        </div>
  
        <!-- No. of Composer -->
        <div class="bg-white rounded-3xl p-6 relative overflow-hidden border border-gray-200 flex flex-col justify-between h-full md:col-span-2">
          <div>
            <div class="text-sm mb-2">No. of Composer</div>
            <div class="text-2xl font-bold absolute bottom-4">60</div>
          </div>
          <div class="absolute bottom-4 right-4">
            <svg class="w-5 h-5 text-black" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 7l-10 10M7 7h10v10" />
            </svg>
          </div>
        </div>
      </div>
  
      <!-- Add Catalogue Button Section -->
      <div class="relative my-10">
        <div class="border-t border-gray-300 absolute left-0 right-0 top-1/2 transform -translate-y-1/2"></div>
        <div class="relative z-10 flex justify-center">
          <button class="bg-green text-black py-2 px-6 rounded-full flex items-center gap-2 shadow">
            Add Catalogue
            <span class="bg-[#a2e14c] w-6 h-6 flex items-center justify-center rounded-full text-white">+</span>
          </button>
        </div>
      </div>

      <!-- Recent Transaction section -->
       <recentTransaction />
    </main>
  </template>
  
  <script>
  import recentTransaction from "../components/recentTransaction.vue";

  export default {
    name: 'DashboardPage',
    components: {
        recentTransaction
    }
  }
  </script>
  
  <style scoped>
  sup {
    vertical-align: super;
    font-size: 0.6em;
  }
  </style>
  