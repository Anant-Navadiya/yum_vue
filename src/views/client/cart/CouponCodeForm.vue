<template>
  <div class="rounded-lg border border-default-200">
    <div class="border-b border-default-200 px-6 py-5">
      <h4 class="text-lg font-semibold text-default-800">Coupon Code</h4>
    </div>
    <div class="p-6">
      <form>
        <input id="LoggingEmailAddress" class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200" type="text" placeholder="Enter Coupon Code">
        <div class="mt-4 flex justify-end">
          <button
              type="submit"
              class="inline-flex items-center justify-center rounded-lg border border-primary bg-primary px-6 py-3 text-center text-sm font-medium text-white shadow-sm transition-all duration-500 hover:bg-primary-500"
          >
            Apply Coupon
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script lang="ts" setup>

</script>
