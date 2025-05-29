<template>
  <div class="min-h-screen bg-white">
    <!-- Header -->
    <div class="flex items-center gap-72 mb-10">
      <div class="flex items-center">
        <h1 class="flex items-center gap-3 text-start">
          <span class="text-2xl font-bold mb-2"> Support </span>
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
    <div class="grid md:grid-cols-5 grid-cols-1 gap-8">
      <!-- FAQ Section -->
      <div class="bg-white rounded-3xl shadow-sm px-4 md:col-span-3">
        <h2 class="text-xl font-semibold text-gray-900 mb-6">
          Frequently Asked Question
        </h2>

        <div class="space-y-4">
          <!-- FAQ Item 1 - Expanded -->
          <div class="bg-[#fcfff6] border border-gray-200 rounded-[20px]">
            <button
              @click="toggleFaq(1)"
              class="w-full flex items-center justify-between p-4 text-left transition-colors"
            >
              <div class="flex items-center space-x-3">
                <div
                  class="w-6 h-6 bg-green rounded-full flex items-center justify-center text-black text-sm font-medium"
                >
                  1
                </div>
                <span class="text-gray-900 font-medium"
                  >Who is greenlight music pub?</span
                >
              </div>
              <svg
                :class="{ 'rotate-180': openFaq === 1 }"
                class="w-5 h-5 text-gray-500 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div v-show="openFaq === 1" class="px-4 pb-4">
              <div class="pl-9 text-gray-600 text-sm leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged. It was
                popularised in the 1960s with the release of Letraset sheets
                containing Lorem Ipsum passages, and more recently with desktop
                publishing software like Aldus PageMaker including versions of
                Lorem Ipsum.
              </div>
            </div>
          </div>

          <!-- FAQ Item 2 -->
          <div class="bg-[#fcfff6] border border-gray-200 rounded-[20px]">
            <button
              @click="toggleFaq(2)"
              class="w-full flex items-center justify-between p-4 text-left transition-colors"
            >
              <div class="flex items-center space-x-3">
                <div
                  class="w-6 h-6 bg-green rounded-full flex items-center justify-center text-black text-sm font-medium"
                >
                  2
                </div>
                <span class="text-gray-900 font-medium"
                  >Who is greenlight music pub?</span
                >
              </div>
              <svg
                :class="{ 'rotate-180': openFaq === 2 }"
                class="w-5 h-5 text-gray-500 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div v-show="openFaq === 2" class="px-4 pb-4">
              <div class="pl-9 text-gray-600 text-sm leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged. It was
                popularised in the 1960s with the release of Letraset sheets
                containing Lorem Ipsum passages, and more recently with desktop
                publishing software like Aldus PageMaker including versions of
                Lorem Ipsum.
              </div>
            </div>
          </div>

          <!-- FAQ Item 3 -->
          <div class="bg-[#fcfff6] border border-gray-200 rounded-[20px]">
            <button
              @click="toggleFaq(3)"
              class="w-full flex items-center justify-between p-4 text-left transition-colors"
            >
              <div class="flex items-center space-x-3">
                <div
                  class="w-6 h-6 bg-green rounded-full flex items-center justify-center text-black text-sm font-medium"
                >
                  3
                </div>
                <span class="text-gray-900 font-medium"
                  >Who is greenlight music pub?</span
                >
              </div>
              <svg
                :class="{ 'rotate-180': openFaq === 3 }"
                class="w-5 h-5 text-gray-500 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div v-show="openFaq === 3" class="px-4 pb-4">
              <div class="pl-9 text-gray-600 text-sm leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged. It was
                popularised in the 1960s with the release of Letraset sheets
                containing Lorem Ipsum passages, and more recently with desktop
                publishing software like Aldus PageMaker including versions of
                Lorem Ipsum.
              </div>
            </div>
          </div>

          <!-- FAQ Item 4 -->
          <div class="bg-[#fcfff6] border border-gray-200 rounded-[20px]">
            <button
              @click="toggleFaq(4)"
              class="w-full flex items-center justify-between p-4 text-left transition-colors"
            >
              <div class="flex items-center space-x-3">
                <div
                  class="w-6 h-6 bg-green rounded-full flex items-center justify-center text-black text-sm font-medium"
                >
                  4
                </div>
                <span class="text-gray-900 font-medium"
                  >Who is greenlight music pub?</span
                >
              </div>
              <svg
                :class="{ 'rotate-180': openFaq === 4 }"
                class="w-5 h-5 text-gray-500 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div v-show="openFaq === 4" class="px-4 pb-4">
              <div class="pl-9 text-gray-600 text-sm leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged. It was
                popularised in the 1960s with the release of Letraset sheets
                containing Lorem Ipsum passages, and more recently with desktop
                publishing software like Aldus PageMaker including versions of
                Lorem Ipsum.
              </div>
            </div>
          </div>

          <!-- FAQ Item 5 -->
          <div class="bg-[#fcfff6] border border-gray-200 rounded-[20px]">
            <button
              @click="toggleFaq(5)"
              class="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
            >
              <div class="flex items-center space-x-3">
                <div
                  class="w-6 h-6 bg-green rounded-full flex items-center justify-center text-black text-sm font-medium"
                >
                  5
                </div>
                <span class="text-gray-900 font-medium"
                  >Who is greenlight music pub?</span
                >
              </div>
              <svg
                :class="{ 'rotate-180': openFaq === 5 }"
                class="w-5 h-5 text-gray-500 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div v-show="openFaq === 5" class="px-4 pb-4">
              <div class="pl-9 text-gray-600 text-sm leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged. It was
                popularised in the 1960s with the release of Letraset sheets
                containing Lorem Ipsum passages, and more recently with desktop
                publishing software like Aldus PageMaker including versions of
                Lorem Ipsum.
              </div>
            </div>
          </div>

          <!-- FAQ Item 6 -->
          <div class="bg-[#fcfff6] border border-gray-200 rounded-[20px]">
            <button
              @click="toggleFaq(6)"
              class="w-full flex items-center justify-between p-4 text-left transition-colors"
            >
              <div class="flex items-center space-x-3">
                <div
                  class="w-6 h-6 bg-green rounded-full flex items-center justify-center text-black text-sm font-medium"
                >
                  6
                </div>
                <span class="text-gray-900 font-medium"
                  >Who is greenlight music pub?</span
                >
              </div>
              <svg
                :class="{ 'rotate-180': openFaq === 6 }"
                class="w-5 h-5 text-gray-500 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div v-show="openFaq === 6" class="px-4 pb-4">
              <div class="pl-9 text-gray-600 text-sm leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book. It has
                survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged. It was
                popularised in the 1960s with the release of Letraset sheets
                containing Lorem Ipsum passages, and more recently with desktop
                publishing software like Aldus PageMaker including versions of
                Lorem Ipsum.
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact Support Section -->
      <div
        class="rounded-[30px] p-8 text-white md:col-span-2 relative"
        :style="{
          backgroundImage: `url(${require('../assets/images/contact-support.svg')})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }"
      >
        <!-- Contact Heading -->
        <h2 class="text-2xl font-medium mb-8">Contact Support</h2>

        <div class="space-y-6 text-[15px]">
          <!-- Phone Number -->
          <div>
            <h3 class="text-sm font-semibold mb-2">Phone Number</h3>
            <p class=" text-lg">+234(0) 808 489 9930,</p>
            <p class="text-lg">+234(0) 808 489 9930</p>
          </div>

          <hr class="border-gray-500 border-1"/>

          <!-- Email Address -->
          <div>
            <h3 class="text-sm font-semibold mb-2">Email Address</h3>
            <p class="text-lg">info@greenlightmusicpub.com</p>
          </div>

          <hr class="border-gray-500 border-1"/>

          <!-- Office Address -->
          <div>
            <h3 class="text-sm font-semibold mb-2">Office adress</h3>
            <p class="text-lg">Chevron building, Lagos<br />Nigeria</p>
          </div>
        </div>

        <!-- Chat Card -->
        <div class="absolute bottom-0 left-0 right-0">
          <div class="bg-white rounded-t-[30px] px-6 py-6 shadow-md">
            <div class="flex items-center justify-center gap-10 mb-4">
              <div class="flex items-center space-x-1">
                <span class="text-black text-xl">Chat with</span>
                <span class="text-green italic font-semibold text-xl"
                  >Support</span
                >
              </div>
              <span
                class="text-xl text-black bg-[#EEF9DD] px-3 py-1 rounded-full font-medium"
              >
                24/7 support
              </span>
            </div>

            <!-- Input and Button -->
            <div
              class="flex items-center bg-white rounded-xl border border-gray-300 overflow-hidden shadow-sm px-4 py-4"
            >
              <input
                v-model="chatMessage"
                type="text"
                placeholder="Chat with greenlight music pub"
                class="flex-1 text-base text-black placeholder-gray-500 focus:outline-none"
              />
              <img src="../assets/images/chat-send.svg" alt="">
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from "vue";

export default {
  name: "FAQContactSupport",
  setup() {
    const openFaq = ref(1); // First FAQ is open by default
    const chatMessage = ref("");

    const toggleFaq = (index) => {
      openFaq.value = openFaq.value === index ? null : index;
    };

    return {
      openFaq,
      chatMessage,
      toggleFaq,
    };
  },
};
</script>
