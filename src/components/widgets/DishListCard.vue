<template>
  <div
      class="rounded-lg border border-default-200 p-4 transition-all duration-300 hover:border-primary dark:hover:shadow-[0px_0px_16px_0px_rgba(245,130,32,0.50)]">
    <div class="relative flex flex-col justify-center gap-4 md:flex-row md:items-center">
      <div class="shrink-0">
        <div class="h-full w-full">
          <img :src="images[0]" alt="" :width="273" :height="212" class="h-full w-full"/>
        </div>
      </div>
      <div class="flex flex-grow items-center gap-4">
        <div class="grow">
          <div>
            <div class="mb-4 flex items-center justify-between">
              <router-link :to="`/dishes/${id}`"
                           class="line-clamp-1 text-2xl font-semibold text-default-800 after:absolute after:inset-0">
                {{ name }}
              </router-link>

              <AddToFavouriteButton :dish="dish"/>
            </div>
            <p class="mb-6 line-clamp-2 max-w-2xl text-base text-default-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad
              minim veniam
            </p>
            <div class="mb-6 flex flex-wrap items-center gap-4 md:flex-nowrap">
              <AddToCartButton :dish="dish" class="w-fit"/>

              <DishQuantityToggler :dish="dish" size="medium"/>
            </div>
            <div class="flex items-center gap-4">
              <h4 class="text-lg font-semibold text-primary sm:text-2xl">
                {{ currentCurrency }}
                {{ discountedPrice }}{{ ' ' }}

                <span v-if="sale" class="align-baseline text-xl font-medium text-default-400 line-through">
                      {{ currentCurrency }}
                      {{ price }}
                </span>

              </h4>
              <div class="flex items-center gap-2">
                <div class="flex gap-1.5">

                  <StarIcon v-for="(_star,idx) in Array.from(new Array(Math.floor(review.stars)))" :key="idx" :size="16"
                            class="text-yellow-400 fill-yellow-400"/>

                  <template  v-if="review.stars < 5">
                    <StarIcon v-for="(_star,idx) in Array.from(new Array(5 - Math.ceil(review.stars)))" :key="idx"
                              :size="16" class="text-default-400"/>
                  </template>

                </div>
                <h6 class="mt-1 text-xs text-default-500">({{ review.count }})</h6>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import AddToCartButton from "@/components/shopping-interactivity/AddToCartButton.vue";
import DishQuantityToggler from "@/components/shopping-interactivity/DishQuantityToggler.vue";
import AddToFavouriteButton from "@/components/shopping-interactivity/DishWishlistToggler.vue"

import type {PropType} from "vue";
import type {DishType} from "@/types/food";

import {calculatedPrice} from "@/helpers/product";
import {currentCurrency} from "@/helpers";

import {StarIcon} from "lucide-vue-next";

const props = defineProps({
  dish: {
    type: Object as PropType<DishType>,
    required: true
  }
})
const {images, name, id, price, sale, review} = props.dish

const discountedPrice = calculatedPrice(props.dish)

</script>

