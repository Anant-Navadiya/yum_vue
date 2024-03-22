<template>
  <div class="grid grid-cols-3 items-end px-4 py-4 sm:items-center">
    <div class="col-span-2 lg:col-span-1">
      <div class="flex flex-col sm:flex-row sm:items-center">
        <img :src="images[0]" :width="112" :height="112"
             class="me-2 h-28 w-28 place-self-end sm:place-self-start lg:me-4"
             alt="sushi"/>
        <div class="w-2/3 md:w-auto">
          <p class="mb-2 text-xs font-medium text-primary">{{ restaurant?.name ?? "" }}</p>
          <h4 class="mb-2 line-clamp-1 text-xl font-semibold text-default-800">{{ name }}</h4>
          <div class="flex items-center gap-2">
            <div class="flex items-center gap-1.5">
                <span class="inline-flex items-center gap-2 lg:hidden">
                  <span class="rounded-full bg-primary p-1">
                    <StarIcon :size="12" class="fill-white text-white"/>
                  </span>
                  <span class="from-inherit text-sm text-default-950">{{ review?.stars }}</span>
                </span>
              <div class="hidden gap-1.5 lg:flex">

                <StarIcon v-for="(star,idx) in Array.from(new Array(Math.floor(review.stars)))" :key="idx" :size="20"
                          class="fill-yellow-400 text-yellow-400"/>

                <template v-if="review.stars < 5">
                  <StarIcon v-for="(star,idx) in Array.from(new Array(5 - Math.ceil(review.stars)))" :key="idx"
                            :size="20" class="text-default-400"/>
                </template>

              </div>
            </div>
            <h6 class="mt-1 text-sm font-medium text-default-500">({{ review.count }})</h6>
          </div>
        </div>
      </div>
    </div>
    <div class="self-center">
      <div class="flex flex-col items-end lg:text-end">
        <h4 class="inline-block text-2xl font-medium text-default-500">
          {{ currentCurrency }}
          {{ discountedPrice }}
        </h4>
        <h4 class="inline-block text-base font-medium text-default-500 line-through">
          {{ currentCurrency }}
          {{ price }}
        </h4>
      </div>
    </div>
    <div class="col-span-3 mt-4 lg:col-span-1 lg:mt-0">
      <div class="flex justify-center gap-5 lg:flex-col lg:items-end">
        <DishWishlistToggler :dish="dish"/>
        <AddToCartButton :dish="dish"/>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

import {onMounted, type PropType, ref} from "vue";
import {getRestaurantById} from "@/helpers/data";
import {calculatedPrice} from "@/helpers/product";
import type {DishType, RestaurantType} from "@/types/food";
import AddToCartButton from "@/components/shopping-interactivity/AddToCartButton.vue";
import DishWishlistToggler from "@/components/shopping-interactivity/DishWishlistToggler.vue";
import {currentCurrency} from "@/helpers";

import {StarIcon} from "lucide-vue-next"

const props = defineProps({
  dish: {
    type: Object as PropType<DishType>,
    required: true
  }
})

const {images, name, price, review, restaurantId} = props.dish

const restaurant = ref<RestaurantType>()

onMounted(() => {
  (async () => {
    const foundRestaurant = await getRestaurantById(restaurantId, {dummyDelay: false})
    if (foundRestaurant) restaurant.value = foundRestaurant
  })()
})

const discountedPrice = calculatedPrice(props.dish)
</script>
