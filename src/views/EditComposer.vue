<template>
  <main class="bg-white min-h-screen">
    <div class="flex items-center gap-20">
      <div class="flex items-center">
        <h1 class="flex items-center gap-3 text-start">
          <span class="text-2xl font-bold mb-2"> Edit composer </span>
          <span class="border-l-2 border-gray-500 h-10"></span>
          <span class="text-sm text-gray-500">
            It's important you fill all information correctly to make
            <span class="block">sure you don't lose your royalty</span>
          </span>
        </h1>
      </div>
      <div class="flex items-center gap-2">
        <router-link to="/catalogue" class="text-black text-xl font-semibold"
          ><i class="fa-solid fa-angle-left"></i
        ></router-link>
        <router-link to="/composers" class="text-black text-xl font-semibold"
          >Back</router-link
        >
      </div>
    </div>

    <form
      @submit.prevent="handleSubmit"
      class="grid grid-cols-1 md:grid-cols-3 gap-6 py-10"
    >
      <!-- Row 1 -->
      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Composer Name</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <input
          type="text"
          v-model="formData.name"
          class="border rounded-full p-5 text-xs"
        />
      </div>

      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Legal Name</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <input
          type="text"
          v-model="formData.legal_name"
          class="border rounded-full p-5 text-xs"
        />
      </div>

      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Category</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <select
          v-model="formData.category"
          class="border rounded-full p-5 text-xs"
        >
          <option disabled value="">Select Category</option>
          <option value="composer">Composer</option>
          <option value="artist">Artist</option>
          <option value="producer">Producer</option>
          <option value="writer">Writer</option>
        </select>
      </div>

      <!-- Row 2 -->
      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Royalty Percentage Type</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <select
          v-model="formData.royalty_percentage_type"
          class="border rounded-full p-5 text-xs"
        >
          <option disabled value="">Select Type</option>
          <option value="default">Default</option>
          <option value="customize">Customize</option>
        </select>
      </div>

      <!-- Conditional percentage inputs for 'customize' -->
      <div
        v-if="formData.royalty_percentage_type === 'customize'"
        class="grid grid-cols-2 gap-4 mt-4"
      >
        <div>
          <label class="text-sm">DPD Mech Percentage</label>
          <input
            type="number"
            v-model="formData.dpd_mech_percentage"
            class="border rounded p-2 w-full text-xs"
          />
        </div>
        <div>
          <label class="text-sm">DPD Perf Percentage</label>
          <input
            type="number"
            v-model="formData.dpd_perf_percentage"
            class="border rounded p-2 w-full text-xs"
          />
        </div>
        <div>
          <label class="text-sm">Publisher Mech Percentage</label>
          <input
            type="number"
            v-model="formData.publisher_mech_percentage"
            class="border rounded p-2 w-full text-xs"
          />
        </div>
        <div>
          <label class="text-sm">Publisher Perf Percentage</label>
          <input
            type="number"
            v-model="formData.publisher_perf_percentage"
            class="border rounded p-2 w-full text-xs"
          />
        </div>
        <div>
          <label class="text-sm">Sync Percentage</label>
          <input
            type="number"
            v-model="formData.sync_percentage"
            class="border rounded p-2 w-full text-xs"
          />
        </div>
        <div>
          <label class="text-sm">Cue Percentage</label>
          <input
            type="number"
            v-model="formData.cue_percentage"
            class="border rounded p-2 w-full text-xs"
          />
        </div>
        <div>
          <label class="text-sm">Jingle Percentage</label>
          <input
            type="number"
            v-model="formData.jingle_percentage"
            class="border rounded p-2 w-full text-xs"
          />
        </div>
        <div>
          <label class="text-sm">Advertising Percentage</label>
          <input
            type="number"
            v-model="formData.advertising_percentage"
            class="border rounded p-2 w-full text-xs"
          />
        </div>
        <div>
          <label class="text-sm">Film/TV Percentage</label>
          <input
            type="number"
            v-model="formData.film_tv_percentage"
            class="border rounded p-2 w-full text-xs"
          />
        </div>
      </div>
    </form>

    <!-- Submit Button -->
    <div class="mt-4 flex items-center justify-center">
      <button
        type="submit"
        class="bg-green text-black font-medium px-8 py-2 rounded-full hover:bg-green-700 transition"
        @click="handleSubmit"
      >
        Submit
      </button>
    </div>
  </main>
</template>

<script>
import apiService from "@/services/apiService";

