<template>
  <div class="relative">
    <Swiper
        :modules="[Navigation]"
        :space-between="30"
        :navigation="{
        nextEl:'.card-button-next',
        prevEl: '.card-button-prev',
        }"
        :loop="true"
        class="card-wallet mb-6 md:!mx-6"
    >

      <SwiperSlide v-for="(card,idx) in cards" :key="idx">
        <div :style="{backgroundImage: `url(${walletCardBgPaymentImg})`}"
             class="overflow-hidden rounded-lg bg-cover bg-right-bottom bg-no-repeat" :class="bgColors[idx]">
          <div class="p-6">
            <div class="mb-8">
              <div class="h-11 w-16 overflow-hidden">
                <img :src="card.provider" class="h-full max-w-full" alt="card-provider-company"/>
              </div>
            </div>
            <div class="mb-6">
              <div class="mb-9 flex flex-wrap items-center justify-between gap-y-4">
                <div class="flex h-8 items-end">
                  <img :src="cardChipPaymentImg" :width="44.3" :height="32" class="h-full max-w-full" alt="chip"/>
                </div>
                <div class="flex gap-4">
                  <span v-for="(chunk,idx) in card.cardNo.toString().match(/\d{4}/g)" :key="idx"
                        class="font-sans line-clamp-1 text-xl font-semibold tracking-widest text-white">
                              {{ chunk }}
                  </span>
                </div>
              </div>
            </div>
            <div class="flex items-center justify-between">
              <div class="w-1/2">
                <p class="mb-0.5 text-base text-white">Card Holder</p>
                <h3 class="line-clamp-1 text-lg font-semibold uppercase text-white">{{ card.cardHolderName }}</h3>
              </div>
              <div class="w-1/2">
                <p class="mb-0.5 text-base text-white">Expire Date</p>
                <h3 class="line-clamp-1 text-lg font-semibold text-white">{{ card.expiryDate }}</h3>
              </div>
            </div>
          </div>
        </div>
      </SwiperSlide>

    </Swiper>
    <div class="hidden w-full items-center gap-1 md:flex ">
      <div
          class="card-button-prev absolute start-0 top-1/2 -translate-y-1/2 cursor-pointer text-default-700 after:content-[]">
        <ChevronLeftIcon/>
      </div>
      <div
          class="card-button-next absolute end-0 top-1/2 -translate-y-1/2 cursor-pointer text-default-700 after:content-[]">
        <ChevronRightIcon/>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {Swiper, SwiperSlide} from "swiper/vue";
import {Navigation} from "swiper/modules";
import {ChevronLeftIcon, ChevronRightIcon} from "lucide-vue-next"
import type {PropType} from "vue";
import type {CardType} from "@/types/other";

import walletCardBgPaymentImg from '@/assets/images/payment/wallet-card-bg.png'
import cardChipPaymentImg from '@/assets/images/payment/card-chip.png'

defineProps({
  cards: {
    type: Object as PropType<CardType[]>,
    required: true
  }
})

const bgColors = ['bg-default-600/80', 'bg-indigo-600/80', 'bg-red-600/80', 'bg-primary/80']
</script>
