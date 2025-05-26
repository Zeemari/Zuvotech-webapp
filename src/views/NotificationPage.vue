<template>
    <main class="p-6 bg-white min-h-screen">
      <!-- Header with icon and title -->
      <div class="flex items-center justify-between mb-8">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-green rounded-full flex items-center justify-center">
            <img src="@/assets/images/notification-vector.svg" alt="Notification" class="w-5 h-5" />
          </div>
          <h1 class="text-lg font-semibold">Notifications list</h1>
        </div>
  
        <!-- Search bar -->
        <!-- <div class="flex items-center bg-white border border-gray-300 rounded-full px-4 py-2 w-[400px]">
          <input
            type="text"
            placeholder="Search transaction by name, id, amount"
            class="flex-1 text-sm focus:outline-none"
          />
          <button class="ml-2 bg-green text-black px-4 py-1.5 text-sm font-medium rounded-full">Search</button>
        </div> -->
      </div>
  
      <!-- Notification items -->
      <div class="space-y-4">
        <div
          v-for="(item, index) in notifications"
          :key="index"
          class="flex items-center justify-between w-full border border-gray-200 rounded-2xl px-6 py-4"
        >
          <!-- Left side -->
          <div class="flex items-start gap-4">
            <!-- Circle number -->
            <div class="w-8 h-8 flex items-center justify-center bg-[#EEF9DD] text-green-700 font-semibold rounded-full">
              {{ index + 1 }}
            </div>
  
            <!-- Text content -->
            <div>
              <div class="flex items-center gap-4">
                <h2 class="font-semibold">{{ item.title }}</h2>
                <span class="text-xs bg-[#EEF9DD] text-gray-800 px-3 py-1 rounded-full">{{ item.date }}</span>
              </div>
              <p class="text-sm text-gray-500 mt-1">{{ item.description }}</p>
            </div>
          </div>
  
          <!-- Right side action -->
          <div class="flex flex-col items-end">
            <div class="h-full w-[1px] bg-green"></div>
            <button class="text-green-700 font-medium text-sm mt-1">{{ item.action }}</button>
          </div>
        </div>
      </div>
    </main>
  </template>
  
  <script>
  export default {
    data() {
      return {
        notifications: [
          {
            title: 'Subscription Renewal',
            date: '04.08.2025 | 09:50',
            description: "Renew your subscription today, so you don't lose access to your account",
            action: 'Renew now',
          },
          {
            title: 'Finish your profile now',
            date: '04.08.2025 | 09:50',
            description: 'Lorem ipsum is a text',
            action: 'Complete Profile',
          },
          {
            title: 'Subscription Renewal',
            date: '04.08.2025 | 09:50',
            description: "Renew your subscription today, so you don't lose access to your account",
            action: 'Renew now',
          },
          {
            title: 'Finish your profile now',
            date: '04.08.2025 | 09:50',
            description: 'Lorem ipsum is a text',
            action: 'Complete Profile',
          },
          {
            title: 'Finish your profile now',
            date: '04.08.2025 | 09:50',
            description: 'Lorem ipsum is a text',
            action: 'Complete Profile',
          },
        ],
      };
    },
  };
  </script>
  
  <style scoped>
  </style>
  