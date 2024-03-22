<template>
  <div
      class="hs-overlay fixed start-0 top-0 z-60 hidden h-full w-full max-w-xs -translate-x-full transform bg-white transition-all hs-overlay-open:translate-x-0 dark:bg-default-50 lg:static lg:start-auto lg:z-auto lg:block lg:w-1/4 lg:max-w-full lg:translate-x-0"
      id="filter_Offcanvas"
      tabIndex={-1}
  >
    <div class="flex items-center justify-between border-b border-default-200 px-4 py-3 lg:hidden">
      <h3 class="font-medium text-default-800">Filter Options</h3>
      <button
          class="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md text-sm text-default-500 hover:text-default-700"
          data-hs-overlay="#filter_Offcanvas"
          type="button"
      >
        <span class="sr-only">Close modal</span>
        <XIcon :size="20"/>
      </button>
    </div>
    <div class="h-[calc(100vh-128px)] overflow-y-auto lg:h-auto" data-simplebar>
      <div class="divide-y divide-default-200 p-6 lg:p-0">
        <div>
          <button
              class="hs-collapse-toggle open inline-flex w-full items-center justify-between gap-2 py-4 text-start text-lg font-medium uppercase text-default-900 transition-all"
              data-hs-collapse="#all_categories"
              id="hs-basic-collapse"
              type="button"
          >
            Category
            <ChevronDownIcon :size="18" class="transition-transform duration-300 hs-collapse-open:rotate-180"/>
          </button>
          <div class="hs-collapse open w-full overflow-hidden transition-[height] duration-300" id="all_categories">
            <CategoriesFilter/>
          </div>
        </div>

        <!-- <PriceFilter/> -->

        <div>
          <button
              class="hs-collapse-toggle open inline-flex w-full justify-between gap-2 py-4 text-start text-lg font-medium uppercase text-default-900 transition-all"
              data-hs-collapse="#cafe_restaurant"
              id="hs-basic-collapse"
              type="button"
          >
            Popular Café / Restaurant
            <ChevronDownIcon :size="18" class="transition-transform duration-300 hs-collapse-open:rotate-180"/>
          </button>
          <div class="hs-collapse open w-full overflow-hidden transition-[height] duration-300" id="cafe_restaurant">
            <RestaurantFilter/>
          </div>
        </div>

        <div>
          <button
              class="hs-collapse-toggle open inline-flex w-full justify-between gap-2 py-4 text-start text-lg font-medium uppercase text-default-900 transition-all"
              data-hs-collapse="#dish_ratings"
              id="hs-basic-collapse"
              type="button"
          >
            Popular Café / Restaurant
            <ChevronDownIcon :size="18" class="transition-transform duration-300 hs-collapse-open:rotate-180"/>
          </button>
          <div class="hs-collapse open mb-4 w-full space-y-4 overflow-hidden transition-[height] duration-300"
               id="dish_ratings">
            <RatingFilter/>
          </div>
        </div>
        <div>
          <button
              class="hs-collapse-toggle open inline-flex w-full justify-between gap-2 py-4 text-lg font-medium uppercase text-default-900 transition-all"
              data-hs-collapse="#popular_tags"
              id="hs-basic-collapse"
              type="button"
          >
            Popular tags
            <ChevronDownIcon :size="18" class="transition-transform duration-300 hs-collapse-open:rotate-180"/>
          </button>
          <div class="hs-collapse open w-full overflow-hidden transition-[height] duration-300" id="popular_tags">
            <div class="my-3 flex flex-wrap gap-2 gap-y-4">

              <div v-for="(tag,idx) in dishTags" :key="idx">
                <input type="checkbox" :name="tag + idx" :id="tag + idx" class="peer hidden"
                       :defaultChecked="idx == 2 || idx == 7"/>
                <label
                    :htmlFor="tag + idx"
                    class="cursor-pointer rounded-full border border-default-200 px-3 py-1 transition-all hover:border-primary-500/60 hover:bg-primary/10 hover:text-primary peer-checked:border-primary-500/60 peer-checked:bg-primary/10 peer-checked:text-primary"
                >
                  {{ tag }}
                </label>
              </div>

            </div>
          </div>
        </div>

        <PopularDishOfferCard/>
      </div>
    </div>
    <div class="block border-t border-default-200 px-4 py-4 lg:hidden">
      <FilterResetButton/>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {XIcon, ChevronDownIcon} from "lucide-vue-next"
import {dishTags} from "@/helpers/other";

import CategoriesFilter from "@/components/filters/CategoriesFilter.vue";
import PriceFilter from "@/components/filters/PriceFilter.vue";
import RestaurantFilter from "@/components/filters/RestaurantFilter.vue";
import RatingFilter from "@/components/filters/RatingFilter.vue";
import PopularDishOfferCard from "@/components/widgets/PopularDishOfferCard.vue";
import FilterResetButton from "@/components/shopping-interactivity/FilterResetButton.vue";
</script>
