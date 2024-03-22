<template>
  <div>
    <span class="mb-6 inline-flex rounded-full bg-primary/20 px-4 py-2 text-sm text-primary">Testimonials</span>
    <h2 class="mb-4 max-w-xl text-3xl font-semibold text-default-900">What They Say About Us.</h2>
    <div class="product-img-slider sticky-side-div">
      <Swiper
          :modules="[Thumbs]"
          :spaceBetween="24"
          :thumbs="{
          swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
          }"
          :navigation="{
              nextEl:'.swipers-button-next',
              prevEl: '.swipers-button-prev',
          }"
          class="clients-testimonial p-2"
          wrapperClass="mb-4"
          :loop="true"
      >

        <SwiperSlide v-for="(review,idx) in reviews" :key="idx">
          <div class="relative cursor-pointer">
            <div class="mb-12 flex items-center gap-3">
              <img :src="review.reviewerImage" :height="48" :width="48" class="h-12 w-12 rounded-full" alt="avatar"/>
              <div>
                <h6 class="mb-2 text-base/none font-medium text-default-900">{{ review.reviewerName }}</h6>
                <div class="flex gap-1.5">
                  <!--                  {Array.from(new Array(Math.floor(review.stars))).map((_star, idx) => (-->
                  <!--                  <FaStar key={idx} size={16} class="fill-yellow-400 text-yellow-400"/>-->
                  <!--                  ))}-->
                  <!--                  {!Number.isInteger(review.stars) &&-->
                  <!--                  <FaStarHalfStroke size={16} class="fill-yellow-400 text-yellow-400"/>-->
                  <!--                  }-->
                </div>
              </div>
            </div>
            <div class="relative px-12">
              <div class="absolute -top-5 start-0">
                <QuoteIcon :size="32" class="rotate-180 fill-primary text-primary"/>
              </div>
              <div class="absolute -bottom-5 end-0">
                <QuoteIcon :size="32" class="fill-primary text-primary"/>
              </div>
              <p class="text-base font-medium text-default-400">{{ review.review }}</p>
            </div>
          </div>
        </SwiperSlide>

      </Swiper>

      <Swiper
          :modules="[Navigation, Thumbs]"
          :spaceBetween="10"
          :slidesPerView="4"
          class="clients-testimonial-pagination relative !mt-6 h-24"
          wrapperClass="ps-12 !py-6 space-x-2"
          @swiper="setThumbsSwiper"
          watchSlidesProgress
          :loop="true"
      >
        <SwiperSlide class="!h-12 !w-12 cursor-pointer">
          <img src="@/assets/images/avatars/avatar1.png" class="h-12 w-12 rounded-full" alt="avatar"/>
        </SwiperSlide>
        <SwiperSlide class="!h-12 !w-12 cursor-pointer">
          <img src="@/assets/images/avatars/avatar2.png" class="h-12 w-12 rounded-full" alt="avatar"/>
        </SwiperSlide>
        <SwiperSlide class="!h-12 !w-12 cursor-pointer">
          <img src="@/assets/images/avatars/avatar3.png" class="h-12 w-12 rounded-full" alt="avatar"/>
        </SwiperSlide>
        <SwiperSlide class="!h-12 !w-12 cursor-pointer">
          <img src="@/assets/images/avatars/avatar4.png" class="h-12 w-12 rounded-full" alt="avatar"/>
        </SwiperSlide>
      </Swiper>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {type PropType, ref} from "vue";

import type {Swiper as SwiperType} from 'swiper'
import {Swiper, SwiperSlide} from "swiper/vue";
import {Navigation, Thumbs} from "swiper/modules";

import {QuoteIcon} from "lucide-vue-next";

import type {TestimonialType} from "@/types/other";

defineProps({
  reviews: {
    type: Array as PropType<TestimonialType[]>,
    required: true
  }
})

const thumbsSwiper = ref<SwiperType | null>(null)

const setThumbsSwiper = (swiper:SwiperType) => {
  return thumbsSwiper.value = swiper
}
</script>
