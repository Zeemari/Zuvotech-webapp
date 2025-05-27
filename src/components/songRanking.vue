<template>
  <main class="">
    <div class="bg-white rounded-[50px] w-full p-6 shadow mt-10 border">
      <!-- Header -->
      <div class="flex items-center space-x-3 mb-8">
        <div
          class="w-10 h-10 bg-green rounded-full flex items-center justify-center"
        >
          <img src="../assets/images/rank-icon.svg" alt="" class="h-4" />
        </div>
        <h1 class="text-gray-900 font-medium text-lg">Song Ranking</h1>
      </div>

      <!-- Table Headings -->
      <div
        class="grid grid-cols-12 text-sm text-gray-500 font-semibold mb-8 px-6 mt-6"
      >
        <div class="col-span-1"></div>
        <div class="col-span-2">Song</div>
        <div class="col-span-1">Total Unit</div>
        <div class="col-span-2">Rank</div>
        <div class="col-span-2">Previous Rank</div>
        <div class="col-span-2">Release date</div>
        <div class="col-span-2">Performance</div>
      </div>

      <!-- Rows -->
      <div class="relative h-96">
        <!-- Scrollable Area -->
        <div class="h-full overflow-y-auto pr-1">
          <div class="space-y-3 pb-20">
            <!-- Scrollable items from 1 to 39 -->
            <div
              v-for="i in 39"
              :key="i"
              class="bg-white border border-gray-200 rounded-full py-5 px-6 ml-4 grid grid-cols-12 items-center shadow-sm"
            >
              <div
                class="col-span-1 text-sm text-gray-500 font-semibold border-r border-gray-300"
              >
                {{ i }}
              </div>
              <div class="col-span-2 font-semibold text-gray-700">Rush</div>
              <div class="col-span-1 text-gray-700 text-sm">Williams</div>
              <div class="col-span-2 flex items-center space-x-1">
                <span class="font-bold text-black text-sm">896</span>
                <svg
                  class="w-6 h-6 text-red-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  />
                </svg>
              </div>
              <div class="col-span-2 flex items-center space-x-1">
                <span class="text-gray-700 text-sm">894</span>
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
                Ayarr Star
              </div>
            </div>
          </div>
        </div>

        <!-- Fixed Bottom Item -->
        <div
          class="absolute bottom-0 left-0 right-2 bg-lime-100  border border-gray-200 rounded-full py-5 px-6 ml-4 grid grid-cols-12 items-center shadow-sm z-10"
        >
          <div
            class="col-span-1 text-sm text-gray-500 font-semibold border-r border-gray-300"
          >
            40
          </div>
          <div class="col-span-2 font-semibold text-gray-700">Rush</div>
          <div class="col-span-1 text-gray-700 text-sm">Williams</div>
          <div class="col-span-2 flex items-center space-x-1">
            <span class="font-bold text-black text-sm">896</span>
            <svg
              class="w-6 h-6 text-red-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              />
            </svg>
          </div>
          <div class="col-span-2 flex items-center space-x-1">
            <span class="text-gray-700 text-sm">894</span>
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
            Ayarr Star
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script>
export default {
  name: "SongRanking",
};
</script>

<style scoped></style>
