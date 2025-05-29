<template>
  <main>
    <div class="min-h-screen bg-white p-6">
      <!-- Header -->
      <div class="flex items-center gap-60 mb-10">
        <div class="flex items-center">
          <h1 class="flex items-center gap-3 text-start">
            <span class="text-2xl font-bold mb-2">Legal Information</span>
          </h1>
        </div>
        <div class="flex items-center gap-2">
          <router-link to="/settings" class="text-black text-xl font-semibold">
            <i class="fa-solid fa-angle-left"></i>
          </router-link>
          <router-link to="/settings" class="text-black text-xl font-semibold">
            Back
          </router-link>
        </div>
      </div>

      <!-- Main Content -->
      <div class="grid md:grid-cols-2 grid-cols-1 gap-8">
        <!-- Left Sidebar - Tabs -->
        <div class="space-y-4">
          <!-- Search Bar -->
          <div class="flex items-center gap-3 mb-6">
            <div class="relative w-full">
              <input
                type="text"
                placeholder="Search transaction by name, id, amount"
                class="rounded-full text-base w-full pl-4 pr-10 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green"
              />
              <button
                class="absolute right-1 top-1 bottom-1 bg-green text-black rounded-full px-8 py-1 font-medium text-sm"
              >
                Search
              </button>
            </div>
          </div>

          <!-- Tab 1 - Active (Black) -->
          <div
            @click="activeTab = 'song-composer'"
            :class="[
              'px-6 py-8 rounded-[50px] cursor-pointer transition-all duration-200 flex items-center justify-between',
            ]"
            :style="{
              backgroundImage: `url(${require('../assets/images/black.svg')})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }"
          >
          <div>
              <div class="text-lg font-medium text-white">[song-name] with [composer]</div>
              <div class="text-sm opacity-80 mt-1 text-white">Legal agreements</div>
          </div>
            <img src="../assets/images/angle-icon (2).svg" alt="">
          </div>

          <!-- Tab 2 - Publishing Agreement -->
          <div
            @click="activeTab = 'publishing'"
            :class="[
              'px-6 py-8 rounded-[50px] cursor-pointer transition-all duration-200 flex items-center justify-between',
            ]"
            :style="{
              backgroundImage: `url(${require('../assets/images/green-shade.svg')})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }"
          >
            <div>
              <div class="text-lg font-medium text-white">Publishing Agreement</div>
            </div>
            <img src="../assets/images/angle-icon (2).svg" alt="">
          </div>

          <!-- Tab 3 - Song Legal Agreement -->
          <div
            @click="activeTab = 'song-legal'"
            :class="[
              'px-6 py-8 rounded-[50px] cursor-pointer transition-all duration-200 flex items-center justify-between',
            ]"
            :style="{
              backgroundImage: `url(${require('../assets/images/green-shade.svg')})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }"
          >
            <div>
              <div class="text-lg font-medium text-white">[song-name] with [composer]</div>
              <div class="text-sm opacity-80 mt-1 text-white">Legal agreements</div>
            </div>
            <img src="../assets/images/angle-icon (2).svg" alt="">
          </div>
        </div>

        <!-- Right Content Card -->
        <div class="flex-1">
          <div
            class="bg-white border border-gray-300 rounded-[50px] p-8 shadow-sm"
          >
            <div class="flex item-center justify-end">
              <button
                class="flex items-center gap-2 px-6 py-3 bg-green text-black rounded-full font-medium transition-colors"
              >
                Download Agreement
                <img src="../assets/images/stroke.svg" alt="">
              </button>
            </div>
            <!-- Card Header -->
            <div class="flex items-center justify-between mb-8 mt-8">
              <div>
                <h2 class="text-2xl font-bold text-gray-900 mb-2">
                  {{ getActiveTabTitle() }}
                </h2>
                <p class="text-gray-600">Legal agreements</p>
              </div>
            </div>

            <!-- Agreement Content -->
            <div
              class="prose prose-sm max-w-none text-gray-700 leading-relaxed space-y-4"
            >
              <div v-if="activeTab === 'song-composer'">
                <p class="font-medium">Between:</p>
                <p>
                  <strong>Publisher:</strong> [Publisher's Name], a
                  company/individual with a principal place of business at
                  [Publisher's Address], hereinafter referred to as "Publisher";
                </p>
                <p class="font-medium mt-4">AND</p>
                <p>
                  <strong>Songwriter:</strong> [Songwriter's Name], residing at
                  [Songwriter's Address], hereinafter referred to as
                  "Songwriter";
                </p>

                <p class="mt-4">
                  <strong>WHEREAS,</strong> the Songwriter is the sole owner of
                  certain musical compositions (the "Compositions"); and
                </p>

                <p>
                  <strong>WHEREAS,</strong> the Publisher is engaged in the
                  business of music publishing and desires to publish,
                  administer, and promote the Compositions for commercial use;
                </p>

                <p>
                  <strong>NOW, THEREFORE,</strong> in consideration of the
                  mutual covenants contained herein, the parties agree as
                  follows:
                </p>

                <div class="mt-6">
                  <h3 class="font-bold text-gray-900">1. GRANT OF RIGHTS</h3>
                  <p>
                    The Songwriter grants the Publisher the
                    exclusive/non-exclusive right to publish, administer,
                    license, distribute, and promote the Compositions worldwide
                    during the Term of this Agreement.
                  </p>
                </div>

                <div class="mt-6">
                  <h3 class="font-bold text-gray-900">2. TERM</h3>
                  <p>
                    This Agreement shall commence on [Start Date] and shall
                    remain in effect for a period of [Term Length] years, unless
                    earlier terminated as provided herein.
                  </p>
                </div>

                <div class="mt-6">
                  <h3 class="font-bold text-gray-900">
                    3. OWNERSHIP AND COPYRIGHT
                  </h3>
                  <p>
                    3.1 The Songwriter retains ownership of the copyright in the
                    Compositions.
                  </p>
                  <p>
                    3.2 The Publisher shall register the Compositions with the
                    appropriate performing rights organizations (PROs) and
                    copyright agencies.
                  </p>
                </div>

                <div class="mt-6">
                  <h3 class="font-bold text-gray-900">
                    4. ROYALTIES & ACCOUNTING
                  </h3>
                  <p>
                    4.1 The Publisher shall pay the Songwriter royalties as
                    follows:
                  </p>
                </div>
              </div>

              <div v-else-if="activeTab === 'publishing'">
                <p class="font-medium">PUBLISHING AGREEMENT</p>
                <p>
                  This Publishing Agreement ("Agreement") is entered into
                  between the Publisher and the Artist for the exclusive rights
                  to publish, distribute, and promote musical compositions.
                </p>

                <div class="mt-6">
                  <h3 class="font-bold text-gray-900">SCOPE OF AGREEMENT</h3>
                  <p>
                    The Publisher shall have the exclusive right to publish,
                    license, and distribute the musical works created by the
                    Artist during the term of this agreement.
                  </p>
                </div>

                <div class="mt-6">
                  <h3 class="font-bold text-gray-900">FINANCIAL TERMS</h3>
                  <p>
                    Revenue sharing shall be divided according to the terms
                    specified in Schedule A of this agreement.
                  </p>
                </div>
              </div>

              <div v-else-if="activeTab === 'song-legal'">
                <p class="font-medium">SONG LEGAL AGREEMENT</p>
                <p>
                  This agreement covers the legal aspects of the specific song
                  composition including copyright ownership, usage rights, and
                  distribution terms.
                </p>

                <div class="mt-6">
                  <h3 class="font-bold text-gray-900">COPYRIGHT OWNERSHIP</h3>
                  <p>
                    The composer retains full copyright ownership of the musical
                    composition while granting specific usage rights to the
                    publisher.
                  </p>
                </div>

                <div class="mt-6">
                  <h3 class="font-bold text-gray-900">USAGE RIGHTS</h3>
                  <p>
                    The publisher is granted rights to reproduce, distribute,
                    and publicly perform the composition as outlined in this
                    agreement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script>
import { ref } from "vue";

export default {
  name: "LegalPage",
  setup() {
    const activeTab = ref("song-composer");
    const searchQuery = ref("");

    const getActiveTabTitle = () => {
      switch (activeTab.value) {
        case "song-composer":
          return "[song-name] with [composer]";
        case "publishing":
          return "Publishing Agreement";
        case "song-legal":
          return "[song-name] with [composer]";
        default:
          return "[song-name] with [composer]";
      }
    };

    return {
      activeTab,
      searchQuery,
      getActiveTabTitle,
    };
  },
};
</script>

<style scoped>
.prose p {
  margin-bottom: 1rem;
}

.prose h3 {
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
}
</style>
