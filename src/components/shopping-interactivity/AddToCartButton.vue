<template>
  <button v-if="useShopping.isInCart(dish)"
          class="relative z-10 inline-flex w-full items-center justify-center rounded-lg bg-red-500/20 px-6 py-3 text-center text-sm font-medium text-red-500 shadow-sm transition-all duration-300 hover:bg-red-500 hover:text-white lg:w-auto"
          :class="customClass"
          @click="useShopping.updateQuantity(dish,0)">
    <TrashIcon :size="18" class="me-2"/>
    <span class="line-clamp-1">Remove from Cart</span>
  </button>

  <button v-else
          class="relative z-10 inline-flex w-full items-center justify-center rounded-lg bg-primary px-6 py-3 text-center text-sm font-medium text-white shadow-sm transition-all duration-300 hover:bg-primary-500 lg:w-auto"
          :class="customClass"
          @click="useShopping.updateQuantity(dish,1)">
    <ShoppingCartIcon :size="18" class="me-2"/>
    Add to Carts
  </button>
</template>

<script lang="ts" setup>
import type {DishType} from "@/types/food";
import {TrashIcon, ShoppingCartIcon} from "lucide-vue-next";
import {useShoppingContext} from "@/stores/shopping-context"

type AddToCartButtonProps = {
  dish: DishType
  customClass?: string
}

defineProps<AddToCartButtonProps>()

const useShopping = useShoppingContext()
</script>

