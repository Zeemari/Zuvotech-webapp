<template>
  <!-- Collapsible Header on Mobile -->
  <transition name="slide-fade">
    <header
      v-if="headerOpen"
      class="bg-white shadow-md p-4 md:hidden flex flex-col gap-3"
    >
      <!-- Welcome Text -->
      <h1 class="text-sm font-medium text-center">
        Welcome to <span class="font-bold">Green Light Music Publishing</span>
      </h1>

      <!-- Profile Info Row -->
      <div class="flex justify-between items-center text-sm">
        <!-- Profile Card -->
        <div
          class="flex items-center bg-[#EEF9DD] rounded-full px-3 py-1 space-x-2"
        >
          <span class="font-semibold truncate max-w-[60px]">{{
            user.name
          }}</span>
          <div class="w-px h-4 bg-black opacity-20"></div>
          <span class="text-xs">ID. 199940438</span>
          <img
            src="../assets/images/add-catalogue.svg"
            alt="Profile"
            class="w-8 h-8 rounded-full object-cover"
          />
        </div>

        <!-- Notification Bell -->
        <div class="relative ml-4">
          <span
            class="absolute -top-2 w-5 h-5 flex items-center justify-center -right-2 bg-black text-white text-[10px] px-[6px] py-[1px] rounded-full"
          >
            99
          </span>
          <img
            src="../assets/images/notification-vector.svg"
            alt="Notifications"
            class="h-6"
          />
        </div>
      </div>
    </header>
  </transition>

  <!-- Full Header for Desktop -->
  <header
    class="hidden md:flex items-center justify-between px-6 py-2 bg-white"
  >
    <!-- Left Side -->
    <h1 class="text-base tracking-wide">
      Welcome to <span class="font-bold">Green Light Music Publishing</span>
    </h1>

    <!-- Right Side -->
    <div class="flex items-center gap-6">
      <!-- Profile Card -->
      <div
        class="flex items-center bg-[#EEF9DD] rounded-full px-4 py-1 space-x-3"
      >
        <span class="font-semibold truncate max-w-[100px]">{{
          user.name
        }}</span>
        <div class="w-px h-4 bg-black opacity-50"></div>
        <span class="text-xs">{{ user.role }}</span>
        <img
          src="../assets/images/id-image.svg"
          alt="Profile"
          class="w-8 h-8 rounded-full object-cover"
        />
      </div>

      <!-- Notification Bell -->
      <div class="relative">
        <span
          class="absolute -top-2 w-5 h-5 flex items-center justify-center -right-2 bg-black text-white text-[10px] px-[6px] py-[1px] rounded-full"
        >
          99
        </span>
        <img
          src="../assets/images/notification-vector.svg"
          alt="Notifications"
          class="h-6"
        />
      </div>
    </div>
  </header>
</template>

<script>
export default {
  props: {
    headerOpen: {
      type: Boolean,
      required: true,
    },
  },
  data() {
    return {
      user: JSON.parse(localStorage.getItem("user")),
    };
  },
};
</script>

<style scoped></style>
