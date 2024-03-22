<template>
  <div class="grid grid-cols-1">
    <div>
      <Swiper
          :modules="[Navigation, Thumbs, Controller,FreeMode]"
          :space-between='24'
          :navigation="true"
          :thumbs="{swiper: thumbsSwiper }"
          class="cart-swiper"
          loop
      >

        <SwiperSlide v-for="(img,idx) in dishImages" :key="idx">
          <img :src="img" :width="500" :height="430" :alt="img" class="mx-auto h-full max-w-full"/>
        </SwiperSlide>

      </Swiper>
    </div>

    <Swiper
        class="cart-swiper-pagination justify-center"
        wrapperClass="flex-wrap justify-center gap-2 w-full"
        :loop="false"
        :space-Between="10"
        :slides-Per-View="4"
        :free-mode="true"
        @swiper="setThumbsSwiper"
        :modules="[Navigation, Thumbs,FreeMode]"
        :watch-slides-progress="true"
    >

      <SwiperSlide v-for="(img,idx) in dishImages" :key="idx" class="!h-24 !w-24 cursor-pointer lg:!h-32 lg:!w-32">
        <img :src="img" :width="124" :height="124" alt="food-image" class="h-full w-full rounded"/>
      </SwiperSlide>

    </Swiper>
  </div>
</template>

<script lang="ts" setup>
import {Swiper, SwiperSlide} from "swiper/vue";
import {Navigation, Thumbs, Controller,FreeMode} from "swiper/modules";
import type {Swiper as SwiperType} from "swiper/types";
import {type PropType, ref} from "vue";

import burritoBowl2Img from '@/assets/images/dishes/burrito-bowl-2.png'
import burritoBowl3Img from '@/assets/images/dishes/burrito-bowl-3.png'
import burritoBowlImg from '@/assets/images/dishes/burrito-bowl.png'
import type {DishType} from "@/types/food";

const props = defineProps({
  images: {
    type: Array as PropType<DishType["images"]>
  }
})

const dishImages = [burritoBowlImg, burritoBowl2Img, burritoBowl3Img] ?? props.images

let thumbsSwiper = ref<SwiperType | null>(null)

const setThumbsSwiper = (swiper:SwiperType) => {
  return thumbsSwiper.value = swiper
}
</script>
