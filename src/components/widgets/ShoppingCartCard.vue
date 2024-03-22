<template>
  <tr>
    <td class="whitespace-nowrap px-5 py-3">
      <div class="flex items-center gap-2">
        <button>
          <XCircleIcon :size="20" class="text-default-400"/>
        </button>
        <img :src="images[0]" :width="72" :height="72" class="h-18 w-18" alt="onion"/>
        <router-link :to="`/dishes/${id}`" class="text-sm font-medium text-default-800">
          {{ name }}
        </router-link>
      </div>
    </td>
    <td class="whitespace-nowrap px-5 py-3 text-sm">
      <h4 class="text-base font-semibold text-primary">
        {{ currentCurrency }}
        {{ discountedPrice }}
      </h4>

      <h4 v-if="sale" class="ms-2 text-sm text-default-500 line-through">
        {{ currentCurrency }}
        {{ price }}
      </h4>

    </td>
    <td class="whitespace-nowrap px-5 py-3" v-if="cart.dish">
      <DishQuantityToggler :dish="cart.dish"/>
    </td>
    <td class="whitespace-nowrap px-5 py-3 text-center text-sm text-default-800">
      {{ currentCurrency }}
      {{ discountedPrice * quantity }}
    </td>
  </tr>
</template>

<script lang="ts" setup>
import DishQuantityToggler from "@/components/shopping-interactivity/DishQuantityToggler.vue";

import type {PropType} from "vue";
import type {DishType} from "@/types/food";

import {useShoppingContext} from "@/stores/shopping-context";

import {currentCurrency} from "@/helpers";
import {calculatedPrice} from "@/helpers/product";

import {XCircleIcon} from "lucide-vue-next"
import type {CartType} from "@/types/state";

const props = defineProps({
  cart:{
    type: Object as PropType<CartType>,
    required: true
  }
})

const {name, id, images, price, sale} = props.cart.dish!

const useShopping = useShoppingContext()

const cartItems = useShopping.state.cartItems

const quantity = props.cart?.quantity

const discountedPrice = calculatedPrice(props.cart.dish!)
</script>
