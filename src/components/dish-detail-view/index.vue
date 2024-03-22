<template>
  <div>
    <div class="mb-1 flex flex-wrap items-end justify-between font-medium text-default-800">
      <h4 class="text-4xl">{{ name }}</h4>
      <h3 class="text-3xl">
        {{ currentCurrency }} {{ discountedPrice }}&nbsp;
        <span v-if="sale" class="ms-1 text-base text-gray-400 line-through">
              {{ currentCurrency }} {{ price }}
        </span>
      </h3>
    </div>

    <h5 v-if="restaurant" class="mb-2 text-lg font-medium text-default-600">
      <span class="text-base font-normal text-default-500">by </span>
      {{ restaurant.name }}
    </h5>

    <div class="mb-3 flex items-center gap-3">
      <div class="flex gap-1.5">

        <StarIcon :size="18" v-for="(star,idx) in Array.from(new Array(Math.floor(review.stars ?? 0)))"
                  :key="idx" class="fill-yellow-400 text-yellow-400"/>

        <StarIcon :size="18"
            v-for="(star,idx) in Array.from(new Array(5 - Math.ceil(review.stars ?? 0)))"
            :key="idx" class="text-default-400"/>

      </div>
      <div class="h-4 w-px bg-default-400"/>
      <h5 class="text-sm text-default-500">{{ review.count }} Reviews</h5>
    </div>
    <p class="mb-4 text-sm text-default-500">
      Mexican burritos are usually made with a wheat tortilla and contain grilled meat, cheese toppings, and fresh
      vegetables which are sources of
      vitamins, proteins, fibers, minerals, and antioxidants. This makes burritos a balanced meal that can be enjoyed in
      moderation as part of a
      healthy meal plan.
    </p>
    <div class="mb-5 flex gap-2">
      <div class="flex items-center gap-2.5 rounded-full border border-default-200 px-3 py-1.5">

        <img v-if="type === 'veg'" src="@/assets/images/icons/veg.svg" :height="16" :width="16">
        <img v-else src="@/assets/images/icons/non-veg.svg" :height="16" :width="16">

        <span class="text-xs">{{ kebabToTitleCase(type) }}</span>
      </div>


      <div v-for="(tag, idx) in tags" :key="idx"
           class="flex items-center rounded-full border border-default-200 px-3 py-1.5">
        <span class="text-xs">{{ tag }}</span>
      </div>

    </div>
    <div class="mb-8 flex items-center gap-3">
      <h4 class="text-sm text-default-700">Size :</h4>

      <div v-for="(size,idx) in ['S', 'M', 'L']" :key="idx">
        <input type="radio" name="size-options" :id="size + idx" :value="selectedSize" class="peer hidden"
               v-model="selectedSize"/>
        <label
            :htmlFor="size + idx"
            class="flex h-9 w-9 cursor-pointer select-none items-center justify-center rounded-full bg-default-200 text-center text-sm peer-checked:bg-primary peer-checked:text-white"
        >
          {{ size }}
        </label>
      </div>
    </div>

    <OrderInteraction v-if="showButtons" :dish="props.dish"/>

    <div class="mb-6">
      <h4 class="mb-4 text-lg font-medium text-default-700">
        Nutrition Facts <span class="text-sm text-default-400">(per serving)</span>
      </h4>
      <div class="rounded-lg border border-default-200 p-3">
        <div class="grid grid-cols-4 justify-center">

          <div v-for="(nutrition, idx) in dishNutritionFacts" :key="idx" class="text-center">
            <h4 class="mb-1 text-base font-medium text-default-700">{{ nutrition.qty }}</h4>
            <h4 class="text-base text-default-700">{{ nutrition.name }}</h4>
          </div>

        </div>
      </div>
    </div>
    <div class="flex items-center">
      <EyeIcon :size="20" class="me-2 text-primary"/>
      <h5 class="text-sm text-default-600">
        <span class="font-semibold text-primary">152</span>&nbsp; People are viewing this right now
      </h5>
    </div>
  </div>
</template>

<script lang="ts" setup>
import OrderInteraction from "@/components/dish-detail-view/OrderInteraction.vue";

import {EyeIcon, StarIcon} from "lucide-vue-next";

import {onMounted, ref} from "vue";
import type {PropType} from "vue";
import {useRoute} from "vue-router";

import type {DishType, RestaurantType} from "@/types/food";
import {kebabToTitleCase} from "@/utils/change-casing";

import {getRestaurantById} from "@/helpers/data";
import {calculatedPrice} from "@/helpers/product";
import {currentCurrency} from "@/helpers";

const props = defineProps({
  dish: {
    type: Object as PropType<DishType>,
    required: true
  },
  showButtons: {
    type: Boolean
  }
})

const route = useRoute()
const id = route.params.id.toString()

const dishNutritionFacts = [
  {
    name: 'Calories',
    qty: '564',
  },
  {
    name: 'Fat',
    qty: '306mg',
  },
  {
    name: 'Carbs',
    qty: '2gm',
  },
  {
    name: 'Protein',
    qty: '6.5gm',
  },
]

const selectedSize = 'M'

const restaurant = ref<RestaurantType | null>(null)

const {name, price, restaurantId, review, tags, type, sale} = props.dish

const discountedPrice = calculatedPrice(props.dish)

onMounted(() => {
  (async () => {
    const foundRestaurant = await getRestaurantById(Number.parseInt(id))
    if (foundRestaurant) restaurant.value = foundRestaurant
  })()
})
</script>
