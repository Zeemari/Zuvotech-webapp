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
            class="border rounded-full p-3 text-xs appearance-none bg-no-repeat bg-right pr-8"
          >
            <option disabled value="">Select Composer</option>
            <option>Composer A</option>
            <option>Composer B</option>
          </select>
        </div>
  
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class="text-sm">Performer</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <input type="text" class="border rounded-full p-3 text-xs" />
        </div>
  
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class="text-sm">Perfomer Legal Name</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <input type="text" class="border rounded-full p-3 text-xs" />
        </div>
  
        <!-- Row 2 -->
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class="text-sm">Track Title</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <input type="text" class="border rounded-full p-3 text-xs" />
        </div>
  
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class="text-sm">ISRC Number</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <input type="text" class="border rounded-full p-3 text-xs" />
        </div>
  
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class="text-sm">ISWC Number</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <input type="text" class="border rounded-full p-3 text-xs" />
        </div>
  
        <!-- Row 3 -->
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class=" text-sm">Composer Authorship</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <select class="border rounded-full p-3 text-xs appearance-none bg-no-repeat bg-right pr-8">
            <option disabled value="">Select Options</option>
            <option value="">Author A</option>
            <option value="">Author B</option>
          </select>
        </div>
  
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class=" text-sm">Composer Performer</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <select class="border rounded-full p-3 text-xs appearance-none bg-no-repeat bg-right pr-8">
            <option disabled value="">Select Options</option>
            <option value="">Composer A</option>
            <option value="">Composer B</option>
          </select>
        </div>
  
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class=" text-sm">Song Authorship</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <select class="border rounded-full p-3 text-xs appearance-none bg-no-repeat bg-right pr-8">
            <option disabled value="">Select Options</option>
            <option value="">Song A</option>
            <option value="">Song B</option>
          </select>
        </div>
  
        <!-- Row 4 -->
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class=" text-sm">Vocal Performance</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <select class="border rounded-full p-3 text-xs appearance-none bg-no-repeat bg-right pr-8">
            <option disabled value="">Select Options</option>
            <option value="">Vocal A</option>
            <option value="">Vocal B</option>
          </select>
        </div>
  
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class=" text-sm">Publishing Interest</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <input type="text" class="border rounded-full p-3 text-sm" />
        </div>
  
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class=" text-sm">Genre</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <input type="text" class="border rounded-full p-3 text-sm" />
        </div>
  
        <!-- Row 5 -->
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class=" text-sm">Mood</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <select class="border rounded-full p-3 text-xs appearance-none bg-no-repeat bg-right pr-8">
            <option disabled value="">Select Options</option>
            <option value="">Mood A</option>
            <option value="">Mood B</option>
          </select>
        </div>
  
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class=" text-sm">Theme</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <input type="text" class="border rounded-full p-3 text-sm" />
        </div>
  
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class=" text-sm">Vocals</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <input type="text" class="border rounded-full p-3 text-sm" />
        </div>
  
        <!-- Row 6 -->
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class=" text-sm">Mood</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <select class="border rounded-full p-3 text-xs appearance-none bg-no-repeat bg-right pr-8">
            <option disabled value="">Select Options</option>
            <option value="">Mood A</option>
            <option value="">Mood B</option>
          </select>
        </div>
  
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class=" text-sm">Year</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <input type="text" class="border rounded-full p-3 text-sm" />
        </div>
  
        <div class="flex flex-col gap-1">
          <label class="font-medium w-full">
            <div class="flex justify-between items-center w-full">
              <span class=" text-sm">Song Link</span>
              <img src="../assets/images/label-icon.svg" alt="" />
            </div>
          </label>
          <div class="flex gap-2">
            <input
              type="text"
              placeholder="Paste music link or upload"
              class="border rounded-full p-3 text-sm flex-1"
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
//   import apiService from "@/services/apiService";
//   import {
//     showLoadingAlert,
//     showSuccessAlert,
//     showErrorAlert,
//   } from "@/services/reusableService";
  
//   export default {
//     data() {
//       return {
//         formData: {
//           composer: "",
//           performer: "",
//           performer_name: "",
//           track_title: "",
//           isrc: "",
//           iswc: "",
//           composer_authorship: "",
//           composer_performer: "",
//           song_authorship: "",
//           vocal_performance: "",
//           publishing_interest: "",
//           genre: "",
//           mood: "",
//           theme: "",
//           vocals: "",
//           year: "",
//           song_link: "",
//           source: "partner",
//           composer_id: this.composer_id
//         },
//       };
//     },
//     methods: {
//       async handleSubmit() {
//         try {
//           await showLoadingAlert("Adding catalogue...");
//           const response = await apiService.addCatalogue(this.formData);
//           await showSuccessAlert("Catalogue added successfully!");
//           console.log(response.data);
//         } catch (error) {
//           const message =
//             error.response?.data?.message ||
//             "Something went wrong. Please try again.";
//           showErrorAlert(message);
//           console.error("Failed to add catalogue:", error);
//         }
//       },
//     },
//   };
  </script>
  
  <style scoped>
  /* Add any extra styles if needed */
  </style>
  