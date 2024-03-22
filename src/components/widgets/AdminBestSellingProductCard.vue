<template>
  <router-link to=""
               class="overflow-hidden rounded-lg border border-default-200 p-4 transition-all duration-300 hover:border-primary">
    <div class="relative divide-y divide-default-200 overflow-hidden rounded-lg">
      <div class="mx-auto mb-4">
        <img :src="images[0]" width="204px" height="159px" class="h-full w-full" alt={name}/>
      </div>
      <div class="pt-2">
        <h4 class="mb-2 line-clamp-1 text-xl font-semibold text-default-800">{{ name }}</h4>
        <h6 class="text-lg font-semibold text-default-500">
          ${{ discountedPrice }}
        </h6>
      </div>
    </div>
  </router-link>
</template>

<script lang="ts" setup>
import type {PropType} from "vue";
import type {DishType} from "@/types/food";
import {calculatedPrice} from "@/helpers/product";

const props = defineProps({
  product: {
    type: Object as PropType<DishType>,
    required: true
  }
})

const {images, name} = props.product

const discountedPrice = calculatedPrice(props.product)

</script>
