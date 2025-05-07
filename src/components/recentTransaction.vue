<template>
  <main class="">
    <div class="grid md:grid-cols-3 grid-cols-1 gap-6">
      <!-- Recent Updates -->
      <div
        class="bg-white rounded-3xl shadow-md px-2 py-2 border md:col-span-2"
      >
        <div class="flex items-center space-x-3 mb-6">
          <div
            class="bg-green rounded-full p-2 w-10 h-10 flex items-center justify-center"
          >
            <img src="../assets/images/recent-icon.svg" alt="" class="h-6" />
          </div>
          <h2 class="text-base">Recent Updates</h2>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead class="text-gray-500 text-sm">
              <tr class="py-6">
                <th class="px-4 py-4"></th>
                <th class="px-4 py-4">Performer</th>
                <th class="px-4 py-4">Track Title</th>
                <th class="px-4 py-4">Royalty</th>
                <th class="px-4 py-4">Rank</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="i in 4"
                :key="i"
                class="border-b text-sm text-gray-800 mt-4"
              >
                <td class="py-4 px-4">
                  <span
                    class="bg-green rounded-full p-2 w-5 h-5 flex items-center justify-center text-sm"
                    >{{ i }}</span
                  >
                </td>
                <td class="py-2 px-4">Williams</td>
                <td class="py-2 px-4 font-bold">I believe I can fly</td>
                <td class="py-2 px-4">₦200,000,000,000.02</td>
                <td class="font-bold text-right py-2 px-4">
                  <span class="flex items-center gap-1">
                    {{ i % 2 === 0 ? 1894 : 894 }} &nbsp;
                    <i
                      v-if="i % 2 === 0"
                      class="fa-solid fa-angle-down text-red-500"
                    ></i>
                    <i v-else class="fa-solid fa-angle-up text-green"></i>
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Sources Conversation Rate -->
      <div class="bg-white rounded-3xl shadow-md border md:col-span-1">
        <div class="flex items-center justify-between mb-6 px-2 py-2">
          <div class="flex items-center space-x-3">
            <div
              class="bg-green rounded-full p-2 w-10 h-10 flex items-center justify-center"
            >
              <img src="../assets/images/recent-icon.svg" alt="" class="h-6" />
            </div>
            <h2 class="text-sm">Sources Conversation</h2>
          </div>
          <select class="bg-gray-100 rounded-md px-2 py-1 text-sm">
            <option>September</option>
          </select>
        </div>

        <!-- Streaming Platforms -->
        <div class="flex items-center justify-center gap-3 mb-4">
          <button class="rounded-full border p-2">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 3a7 7 0 100 14 7 7 0 000-14z" />
            </svg>
          </button>
          <button class="rounded-full border p-2 bg-green-100 text-green-600">
            Spotify
          </button>
          <button class="rounded-full border p-2">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 3a7 7 0 100 14 7 7 0 000-14z" />
            </svg>
          </button>
        </div>

        <!-- Chart -->
        <div
          class="relative h-48 bg-gradient-to-b from-green-100 to-white rounded-lg p-4 flex items-end justify-between"
        >
          <div class="text-xs text-center">
            <div class="h-16 w-0.5 bg-green-500 mx-auto"></div>
            <p>Jan</p>
          </div>
          <div class="text-xs text-center">
            <div class="h-32 w-0.5 bg-green-500 mx-auto"></div>
            <p>Feb</p>
            <div
              class="absolute bg-white text-xs rounded shadow px-2 py-1 -top-12 left-1/4"
            >
              <p>Streams<br /><strong>2,000,000</strong></p>
              <p>Amount Made<br /><strong>₦2,000,000,000</strong></p>
            </div>
          </div>
          <div class="text-xs text-center">
            <div class="h-20 w-0.5 bg-green-500 mx-auto"></div>
            <p>Apr</p>
          </div>
          <div class="text-xs text-center">
            <div class="h-40 w-0.5 bg-green-500 mx-auto"></div>
            <p>Jun</p>
          </div>
          <div class="text-xs text-center">
            <div class="h-24 w-0.5 bg-green-500 mx-auto"></div>
            <p>Aug</p>
          </div>
          <div class="text-xs text-center">
            <div class="h-32 w-0.5 bg-green-500 mx-auto"></div>
            <p>Oct</p>
          </div>
          <div class="text-xs text-center">
            <div class="h-28 w-0.5 bg-green-500 mx-auto"></div>
            <p>Dec</p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script>
export default {
  name: "RecentTransaction",
};
</script>

<style scoped></style>
