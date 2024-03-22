<template>
  <button @click="useShopping.toggleToWishlist(dish)">
    <HeartIcon
        :size="size ?? 24"
        class="relative z-10 cursor-pointer transition-all"
        :class="useShopping.isInWishlist(dish) ? 'fill-red-500 text-red-500' : 'hover:fill-red-500 hover:text-red-500'"
    />
  </button>
</template>

<script lang="ts" setup>
import {HeartIcon} from "lucide-vue-next";
import type {PropType} from "vue";
import type {DishType} from "@/types/food";
import {useShoppingContext} from "@/stores/shopping-context"

defineProps({
  dish: {
    type: Object as PropType<DishType>,
    required: true
  },
  size: Number
})

const useShopping = useShoppingContext()
</script>

