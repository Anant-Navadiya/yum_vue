<template>
  <div class="relative my-10">
    <div class="md:flex hidden mx-20 -mb-6">
      <div class="flex w-full h-1.5 bg-default-200 rounded-full overflow-hidden">
        <div class="w-1/2 flex flex-col justify-center overflow-hidden bg-primary rounded-full"></div>
      </div>
    </div>

    <div class="absolute inset-y-0 start-1/2 -translate-x-1/2 md:hidden flex">
      <div
          class="absolute inset-y-0 start-1/2 -translate-x-1/2 flex h-full w-1.5 bg-default-200 rounded-full overflow-hidden">
        <div
            class="absolute top-0 bottom-1/2 start-1/2 -translate-x-1/2 w-1.5 flex flex-col justify-center overflow-hidden bg-primary rounded-full"></div>
      </div>
    </div>

    <div class="flex md:flex-row flex-col justify-between items-center gap-8 relative z-10 mx-10">
      <div class="flex flex-col justify-center items-center">
        <div class="bg-primary rounded-full text-white w-10 h-10 flex justify-center items-center">
          <CheckIcon :size="16" ></CheckIcon>
        </div>
        <h4 class="text-sm text-default-800 mt-3 p-2 md:bg-transparent bg-default-100 md:shadow-none shadow rounded-lg">
          Order received</h4>
      </div>

      <div class="flex flex-col justify-center items-center">
        <div class="bg-primary rounded-full w-10 h-10 flex justify-center items-center">
          <span class="text-sm font-medium text-white">02</span>
        </div>
        <h4 class="text-sm text-default-800 mt-3 p-2 md:bg-transparent bg-default-100 md:shadow-none shadow rounded-lg">
          Processing</h4>
      </div>

      <div class="flex flex-col justify-center items-center">
        <div
            class="backdrop-blur-sm border border-dashed border-primary rounded-full w-10 h-10 flex justify-center items-center">
          <span class="text-sm font-medium text-primary">03</span>
        </div>
        <h4 class="text-sm text-default-800 mt-3 p-2 md:bg-transparent bg-default-100 md:shadow-none shadow rounded-lg">
          On the way</h4>
      </div>

      <div class="flex flex-col justify-center items-center">
        <div
            class="backdrop-blur-sm border border-dashed border-primary rounded-full w-10 h-10 flex justify-center items-center">
          <span class="text-sm font-medium text-primary">04</span>
        </div>
        <h4 class="text-sm text-default-800 mt-3 p-2 md:bg-transparent bg-default-100 md:shadow-none shadow rounded-lg">
          Delivered</h4>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { CheckIcon } from 'lucide-vue-next';


</script>
