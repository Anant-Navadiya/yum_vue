<template>
  <template v-if="!!wishlists.length">
    <DishWishListCard v-for="(dish,idx) in wishlists" :key="dish.id + idx" :dish="dish"/>
  </template>

  <div v-else class='flex flex-col items-center justify-center p-10'>
    <p class='text-3xl'>Add Products to wishlist and check again</p>
    <img :src="error404OtherImg" :width="250" :height="250" alt="not-found-image" class="h-full max-w-full"/>
    <router-link :to="{name:'dishes.index'}"
                 class='rounded-lg bg-primary px-6 py-3 text-base font-medium capitalize text-white transition-all hover:bg-primary-500 mx-auto inline-block'>
      Check Products
    </router-link>
  </div>

</template>

<script setup lang="ts">
import DishWishListCard from "@/components/widgets/DishWishListCard.vue";
import {error404OtherImg} from "@/helpers/images";
import {useShoppingContext} from "@/stores/shopping-context";
import {ref} from "vue";

const useShopping = useShoppingContext()

const wishlists = ref(useShopping.state.wishlists)

useShopping.$subscribe((_, val) => {
  wishlists.value = val.state.wishlists
})

</script>
