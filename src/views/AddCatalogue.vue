<template>
  <main class="bg-white min-h-screen">
    <div class="flex items-center gap-20">
      <div class="flex items-center">
        <h1 class="flex items-center gap-3 text-start">
          <span class="text-2xl font-bold mb-2"> Add catalogue </span>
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
        <router-link to="/catalogue" class="text-black text-xl font-semibold"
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
            <span class="text-sm">Composer</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <template v-if="user && user.role === 'composer'">
          <input
            type="text"
            class="border rounded-full p-3 text-xs bg-gray-100 cursor-not-allowed"
            :value="user.name"
            disabled
          />
        </template>
        <template v-else>
          <select
            v-if="composers.length"
            class="border rounded-full p-3 text-xs appearance-none bg-no-repeat bg-right pr-8"
            v-model="formData.composer_id"
          >
            <option disabled value="">Select Composer</option>
            <option
              v-for="composer in composers"
              :key="composer.id"
              :value="composer.id"
            >
              {{ composer.name }}
            </option>
          </select>
          <p v-else class="text-sm text-gray-500">No composers found.</p>
        </template>
      </div>

      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Performer</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <input
          type="text"
          v-model="formData.performer"
          class="border rounded-full p-3 text-xs"
        />
      </div>

      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Perfomer Legal Name</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <input
          type="text"
          v-model="formData.performer_name"
          class="border rounded-full p-3 text-xs"
        />
      </div>

      <!-- Row 2 -->
      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Track Title</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <input
          type="text"
          v-model="formData.title"
          class="border rounded-full p-3 text-xs"
        />
      </div>

      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">ISRC Number</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <input
          type="text"
          v-model="formData.ISRC"
          class="border rounded-full p-3 text-xs"
        />
      </div>

      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">ISWC Number</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <input
          type="text"
          v-model="formData.ISWC"
          class="border rounded-full p-3 text-xs"
        />
      </div>

      <!-- Row 3 -->
      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Composer Authorship</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <select
          v-model="formData.composer_authorship"
          class="border rounded-full p-3 text-xs appearance-none bg-no-repeat bg-right pr-8"
        >
          <option disabled value="">Select Options</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Composer Performer</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <select
          v-model="formData.composer_performer"
          class="border rounded-full p-3 text-xs appearance-none bg-no-repeat bg-right pr-8"
        >
          <option disabled value="">Select Options</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Song Authorship</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <select
          v-model="formData.song_authorship"
          class="border rounded-full p-3 text-xs appearance-none bg-no-repeat bg-right pr-8"
        >
          <option disabled value="">Select Options</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      <!-- Row 4 -->
      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Vocal Performance</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <select
          v-model="formData.vocal_performance"
          class="border rounded-full p-3 text-xs appearance-none bg-no-repeat bg-right pr-8"
        >
          <option disabled value="">Select Options</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Publishing Interest</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <input
          type="text"
          v-model="formData.total_estimated_publishing_interest"
          class="border rounded-full p-3 text-sm"
        />
      </div>

      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Genre</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <input
          type="text"
          v-model="formData.genre"
          class="border rounded-full p-3 text-sm"
        />
      </div>

      <!-- Row 5 -->
      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Mood</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <select
          v-model="formData.mood"
          class="border rounded-full p-3 text-xs appearance-none bg-no-repeat bg-right pr-8"
        >
          <option disabled value="">Select Options</option>
          <option value="">Mood A</option>
          <option value="">Mood B</option>
        </select>
      </div>

      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Theme</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <input
          type="text"
          v-model="formData.theme"
          class="border rounded-full p-3 text-sm"
        />
      </div>

      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Vocals</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <input
          type="text"
          v-model="formData.vocals"
          class="border rounded-full p-3 text-sm"
        />
      </div>

      <!-- Row 6 -->
      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Mood</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <select
          v-model="formData.mood"
          class="border rounded-full p-3 text-xs appearance-none bg-no-repeat bg-right pr-8"
        >
          <option disabled value="">Select Options</option>
          <option value="">Mood A</option>
          <option value="">Mood B</option>
        </select>
      </div>

      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Year</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <input
          type="text"
          v-model="formData.year"
          class="border rounded-full p-3 text-sm"
        />
      </div>

      <div class="flex flex-col gap-1">
        <label class="font-medium w-full">
          <div class="flex justify-between items-center w-full">
            <span class="text-sm">Song Link</span>
            <img src="../assets/images/label-icon.svg" alt="" />
          </div>
        </label>
        <div class="flex gap-2">
          <input
            type="text"
            placeholder="Paste music link or upload"
            class="border rounded-full p-3 text-sm flex-1"
            v-model="formData.song_link"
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
    const user = JSON.parse(localStorage.getItem("user"));
    const identifier = localStorage.getItem("identifier");
    return {
      formData: {
        source: user && user.role === "composer" ? "self" : "partner",
        composer_id: user && user.role === "composer" ? identifier : "",
        performer: "",
        performer_name: "",
        title: "",
        ISRC: "",
        ISWC: "",
        composer_authorship: "",
        composer_performer: "",
        song_authorship: "",
        vocal_performance: "",
        total_estimated_publishing_interest: "",
        genre: "",
        mood: "",
        theme: "",
        vocals: "",
        year: "",
        song_link: "",
      },
      user,
      composers: [], // For partner dropdown
    };
  },
  async mounted() {
    if (this.user && this.user.role !== "composer") {
      try {
        const identifier = localStorage.getItem("identifier");
        const res = await apiService.getAllComposers(identifier);
        console.log("Full response:", res.data);
        this.composers = res.data.composers?.data || [];
      } catch (e) {
        showErrorToast("Failed to load composers");
        console.error("Composer fetch error:", e);
      }
    }
  },
  methods: {
    async handleSubmit() {
      try {
        await showInfoToast("Adding catalogue...");
        // Send all form data to backend
        await apiService.addCatalogue({ ...this.formData });
        await showSuccessToast("Catalogue added successfully!");
        this.$router.push("/catalogue");
      } catch (error) {
        const message =
          error.response?.data?.message ||
          "Something went wrong. Please try again.";
        showErrorToast(message);
        console.error("Failed to add catalogue:", error);
      }
    },
  },
};
</script>

<style scoped>
/* Add any extra styles if needed */
</style>
