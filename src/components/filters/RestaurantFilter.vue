<template>
  <div class="mb-4 flex flex-col gap-y-4">

    <div v-for="(restaurant,idx) in restaurantData" :key="idx" class="flex items-center">
      <input
          :id="restaurant.name + restaurant.id"
          :defaultChecked="restaurants.includes(restaurant.id)"
          @change="useFilter.updateRestaurant(restaurant.id)"
          type="checkbox"
          class="form-checkbox h-5 w-5 cursor-pointer rounded border-default-400 bg-transparent text-primary focus:ring-transparent"
      />
      <label :htmlFor="restaurant.name + restaurant.id"
             class="inline-flex select-none items-center ps-3 text-sm text-default-600">
        {{ restaurant.name }}
      </label>
    </div>

  </div>
</template>

<script setup lang="ts">
import {restaurantData} from "@/helpers/other";
import {useFilterContext} from "@/stores/filter-context";

const useFilter = useFilterContext()

const restaurants = useFilter.state.restaurants
</script>