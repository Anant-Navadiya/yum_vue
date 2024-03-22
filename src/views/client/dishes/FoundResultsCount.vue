<template>
  <h6 class="lg:flex hidden text-default-950 text-base">{{ dishes.length ?? 0 }}
    Results Found</h6>
</template>

<script lang="ts" setup>
import {useFilterContext} from "@/stores/filter-context";
import {getFilteredProducts} from "@/helpers/data";

const useFilter = useFilterContext()

const {categories, maxPrice, minPrice, rating, restaurants, search} = useFilter.state

const dishes = getFilteredProducts({categories, maxPrice, minPrice, rating, restaurants, search})
</script>
