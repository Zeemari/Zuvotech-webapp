<template>
  <main class="bg-white">
    <!-- Sources Conversation Rate -->
    <div class="bg-white rounded-3xl shadow-md p-6 mb-8 border">
      <div class="flex items-center justify-between mb-6">
        <h2 class="flex items-center text-lg font-semibold text-gray-700">
          <span
            class="bg-green text-black rounded-full p-2 mr-2 w-10 h-10 flex items-center justify-center"
          >
            <i class="fas fa-chart-line"></i>
          </span>
          Sources Conversation Rate
        </h2>
        <div class="flex space-x-4">
          <select class="border rounded-md px-4 py-2 text-sm">
            <option>Select Song</option>
          </select>
          <select class="border rounded-md px-4 py-2 text-sm">
            <option>September</option>
          </select>
        </div>
      </div>

      <!-- Filter Tabs -->
      <div class="flex items-center space-x-4 mb-6">
        <button
          class="flex items-center space-x-2 px-4 py-2 border rounded-full bg-black text-white"
        >
          <img
            src="https://img.icons8.com/ios-filled/24/ffffff/spotify.png"
            class="w-4 h-4"
          />
          <span>Spotify</span>
        </button>
        <button
          class="flex items-center space-x-2 px-4 py-2 border rounded-full"
        >
          <img
            src="https://img.icons8.com/ios-filled/24/000000/itunes.png"
            class="w-4 h-4"
          />
          <span>Itune</span>
        </button>
      </div>

      <!-- Chart -->
      <div class="relative w-full h-48">
        <!-- Fake graph using Tailwind gradients and curves -->
        <div class="absolute w-full h-full">
          <svg
            viewBox="0 0 100 50"
            preserveAspectRatio="none"
            class="w-full h-full"
          >
            <path
              d="M0,30 C20,40 40,25 60,40 C80,55 100,30 100,30 L100,50 L0,50 Z"
              fill="url(#grad)"
            />
            <defs>
              <linearGradient id="grad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stop-color="#b2f5ea" />
                <stop offset="100%" stop-color="#7ED407" />
              </linearGradient>
            </defs>
          </svg>
          <!-- Tooltip -->
          <div
            class="absolute left-1/4 top-10 bg-black text-white text-xs px-3 py-2 rounded shadow"
          >
            <p>Streams: 2,000,000</p>
            <p>Amount Made: ₦2,000,000,000</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Song Ranking -->
    <div class="bg-white rounded-3xl shadow-md p-6 border">
      <div class="flex items-center justify-between mb-4">
        <h2 class="flex items-center text-lg text-gray-700">
          <span
            class="bg-green text-black rounded-full p-2 mr-2 w-10 h-10 flex items-center justify-center"
          >
            <img src="../assets/images/song-ranking.svg" alt="">
          </span>
          Song Ranking
        </h2>
        <div class="flex items-center space-x-2">
          <div class="relative w-full sm:max-w-md">
            <input
              type="text"
              placeholder="Search transaction"
              class="rounded-full text-base w-full pl-4 pr-10 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green"
            />
            <button
              class="absolute right-1 top-1 bottom-1 bg-green text-black rounded-full px-4 py-1 font-medium text-sm"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      <!-- Song Table -->
      <table
        class="w-full text-sm table-auto border-separate border-spacing-y-4"
      >
        <thead>
          <tr class="text-gray-500 text-left">
            <th class="px-4"></th>
            <th class="px-4">Song</th>
            <th class="px-4">Singer</th>
            <th class="px-4">Streaming Metrics</th>
            <th class="px-4">Position</th>
            <th class="px-4">Release date</th>
            <th class="px-4 text-right">Amount made</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="i in 3"
            :key="i"
            class="bg-white border border-gray-500 rounded-full shadow-sm overflow-hidden"
          >
            <td class="p-3">
                <div
                  class="bg-green text-black w-6 h-6 rounded-full flex items-center justify-center"
                >
                  {{ i }}
                </div>
            </td>
            <td class="px-4 py-4 font-semibold">I believe I can fly</td>
            <td class="px-4 py-4">Williams</td>
            <td class="px-4 py-4">50,000,495</td>
            <td class="px-4 py-4 font-bold text-green-500">
              350th <span class="inline-block">↑</span>
            </td>
            <td class="px-4 py-4">10.09.2025</td>
            <td
              class="px-4 py-4 font-semibold text-right text-green-800"
            >
              ₦105,3005,000.89
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>

<script>
export default {
  name: "AnalyticsPage",
};
</script>

<style scoped>
/* Optional additional styling */
</style>
