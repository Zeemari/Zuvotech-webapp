<template>
  <div
    class="bg-white px-4 py-10 md:py-16 rounded-[30px] border text-center w-full h-full flex flex-col"
  >
    <!-- Step 1: Sign up with Email and Password -->
    <div v-if="step === 1" class="flex flex-col justify-between h-full">
      <!-- Title -->
      <h2
        class="text-center text-3xl text-black mb-6 content-style tracking-normal"
      >
        LOG IN
      </h2>

      <!-- Form Inputs -->
      <div class="flex flex-col px-4 gap-4">
        <div>
          <label class="text-sm text-black mb-1 block">Email address</label>
          <input
            type="email"
            placeholder=""
            v-model="email"
            class="w-full px-4 py-3 border border-gray-400 rounded-xl text-base focus:outline-none"
          />
        </div>

        <div>
          <label class="text-sm text-black mb-1 block">Password</label>
          <div class="relative">
            <input
              :type="showPassword ? 'text' : 'password'"
              v-model="password"
              class="w-full px-4 py-3 border border-gray-400 rounded-xl text-base focus:outline-none"
            />
            <span
              class="absolute top-3 right-4 text-gray-500 cursor-pointer"
              @click="showPassword = !showPassword"
            >
              <i :class="showPassword ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
            </span>
          </div>
        </div>
      </div>

      <div class="flex-grow"></div>

      <!-- Continue Button -->
      <div class="px-4 mt-10 mb-6">
        <button
          class="w-full bg-green text-black py-3 rounded-full text-lg font-bold"
          @click="loginUser"
        >
          CONTINUE
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import apiService from "@/services/apiService";
import { showLoadingAlert, showSuccessAlert, showErrorAlert } from "@/services/reusableService";

export default {
  data() {
    return {
      step: 1,
      email: "",
      password: "",
      showPassword: false,
      source: "web",
    };
  },
  methods: {
    async loginUser() {
      if (!this.email || !this.password) {
        showErrorAlert("Please fill in both email and password.");
        return;
      }

      try {
        showLoadingAlert("Logging you in...");
        const response = await apiService.createLogin({
          email: this.email,
          password: this.password,
          source: this.source
        });

        const token = response.data.token;
        localStorage.setItem("authToken", token);

        await showSuccessAlert("Login is successful!");

        // Redirect to dashboard
        this.$router.push("/dashboard");
      } catch (error) {
        const message = error.response?.data?.message || "Login failed!";
        showErrorAlert(message);
      }
    }
  }
};
</script>

<style scoped>
.content-style {
  font-family: Bebas-neue;
}
</style>
