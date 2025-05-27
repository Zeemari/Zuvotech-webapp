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
    <div class="bg-white rounded-[50px] shadow-md p-6 border">
      <div class="flex items-center justify-between mb-4">
        <h2 class="flex items-center text-lg text-gray-700">
          <span
            class="bg-green text-black rounded-full p-2 mr-2 w-10 h-10 flex items-center justify-center"
          >
            <img src="../assets/images/song-ranking.svg" alt="" />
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

      <!-- Song Table Header -->
      <div
        class="grid grid-cols-12 text-sm text-gray-500 font-semibold mb-8 px-6 mt-6"
      >
        <div class="col-span-1"></div>
        <div class="col-span-2">Song</div>
        <div class="col-span-2">Singer</div>
        <div class="col-span-2">Streaming Metrics</div>
        <div class="col-span-1">Position</div>
        <div class="col-span-2">Release date</div>
        <div class="col-span-2">Amount made</div>
      </div>

      <!-- Scrollable Song List -->
      <div class="relative h-96">
        <!-- Scrollable Area -->
        <div class="h-full overflow-y-auto pr-1">
          <div class="space-y-3 pb-24">
            <!-- Extra bottom padding for visibility -->
            <!-- Scrollable Song Items -->
            <div
              v-for="i in 39"
              :key="i"
              class="bg-white border border-gray-200 rounded-full py-5 px-6 ml-4 grid grid-cols-12 items-center shadow-sm"
            >
              <!-- Index with left border -->
              <div
                class="col-span-1 text-sm text-gray-500 font-semibold border-r border-gray-300 pl-2"
              >
                {{ i }}
              </div>
              <div class="col-span-2 font-semibold text-gray-700">
                I believe I can fly
              </div>
              <div class="col-span-2 text-gray-700 text-sm">Williams</div>
              <div class="col-span-2 text-gray-700 text-sm">50,000,495</div>
              <div class="col-span-1 flex items-center space-x-1">
                <span class="font-bold text-black text-sm">350th</span>
                <svg
                  class="w-6 h-6 text-green"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"
                  />
                </svg>
              </div>
              <div class="col-span-2 text-gray-700 text-sm">10.09.2025</div>
              <div class="col-span-2 font-semibold text-gray-700 text-sm">
                ₦105,3005,000.89
              </div>
            </div>
          </div>
        </div>

        <!-- Fixed Bottom Item -->
        <div
          class="absolute bottom-0 left-0 right-2 bg-lime-100 border border-gray-200 rounded-full py-5 px-6 ml-4 grid grid-cols-12 items-center shadow-sm z-10"
        >
          <div
            class="col-span-1 text-sm text-gray-500 font-semibold border-r border-gray-300"
          >
            40
          </div>
          <div class="col-span-2 font-semibold text-gray-700">Rush</div>
          <div class="col-span-2 text-gray-700 text-sm">Williams</div>
          <div class="col-span-2 text-gray-700 text-sm">50,000,495</div>
          <div class="col-span-1 flex items-center space-x-1">
            <span class="font-bold text-black text-sm">350th</span>
            <svg
              class="w-6 h-6 text-green"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"
              />
            </svg>
          </div>
          <div class="col-span-2 text-gray-700 text-sm">10.09.2025</div>
          <div class="col-span-2 font-semibold text-gray-700 text-sm">
            ₦105,3005,000.89
          </div>
        </div>
      </div>
    </div>

    <!-- Location based section -->
    <locationBased />
    <topRoyalty />
    <topStreams />
    <songRanking />
  </main>
</template>

<script>
import locationBased from "../components/locationBased.vue";
import topRoyalty from "../components/topRoyalty.vue";
import topStreams from "../components/topStreams.vue";
import songRanking from "../components/songRanking.vue";

export default {
  name: "AnalyticsPage",
  components: {
    locationBased,
    topRoyalty,
    topStreams,
    songRanking,
  },
};
</script>

<style scoped>
/* Optional additional styling */
</style>
