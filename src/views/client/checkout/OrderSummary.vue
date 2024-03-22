<template>
  <div class="mb-5">
    <div class="rounded-lg border border-default-200 p-5">
      <h4 class="mb-5 text-lg font-semibold text-default-700">Order Summary</h4>

      <template v-for="(item,idx) in cartItems" :key="idx">

        <div v-if="item.dish" class="mb-4 flex items-center">
          <img :src="item.dish.images[0]" :height="80" :width="80" class="me-2 h-20 w-20" alt=""/>
          <div>
            <h4 class="mb-2 text-base font-semibold text-default-700">{{ item.dish.name }}</h4>
            <h4 class="text-sm text-default-600">
              {{ getQuantity(item) }} x{{ ' ' }}
              <span class="font-semibold text-primary">
                      {{ currentCurrency }}
                      {{ calculatedPrice(item.dish) }}
              </span>
            </h4>
          </div>
        </div>
      </template>

      <div class="mb-6">
        <div class="mb-3 flex justify-between">
          <p class="text-sm text-default-500">Sub-total</p>
          <p class="text-sm font-medium text-default-700">
            {{ currentCurrency }}
            {{ useShopping.getCalculatedOrder().orderTotal.toFixed(2) }}
          </p>
        </div>
        <div class="mb-3 flex justify-between">
          <p class="text-sm text-default-500">Shipping</p>
          <p class="text-sm font-medium text-default-700">Free</p>
        </div>
        <div class="mb-3 flex justify-between">
          <p class="text-sm text-default-500">Discount</p>
          <p class="text-sm font-medium text-default-700">
            -{{ currentCurrency }}
            {{ useShopping.getCalculatedOrder().totalDiscount.toFixed(2) }}
          </p>
        </div>
        <div class="mb-3 flex justify-between">
          <p class="text-sm text-default-500">Tax</p>
          <p class="text-sm font-medium text-default-700">
            +{{ currentCurrency }}
            {{ useShopping.getCalculatedOrder().tax.toFixed(2) }}
          </p>
        </div>
        <div class="my-4 border-b border-default-200"/>
        <div class="mb-3 flex justify-between">
          <p class="text-base text-default-700">Total</p>
          <p class="text-base font-medium text-default-700">
            {{ currentCurrency }}
            {{ useShopping.getCalculatedOrder().total.toFixed(2) }}
          </p>
        </div>
      </div>
      <button
          type="submit"
          class="inline-flex w-full items-center justify-center rounded-lg border border-primary bg-primary px-10 py-3 text-center text-sm font-medium text-white shadow-sm transition-all duration-500 hover:bg-primary-500"
      >
        Place Order
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import {currentCurrency} from "@/helpers";
import {calculatedPrice} from "@/helpers/product";
import {useShoppingContext} from "@/stores/shopping-context";
import type {CartType} from "@/types/state";

const useShopping = useShoppingContext()

const cartItems = useShopping.state.cartItems

const getQuantity = (item: CartType) => {
  return cartItems.find((cartItem) => cartItem.dishId == item.dishId)?.quantity ?? 1
}
</script>
