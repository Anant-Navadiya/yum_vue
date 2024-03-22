<template>
  <div
      class="bg-white dark:bg-default-50 rounded-xl border border-default-200 hover:shadow-lg transition-all duration-300">
    <div class="p-6">
      <div class="flex flex-col justify-center items-center text-center gap-4">
        <div class="shrink">
          <div
              class="inline-flex items-center justify-center h-12 w-12 bg-primary-100 text-primary-600 rounded-md">
            <component v-if="feature?.icon" :is="feature.icon" class="h-5 w-5" :strokeWidth="2"></component>
          </div>
        </div>
        <div class="grow">
          <h4 class="text-lg font-semibold text-default-950 mb-2">{{ feature.title }}</h4>
          <p class="text-sm font-medium text-default-600">{{ feature.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type {PropType} from "vue";
import type {FeatureType} from "@/types/landing";



defineProps({
  feature: {
    type: Object as PropType<FeatureType>,
    required: true
  },
})
</script>
