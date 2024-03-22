<template>
  <div :style="{ backgroundImage: `url(${discountOtherImg})` }"
       class="relative h-full overflow-hidden rounded-lg bg-cover">
    <div class="absolute inset-0 bg-black/10"/>
    <div class="relative p-8 md:p-12">
      <h4 class="mb-6 text-5xl font-semibold text-yellow-500">{{ discount }}</h4>
      <p class="mb-6 text-lg text-default-500">on your first order</p>
      <router-link
          class="inline-flex items-center justify-center gap-2 rounded-full border border-primary bg-primary px-4 py-2 text-center text-sm font-medium text-white shadow-sm transition-all duration-200 hover:border-primary-700 hover:bg-primary-500 md:mb-10"
          :to="link"
      >
        Shop Now
        <MoveRightIcon :size="16"/>
      </router-link>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {MoveRightIcon} from "lucide-vue-next";
import {discountOtherImg} from "@/helpers/images";

defineProps({
  discount: {
    type: String,
    required: true
  },
  link: {
    type: String,
    required: true
  }
})
</script>
