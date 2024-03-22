<template>
  <div class="bg-default-500/5 p-4 rounded-lg">
    <div class="flex items-center justify-between gap-6 mb-4">
      <div class="h-6 w-6">
        <img height="16px" width="16px" v-if="dish.type === 'veg'" src="@/assets/images/icons/veg.svg">
        <img height="16px" width="16px" v-else src="@/assets/images/icons/non-veg.svg">
      </div>
      <a href="javascript:void(0)"
         class="inline-flex items-center justify-center group gap-2 border border-primary text-primary text-sm font-medium rounded-full py-1.5 px-3 transition-all duration-300 hover:bg-primary hover:text-white">
        <Pencil class="h-4 w-4 text-primary fill-primary group-hover:text-white group-hover:fill-white"/>
        Edit</a>
    </div>
    <div class="flex items-center justify-between gap-6">
      <h5 class="text-lg text-default-900 font-semibold">{{ dish.name }}</h5>
      <p class="text-base text-default-500 font-medium">${{ dish.price }}</p>
    </div>
  </div>
</template>

<script lang="ts" setup>

import {Pencil} from "lucide-vue-next";
import type {PropType} from "vue";
import type {DishType} from "@/types/food";

defineProps({
  dish: {
    type: Object as PropType<DishType>,
    required: true
  }
})

</script>

