<template>
  <div class="py-6">
    <div :style="{ 'background-image': 'url(' + offerBgOtherImg + ')' }"
         class="relative overflow-hidden rounded-lg bg-opacity-5 bg-cover bg-center">
      <div class="absolute inset-0 -z-10 bg-primary/10"/>
      <div class="p-12">
        <div class="mb-6 flex justify-center">
          <img :src="filterOfferDishOtherImg" alt="dish"/>
        </div>
        <div class="mb-10 text-center">
          <h3 class="mb-2 text-2xl font-medium text-default-900">
            Green Healthy Salad
          </h3>
          <p class="text-sm text-default-500">
            Tasty and Healthy Salad for you to eat along side your meal.
          </p>
        </div>
        <div class="mb-6 flex w-full items-center justify-center gap-2 font-medium text-default-950">
          Available at : {{ currentCurrency }} 59
        </div>
        <button
            class="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-white transition-all hover:bg-primary-500"
            type="button">
          Order Now
          <MoveRightIcon :size="20"></MoveRightIcon>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {filterOfferDishOtherImg, offerBgOtherImg} from '@/helpers/images'
import {currentCurrency} from '@/helpers/other';
import {MoveRightIcon} from 'lucide-vue-next'
</script>