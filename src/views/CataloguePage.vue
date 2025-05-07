<template>
  <main class="bg-white min-h-screen">
    <!-- Top Card -->
    <div
      class="bg-black text-white relative z-0 rounded-3xl p-6 mb-6 flex flex-col justify-between h-60"
    >
      <div class="text-sm">No. of Catalogue</div>
      <div class="text-5xl font-bold">60</div>

      <!-- Background vector line -->
      <div class="absolute inset-0 -z-10 pointer-events-none">
          <img
            src="../assets/images/catalogue-icon.svg"
            alt="vector lines"
            class="w-full h-full object-cover opacity-100"
          />
        </div>
    </div>

    <!-- Catalogue List Card -->
    <div class="bg-white rounded-3xl p-6 shadow-md border">
      <!-- Header -->
      <div
        class="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-6"
      >
        <div class="flex items-center gap-2">
          <div class="bg-green text-white rounded-full p-2">
            <img src="../assets/images/list-icon.svg" alt="" class="h-6">
          </div>
          <span class="text-lg font-medium">List of Catalogue</span>
        </div>

        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-2 w-full md:w-auto">
          <div class="relative w-full sm:max-w-md">
            <input
              type="text"
              placeholder="Search transaction"
              class="rounded-full text-base w-full pl-4 pr-10 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green"
            />
            <button class="absolute right-1 top-1 bottom-1 bg-green text-black rounded-full px-4 py-1 font-medium text-sm">
              Search
            </button>
          </div>
          <div class="relative z-10 flex justify-center">
            <router-link to="/catalogue/add-catalogue" class="bg-green text-black py-2 px-6 rounded-full flex justify-between items-center gap-2 shadow whitespace-nowrap w-full sm:w-auto">
              <span>Add Catalogue</span>
              <span class="bg-[#a2e14c] p-2 w-6 h-6 flex items-center justify-center rounded-full text-black text-3xl">+</span>
            </router-link>
        </div>
        </div>
      </div>

      <!-- Catalogue Table -->
      <div class="overflow-x-auto">
        <table class="min-w-full text-sm text-left">
          <thead class="text-gray-500 border-b">
            <tr>
              <th class="p-3"></th>
              <th class="p-3">Performer</th>
              <th class="p-3">Track Title</th>
              <th class="p-3">Royalty Type</th>
              <th class="p-3">Royalty</th>
              <th class="p-3">Rank</th>
              <th class="p-3"></th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="index in 6"
              :key="index"
              class="border-b hover:bg-gray-50"
            >
              <td class="p-3">
                <div
                  class="bg-green text-black w-6 h-6 rounded-full flex items-center justify-center"
                >
                  {{ index }}
                </div>
              </td>
              <td class="p-3">Williams</td>
              <td class="p-3 font-bold">I believe I can fly</td>
              <td class="p-3">Default</td>
              <td class="p-3">
                <span v-if="index === 2">--</span>
                <span v-else>₦{{ numberWithCommas(200000000000.02) }}</span>
              </td>
              <td class="p-3">
                <span v-if="index === 2">Loading...</span>
                <span v-else class="text-green-600 font-medium">894 ↑</span>
              </td>
              <td class="p-3">
                <router-link
                  to="/catalogue/edit-catalogue"
                  class="bg-black text-white px-4 py-1 rounded-full text-xs"
                >
                  Edit
                </router-link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </main>
</template>

<script>
export default {
  methods: {
    numberWithCommas(x) {
      return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
  },
};
</script>

<style scoped>
body {
  font-family: "Inter", sans-serif;
}
</style>
