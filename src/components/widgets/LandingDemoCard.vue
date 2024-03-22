<template>
  <router-link :to="{name:preview.route,params:{id:preview.params?.id}}" target="_blank">
    <div
        class="relative group  rounded-lg text-center transition-all duration-500 shadow border border-default-100 bg-white hover:-translate-y-1 dark:bg-default-100">
      <div class="p-5">
        <div class="relative rounded-lg overflow-hidden ">
          <img alt="demo-img" class="w-full rounded-lg border border-default-100" :src="preview.image">
          <div
              class="absolute flex items-center justify-center h-full w-full bg-default-500/20 inset-0 opacity-0 transition-all duration-300 group-hover:opacity-100 cursor-pointer">
            <div
                class="py-1.5 ps-5 pe-2 inline-flex items-center justify-center font-semibold align-middle duration-500 text-base text-center bg-primary hover:bg-primary-600 text-white rounded-full">
              Live Preview
              <span
                  class="h-8 w-8 inline-flex items-center justify-center rounded-full bg-white border border-white text-primary ms-3">
                 <ExternalLinkIcon class="h-5 w-5" :strokeWidth="2"></ExternalLinkIcon>
              </span>
            </div>
          </div>
        </div>
        <h5 class="mt-5 text-xl font-semibold text-primary-900 text-center capitalize">{{ preview.name }}</h5>
      </div>
    </div>
  </router-link>
</template>

<script lang="ts" setup>
import {ExternalLinkIcon} from "lucide-vue-next";

import type {PropType} from "vue";
import type {LandingDemoType} from "@/types/landing";

defineProps({
  preview: {
    type: Object as PropType<LandingDemoType>,
    required: true
  }
})
</script>

