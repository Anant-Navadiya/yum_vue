<template>
  <div class="mb-5 rounded-lg border border-default-200 p-5">
    <h4 class="mb-5 text-lg font-semibold text-default-800">Cart Total</h4>
    <div class="mb-6">
      <div class="mb-3 flex justify-between">
        <p class="text-sm text-default-500">Sub-total</p>
        <p class="text-sm font-medium text-default-700">
          {{ currentCurrency }}
          {{ useShopping.getCalculatedOrder().orderTotal.toFixed(2) }}
        </p>
      </div>
      <div class="mb-3 flex justify-between">
        <p class="text-sm text-default-500">Delivery</p>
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
      <div class="my-4 border-b border-default-200" />
      <div class="mb-3 flex justify-between">
        <p class="text-base text-default-700">Total</p>
        <p class="text-base font-medium text-default-700">
          {{ currentCurrency }}
          {{ useShopping.getCalculatedOrder().total.toFixed(2) }}
        </p>
      </div>
    </div>
    <router-link
      :to="{ name: 'client.checkout' }"
      class="inline-flex w-full items-center justify-center rounded-lg border border-primary bg-primary px-10 py-3 text-center text-sm font-medium text-white shadow-sm transition-all duration-500 hover:bg-primary-500"
    >
      Proceed to Checkout
    </router-link>
  </div>
</template>

<script lang="ts" setup>
import { currentCurrency } from '@/helpers'
import { useShoppingContext } from '@/stores/shopping-context'

const useShopping = useShoppingContext()
</script>
