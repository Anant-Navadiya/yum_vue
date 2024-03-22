<template>
  <template v-for="(item,idx) in cartItems" :key="item.dishId + idx">
    <ShoppingCartCard v-if="item.dish" :cart="item"/>
  </template>
</template>

<script lang="ts" setup>
import {useShoppingContext} from "@/stores/shopping-context"
import ShoppingCartCard from "@/components/widgets/ShoppingCartCard.vue";
import {ref} from "vue";

const useShopping = useShoppingContext()

const cartItems = ref(useShopping.state.cartItems)

useShopping.$subscribe((_, val) => {
  cartItems.value = val.state.cartItems
})
</script>
