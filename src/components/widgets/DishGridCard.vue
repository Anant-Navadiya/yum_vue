<template>
  <div
      class="order-3 overflow-hidden rounded-lg border border-default-200 p-4 transition-all duration-300 hover:border-primary hover:shadow-xl">
    <div class="group relative divide-y divide-default-200 overflow-hidden rounded-lg">
      <div class="mx-auto mb-4">
        <img :width="339" :height="263" :src="dish.images[0]" alt=""
             class="h-full w-full transition-all group-hover:scale-105"/>
      </div>
      <div class="pt-2">
        <div class="mb-4 flex items-center justify-between">
          <router-link class="line-clamp-1 text-xl font-semibold text-default-800 after:absolute after:inset-0"
                       :to="`/dishes/${dish.id}`">
            {{ dish.name }}
          </router-link>

          <AddToFavouriteButton :dish="dish"/>
        </div>
        <span class="mb-4 inline-flex items-center gap-2">
            <span class="rounded-full bg-primary p-1">
              <StarIcon :size="12" class="fill-white text-white"/>
            </span>
            <span class="from-inherit text-sm text-default-950">{{ dish.review.stars }}</span>
          </span>
        <div class="mb-4 flex items-end justify-between">
          <h4 class="text-2xl font-semibold leading-9 text-default-900">
            {{ currentCurrency }}
            {{ discountedPrice }}
          </h4>

          <DishQuantityToggler :dish="dish"/>
        </div>

        <AddToCartButton :dish="dish" class='!w-full'/>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import AddToCartButton from "@/components/shopping-interactivity/AddToCartButton.vue";
import AddToFavouriteButton from "@/components/shopping-interactivity/DishWishlistToggler.vue"
import DishQuantityToggler from "@/components/shopping-interactivity/DishQuantityToggler.vue";

import type {PropType} from "vue";
import type {DishType} from "@/types/food";

import {calculatedPrice} from "@/helpers/product";
import {currentCurrency} from "@/helpers";

import {StarIcon} from "lucide-vue-next"

const props = defineProps({
  dish: {
    type: Object as PropType<DishType>,
    required: true
  }
})
const discountedPrice = calculatedPrice(props.dish)
</script>
