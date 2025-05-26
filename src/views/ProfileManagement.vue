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
            <router-link to="/catalogue" class="text-black text-xl font-semibold"
              ><i class="fa-solid fa-angle-left"></i
            ></router-link>
            <router-link to="/settings" class="text-black text-xl font-semibold"
              >Back</router-link
            >
          </div>
        </div>
    
        <!-- Profile section -->
        <div class="flex md:flex-row flex-col items-center gap-8">
          <!-- Profile Image -->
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
    
          <!-- First Row Inputs -->
          <div class="md:w-7/12 w-full">
            <div class="space-y-6 w-full">
              <div class="grid grid-cols-1 gap-6">
                <div class="space-y-1">
                  <label class="text-sm font-medium">Full name</label>
                  <input
                    type="text"
                    placeholder="Select Composer"
                    class="w-full border border-gray-300 rounded-full px-4 py-4 text-sm"
                  />
                </div>
              </div>
    
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="space-y-1">
                  <label class="text-sm font-medium">Email address</label>
                  <input
                    type="email"
                    class="w-full border border-gray-300 rounded-full px-4 py-4 text-sm"
                  />
                </div>
                <div class="space-y-1">
                  <label class="text-sm font-medium">Phone number</label>
                  <input
                    type="tel"
                    class="w-full border border-gray-300 rounded-full px-4 py-4 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
    
        <!-- Second flexed row -->
        <div class="mt-10 space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="space-y-1">
              <label class="text-sm font-medium">Email address</label>
              <input
                type="email"
                class="w-full border border-gray-300 rounded-full px-4 py-4 text-sm"
              />
            </div>
    
            <div class="space-y-1">
              <label class="text-sm font-medium">Date of Birth</label>
              <div class="relative">
                <input
                  type="text"
                  value="20.06.1998"
                  class="w-full border border-gray-300 rounded-full px-4 py-4 text-sm pr-10"
                />
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-black"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M8 7V3M16 7V3M3 11h18M5 21h14a2 2 0 002-2V7H3v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
            </div>
    
            <div class="space-y-1">
              <label class="text-sm font-medium">Country</label>
              <select
                class="w-full border border-gray-300 rounded-full px-4 py-4 text-sm"
              >
                <option>Nigeria</option>
              </select>
            </div>
          </div>
    
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="space-y-1">
              <label class="text-sm font-medium">City</label>
              <select
                class="w-full border border-gray-300 rounded-full px-4 py-4 text-sm"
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
              <div class="flex items-center gap-4">
                <!-- Input Field with fixed width -->
                <input
                  type="password"
                  value="*********************"
                  class="w-96 rounded-full px-4 py-4 text-base font-semibold border border-gray-300"
                />
    
                <!-- Button -->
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
              <p class="mt-8 text-white text-lg">Verify Your<br />Facial Biometric</p>
            </div>
            <img src="../assets/images/bio.svg" alt="">
          </div>
        </div>
    </div>
  </main>
</template>

<script>
export default {};
</script>

<style scoped>
/* Add any specific component-level styles here */
</style>
