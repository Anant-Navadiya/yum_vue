<template>
  <div
      class="relative z-10 inline-flex items-center justify-between rounded-full border border-default-200"
      :class="{hidden: !useShopping.isInCart(dish)} "
  >
    <button
        @click="decrement"
        type="button"
        class="inline-flex flex-shrink-0 items-center justify-center rounded-full bg-default-200 text-default-800"
        :class="size == 'small' ? 'h-6 w-6 text-sm' : 'h-8 w-8 text-xl'"
    >
      <span v-if="quantity < 2">
        <TrashIcon :size="18" class="text-red-500"/>
      </span>

      <span v-else>
        -
      </span>

    </button>

    <p class="min-w-[45px] text-center"> {{ quantity }} </p>

    <button
        @click="increment"
        type="button"
        class="inline-flex flex-shrink-0 items-center justify-center rounded-full bg-default-200 text-default-800"
        :class="size == 'small' ? 'h-6 w-6 text-sm' : 'h-8 w-8 text-xl'"
    >
      +
    </button>
  </div>
</template>

<script lang="ts" setup>
import {TrashIcon} from "lucide-vue-next";
import type {DishType} from "@/types/food";
import {ref} from "vue";
import {useShoppingContext} from "@/stores/shopping-context"

type ProductQuantityTogglerProps = {
  dish: DishType
  size?: 'small' | 'medium'
}

const props = defineProps<ProductQuantityTogglerProps>()

const useShopping = useShoppingContext()

const quantity = ref<number>(useShopping.getCartItemById(props.dish)?.quantity ?? 1)

const increment = () => {
  if (props.dish.quantity > quantity.value) {
    if (useShopping.isInCart(props.dish)) {
      useShopping.updateQuantity(props.dish, quantity.value + 1)
    } else {
      useShopping.updateQuantity(props.dish, quantity.value)
    }
    quantity.value += 1
  }
}

const decrement = () => {
  useShopping.updateQuantity(props.dish, quantity.value - 1)
  if (quantity.value > 0)
    quantity.value = quantity.value - 1;
}

</script>

