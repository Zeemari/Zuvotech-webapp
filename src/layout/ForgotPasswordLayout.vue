<template>
    <main class="md:px-10 max-w-screen-2xl mx-auto">
      <div class="flex flex-col h-screen bg-white">
        <!-- Header -->
        <header class="flex justify-between items-center p-4">
          <img src="../assets/images/glmp-logo.svg" alt="Logo" class="w-8 h-8" />
          <div class="flex items-center gap-4">
            <router-link to="/forgot-password" class="text-gray-500 text-base"
              >Forgot password?</router-link
            >
            <router-link
              to="/auth/sign-up"
              class="px-4 py-2 bg-black text-white rounded-full content-style tracking-wide text-xl"
            >
              Sign Up
          </router-link>
            <router-link to="/" class="text-black text-xl font-semibold"
              ><i class="fa-solid fa-angle-left"></i></router-link
            >
            <router-link to="/" class="text-black text-xl font-semibold"
              >Back</router-link
            >
          </div>
        </header>
  
        <!-- Main Content -->
        <div class="flex flex-1 items-stretch justify-center px-6 gap-4">
          <!-- Left Image Section -->
          <div class="hidden md:flex w-1/3">
            <img
              src="../assets/images/left-image.svg"
              alt="Safeguard"
              class="w-full h-full object-cover rounded-[30px] py-8"
            />
          </div>
  
          <!-- SignIn Section -->
          <div class="w-full md:w-1/3 flex items-center justify-center py-20">
            <ForgotPassword />
          </div>
  
          <!-- Right Image Section -->
          <div class="hidden md:flex w-1/3">
            <img
              src="../assets/images/right-image.svg"
              alt="Secure"
              class="w-full h-full object-cover rounded-[30px] py-8"
            />
          </div>
        </div>
  
        <!-- Footer -->
        <footer
          class="flex justify-between items-center p-4 text-sm text-gray-600"
        >
          <span>© 2025. Green Light Publishing</span>
          <div class="flex gap-4">
            <a href="#" class="hover:underline">Privacy Policy</a>
            <a href="#" class="hover:underline">Terms and Conditions</a>
            <a href="#" class="hover:underline">Support</a>
          </div>
          <div class="flex gap-2">
            <a href="#"
              ><img
                src="../assets/images/instagram.svg"
                alt="Instagram"
                class="h-5"
            /></a>
            <a href="#"
              ><img
                src="../assets/images/instagram-footer.svg"
                alt="Instagram"
                class="h-7"
            /></a>
            <a href="#"
              ><img src="../assets/images/x-footer.svg" alt="Twitter" class="h-7"
            /></a>
            <a href="#"
              ><img
                src="../assets/images/tiktok-footer.svg"
                alt="Tiktok"
                class="h-7"
            /></a>
            <a href="#"
              ><img
                src="../assets/images/facebook-footer.svg"
                alt="Facebook"
                class="h-7"
            /></a>
          </div>
        </footer>
      </div>
    </main>
  </template>
  
  <script>
  import ForgotPassword from '@/auth/ForgotPassword.vue';

  export default {
    components: {
      ForgotPassword,
    },
  };
  </script>
  
  <style scoped>
  .content-style {
    font-family: Bebas-neue;
  }
  </style>
  