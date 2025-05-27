<template>
  <main class="bg-white min-h-screen">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="flex items-center gap-20 mb-10">
        <div class="flex items-center">
          <h1 class="flex items-center gap-3 text-start">
            <span class="text-2xl font-bold mb-2"> Profile Management </span>
          </h1>
        </div>
        <div class="flex items-center gap-2">
          <router-link to="/settings" class="text-black text-xl font-semibold"
            ><i class="fa-solid fa-angle-left"></i
          ></router-link>
          <router-link to="/settings" class="text-black text-xl font-semibold"
            >Back</router-link
          >
        </div>
      </div>

      <!-- Profile section -->
      <div class="w-full flex flex-col md:flex-row gap-6">
        <!-- Left Profile Section -->
        <div class="md:w-4/12 w-full flex flex-col items-center">
          <div class="w-full rounded-3xl overflow-hidden">
            <img
              src="../assets/images/profile-management.svg"
              alt="Profile Picture"
              class="w-full h-full object-cover"
            />
          </div>
          <button
            class="bg-white border border-white rounded-full px-6 py-3 text-lg text-black font-medium -mt-20"
          >
            Change Profile Picture
          </button>
        </div>

        <!-- Right Input Section -->
        <div class="md:w-8/12 w-full">
          <div class="space-y-6 w-full">
            <!-- Full Name -->
            <div class="flex flex-col gap-1 w-full">
              <label class="font-medium w-full">
                <div class="flex justify-between items-center w-full">
                  <span class="text-base font-semibold">Full name</span>
                </div>
              </label>

              <template v-if="user && user.role === 'composer'">
                <input
                  type="text"
                  class="border rounded-full p-4 text-sm bg-white cursor-not-allowed w-full"
                  :value="user.name"
                  disabled
                />
              </template>

              <template v-else>
                <input
                  type="text"
                  placeholder="Enter Full Name"
                  class="border rounded-full p-4 text-sm w-full"
                  v-model="formData.name"
                />
              </template>
            </div>

            <!-- Email and Phone -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-1 mt-8">
                <label class="text-base font-semibold"
                  >Nickname / Stage name</label
                >

                  <input
                    type="text"
                    v-model="formData.legal_name"
                    @change="updateProfile('legal_name', formData.legal_name)"
                    class="w-full border border-gray-300 rounded-full px-4 py-4 text-sm"
                  />
              </div>
              <div class="space-y-1 mt-8">
                <label class="text-base font-semibold">Phone number</label>
                <input
                  type="tel"
                  v-model="formData.phone_number"
                  @change="updateProfile('phone', formData.phone_number)"
                  class="w-full border border-gray-300 rounded-full px-4 py-4 text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Second flexed row -->
      <div class="space-y-6 mt-10">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="space-y-1">
            <label class="text-base font-semibold">Email address</label>
            <input
              type="email"
              v-model="formData.email"
              @change="updateProfile('email', formData.email)"
              class="w-full border border-gray-300 rounded-full px-4 py-4 text-sm"
            />
          </div>

          <div class="space-y-1">
            <label class="text-base font-semibold">Date of Birth</label>
            <div class="relative w-full">
              <input
                type="text"
                value="20.06.1998"
                v-model="formData.dob"
                @change="updateProfile('dob', formData.dob)"
                class="w-full border border-gray-300 rounded-full px-4 py-4 text-sm pr-14"
              />
              <!-- Small black card container for the icon -->
              <div
                class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black rounded-lg p-1"
              >
                <img
                  src="../assets/images/date-icon.svg"
                  alt="Date Icon"
                  class="w-6 h-6 pointer-events-none"
                />
              </div>
            </div>
          </div>

          <div class="space-y-1">
            <label class="text-base font-semibold">Country</label>
            <select
              class="w-full border border-gray-300 rounded-full px-4 py-4 text-sm"
              v-model="formData.country"
              @change="updateProfile('country', formData.country)"
            >
              <option disabled value="">Select Country</option>
              <option
                v-for="(country, index) in countries"
                :key="index"
                :value="country"
              >
                {{ country }}
              </option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="space-y-1">
            <label class="text-base font-semibold">State</label>
            <select
              class="w-full border border-gray-300 rounded-full px-4 py-4 text-sm"
              v-model="formData.state"
              @change="updateProfile('state', formData.state)"
            >
              <option>Nigeria</option>
            </select>
          </div>
          <div class="space-y-1">
            <label class="text-base font-semibold">City</label>
            <select
              class="w-full border border-gray-300 rounded-full px-4 py-4 text-sm"
              v-model="formData.city"
              @change="updateProfile('city', formData.city)"
            >
              <option>Nigeria</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Footer Options -->
      <div
        class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 text-sm font-medium"
      >
        <!-- Password -->
        <div
          class="bg-[#E1FFB8] flex items-center justify-between px-6 py-4 rounded-3xl"
        >
          <div class="flex items-center gap-4 flex-wrap">
            <!-- Label -->
            <label class="block mb-2 text-base font-semibold"
              >Update password information</label
            >

            <!-- Input and Button on the same row -->
            <div class="flex items-center gap-4 w-full">
              <!-- Input Field with flexible width -->
              <input
                type="password"
                value="*********************"
                class="flex-grow rounded-full px-4 py-4 text-base font-semibold border border-gray-300"
              />

              <!-- Button with auto width -->
              <button
                class="bg-green text-black px-6 py-4 rounded-full text-base whitespace-nowrap"
              >
                Change Password
              </button>
            </div>
          </div>
        </div>

        <!-- Biometric -->
        <div
          class="bg-black text-white p-6 rounded-3xl space-y-2 flex items-center justify-between"
        >
          <div>
            <p class="font-semibold text-2xl">Biometric update</p>
            <p class="mt-8 text-white text-lg">
              Verify Your<br />Facial Biometric
            </p>
          </div>
          <img src="../assets/images/bio.svg" alt="" />
        </div>
      </div>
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
        name: user?.name || "not recorded",
        legal_name: user?.legal_name || "not recorded",
        phone_number: user?.phone_number || "not recorded",
        email: user?.email || "not recorded",
        dob: user?.dob || "not recorded",
        country: user?.country || "not recorded",
        state: user?.state || "not recorded",
        city: user?.city || "not recorded",
        source: user && user.role === "composer" ? "self" : "partner",
        composer_id: user && user.role === "composer" ? identifier : "",
        performer: "",
      },
      user,
      composers: [], // For partner dropdown
      countries: [],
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
    await this.fetchCountries();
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
    async fetchCountries() {
      this.loading = true;
      try {
        await showInfoToast();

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

        // Fetch countries from API service
        const response = await apiService.getCountries();

        // Check if response is valid and contains 'countries' array inside 'data'
        if (
          !response ||
          !response.data ||
          !Array.isArray(response.data.countries)
        ) {
          throw new Error("Invalid response format from server");
        }

        // Assign the countries array correctly
        this.countries = response.data.countries;
      } catch (error) {
        this.error = error;
        console.error("API error:", error);
        if (error.response) {
          console.error("API error response:", error.response);
        }
        await showErrorToast(
          error.response?.data?.message || "Failed to load countries"
        );
      } finally {
        this.loading = false;
      }
    },
    async updateProfile() {
      try {
        // Show info toast
        await showInfoToast("Updating profile...");

        // Compose payload based on your formData — assuming 'basic' update type for info like nickname, country etc.
        const payload = {
          type: "basic",
          nickname: this.formData.nickname,
          phone: this.formData.phone,
          email: this.formData.email,
          dob: this.formData.dob,
          country: this.formData.country,
          state: this.formData.state,
          city: this.formData.city,
        };

        // Send update request to API
        await apiService.updateProfile(payload);

        // Show success message
        await showSuccessToast("Profile updated successfully!");
      } catch (error) {
        const message =
          error.response?.data?.message ||
          "Failed to update profile. Try again.";
        await showErrorToast(message);
        console.error("Update profile error:", error);
      }
    },
  },
};
</script>

<style scoped>
/* Add any specific component-level styles here */
</style>
