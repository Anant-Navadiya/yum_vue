<template>
  <div class="border rounded-lg p-6 overflow-hidden border-default-200">
    <div class="flex items-center gap-4">
      <div class="inline-flex items-center justify-center rounded-full h-16 w-16" :class="`bg-${stat.iconColor}/20 text-${stat.iconColor}`">
        <component :is="stat.icon" class="h-8 w-8"/>
      </div>
      <div class="">
        <p class="text-base text-default-500 font-medium mb-1">{{ stat.title }}</p>
        <h4 class="text-2xl text-default-950 font-semibold mb-2">{{ stat.prefix }} {{ stat.number }} {{ stat.postfix }}</h4>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type {OrderStatType} from "@/types/order";
import type {PropType} from "vue";

defineProps({
  stat: {
    type: Object as PropType<OrderStatType>,
    required: true
  }
})
</script>