import {
  showSuccessToast,
  showErrorToast,
  showInfoToast,
} from "@/services/toastService";

export default {
  data() {
    return {
      formData: {
        source: "partner",
        user_id: "",
        composer_id: "",
        name: "",
        legal_name: "",
        category: "",
        royalty_percentage_type: "",
        dpd_mech_percentage: "",
        dpd_perf_percentage: "",
        publisher_mech_percentage: "",
        publisher_perf_percentage: "",
        sync_percentage: "",
        cue_percentage: "",
        jingle_percentage: "",
        advertising_percentage: "",
        film_tv_percentage: "",
      },
      loading: false,
      error: null,
    };
  },
  async mounted() {
    this.loading = true;
    let { id, identifier } = this.$route.query;
    console.log("[mounted] Route query:", this.$route.query);
    if (!identifier) {
      identifier = localStorage.getItem("identifier");
      console.log("[mounted] identifier from localStorage:", identifier);
    }
    try {
      await showInfoToast("Loading composer...");
      const response = await apiService.getComposer(id, identifier);
      console.log("[mounted] API response:", response);
      const comp = response.data.composers || {};
      console.log("[mounted] Loaded composer data:", comp);
      this.formData = {
        source: comp.source || "partner",
        composer_id: comp.composer_id || "",
        user_id: comp.user_id || identifier,
        name: comp.name || "",
        legal_name: comp.legal_name || "",
        category: comp.category || "",
        royalty_percentage_type: comp.royalty_percentage_type || "",
        dpd_mech_percentage: comp.dpd_mech_percentage || "",
        dpd_perf_percentage: comp.dpd_perf_percentage || "",
        publisher_mech_percentage: comp.publisher_mech_percentage || "",
        publisher_perf_percentage: comp.publisher_perf_percentage || "",
        sync_percentage: comp.sync_percentage|| "",
        cue_percentage: comp.cue_percentage|| "",
        jingle_percentage: comp.jingle_percentage|| "",
        advertising_percentage: comp.advertising_percentage|| "",
        film_tv_percentage: comp.film_tv_percentage|| "",
      };
      console.log("[mounted] formData after load:", this.formData);
    } catch (error) {
      this.error = error;
      showErrorToast("Failed to load composer");
      console.error("[mounted] Error loading composer:", error);
    } finally {
      this.loading = false;
    }
  },
  methods: {
    validateForm() {
      if (
        !this.formData.composer_id ||
        !this.formData.name ||
        !this.formData.royalty_percentage_type
      ) {
        showErrorToast(
          "Please fill in all required fields: Composer, Name, Royalty Percentage."
        );
        return false;
      }
      return true;
    },
    async handleSubmit() {
      const { id, identifier } = this.$route.query;
      console.log("[handleSubmit] Route query:", this.$route.query);
      if (!this.validateForm()) {
        console.log("[handleSubmit] Form validation failed:", this.formData);
        return;
      }
      try {
        await showInfoToast("Updating composer...");
        const params = {
          source: this.formData.source,
          composer_id: this.formData.composer_id,
          user_id: this.formData.user_id,
          name: this.formData.name,
          legal_name: this.formData.legal_name,
          category: this.formData.category,
          royalty_percentage_type: this.formData.royalty_percentage_type,
          dpd_mech_percentage: this.formData.dpd_mech_percentage,
          dpd_perf_percentage: this.formData.dpd_perf_percentage,
          publisher_mech_percentage: this.formData.publisher_mech_percentage,
          publisher_perf_percentage: this.formData.publisher_perf_percentage,
          sync_percentage: this.formData.sync_percentage,
          cue_percentage: this.formData.cue_percentage,
          jingle_percentage: this.formData.jingle_percentage,
          advertising_percentage: this.formData.advertising_percentage,
          film_tv_percentage: this.formData.film_tv_percentage,
        };
        console.log("[handleSubmit] Params to send:", params);
        await apiService.updateCatalogue(id, identifier, params);
        console.log("[handleSubmit] Update successful");
        await showSuccessToast("Composer updated successfully!");
        this.$router.push("/composers");
      } catch (error) {
        const message =
          error.response?.data?.message ||
          "Something went wrong. Please try again.";
        showErrorToast(message);
        console.error("[handleSubmit] Failed to update composer:", error);
        if (error.response) {
          console.error("[handleSubmit] Error response:", error.response);
        }
      }
    },
  },
};
</script>

<style scoped>
/* Add any extra styles if needed */
</style>
