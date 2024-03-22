<template>
  <li class="menu-item flex">
    <router-link :to="{name:'client.cart'}"
                 class="relative flex text-base text-default-600 transition-all hover:text-primary">
      <ShoppingCartIcon :size="20"/>
      <span
          class="absolute -top-2.5 end-0 z-10 inline-flex h-5 w-5 translate-x-1/2 transform items-center justify-center rounded-full bg-orange-500 p-1 text-xs font-bold leading-none text-red-100">
            {{ cartItems.length }}
          </span>
    </router-link>
  </li>
  <li class="menu-item flex">
    <router-link :to="{name:'client.wishlist'}"
                 class="relative flex text-base text-default-600 transition-all hover:text-primary">
      <HeartIcon :size="20" class="fill-red-500  text-red-500"/>
      <span
          class="absolute -top-2.5 end-0 z-10 inline-flex h-5 w-5 translate-x-1/2 transform items-center justify-center rounded-full bg-orange-500 p-1 text-xs font-bold leading-none text-red-100">
            {{ wishlists.length }}
          </span>
    </router-link>
  </li>
</template>

<script setup lang="ts">
import {ShoppingCartIcon, HeartIcon} from "lucide-vue-next";
import {useShoppingContext} from "@/stores/shopping-context";
import {ref} from "vue";

const useShopping = useShoppingContext()

const cartItems = ref(useShopping.state.cartItems)
const wishlists = ref(useShopping.state.wishlists)

useShopping.$subscribe((_, val) => {
  cartItems.value = val.state.cartItems
  wishlists.value = val.state.wishlists
})
</script>

