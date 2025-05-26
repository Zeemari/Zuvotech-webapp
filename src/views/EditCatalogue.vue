<template>
  <main class="bg-white min-h-screen">
    <div class="flex items-center gap-20">
      <div class="flex items-center">
        <h1 class="flex items-center gap-3 text-start">
          <span class="text-2xl font-bold mb-2"> Edit catalogue </span>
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
        <select
          v-model="formData.composer_id"
          class="border rounded-full p-3 text-xs appearance-none bg-no-repeat bg-right pr-8"
        >
          <option disabled value="">Select Composer</option>
          <option value="ComposerA">Composer A</option>
          <option value="ComposerB">Composer B</option>
        </select>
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
            <span class="text-sm">Performer Legal Name</span>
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
          <option value="AuthorA">Author A</option>
          <option value="AuthorB">Author B</option>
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
          <option value="ComposerA">Composer A</option>
          <option value="ComposerB">Composer B</option>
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
          <option value="SongA">Song A</option>
          <option value="SongB">Song B</option>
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
          <option value="VocalA">Vocal A</option>
          <option value="VocalB">Vocal B</option>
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
          <option value="MoodA">Mood A</option>
          <option value="MoodB">Mood B</option>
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
          <option value="MoodA">Mood A</option>
          <option value="MoodB">Mood B</option>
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
          <button
            type="button"
            class="bg-green-400 text-black text-xl rounded-full p-3 flex items-center justify-center"
            title="Upload music"
          >
            ⬆
          </button>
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
        composer_id: "",
        title: "",
        ISRC: "",
        ISWC: "",
        album: "",
        performer: "",
        performer_name: "",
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
      await showInfoToast("Loading catalogue...");
      const response = await apiService.getCatalogue(id, identifier);
      console.log("[mounted] API response:", response);
      const cat = response.data.catalogue || {};
      console.log("[mounted] Loaded catalogue data:", cat);
      this.formData = {
        source: cat.source || "partner",
        composer_id: cat.composer_id || "",
        title: cat.title || "",
        ISRC: cat.ISRC || "",
        ISWC: cat.ISWC || "",
        album: cat.album || "",
        performer: cat.performer || "",
        performer_name: cat.performer_name || "",
        composer_authorship: cat.composer_authorship || "",
        composer_performer: cat.composer_performer || "",
        song_authorship: cat.song_authorship || "",
        vocal_performance: cat.vocal_performance || "",
        total_estimated_publishing_interest:
          cat.total_estimated_publishing_interest || "",
        genre: cat.genre || "",
        mood: cat.mood || "",
        theme: cat.theme || "",
        vocals: cat.vocals || "",
        year: cat.year || "",
        song_link: cat.song_link || "",
      };
      console.log("[mounted] formData after load:", this.formData);
    } catch (error) {
      this.error = error;
      showErrorToast("Failed to load catalogue");
      console.error("[mounted] Error loading catalogue:", error);
    } finally {
      this.loading = false;
    }
  },
  methods: {
    validateForm() {
      if (
        !this.formData.composer_id ||
        !this.formData.title ||
        !this.formData.ISRC
      ) {
        showErrorToast(
          "Please fill in all required fields: Composer, Title, ISRC."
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
        await showInfoToast("Updating catalogue...");
        const params = {
          source: this.formData.source,
          composer_id: this.formData.composer_id,
          title: this.formData.title,
          ISRC: this.formData.ISRC,
          ISWC: this.formData.ISWC,
          album: this.formData.album,
          performer: this.formData.performer,
          performer_name: this.formData.performer_name,
          composer_authorship: this.formData.composer_authorship,
          composer_performer: this.formData.composer_performer,
          song_authorship: this.formData.song_authorship,
          vocal_performance: this.formData.vocal_performance,
          total_estimated_publishing_interest:
            this.formData.total_estimated_publishing_interest,
          genre: this.formData.genre,
          mood: this.formData.mood,
          theme: this.formData.theme,
          vocals: this.formData.vocals,
          year: this.formData.year,
          song_link: this.formData.song_link,
        };
        console.log("[handleSubmit] Params to send:", params);
        await apiService.updateCatalogue(id, identifier, params);
        console.log("[handleSubmit] Update successful");
        await showSuccessToast("Catalogue updated successfully!");
        this.$router.push("/catalogue");
      } catch (error) {
        const message =
          error.response?.data?.message ||
          "Something went wrong. Please try again.";
        showErrorToast(message);
        console.error("[handleSubmit] Failed to update catalogue:", error);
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
