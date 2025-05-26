<template>
  <main class="bg-white min-h-screen">
    <!-- Top Card -->
    <div class="grid grid-cols-1 md:grid-cols-8 gap-4 items-start">
      <!-- No. Of Catalogue -->
      <div
        class="bg-black text-white rounded-3xl p-8 relative z-0 overflow-hidden md:col-span-4 h-full earnings-background"
      >
        <div class="text-sm mb-2">No. of Catalogue</div>
        <div class="text-7xl font-bold absolute bottom-4 w-full">
          {{ catalogues.length }}<sup class="text-xs"></sup>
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
        <!-- Approved catalogue -->
        <div
          class="bg-black text-white rounded-3xl p-8 relative z-0 overflow-hidden flex-1"
        >
          <div class="flex items-center justify-between">
            <div class="text-base mb-2">
              Approved <br />
              Catalogue
            </div>
            <div class="flex items-center justify-between">
              <div class="text-7xl font-bold">60</div>
              <div class="absolute bottom-4 right-2">
                <img src="../assets/images/up-arrow.svg" alt="" class="h-6" />
              </div>
            </div>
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

        <!-- Rejected Catalogue -->
        <div
          class="bg-[#404040] text-white rounded-3xl p-8 relative overflow-hidden flex-1"
        >
          <!-- Background vector line -->
          <div class="absolute inset-0 z-0 pointer-events-none">
            <img
              src="../assets/images/overall-amount%20(2).svg"
              alt="vector lines"
              class="w-full h-full object-cover opacity-75 brightness-150"
            />
          </div>

          <!-- Foreground content -->
          <div class="relative z-10">
            <div class="flex items-center justify-between">
              <div class="text-base mb-2">
                Rejected <br />
                Catalogue
              </div>
              <div class="text-7xl font-bold">01</div>
            </div>
          </div>
        </div>
      </div>

      <!--Pending Catalogue -->
      <div
        class="bg-white rounded-3xl p-6 relative z-10 overflow-hidden border border-gray-200 flex flex-col justify-between h-full md:col-span-2"
      >
        <div>
          <div class="text-sm mb-2">Pending Catalogue</div>
          <div class="text-7xl font-bold absolute bottom-4">
            {{ catalogues.length }}
          </div>
        </div>
        <div class="absolute bottom-4 right-4">
          <img src="../assets/images/vector-arrow.svg" alt="" class="h-10" />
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

    <!-- Catalogue List Card -->
    <div class="bg-white rounded-3xl p-6 shadow-md border mt-10">
      <!-- Header -->
      <div
        class="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-6"
      >
        <div class="flex items-center gap-2">
          <div class="bg-green text-white rounded-full p-2">
            <img src="../assets/images/list-icon.svg" alt="" class="h-6" />
          </div>
          <span class="text-lg font-medium">List of Catalogue</span>
        </div>

        <div
          class="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-2 w-full md:w-auto"
        >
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
          <div class="relative z-10 flex justify-center">
            <router-link
              to="/catalogue/add-catalogue"
              class="bg-green text-black py-2 px-6 rounded-full flex justify-between items-center gap-2 shadow whitespace-nowrap w-full sm:w-auto"
            >
              <span>Add Catalogue</span>
              <span
                class="bg-[#a2e14c] p-2 w-6 h-6 flex items-center justify-center rounded-full text-black text-3xl"
                >+</span
              >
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
            <tr v-if="loading">
              <td colspan="7" class="text-center p-6">Loading...</td>
            </tr>
            <tr v-else-if="error">
              <td colspan="7" class="text-center p-6 text-red-500">
                Failed to load catalogues.
              </td>
            </tr>
            <tr v-else-if="catalogues.length === 0">
              <td colspan="7" class="text-center p-6">No catalogues found.</td>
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
              <td class="p-3">
                <router-link
                  :to="`/catalogue/edit-catalogue?id=${
                    cat.id
                  }&identifier=${getCatalogueIdentifier(cat)}`"
                  class="bg-black text-white px-4 py-2 rounded-full text-sm inline-flex items-center gap-3"
                >
                  Edit
                   <img
                    src="../assets/images/edit-icon.svg"
                    alt="Edit Icon"
                    class="h-4"
                  />
                </router-link>

                <button
                  @click="deleteCatalogue(cat.id, getCatalogueIdentifier(cat))"
                  class="bg-red-600 text-white px-4 py-2 rounded-full text-xs ml-2"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <!-- Pagination -->
      <div class="flex justify-center items-center mt-4" v-if="totalPages > 1">
        <button
          class="px-3 py-1 mx-1 rounded bg-gray-200"
          :disabled="currentPage === 1"
          @click="changePage(currentPage - 1)"
        >
          Previous
        </button>
        <span class="mx-2">Page {{ currentPage }} of {{ totalPages }}</span>
        <button
          class="px-3 py-1 mx-1 rounded bg-gray-200"
          :disabled="currentPage === totalPages"
          @click="changePage(currentPage + 1)"
        >
          Next
        </button>
      </div>
    </div>
  </main>
</template>

<script>
import apiService from "@/services/apiService";
import Swal from "sweetalert2";
import {
  showSuccessToast,
  showErrorToast,
  showInfoToast,
} from "@/services/toastService";

export default {
  data() {
    return {
      catalogues: [],
      loading: false,
      error: null,
      currentPage: 1,
      perPage: 10,
      totalPages: 1,
      totalItems: 0,
    };
  },
  async mounted() {
    await this.fetchCatalogues(1);
  },
  methods: {
    numberWithCommas(x) {
      return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    getCatalogueIdentifier(cat) {
      if (!cat) {
        return localStorage.getItem("identifier");
      }
      return cat.identifier || localStorage.getItem("identifier");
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
    async changePage(page) {
      if (page < 1 || page > this.totalPages) return;
      await this.fetchCatalogues(page);
    },
    async deleteCatalogue(id, identifier) {
      if (!id) {
        await showErrorToast("Invalid catalogue ID");
        return;
      }

      const finalIdentifier = identifier || localStorage.getItem("identifier");
      const token = localStorage.getItem("authToken");

      if (!token) {
        await showErrorToast("You are not logged in. Please log in again.");
        return;
      }

      if (!finalIdentifier) {
        await showErrorToast("No identifier found. Please log in again.");
        return;
      }

      const result = await Swal.fire({
        title: "Are you sure?",
        text: "Are you sure you want to delete this catalogue",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete catalogue",
        cancelButtonText: "Cancel",
        confirmButtonColor: "#7ED407",
        cancelButtonColor: "#ff4d4f",
        customClass: {
          confirmButton: "bg-green text-black px-4 py-2 rounded",
          cancelButton: "text-black px-4 py-2 rounded",
        },
      });

      if (!result.isConfirmed) {
        return;
      }

      try {
        this.loading = true;
        const response = await apiService.deleteCatalogue(id, finalIdentifier);
        if (!response?.data) {
          throw new Error("Invalid response from server");
        }
        await showSuccessToast("Catalogue has been deleted successfully.");
        await this.fetchCatalogues(this.currentPage);
      } catch (error) {
        console.error("Delete error:", error);
        await showErrorToast(
          error.response?.data?.message ||
            "Failed to delete catalogue. Please try again."
        );
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
body {
  font-family: "Inter", sans-serif;
}
</style>
