<template>
  <main class="bg-white">
    <div class="flex items-center justify-between mb-6">
      <div class="flex items-center gap-2">
        <div
          class="w-8 h-8 bg-green rounded-full flex items-center justify-center"
        >
          <svg
            class="w-5 h-5 text-black"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0h4"
            ></path>
          </svg>
        </div>
        <h1 class="text-lg font-semibold">Transactions history</h1>
      </div>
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

    <div class="bg-white shadow rounded-3xl overflow-hidden border">
      <table class="w-full text-left">
        <thead class="">
          <tr class="text-sm text-gray-600">
            <th class="px-4 py-3">&nbsp;</th>
            <th class="px-4 py-3">Transaction Id.</th>
            <th class="px-4 py-3">Payment Type</th>
            <th class="px-4 py-3">Reference</th>
            <th class="px-4 py-3">Amount</th>
            <th class="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody class="text-sm">
          <tr
            v-for="(transaction, index) in transactions"
            :key="index"
            class="border-b"
          >
            <td class="px-4 py-4">
              <div
                class="w-6 h-6 bg-green text-black text-xs rounded-full flex items-center justify-center"
              >
                {{ (currentPage - 1) * perPage + index + 1 }}
              </div>
            </td>
            <td class="px-4 py-4">{{ transaction.id }}</td>
            <td class="px-4 py-4 font-bold">{{ transaction.type }}</td>
            <td class="px-4 py-4">{{ transaction.reference }}</td>
            <td class="px-4 py-4 font-bold">
              {{ transaction.amount }}
              <!-- {{
                Number(transaction.amount).toLocaleString("en-NG", {
                  minimumFractionDigits: 2,
                })
              }} -->
            </td>
            <td class="px-4 py-4">
              <div
                class="bg-[#eaf8d7] text-black rounded-full px-3 py-1 inline-flex items-center gap-2"
              >
                <span class="w-2 h-2 bg-green rounded-full"></span>
                {{ transaction.status }}
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- Pagination Controls -->
    <div class="flex justify-end items-center mt-4 gap-2">
      <button
        class="px-3 py-1 rounded bg-gray-200 text-gray-700"
        :disabled="currentPage === 1 || loading"
        @click="changePage(currentPage - 1)"
      >
        Previous
      </button>
      <span>Page {{ currentPage }} of {{ totalPages }}</span>
      <button
        class="px-3 py-1 rounded bg-gray-200 text-gray-700"
        :disabled="currentPage === totalPages || loading"
        @click="changePage(currentPage + 1)"
      >
        Next
      </button>
    </div>
  </main>
</template>

<script>
import apiService from "@/services/apiService";

import { showErrorToast, showInfoToast } from "@/services/toastService";
// import { showLoadingAlert, showErrorAlert } from "@/services/reusableService";
// import Swal from "sweetalert2";
// import 'sweetalert2/dist/sweetalert2.min.css';

export default {
  data() {
    return {
      transactions: [],
      loading: false,
      error: null,
      currentPage: 1,
      perPage: 10,
      totalPages: 1,
      balance: "",
    };
  },
  methods: {
    async fetchTransactions(page = 1) {
      this.loading = true;
      try {
        await showInfoToast("Loading transactions...");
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
        const response = await apiService.getWalletTransactions(params);
        if (!response || !response.data || !response.data.transactions.data) {
          throw new Error('Invalid response format from server');
        }
        this.transactions = response.data.transactions.data || [];
        this.totalPages = response.data.transactions.last_page || 1;
        this.currentPage = response.data.transactions.current_page || 1;
      } catch (error) {
        this.error = error;
        console.error('API error:', error);
        if (error.response) {
          console.error('API error response:', error.response);
        }
        await showErrorToast(error.response?.data?.message || "Failed to load transactions");
      } finally {
        this.loading = false;
        
      }
    },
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
    changePage(page) {
      if (page >= 1 && page <= this.totalPages && page !== this.currentPage) {
        this.fetchTransactions(page);
      }
    },
  },
  async mounted() {
    await this.fetchTransactions(1);
  },
};
</script>

<style scoped>
input:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(132, 204, 22, 0.4);
}
</style>
