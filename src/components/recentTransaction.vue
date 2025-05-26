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
                <th class="p-3">Performer</th>
                <th class="p-3">Track Title</th>
                <th class="p-3">Royalty Type</th>
                <th class="p-3">Royalty</th>
                <th class="p-3">Rank</th>
                <th class="p-3"></th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="loading">
                <td colspan="7" class="text-center p-6">Loading...</td>
              </tr>
              <tr v-else-if="error">
                <td colspan="7" class="text-center p-6 text-red-500">
                  Failed to load catalogues.
                </td>
              </tr>
              <tr v-else-if="catalogues.length === 0">
                <td colspan="7" class="text-center p-6">
                  No catalogues found.
                </td>
              </tr>
              <tr
                v-for="(cat, index) in catalogues"
                :key="cat.id || index"
                class="border-b hover:bg-gray-50"
              >
                <td class="p-3">
                  <div
                    class="bg-green text-black w-6 h-6 rounded-full flex items-center justify-center"
                  >
                    {{ index + 1 }}
                  </div>
                </td>
                <td class="p-3">{{ cat.performer || "-" }}</td>
                <td class="p-3 font-bold">{{ cat.title || "-" }}</td>
                <td class="p-3">{{ cat.royalty_type || "Default" }}</td>
                <td class="p-3">₦{{ numberWithCommas(cat.royalty || 0) }}</td>
                <td class="font-bold text-right p-3">
                  <span class="flex items-center gap-1">
                    {{ cat.rank || "-" }}&nbsp;
                    <i
                      v-if="index % 2 === 0"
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
import { showErrorToast, showInfoToast } from "@/services/toastService";
import apiService from "@/services/apiService";

export default {
  name: "RecentTransaction",
  data() {
    return {
      balance: "",
      catalogues: [],
      currentPage: 1,
      perPage: 10,
      totalPages: 1,
      totalItems: 0,
    };
  },
  methods: {
    numberWithCommas(x) {
      return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    async fetchBalance() {
      try {
        const response = await apiService.getWallet();
        this.balance = response.data.balance;
      } catch (error) {
        console.error("API error:", error);
        if (error.response) {
          console.error("API error response:", error.response);
        }
        await showErrorToast(
          error.response?.data?.message || "Failed to load balance"
        );
      }
    },
    async fetchCatalogues(page = 1) {
      this.loading = true;
      try {
        await showInfoToast("Loading catalogues...");
        const token = localStorage.getItem("authToken");
        if (!token) {
          await showErrorToast("You are not logged in. Please log in again.");
          throw new Error(
            "No authToken found in localStorage. Please log in again."
          );
        }
        const identifier = localStorage.getItem("identifier");
        if (!identifier) {
          await showErrorToast(
            "No identifier found in localStorage. Please log in again."
          );
          throw new Error(
            "No identifier found in localStorage. Please log in again."
          );
        }
        const params = { identifier, per_page: this.perPage, page };
        const response = await apiService.getAllCatalogues(params);
        if (!response?.data?.catalogues) {
          throw new Error("Invalid response format from server");
        }
        this.catalogues = response.data.catalogues.data || [];
        this.currentPage = response.data.catalogues.current_page || 1;
        this.totalPages = response.data.catalogues.last_page || 1;
        this.totalItems = response.data.catalogues.total || 0;
      } catch (error) {
        this.error = error;
        console.error("API error:", error);
        await showErrorToast(
          error.response?.data?.message || "Failed to load catalogues"
        );
      } finally {
        this.loading = false;
      }
    },
  },
  mounted() {
    this.fetchBalance();
    this.fetchCatalogues(1);
  },
};
</script>

<style scoped></style>
