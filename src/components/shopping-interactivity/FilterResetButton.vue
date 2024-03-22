<template>
  <button
      @click="navigate"
      type="reset"
      class="inline-flex w-full items-center justify-center rounded border border-primary bg-primary px-6 py-2.5
  text-center text-sm font-medium text-white shadow-sm transition-all hover:border-primary-700 hover:bg-primary
  focus:ring focus:ring-primary/50"
  >
    Reset
  </button>
</template>

<script lang="ts" setup>
import {useBrowserLocation} from '@vueuse/core';
import router from "@/router";

const location = useBrowserLocation();
const pathname = location.value.pathname

const navigate = () => {
  router.push(`${pathname}`)
}
</script>
