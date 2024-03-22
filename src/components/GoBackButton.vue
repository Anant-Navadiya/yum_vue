<template>
  <button
      @click="navigateBack"
      class="w-1/2 rounded-lg bg-primary px-6 py-3 text-base font-medium capitalize text-white transition-all hover:bg-primary-500 lg:w-2/6"
  >
    Go Back
  </button>
</template>

<script setup lang="ts">
import router from "@/router";

const navigateBack = () => {
  return router.back()
}
</script>
