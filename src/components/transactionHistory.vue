<template>
  <main class="bg-white">
    <div class="flex items-center justify-between mb-6">
      <div class="flex items-center gap-2">
        <div
          class="w-8 h-8 bg-green rounded-full flex items-center justify-center"
        >
          <svg
            class="w-5 h-5 text-black"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0h4"
            ></path>
          </svg>
        </div>
        <h1 class="text-lg font-semibold">Transactions history</h1>
      </div>
      <div class="flex items-center space-x-2">
        <div class="relative w-full sm:max-w-md">
          <input
            type="text"
            placeholder="Search transaction"
            class="rounded-full text-base w-full pl-4 pr-10 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green"
          />
          <button
            class="absolute right-1 top-1 bottom-1 bg-green text-black rounded-full px-4 py-1 font-medium text-sm"
          >
            Search
          </button>
        </div>
      </div>
    </div>

    <div class="bg-white shadow rounded-3xl overflow-hidden border">
      <table class="w-full text-left">
        <thead class="">
          <tr class="text-sm text-gray-600">
            <th class="px-4 py-3">&nbsp;</th>
            <th class="px-4 py-3">Transaction Id.</th>
            <th class="px-4 py-3">Method of payment</th>
            <th class="px-4 py-3">Name on Payment</th>
            <th class="px-4 py-3">Amount</th>
            <th class="px-4 py-3">Status</th>
            <th class="px-4 py-3">Date</th>
          </tr>
        </thead>
        <tbody class="text-sm">
          <tr
            v-for="(transaction, index) in transactions"
            :key="index"
            class="border-b"
          >
            <td class="px-4 py-4">
              <div
                class="w-6 h-6 bg-green text-black text-xs rounded-full flex items-center justify-center"
              >
                {{ index + 1 }}
              </div>
            </td>
            <td class="px-4 py-4">{{ transaction.id }}</td>
            <td class="px-4 py-4 font-bold">{{ transaction.method }}</td>
            <td class="px-4 py-4">{{ transaction.name }}</td>
            <td class="px-4 py-4 font-bold">
              ₦{{
                Number(transaction.amount).toLocaleString("en-NG", {
                  minimumFractionDigits: 2,
                })
              }}
            </td>
            <td class="px-4 py-4">
              <div
                class="bg-[#eaf8d7] text-black rounded-full px-3 py-1 inline-flex items-center gap-2"
              >
                <span class="w-2 h-2 bg-green rounded-full"></span>
                Complete
              </div>
            </td>
            <td class="px-4 py-4 text-gray-500">{{ transaction.date }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>

<script>
export default {
  data() {
    return {
      transactions: [
        {
          id: "13339555093ba",
          method: "Bank Transfer",
          name: "John Doe",
          amount: 2000000.02,
          date: "01.06.2024 | 08:85",
        },
        {
          id: "13339555093ba",
          method: "Paypal",
          name: "John Doe",
          amount: 2000000.02,
          date: "01.06.2024 | 08:85",
        },
        {
          id: "13339555093ba",
          method: "Bank Transfer",
          name: "John Doe",
          amount: 2000000.02,
          date: "01.06.2024 | 08:85",
        },
        {
          id: "13339555093ba",
          method: "Bank Transfer",
          name: "John Doe",
          amount: 2000000.02,
          date: "01.06.2024 | 08:85",
        },
      ],
    };
  },
};
</script>

<style scoped>
input:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(132, 204, 22, 0.4);
}
</style>
