<template>
  <div class="relative mb-6 flex flex-col space-y-4">

    <div v-for="(category,idx) in categoriesData" :key="idx" class="flex items-center">
      <input
          :id="category.name + category.id"
          :defaultChecked="categories.includes(category.id)"
          @change="useFilter.updateCategory(category.id)"
          type="checkbox"
          class="form-checkbox h-5 w-5 cursor-pointer rounded border-default-400 bg-transparent text-primary focus:ring-transparent"
      />
      <label :htmlFor="category.name + category.id"
             class="inline-flex select-none items-center ps-3 text-sm text-default-600">
        {{ category.name }}
      </label>
    </div>

  </div>
</template>

<script lang="ts" setup>
import {categoriesData} from "@/helpers/dishes";
import {useFilterContext} from "@/stores/filter-context";

const useFilter = useFilterContext()

const categories = useFilter.state.categories

</script>
