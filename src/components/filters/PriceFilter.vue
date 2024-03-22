<template>
  <div>
    <button
        class="hs-collapse-toggle open inline-flex w-full items-center justify-between gap-2 py-4 text-lg font-medium uppercase text-default-900 transition-all"
        data-hs-collapse="#price_range"
        id="hs-basic-collapse"
        type="button"
    >
      <p>
        Price Range <span class="text-sm font-normal text-default-700">{{
          `(${priceRange[0]} - ${priceRange[1]})`
        }}</span>
      </p>
      <ChevronDownIcon :size="18" class="transition-transform duration-300 hs-collapse-open:rotate-180"/>
    </button>
    <div class="hs-collapse open w-full overflow-hidden transition-[height] duration-300" id="price_range">
      <div class="relative mb-6 flex flex-col space-y-5">
        <div class="space-y-2 pt-4">
         <VueSlider v-model="value"  />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {reactive, ref} from "vue";
import VueSlider from 'vue-slider-component'

import {useFilterContext} from "@/stores/filter-context";
import {usePriceRange} from "@/helpers/hooks";

import {ChevronDownIcon} from "lucide-vue-next"

const useFilter = useFilterContext()

const minPrice = useFilter.state.minPrice
const maxPrice = useFilter.state.maxPrice

const prices = usePriceRange()


const priceRange = ref<number[]>([minPrice ?? prices?.minPrice ?? 0, maxPrice ?? prices?.maxPrice ?? 3000])


const value = [5]
// const value = [priceRange.value[0],priceRange.value[0]]
console.info(value)

const onPriceChange = (values: number[]) => {
  priceRange.value = [values[0], values[1]]
  if (priceRange.value[0] != values[0]) {
    useFilter.updateMinPrice(values[0])
  }
  if (priceRange.value[1] != values[1]) {
    useFilter.updateMaxPrice(values[1])
  }
}

</script>
