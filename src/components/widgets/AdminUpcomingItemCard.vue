<template>
  <div class="bg-default-500/5 p-4 rounded-lg">
    <div class="flex flex-col sm:flex-row justify-center gap-6">
      <div class="shrink">
        <div class="h-28 w-28 bg-white rounded-lg overflow-hidden dark:bg-default-100">
          <img :src="menuItem.image" class="max-w-full h-full" alt="" />
        </div>
      </div>
      <div class="grow">
        <h4 class="text-lg text-default-950 font-medium mb-2">{{ menuItem.title }}</h4>
        <p class="text-sm text-default-600">{{ menuItem.description }}</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type {PropType} from "vue";
import type {UpcomingMenuItemType} from "@/types/food";

defineProps({
  menuItem: {
    type: Object as PropType<UpcomingMenuItemType>,
    required: true
  }
})
</script>
