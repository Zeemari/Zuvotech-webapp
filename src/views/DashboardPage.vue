<template>
  <main class="">
    <div class="grid grid-cols-1 md:grid-cols-8 gap-4 items-start">
      <!-- Total Earnings -->
      <div
        class="bg-black text-white rounded-3xl p-8 relative z-0 overflow-hidden md:col-span-4 h-full earnings-background"
      >
        <div class="text-sm mb-2">Total Earnings</div>
        <div class="text-3xl font-bold absolute bottom-4 w-full">
          {{ balance }}<sup class="text-xs"></sup>
        </div>
        <div class="absolute top-4 right-4">
          <img src="../assets/images/up-arrow.svg" alt="" class="h-6" />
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
        <!-- Overall Amount -->
        <div
          class="bg-black text-white rounded-3xl p-8 relative z-0 overflow-hidden flex-1"
        >
          <div class="text-sm mb-2">Overall Amount</div>
          <div class="text-base font-bold w-full text-left mt-6">
            ₦200,000,000,000,000<span class="align-baseline text-xs">.02</span>
          </div>

          <!-- Background vector line implementation -->
          <div class="absolute inset-0 -z-10">
            <img
              src="../assets/images/overall-amount (2).svg"
              alt="vector lines"
              class="w-50 h-full object-cover opacity-100 pointer-events-none"
            />
          </div>
        </div>

        <!-- Withdrawn Amount -->
        <div
          class="bg-black text-white rounded-3xl p-8 relative z-0 overflow-hidden flex-1"
        >
          <div class="text-sm mb-2">Withdrawn Amount</div>
          <div class="text-base font-bold w-full text-left mt-6">
            ₦1,000,000,000,000<span class="align-baseline text-xs">.02</span>
          </div>

          <!-- Background vector line implementation -->
          <div class="absolute inset-0 -z-10">
            <img
              src="../assets/images/overall-amount (2).svg"
              alt="vector lines"
              class="w-50 h-full object-cover opacity-100 pointer-events-none"
            />
          </div>
        </div>
      </div>

      <!-- No. of Catalogue -->
      <div
        class="bg-white rounded-3xl p-6 relative z-10 overflow-hidden border border-gray-200 flex flex-col justify-between h-full md:col-span-2"
      >
        <div>
          <div class="text-sm mb-2">No. of Catalogue</div>
          <div class="text-5xl font-bold absolute bottom-4">{{ catalogues.length }}</div>
        </div>
        <div class="absolute bottom-4 right-4">
          <img src="../assets/images/vector-arrow.svg" alt="" class="h-6">
        </div>

        <!-- Background vector line implementation -->
        <div class="absolute inset-0 -z-10">
          <img
            src="../assets/images/no-of-catalogue.svg"
            alt="vector lines"
            class="w-50 h-full object-cover opacity-100 pointer-events-none"
          />
        </div>
      </div>
    </div>

    <!-- Add Catalogue Button Section -->
    <div class="relative my-10">
      <div
        class="border-t border-gray-300 absolute left-0 right-0 top-1/2 transform -translate-y-1/2"
      ></div>
      <div class="relative z-10 flex justify-center">
        <router-link
          to="/catalogue/add-catalogue"
          class="bg-green font-medium text-black py-2 px-6 rounded-full flex items-center gap-2 shadow text-xs"
        >
          Add Catalogue
          <span
            class="bg-[#a2e14c] w-8 h-8 flex items-center justify-center rounded-full text-white"
            >
              <img src="../assets/images/plus-sign.svg" alt="" class="h-4">
            </span
          >
        </router-link>
      </div>
    </div>

    <!-- Recent Transaction section -->
    <recentTransaction />
  </main>
</template>

<script>
import recentTransaction from "../components/recentTransaction.vue";
import { showErrorToast, showInfoToast } from "@/services/toastService";
import apiService from "@/services/apiService";

export default {
  name: "DashboardPage",
  components: {
    recentTransaction,
  },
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
  methods:{
    async fetchBalance() {
      try {
        const response = await apiService.getWallet();
        this.balance = response.data.balance;
      } catch (error) {
        console.error('API error:', error);
        if (error.response) {
          console.error('API error response:', error.response);
        }
        await showErrorToast(error.response?.data?.message || "Failed to load balance");
      }
    },
     async fetchCatalogues(page = 1) {
      this.loading = true;
      try {
        await showInfoToast("Loading catalogues...");
        const token = localStorage.getItem('authToken');
        if (!token) {
          await showErrorToast('You are not logged in. Please log in again.');
          throw new Error('No authToken found in localStorage. Please log in again.');
        }
        const identifier = localStorage.getItem("identifier");
        if (!identifier) {
          await showErrorToast("No identifier found in localStorage. Please log in again.");
          throw new Error("No identifier found in localStorage. Please log in again.");
        }
        const params = { identifier, per_page: this.perPage, page };
        const response = await apiService.getAllCatalogues(params);
        if (!response?.data?.catalogues) {
          throw new Error('Invalid response format from server');
        }
        this.catalogues = response.data.catalogues.data || [];
        this.currentPage = response.data.catalogues.current_page || 1;
        this.totalPages = response.data.catalogues.last_page || 1;
        this.totalItems = response.data.catalogues.total || 0;
      } catch (error) {
        this.error = error;
        console.error('API error:', error);
        await showErrorToast(error.response?.data?.message || "Failed to load catalogues");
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

<style scoped>
sup {
  vertical-align: super;
  font-size: 0.6em;
}
</style>
