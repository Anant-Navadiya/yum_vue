<template>
  <div v-for="(_star,idx) in Array.from(new Array(5))" :key="idx" class="flex items-center text-sm sm:text-base">
    <input
        class="h-5 w-5 rounded-full border-gray-300 text-primary"
        type="radio"
        name="ratingFilterGroup"
        :id="`${idx + 1}_star`"
        :defaultChecked="rating == 5 - idx"
        @change="useFilter.updateRating(5 - idx)"
    />
    <label :htmlFor="`${idx + 1}_star`" class="flex flex-1 select-none flex-col justify-center ps-2.5 sm:ps-3.5">
      <div class="flex items-center gap-2">

        <span v-for="(_star, i) in Array.from(new Array(5 - idx))" :key="i">
          <StarIcon :size="18" class="fill-yellow-400 text-yellow-400"/>
        </span>


        <span v-for="(_star, i) in Array.from(new Array(idx))" :key="i">
          <StarIcon :size="18" class="text-default-400"/>
        </span>

        <span>{{ 5 - idx }}</span>
      </div>
    </label>
  </div>
</template>

<script lang="ts" setup>
import {StarIcon} from 'lucide-vue-next';
import {useFilterContext} from "@/stores/filter-context";

const useFilter = useFilterContext()

const rating = useFilter.state.rating
</script>
