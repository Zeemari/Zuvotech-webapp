<template>
  <main class="">
    <div class="bg-white rounded-[50px] w-full p-6 shadow mt-10 border">
      <!-- Header -->
      <div class="flex items-center space-x-3 mb-8">
        <div
          class="w-10 h-10 bg-green rounded-full flex items-center justify-center"
        >
          <img src="../assets/images/stream-icon.svg" alt="" class="h-6" />
        </div>
        <h1 class="text-gray-900 font-medium text-lg">Top Streams</h1>
      </div>

      <!-- Table Headings -->
      <div
        class="grid grid-cols-12 text-sm text-gray-500 font-semibold mb-8 px-10 mt-6"
      >
        <div class="col-span-1"></div>
        <div class="col-span-2">Source Name</div>
        <div class="col-span-5">Total Royalties</div>
        <div class="col-span-4">Total Units</div>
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
                class="col-span-1 text-sm text-gray-500 font-semibold text-center border-r border-gray-300 pr-2"
              >
                {{ i }}
              </div>
              <div class="col-span-2 font-semibold text-gray-700 pl-3">
                Unknown
              </div>
              <div class="col-span-5 font-bold text-black text-sm pl-1">
                ₦209,3005,000.89
              </div>
              <div class="col-span-4 text-gray-700 text-sm">100,000,495</div>
            </div>
          </div>
        </div>

        <!-- Fixed Bottom Item -->
        <div
          class="absolute bottom-0 left-0 right-2 bg-lime-100 border border-gray-200 rounded-full py-5 px-6 ml-4 grid grid-cols-12 items-center shadow-sm z-10"
        >
          <div
            class="col-span-1 text-sm text-gray-500 font-semibold text-center border-r border-gray-300 pr-2"
          >
            40
          </div>
          <div class="col-span-2 font-semibold text-gray-700 pl-3">DPDMech</div>
          <div class="col-span-5 font-bold text-black text-sm pl-1">
            ₦105,3005,000.89
          </div>
          <div class="col-span-4 text-gray-700 text-sm">50,000,495</div>
        </div>
      </div>
    </div>
  </main>
</template>

<script>
export default {
  name: "TopStreams",
};
</script>

<style scoped></style>
