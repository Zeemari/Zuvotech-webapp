<template>
  <div
    class="bg-white px-4 py-10 md:py-16 rounded-[30px] border text-center w-full h-full flex flex-col"
  >
    <!-- Step 1 -->
    <div v-if="step === 1" class="flex flex-col flex-grow">
      <!-- Title -->
      <h2 class="text-center text-3xl text-black mb-6 content-style tracking-normal">
        FORGET PASSWORD
      </h2>

      <!-- Tabs -->
      <div class="flex items-center justify-center mb-6 gap-2">
        <button
          :class="[
            'px-10 py-3 rounded-full text-sm transition-all duration-300',
            selectedTab === 'email'
              ? 'bg-[#F4FBEA] text-black'
              : 'bg-black text-white'
          ]"
          @click="selectedTab = 'email'"
        >
          Email
        </button>
        <span class="text-black font-medium">or</span>
        <button
          :class="[
            'px-6 py-3 rounded-full text-sm transition-all duration-300',
            selectedTab === 'phone'
              ? 'bg-[#F4FBEA] text-black'
              : 'bg-black text-white'
          ]"
          @click="selectedTab = 'phone'"
        >
          Phone number
        </button>
      </div>

      <!-- Input Fields -->
      <div class="flex flex-col px-4 gap-4">
        <div v-if="selectedTab === 'email'" class="mt-2">
          <label class="text-sm text-black mb-1 block">Email address</label>
          <input
            type="email"
            placeholder="Enter your email"
            class="w-full px-4 py-3 border border-gray-400 rounded-xl text-base focus:outline-none"
          />
        </div>

        <div v-if="selectedTab === 'phone'">
          <label class="text-sm text-black mb-1 block">Phone number</label>
          <div
            class="flex items-center border border-gray-400 rounded-xl px-4 py-3 bg-white"
          >
            <img
              src="../assets/images/image.svg"
              alt="NG"
              class="w-8 h-8 mr-2"
            />
            <span class="text-base text-black mr-2 border-r border-gray-400"
              >+234</span
            >
            <input
              type="tel"
              class="flex-grow focus:outline-none text-base text-black"
            />
          </div>
        </div>
      </div>

      <div class="flex-grow"></div>

      <!-- Continue Button -->
      <div class="px-4 mt-10 mb-6">
        <button
          @click="goToStepTwo"
          class="w-full bg-lime-500 text-black py-3 rounded-full text-lg font-bold"
        >
          CONTINUE
        </button>
      </div>
    </div>

    <!-- Step 2 -->
    <div v-if="step === 2" class="flex flex-col flex-grow justify-between">
      <div>
        <h2 class="text-center text-3xl text-black mb-6 content-style tracking-normal">
          FORGOT PASSWORD
        </h2>
        <p class="text-sm text-gray-600 px-6 mb-4">
          We’ve sent a 6-digit code to your {{ selectedTab }}. Enter it below to continue.
        </p>
        <div class="flex justify-center gap-3 px-6">
          <input
            v-for="n in 5"
            :key="n"
            maxlength="1"
            class="w-10 h-12 border border-gray-500 rounded-lg text-center text-xl"
          />
        </div>
      </div>

      <!-- Submit Button -->
      <div class="px-4 mt-10 mb-6">
        <button
          class="w-full bg-lime-500 text-black py-3 rounded-full text-lg font-bold"
        >
          CONTINUE
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      selectedTab: 'email',
      step: 1
    };
  },
  methods: {
    goToStepTwo() {
      this.step = 2;
    }
  }
};
</script>

<style scoped>
.content-style {
  font-family: 'Bebas-neue', sans-serif;
}
</style>
