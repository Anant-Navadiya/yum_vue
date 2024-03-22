<template>
  <div class="mb-8 flex items-center gap-2">

    <AddToCartButton :dish="dish" class="w-fit"/>
    <ProductQuantityToggler :dish="dish" size="medium"/>
    <ProductWishlistToggler :dish="dish" :size="20"/>
  </div>
</template>

<script lang="ts" setup>
import type {PropType} from "vue";
import type {DishType} from "@/types/food";
import AddToCartButton from "@/components/shopping-interactivity/AddToCartButton.vue";
import ProductQuantityToggler from "@/components/shopping-interactivity/DishQuantityToggler.vue";
import ProductWishlistToggler from "@/components/shopping-interactivity/DishWishlistToggler.vue";


defineProps({
  dish: {
    type: Object as PropType<DishType>,
    required: true
  }
})
</script>
