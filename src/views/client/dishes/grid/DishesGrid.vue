<template>
  <DishGridCard v-for="(dish,idx) in dishes" :key="idx" :dish="dish"/>
</template>

<script lang="ts" setup>
import {useFilterContext} from "@/stores/filter-context";
import {getFilteredProducts} from "@/helpers/data";
import DishGridCard from "@/components/widgets/DishGridCard.vue";

const useFilter = useFilterContext()

const {categories, maxPrice, minPrice, rating, restaurants, search} = useFilter.state

const dishes = getFilteredProducts({categories, maxPrice, minPrice, rating, restaurants, search})
</script>
