<template>
  <div class="bg-white px-4 py-6 md:py-8 rounded-[50px] border-2 text-center w-full h-full flex flex-col overflow-hidden">
    <!-- Step 1: Sign up with Email and Password -->
    <div v-if="step === 1" class="flex flex-col justify-between h-full">
      <!-- Title -->
      <h2 class="text-center text-2xl md:text-3xl text-black mb-4 md:mb-6 content-style tracking-normal">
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
      <div class="px-4 mt-6 mb-4">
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
import { showSuccessToast, showErrorToast, showInfoToast } from "@/services/toastService";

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
        showErrorToast("Please fill in both email and password.");
        return;
      }

      try {
        showInfoToast("Logging you in...");

        const response = await apiService.createLogin({
          email: this.email,
          password: this.password,
          source: this.source,
        });

        if (!response || !response.data) {
          throw new Error('Invalid response from server');
        }

        const { token, data } = response.data;
        const { user, composer } = data;

        if (!token || !user) {
          throw new Error('Invalid login response data');
        }

        // Store the token
        localStorage.setItem("authToken", token);

        // Store the identifier
        if (composer && composer.id) {
          localStorage.setItem("identifier", composer.id);
        }else {
          localStorage.setItem("identifier",user.id);
        }

        // Store the role
        if (user && user.role) {
          localStorage.setItem("userRole", user.role);
        } else {
          localStorage.removeItem("userRole");
        }

        showSuccessToast("Login is successful!");

        // Redirect to dashboard
        await this.$router.push("/dashboard");
      } catch (error) {
        console.error('Login error:', error);
        const message = error.response?.data?.message || "Login failed! Please try again.";
        showErrorToast(message);
      }
    },
  },
};
</script>

<style scoped>
.content-style {
  font-family: Bebas-neue;
}
</style>
