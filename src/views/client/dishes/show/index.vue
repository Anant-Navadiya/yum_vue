<template>
  <Preloader :is-loading="isLoading"/>

  <ClientLayout>

    <div v-if="dish">
      <ClientPageTitle :title="dish.name" subtitle="Details"/>

      <section class="py-6 lg:py-10"> 
        <div class="container">
          <div class="grid gap-6 lg:grid-cols-2">
            <ClientDishDetailSwiper :images="dish.images"/>

            <ClientDishDetailView :dish="dish" show-buttons/>
          </div>
        </div>
      </section>
      <section class="py-6 lg:py-10">
        <div class="container">
          <h4 class="mb-4 text-xl font-semibold text-default-800">You may also like</h4>
          <div class="mb-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <DishGridCard v-for="(dish, idx) in dishesData" :key="idx" :dish="dish"/>
          </div>

          <DishRatingRepresentation/>

          <div class="pt-10">
            <h4 class="text-base font-medium text-default-800">Consumer Review</h4>


            <div v-for="(review, idx) in consumerReviews" :key="idx"
                 class="py-5" :class="consumerReviews.length !== idx + 1 &&
          'border-b border-default-200'">
              <div class="mb-3 flex items-center">
                <img :src="review.reviewerImage" alt="avatar" :height="48" :width="48"
                     class="me-4 h-12 w-12 rounded-full"/>
                <div>
                  <div class="mb-2 flex items-center gap-2">
                    <h4 class="text-sm font-medium text-default-800">{{ review.reviewerName }}</h4>
                    <CircleIcon :size="5" class="text-default-400"/>
                    <h4 class="text-sm font-medium text-default-400">Just now</h4>
                  </div>
                  <div class="flex gap-1.5">

                    <StarIcon v-for="(star,idx) in Array.from(new Array(Math.floor(review.stars)))" :key="idx"
                              class="text-base text-yellow-400"/>

                    <template v-if="review.stars < 5">
                      <StarIcon v-for="(star,idx) in Array.from(new Array(5 - Math.ceil(review.stars)))" :key="idx"
                                :size="16" class="text-default-200"/>

                    </template>

                  </div>
                </div>
              </div>
              <p class="text-default-600">{{ review.review }}</p>
            </div>

          </div>
        </div>
      </section>
    </div>

  </ClientLayout>
</template>

<script lang="ts" setup>

import ClientLayout from "@/layouts/ClientLayout.vue";
import ClientPageTitle from "@/layouts/partials/client/ClientPageTitle.vue";
import ClientDishDetailView from "@/components/dish-detail-view/index.vue";
import ClientDishDetailSwiper from "@/components/swipers/ClientDishDetailSwiper.vue";
import DishGridCard from "@/components/widgets/DishGridCard.vue";

import {onMounted, ref} from "vue";
import {useRoute} from "vue-router";
import router from "@/router";

import type {DishType} from "@/types/food";

import {getDishById} from "@/helpers/data";
import {dishesData} from "@/helpers/dishes";
import {consumerReviews} from "@/helpers/other";

import {CircleIcon, StarIcon} from "lucide-vue-next";
import DishRatingRepresentation from "@/components/DishRatingRepresentation.vue";
import Preloader from "@/layouts/partials/Preloader.vue";

const dish = ref<DishType | null>(null)
let isLoading = ref(true)

const route = useRoute()
const id = route.params.id

onMounted(() => {

  (async () => {
    const foundDish = await getDishById(Number(id));
    if (!foundDish) {
      router.push({path: '/not-found'})
    } else {
      dish.value = foundDish
    }
    isLoading.value = false
  })()

})
</script>

