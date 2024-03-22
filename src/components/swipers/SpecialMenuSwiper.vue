<template>
  <Swiper class="menu-swiper h-full w-full"
          :modules="[Thumbs, Navigation]"
          :spaceBetween="12"
          :pagination="{ el: '.swipers-pagination', clickable:true, }"
          :navigation="{
              nextEl:'.special-menu-right',
              prevEl:'.special-menu-left',
          }"
          :breakpoints="{
              320: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1300: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
          }"
          :loop="true"
  >
    <SwiperSlide v-for="(dish,idx) in dishes" :key="idx">
      <div class="relative cursor-pointer overflow-hidden rounded-lg">
        <img :src="dish.images[0]" class="h-full w-full" alt="pizza" :width="336.7" :height="449.7"/>
        <div class="absolute inset-0 bg-black/20">
          <div class="inline-flex h-full w-full items-end">
            <div class="p-6">
              <h5 class="mb-2 text-xl font-medium text-white">
                {{ dish.name }}
              </h5>
              <h5 class="mb-2 text-xl font-semibold text-white">
                                <span class="text-base font-medium text-yellow-400">
                                    {{ currentCurrency }}&nbsp;
                                </span>
                {{ dish.price }}
              </h5>
              <router-link to="/dishes"
                           class="inline-flex items-center border-b border-dashed border-white text-white">
                Order Now
                <ChevronRightIcon :size="20"/>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </SwiperSlide>
  </Swiper>
</template>

<script lang="ts" setup>
import {Swiper, SwiperSlide} from "swiper/vue";
import {Navigation, Thumbs} from "swiper/modules";
import {ChevronRightIcon} from "lucide-vue-next";
import {currentCurrency} from "@/helpers/other";

import type {PropType} from "vue";
import type {DishType} from "@/types/food";

defineProps({
  dishes: {
    type: Array as PropType<DishType[]>,
    required: true
  }

})

</script>
