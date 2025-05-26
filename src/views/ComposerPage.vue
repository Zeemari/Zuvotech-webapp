<template>
  <main class="p-6 bg-white min-h-screen space-y-6">
    <!-- Composer section -->
    <div class="flex flex-col md:flex-row items-center justify-between gap-6">
      <!-- Total no of composer Summary -->
      <div
        class="bg-[#D7FFA0] text-black w-full h-52 md:w-1/2 rounded-3xl p-10 z-0 relative overflow-hidden"
      >
        <div class="text-base mb-2">No. of composer</div>
        <div class="text-6xl font-bold absolute bottom-1 w-full">
          {{ composers.length }}
        </div>

        <!-- Background vector line -->
        <div class="absolute inset-0 -z-10 pointer-events-none">
          <img
            src="../assets/images/image-composer.svg"
            alt="vector lines"
            class="w-full h-full object-cover opacity-100"
          />
        </div>
      </div>

      <!-- No of songs -->
      <div
        class="bg-white border border-gray-200 w-full md:w-1/2 h-52 rounded-3xl p-10 z-0 relative overflow-hidden shadow-md"
      >
        <div class="text-base mb-2">No. of songs</div>
        <div class="text-6xl font-bold absolute bottom-1 w-full">
          {{ totalSongs }}
        </div>

        <!-- Background vector line -->
        <div class="absolute inset-0 -z-10 pointer-events-none">
          <img
            src="../assets/images/plan-image.svg"
            alt="vector lines"
            class="w-full h-full object-cover opacity-100"
          />
        </div>
      </div>
    </div>

    <!-- Composer List Card -->
    <div class="bg-white rounded-3xl p-6 shadow-md border">
      <!-- Header -->
      <div
        class="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-6"
      >
        <div class="flex items-center gap-2">
          <div class="bg-green text-white rounded-full p-2">
            <img src="../assets/images/list-icon.svg" alt="" class="h-6">
          </div>
          <span class="text-lg font-medium">List of Composers</span>
        </div>

        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-2 w-full md:w-auto">
          <div class="relative w-full sm:max-w-md">
            <input
              type="text"
              v-model="searchQuery"
              placeholder="Search composer"
              class="rounded-full text-base w-full pl-4 pr-10 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green"
            />
            <button class="absolute right-1 top-1 bottom-1 bg-green text-black rounded-full px-4 py-1 font-medium text-sm">
              Search
            </button>
          </div>
          <div class="relative z-10 flex justify-center">
            <router-link to="/composers/add-composer" class="bg-green text-black py-2 px-6 rounded-full flex justify-between items-center gap-2 shadow whitespace-nowrap w-full sm:w-auto">
              <span>Add Composer</span>
              <span class="bg-[#a2e14c] p-2 w-6 h-6 flex items-center justify-center rounded-full text-black text-3xl">+</span>
            </router-link>
          </div>
        </div>
      </div>

      <!-- Composer Table -->
      <div class="overflow-x-auto">
        <table class="min-w-full text-sm text-left">
          <thead class="text-gray-500 border-b">
            <tr>
              <th class="p-3"></th>
              <th class="p-3">Name</th>
              <th class="p-3">Legal Name</th>
              <th class="p-3">Category</th>
              <th class="p-3">Royalty Percentage</th>
              <th class="p-3">Status</th>
              <th class="p-3"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="loading">
              <td colspan="7" class="text-center p-6">Loading...</td>
            </tr>
            <tr v-else-if="error">
              <td colspan="7" class="text-center p-6 text-red-500">Failed to load composers.</td>
            </tr>
            <tr v-else-if="composers.length === 0">
              <td colspan="7" class="text-center p-6">No composers found.</td>
            </tr>
            <tr v-for="(composer, index) in filteredComposers" :key="composer.id || index" class="border-b hover:bg-gray-50">
              <td class="p-3">
                <div class="bg-green text-black w-6 h-6 rounded-full flex items-center justify-center">
                  {{ index + 1 }}
                </div>
              </td>
              <td class="p-3">{{ composer.name || '-' }}</td>
              <td class="p-3 font-bold">{{ composer.legal_name || '-' }}</td>
              <td class="p-3">{{ composer.category || '-' }}</td>
              <td class="p-3">{{ composer.royalty_percentage_type || '-' }}</td>
              <td class="p-3">
                <span :class="composer.status === 'active' ? 'text-green-600' : 'text-red-600'">
                  {{ composer.status || 'inactive' }}
                </span>
              </td>
              <td class="p-3">
                <router-link :to="`/composer/edit-composer?id=${composer.id}`" class="bg-black text-white px-4 py-1 rounded-full text-xs">
                  Edit
                </router-link>
                <button @click="deleteComposer(composer.id)" class="bg-red-600 text-white px-4 py-1 rounded-full text-xs ml-2">
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </main>
</template>

<script>
import apiService from "@/services/apiService";
import { showSuccessToast, showErrorToast } from "@/services/toastService";

export default {
  data() {
    return {
      composers: [],
      loading: false,
      error: null,
      searchQuery: '',
      totalSongs: 0
    };
  },
  computed: {
    filteredComposers() {
      if (!this.searchQuery) return this.composers;
      const query = this.searchQuery.toLowerCase();
      return this.composers.filter(composer => 
        composer.name?.toLowerCase().includes(query) ||
        composer.stage_name?.toLowerCase().includes(query) ||
        composer.email?.toLowerCase().includes(query)
      );
    }
  },
  async mounted() {
    this.loading = true;
    try {
      await showSuccessToast("Loading composers...");

      const token = localStorage.getItem('authToken');
      if (!token) {
        await showErrorToast('You are not logged in. Please log in again.');
        throw new Error('No authToken found in localStorage.');
      }

      const identifier = localStorage.getItem('identifier');
      const response = await apiService.getAllComposers(identifier);

      if (!response?.data?.composers) {
        throw new Error('Invalid response format from server');
      }

      this.composers = response.data.composers.data || [];
      this.totalSongs = response.data.total_songs || 0;
    } catch (error) {
      this.error = error;
      console.error('API error:', error);
      await showErrorToast(error.response?.data?.message || "Failed to load composers");
    } finally {
      this.loading = false;
    }
  },
  methods: {
    async deleteComposer(id) {
      if (!id) {
        await showErrorToast('Invalid composer ID');
        return;
      }

      const token = localStorage.getItem('authToken');
      if (!token) {
        await showErrorToast('You are not logged in. Please log in again.');
        return;
      }

      try {
        this.loading = true;
        const response = await apiService.deleteComposer(id);

        if (!response || !response.data) {
          throw new Error('Invalid response from server');
        }

        await showSuccessToast('Composer deleted successfully.');

        const refreshed = await apiService.getAllComposers();
        if (!refreshed?.data?.composers) {
          throw new Error('Invalid response format when refreshing list');
        }

        this.composers = refreshed.data.composers.data || [];
        this.totalSongs = refreshed.data.total_songs || 0;
      } catch (error) {
        console.error('Delete error:', error);
        await showErrorToast(error.response?.data?.message || 'Failed to delete composer.');
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>


<style scoped>
body {
  font-family: "Inter", sans-serif;
}
</style>
