<template>
  <div class="bg-white px-4 py-6 md:py-8 rounded-[50px] border-2 text-center w-full h-full flex flex-col overflow-hidden">
    <!-- Step 1: Preferred Language -->
    <div v-if="step === 1" class="flex flex-col h-full">
      <h2 class="text-3xl md:text-4xl text-black leading-tight mb-4 md:mb-6 content-style tracking-base">
        SET YOUR PREFERRED<br />LANGUAGE
      </h2>

      <select
        class="w-full px-6 py-3 border rounded-full text-gray-700 text-base font-semibold focus:outline-none focus:ring-1 focus:ring-green"
        v-model="language"
      >
        <option>English</option>
        <option>French</option>
        <option>Spanish</option>
      </select>

      <div class="flex-grow"></div>

      <button
        class="w-full bg-green text-black py-3 rounded-full text-lg font-bold transition-all"
        @click="goToAccountType"
      >
        CONTINUE
      </button>
    </div>

    <!-- Step 2: Account Type -->
    <div v-else-if="step === 2" class="flex flex-col items-center w-full h-full">
      <h2 class="text-3xl md:text-4xl text-black leading-tight mb-4 md:mb-6 content-style tracking-base">
        SELECT TYPE
      </h2>

      <div class="flex flex-col gap-4 md:gap-6 w-full">
        <!-- Composer Card -->
        <div
          class="flex items-center justify-between rounded-[30px] px-2 py-4 shadow-md cursor-pointer hover:scale-[1.01] transition-all"
          :class="role === 'composer' ? 'bg-green' : 'bg-green'"
          @click="
            role = 'composer';
            goToSignupStep();
          "
        >
          <div class="flex items-center gap-4">
            <div class="bg-white rounded-2xl">
              <img src="../assets/images/composer-image.svg" alt="Composer" />
            </div>
            <div class="text-left">
              <h3 class="text-base font-bold text-black">Composer</h3>
              <p class="text-xs text-black mt-1">
                Musician, singer, composer, writer or producer.
              </p>
            </div>
          </div>
          <i class="fa-solid fa-chevron-right text-black text-xl"></i>
        </div>

        <!-- Business Card -->
        <div
          class="flex items-center justify-between rounded-[30px] px-2 py-4 shadow-md cursor-pointer hover:scale-[1.01] transition-all"
          :class="role === 'partner' ? 'bg-green' : 'bg-black'"
          @click="
            role = 'partner';
            goToSignupStep();
          "
        >
          <div class="flex items-center gap-4">
            <div class="bg-white rounded-2xl">
              <img src="../assets/images/businessimage.svg" alt="Business" />
            </div>
            <div class="text-left">
              <h3 class="text-base font-bold text-white">Business</h3>
              <p class="text-xs text-white mt-1">
                Record label, manager, business or enterprise.
              </p>
            </div>
          </div>
          <i class="fa-solid fa-chevron-right text-white text-xl"></i>
        </div>
      </div>
    </div>

    <!-- Step 3: Sign up with Email and Phone number -->
    <div v-else-if="step === 3" class="flex flex-col justify-between h-full">
      <!-- Progress indicator -->
      <div class="flex justify-between items-center mb-4 px-4">
        <div class="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center">
          1
        </div>
        <div class="flex-grow h-0.5 border-t border-dotted border-gray-400 mx-2"></div>
        <div class="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center">
          2
        </div>
        <div class="flex-grow h-0.5 border-t border-dotted border-gray-400 mx-2"></div>
        <div class="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center">
          3
        </div>
      </div>

      <!-- Title -->
      <h2 class="text-center text-2xl md:text-3xl text-black mb-4 md:mb-6 content-style tracking-normal">
        SIGN UP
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
          <label class="text-sm text-black mb-1 block">Phone number</label>
          <div class="flex items-center border border-gray-400 rounded-xl px-4 py-3 bg-white">
            <img src="../assets/images/image.svg" alt="NG" class="w-8 h-8 mr-2" />
            <span class="text-base text-black mr-2 border-r border-gray-400">+234</span>
            <input
              type="tel"
              class="flex-grow focus:outline-none text-base text-black"
              v-model="phone_number"
              placeholder="8086578909"
            />
          </div>
        </div>
      </div>

      <div class="flex-grow"></div>

      <!-- Continue Button -->
      <div class="px-4 mt-6 mb-4">
        <button
          class="w-full bg-green text-black py-3 rounded-full text-lg font-bold"
          @click="goToNextSignupStep"
        >
          CONTINUE
        </button>
      </div>
    </div>

    <!-- Step 4: Sign up with Full Name, Nickname, DOB, City, and Country -->
    <div v-else-if="step === 4" class="flex flex-col justify-between h-full">
      <!-- Progress Indicator -->
      <div class="flex justify-between items-center mb-4 -mt-10 px-4">
        <div
          class="w-8 h-8 rounded-full bg-green text-white flex items-center justify-center"
        >
          <i class="fa-solid fa-check text-black"></i>
        </div>
        <div
          class="flex-grow h-0.5 border-t border-dotted border-gray-400 mx-2"
        ></div>
        <div
          class="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center"
        >
          2
        </div>
        <div
          class="flex-grow h-0.5 border-t border-dotted border-gray-400 mx-2"
        ></div>
        <div
          class="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center"
        >
          3
        </div>
      </div>

      <!-- Form Inputs -->
      <div class="flex flex-col px-4 gap-4">
        <div>
          <label class="text-sm text-black mb-1 block">Full Name</label>
          <input
            type="text"
            v-model="name"
            class="w-full px-4 py-3 border border-gray-400 rounded-xl text-base focus:outline-none"
          />
        </div>

        <div>
          <label class="text-sm text-black mb-1 block"
            >Stage name/ Nick name</label
          >
          <input
            type="text"
            v-model="composer_name"
            class="w-full px-4 py-3 border border-gray-400 rounded-xl text-base focus:outline-none"
          />
        </div>

        <div>
          <label class="text-sm text-black mb-1 block">Date of birth</label>
          <div class="relative">
            <input
              type="text"
              value="1/05/1995"
              v-model="dob"
              class="w-full px-4 py-3 border border-gray-400 rounded-xl text-base focus:outline-none pr-12"
            />
            <div class="absolute right-4 top-1/2 transform -translate-y-1/2">
              <img
                src="../assets/images/date.svg"
                alt="Date icon"
                class="w-7 h-7"
              />
            </div>
          </div>
        </div>

        <div>
          <label class="text-sm text-black mb-1 block">Country</label>
          <select
            v-model="country"
            class="w-full px-4 py-3 border border-gray-400 rounded-xl text-base focus:outline-none"
          >
            <option>Nigeria</option>
          </select>
        </div>

        <div class="flex gap-4">
          <div class="w-1/2">
            <label class="text-sm text-black mb-1 block">City</label>
            <select
              v-model="city"
              class="w-full px-4 py-3 border border-gray-400 rounded-xl text-base focus:outline-none"
            >
              <option>Lagos</option>
            </select>
          </div>
          <div class="w-1/2">
            <label class="text-sm text-black mb-1 block">State</label>
            <select
              v-model="state"
              class="w-full px-4 py-3 border border-gray-400 rounded-xl text-base focus:outline-none"
            >
              <option>Abuja</option>
            </select>
          </div>
        </div>
      </div>

      <div class="flex-grow"></div>

      <!-- Continue Button -->
      <div class="px-4 mt-10 mb-6">
        <button
          class="w-full bg-green text-black py-3 rounded-full text-lg font-bold"
          @click="goToSignupPasswordStep"
        >
          CONTINUE
        </button>
      </div>
    </div>

    <!-- Step 5: Sign up with Create and Re-type password -->
    <div v-else-if="step === 5" class="flex flex-col justify-between h-full">
      <!-- Progress Indicator -->
      <div class="flex justify-between items-center mb-4 -mt-10 px-4">
        <div
          class="w-8 h-8 rounded-full bg-green text-white flex items-center justify-center"
        >
          <i class="fa-solid fa-check text-black"></i>
        </div>
        <div
          class="flex-grow h-0.5 border-t border-dotted border-gray-400 mx-2"
        ></div>
        <div
          class="w-8 h-8 rounded-full bg-green text-white flex items-center justify-center"
        >
          <i class="fa-solid fa-check text-black"></i>
        </div>
        <div
          class="flex-grow h-0.5 border-t border-dotted border-gray-400 mx-2"
        ></div>
        <div
          class="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center"
        >
          3
        </div>
      </div>

      <!-- Form Title -->
      <h2
        class="text-center text-3xl text-black mb-6 content-style tracking-normal mt-6"
      >
        SIGN UP
      </h2>
      <p class="text-center text-base text-gray-500 -mt-6 mb-10">
        Complete your data to start
      </p>

      <!-- Form Inputs -->
      <div class="flex flex-col px-4 gap-4">
        <!-- Create Password -->
        <div class="relative">
          <label class="text-sm text-black mb-1 block">Create password</label>
          <input
            :type="showPassword ? 'text' : 'password'"
            v-model="password"
            class="w-full px-4 py-3 border border-gray-400 rounded-xl text-base focus:outline-none"
          />
          <span
            class="absolute top-9 right-4 text-gray-500 cursor-pointer"
            @click="togglePasswordVisibility('password')"
          >
            <i :class="showPassword ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
          </span>
        </div>

        <!-- Re-type Password -->
        <div class="relative">
          <label class="text-sm text-black mb-1 block">Re-type password</label>
          <input
            :type="showConfirmPassword ? 'text' : 'password'"
            v-model="confirmPassword"
            class="w-full px-4 py-3 border border-gray-400 rounded-xl text-base focus:outline-none"
          />
          <span
            class="absolute top-9 right-4 text-gray-500 cursor-pointer"
            @click="togglePasswordVisibility('confirm')"
          >
            <i
              :class="showConfirmPassword ? 'fa fa-eye-slash' : 'fa fa-eye'"
            ></i>
          </span>
        </div>
      </div>

      <div class="flex-grow"></div>

      <!-- Continue Button -->
      <div class="px-4 mt-10 mb-6">
        <button
          class="w-full bg-green text-black py-3 rounded-full text-lg font-bold"
          @click="submitRegistration"
        >
          CONTINUE
        </button>
      </div>
    </div>

    <!-- Step 6: Sign up with Input code -->
    <div v-else-if="step === 6" class="flex flex-col justify-between h-full">
      <!-- Progress Indicator -->
      <div class="flex justify-between items-center mb-4 -mt-10 px-4">
        <div
          class="w-8 h-8 rounded-full bg-green text-white flex items-center justify-center"
        >
          <i class="fa-solid fa-check text-black"></i>
        </div>
        <div
          class="flex-grow h-0.5 border-t border-dotted border-gray-400 mx-2"
        ></div>
        <div
          class="w-8 h-8 rounded-full bg-green text-white flex items-center justify-center"
        >
          <i class="fa-solid fa-check text-black"></i>
        </div>
        <div
          class="flex-grow h-0.5 border-t border-dotted border-gray-400 mx-2"
        ></div>
        <div
          class="w-8 h-8 rounded-full bg-green text-white flex items-center justify-center"
        >
          <i class="fa-solid fa-check text-black"></i>
        </div>
      </div>

      <!-- Form Title -->
      <h2
        class="text-center text-3xl text-black mb-6 content-style tracking-normal mt-6"
      >
        INPUT CODE
      </h2>
      <p class="text-center text-base text-gray-500 -mt-6 mb-10">
        Input code sent to your email <br />
        username@gmail.com
      </p>

      <!-- Form Inputs -->
      <div class="flex flex-col px-4 gap-4">
        <div class="flex justify-between gap-2">
          <input
            type="text"
            maxlength="1"
            class="w-12 h-12 border border-gray-400 rounded-xl text-center text-lg focus:outline-none focus:border-black"
          />
          <input
            type="text"
            maxlength="1"
            class="w-12 h-12 border border-gray-400 rounded-xl text-center text-lg focus:outline-none focus:border-black"
          />
          <input
            type="text"
            maxlength="1"
            class="w-12 h-12 border border-gray-400 rounded-xl text-center text-lg focus:outline-none focus:border-black"
          />
          <input
            type="text"
            maxlength="1"
            class="w-12 h-12 border border-gray-400 rounded-xl text-center text-lg focus:outline-none focus:border-black"
          />
          <input
            type="text"
            maxlength="1"
            class="w-12 h-12 border border-gray-400 rounded-xl text-center text-lg focus:outline-none focus:border-black"
          />
          <input
            type="text"
            maxlength="1"
            class="w-12 h-12 border border-gray-400 rounded-xl text-center text-lg focus:outline-none focus:border-black"
          />
        </div>
      </div>

      <div class="flex-grow"></div>

      <!-- Continue Button -->
      <div class="px-4 mt-10 mb-6">
        <button
          class="w-full bg-green text-black py-3 rounded-full text-lg font-bold"
          @click="goToSignupSubscriptionStep"
        >
          COMPLETE
        </button>
      </div>
    </div>

    <!-- Step 7: Sign up for Pick your subscription -->
    <div
      v-else-if="step === 7"
      class="flex flex-col justify-between h-full px-4 py-8 text-center bg-white rounded-[30px]"
    >
      <!-- Title -->
      <h2
        class="text-xl md:text-4xl text-black mb-6 tracking-wide -mt-16 content-style"
      >
        PICK YOUR SUBSCRIPTION
      </h2>

      <!-- Subscription Card -->
      <div
        class="border border-green rounded-2xl p-6 mb-8 shadow-sm"
        style="box-shadow: 0 0 10px #7ed407"
      >
        <p class="text-lg font-semibold mb-1">1 Year Subscription</p>
        <p class="text-sm text-gray-500 mb-2">₦800 Monthly</p>
        <!-- Vertical Line -->
        <div class="w-px h-16 bg-gray-500 mx-auto my-2"></div>
        <p class="text-sm text-gray-500 mb-4">
          Enjoy one year access to greenlight music pub
        </p>
        <p class="text-xl font-bold text-black">₦6,000</p>
      </div>

      <!-- Subscription Summary -->
      <div
        class="flex justify-between items-center mb-6 text-black font-medium text-base px-4"
      >
        <span>1 Year Subscription</span>
        <span class="font-semibold">₦6,000</span>
      </div>

      <!-- Complete Button -->
      <div class="px-4">
        <button
          class="w-full bg-green text-black py-3 rounded-full text-lg font-bold transition-all hover:bg-lime-600"
        >
          COMPLETE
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
      language: "English",
      email: "",
      phone_number: "",
      name: "",
      composer_name: "",
      dob: "",
      city: "",
      country: "",
      password: "",
      source: "web",
      role: "",
      confirmPassword: "",
      showPassword: false,
      showConfirmPassword: false,
    };
  },
  computed: {
    fullPhoneNumber() {
      return `+234${this.phone_number}`;
    },
  },
  methods: {
    goToAccountType() {
      this.step = 2;
    },
    goToSignupStep() {
      this.step = 3;
    },
    goToNextSignupStep() {
      this.step = 4;
    },
    goToSignupPasswordStep() {
      this.step = 5;
    },
    goToSignupInputCodeStep() {
      this.step = 6;
    },
    goToSignupSubscriptionStep() {
      this.step = 7;
    },

    async submitRegistration() {
      if (this.password !== this.password) {
        showErrorToast("Passwords do not match!");
        return;
      }

      const registrationData = {
        email: this.email,
        phone_number: this.phone_number,
        name: this.name,
        composer_name: this.composer_name,
        dob: this.dob,
        city: this.city,
        country: this.country,
        password: this.password,
        source: this.source,
        role: this.role,
        preferred_language: this.language,
        confirmPassword: this.password,
      };

      try {
        showInfoToast("Submitting your registration...");
        await apiService.createRegistration(registrationData);
        showSuccessToast("Registration successful! Sending OTP...");
        this.sendOtp();
      } catch (error) {
        const message = error.response?.data?.message || "Registration failed!";
        showErrorToast(message);
      }
    },

    async sendOtp() {
      try {
        showInfoToast("Sending OTP...");
        await apiService.createOtp({ email: this.email });
        showSuccessToast("OTP sent to your email.");
        this.goToSignupInputCodeStep();
      } catch (error) {
        const message = error.response?.data?.message || "Failed to send OTP.";
        showErrorToast(message);
      }
    },

    togglePasswordVisibility(field) {
      if (field === "password") {
        this.showPassword = !this.showPassword;
      } else if (field === "confirm") {
        this.showConfirmPassword = !this.showConfirmPassword;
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
