<template>
  <ClientLayout>

    <!-- Hero Section -->
    <section class="lg:py-16 py-6 relative">
      <div
          class="absolute inset-0 blur-[60px] bg-gradient-to-l from-orange-600/20 via-orange-600/5 to-orange-600/0"></div>
      <div class="container relative">
        <div class="grid lg:grid-cols-2 items-center">
          <div class="py-20 px-10">
            <div class="flex items-center justify-center lg:justify-start order-last lg:order-first z-10">
              <div class="text-center lg:text-start">
                <span class="inline-flex py-2 px-4 text-sm text-primary rounded-full bg-primary/20 mb-8 lg:mb-2">#Special Food 🍇</span>
                <h1 class="lg:text-6xl/normal md:text-5xl/snug text-3xl font-bold text-default-950 capitalize mb-5">We
                  Offer
                  <span class="inline-flex relative">
                                    <span>Delicious</span>
                                    <img src="@/assets/images/home/circle-line.png"
                                         class="absolute -z-10 h-full w-full lg:flex hidden">
                                </span>
                  <span class="text-primary">Food</span> And Quick Service
                </h1>
                <p class="text-lg text-default-700 font-medium mb-8 md:max-w-md lg:mx-0 mx-auto">Imagine you don’t need
                  a diet because we provide healthy and delicious food for you!.</p>
                <div class="flex flex-wrap items-center justify-center lg:justify-normal gap-5 mt-10">
                  <a href="javascript:void(0)"
                     class="py-5 px-10 font-medium text-white bg-primary rounded-full hover:bg-primary-500 transition-all">Order
                    Now</a>
                  <a href="javascript:void(0)" class="text-primary flex items-center">
                    <span
                        class="h-14 w-14 rounded-full border-2 border-e-transparent border-yellow-400 flex items-center justify-center me-2">
                      <PlayIcon class="h-6 w-6 fill-primary"/>
                    </span>
                    <span class="font-semibold">How to Order</span>
                  </a>
                </div>
                <div class="mt-14">
                  <div class="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                    <div class="flex items-center -space-x-1">
                      <div class="h-12 w-12">
                        <img class="h-full w-full rounded-full object-cover object-center ring ring-default-50"
                             src="@/assets/images/avatars/avatar1.png"/>
                      </div>
                      <div class="h-12 w-12">
                        <img class="h-full w-full rounded-full object-cover object-center ring ring-default-50"
                             src="@/assets/images/avatars/avatar2.png"/>
                      </div>
                      <div class="h-12 w-12">
                        <img class="h-full w-full rounded-full object-cover object-center ring ring-default-50"
                             src="@/assets/images/avatars/avatar3.png"/>
                      </div>
                    </div>
                    <div>
                      <h1 class="text-base font-medium text-default-800">Our Happy Customer</h1>
                      <p class="text-base text-default-900">
                        <StarIcon class="h-4 w-4 inline text-yellow-400 fill-yellow-400"/>
                        4.7 <span class="text-default-500 text-sm">(13.7k Reviews)</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="relative flex items-center justify-center py-20">
            <span class="absolute top-0 start-0 text-3xl -rotate-[40deg]">🔥</span>
            <span
                class="absolute top-0 end-[10%] -rotate-12 h-14 w-14 inline-flex items-center justify-center bg-yellow-400 text-white rounded-lg">
              <Clock3Icon class="h-6 w-6"/>
            </span>
            <span
                class="absolute top-1/4 end-0 -rotate-12 h-4 w-4 inline-flex items-center justify-center bg-primary text-white rounded"></span>
            <div class="absolute bottom-1/4 -end-0 2xl:-end-24 hidden md:block lg:hidden xl:block">
              <img src="@/assets/images/home/arrow.png">
              <div class="flex items-center gap-2 p-2 pe-6 bg-default-50 rounded-full shadow-lg">
                <img src="@/assets/images/avatars/avatar1.png" class="h-16 w-16 rounded-full">
                <div class="">
                  <h6 class="text-sm font-medium text-default-900">Jakob Culhane</h6>
                  <p class="text-[10px] font-medium text-default-900">Healthy and Delicious Food</p>
                  <span class="inline-flex gap-0.5">
                   <StarIcon class="h-3 w-3 text-yellow-400 fill-yellow-400"/>
                   <StarIcon class="h-3 w-3 text-yellow-400 fill-yellow-400"/>
                   <StarIcon class="h-3 w-3 text-yellow-400 fill-yellow-400"/>
                   <StarIcon class="h-3 w-3 text-yellow-400 fill-yellow-400"/>
                   <StarIcon class="h-3 w-3 text-default-200 fill-default-200"/>
                  </span>
                </div>
              </div>
            </div>
            <span
                class="absolute bottom-0 end-0 -rotate-12 h-4 w-4 inline-flex items-center justify-center bg-primary text-white rounded-full"></span>
            <span class="absolute -bottom-16 end-1/3 text-3xl">🔥</span>
            <div class="absolute bottom-0 start-0">
              <div class="flex items-center gap-2 p-2 pe-6 bg-default-50 rounded-full shadow-lg">
                <span class="inline-flex items-center justify-center h-16 w-16 bg-primary/20 rounded-full"><img
                    src="@/assets/images/icons/category/burger-1.svg" class="h-10 w-10 rounded-full"></span>
                <div class="">
                  <h6 class="text-sm font-medium text-default-900">MCD Veg Burger</h6>
                  <span class="inline-flex gap-0.5">
                    <StarIcon class="h-3 w-3 text-yellow-400 fill-yellow-400"/>
                    <StarIcon class="h-3 w-3 text-yellow-400 fill-yellow-400"/>
                    <StarIcon class="h-3 w-3 text-yellow-400 fill-yellow-400"/>
                    <StarIcon class="h-3 w-3 text-yellow-400 fill-yellow-400"/>
                    <StarIcon class="h-3 w-3 text-default-200 fill-default-200"/>

                  </span>
                  <h6 class="text-sm font-medium text-default-900"><span class="text-sm text-primary">{{
                      currentCurrency
                    }}</span> 8.14</h6>
                </div>
              </div>
            </div>

            <img src="@/assets/images/home/hero.png" class="mx-auto">
          </div>
        </div>
      </div>
    </section>

    <!-- About Us Section -->
    <section class="lg:py-16 py-6">
      <div class="container">
        <div class="grid lg:grid-cols-2 items-start gap-10">
          <div class="flex items-center justify-center h-full w-full bg-default-500/5 rounded-lg">
            <img src="@/assets/images/home/about-us.png" class="h-full w-full">
          </div>
          <div class="">
            <span class="inline-flex py-2 px-4 text-sm text-primary rounded-full bg-primary/20 mb-6">About Us</span>
            <h2 class="text-3xl font-semibold text-default-900 max-w-xl mb-6">Where quality food meet Excellent
              services.</h2>
            <p class="text-default-500 font-medium max-w-2xl mb-16 xl:mb-20">It’s the perfect dining experience where
              every dish is crafted with fresh, high-quality ingredients and served by friendly staff who go.</p>

            <div class="grid xl:grid-cols-3 sm:grid-cols-2 gap-6">
              <div
                  class="bg-transparent rounded-md shadow-lg border border-default-100 hover:border-primary transition-all duration-200">
                <div class="p-6">
                  <div class="mb-6">
                    <img src="@/assets/images/icons/cup.png" class="">
                  </div>
                  <h3 class="text-xl font-medium text-default-900 mb-6">Fast Foods</h3>
                  <p class="text-base text-default-500">Healthy Foods are nutrient-Dense Foods</p>
                </div>
              </div>
              <div
                  class="bg-transparent rounded-md shadow-lg border border-default-100 hover:border-primary transition-all duration-200">
                <div class="p-6">
                  <div class="mb-6">
                    <img src="@/assets/images/icons/vegetables.png" class="">
                  </div>
                  <h3 class="text-xl font-medium text-default-900 mb-6">Healthy Foods</h3>
                  <p class="text-base text-default-500">Healthy Foods are nutrient-Dense Foods</p>
                </div>
              </div>
              <div
                  class="bg-transparent rounded-md shadow-lg border border-default-100 hover:border-primary transition-all duration-200">
                <div class="p-6">
                  <div class="mb-6">
                    <img src="@/assets/images/icons/truck.png" class="">
                  </div>
                  <h3 class="text-xl font-medium text-default-900 mb-6">Fast Delivery</h3>
                  <p class="text-base text-default-500">Healthy Foods are nutrient-Dense Foods</p>
                </div>
              </div>
            </div>

            <div class="flex flex-wrap items-center md:justify-start justify-center gap-4 mt-10">
              <div class="flex items-center gap-2">
                <img src="@/assets/images/avatars/avatar3.png" class="h-12 w-12 rounded-full">
                <div class="">
                  <h6 class="text-base font-medium text-default-900">Marley Culhane</h6>
                  <p class="text-sm font-medium text-default-500">Founder CEO</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Menu Section -->
    <SpecialMenu/>

    <!-- Testimonials Section -->
    <section class="lg:py-16 py-6">
      <div class="container">
        <div class="grid lg:grid-cols-2 grid-cols-1 items-center gap-20">
          <div>
            <div class="relative">
              <img src="@/assets/images/home/testimonial-img.png" class="lg:mx-0 mx-auto">

              <div class="absolute -bottom-10 end-20">
                <div class="bg-white shadow-lg rounded-xl dark:bg-default-100">
                  <div class="p-6">
                    <h6 class="text-base font-semibold text-default-900 mb-2">Our Reviewers</h6>
                    <div class="flex items-center justify-center -space-x-1">
                      <div class="h-12 w-12">
                        <img class="h-full w-full rounded-full object-cover object-center ring ring-default-100"
                             src="@/assets/images/avatars/avatar1.png"/>
                      </div>
                      <div class="h-12 w-12">
                        <img class="h-full w-full rounded-full object-cover object-center ring ring-default-100"
                             src="@/assets/images/avatars/avatar2.png"/>
                      </div>
                      <div class="h-12 w-12">
                        <img class="h-full w-full rounded-full object-cover object-center ring ring-default-100"
                             src="@/assets/images/avatars/avatar3.png"/>
                      </div>
                      <div
                          class="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-primary text-default-50 font-medium ring ring-default-100">
                        <span class="text-base"> 12K </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <TestimonialsSwiper :reviews="consumerReviews"/>
        </div>
      </div>
    </section>

    <!-- Offer Section -->
    <section class="lg:py-28 py-10 relative bg-no-repeat bg-cover bg-[url(../images/home/offer-bg.png)]">
      <div class="absolute inset-0 bg-black/20"></div>
      <div class="container">
        <div class="relative lg:w-1/2 w-full">
          <h4 class="font-handrawn text-2xl text-yellow-500 mb-6">Special Combo Offer</h4>
          <h2 class="text-4xl font-semibold text-white mb-8">We make best Food in your town</h2>
          <p class="text-base text-white/75 max-w-2xl mb-10">"Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>

          <div class="inline-flex flex-wrap items-center justify-center gap-4">
            <a href="javascript:void(0)"
               class="py-4 px-10 font-medium text-white bg-primary rounded-full hover:bg-primary-500 transition-all">Get
              started</a>
            <h4 class="text-yellow-400 font-medium text-2xl">{{ currentCurrency }}23.47 <span
                class="text-lg line-through text-white/75">{{ currentCurrency }}44.99</span>
            </h4>
          </div>

          <div class="absolute end-0 lg:-bottom-16 bottom-10">
            <img src="@/assets/images/home/offer-popup.svg" class="lg:w-auto w-20">
          </div>
        </div>
      </div>
    </section>

    <!-- Download App Section -->
    <section class="lg:py-16 py-6">
      <div class="container">
        <div class="bg-primary/10 rounded-lg">
          <div class="grid lg:grid-cols-2 items-center gap-6">
            <div class="relative lg:p-20 p-6 h-full">
              <span class="absolute end-16 top-1/3 text-xl rotate-45">😃</span>
              <span class="absolute end-0 top-1/2 text-xl rotate-45">🔥</span>
              <span
                  class="absolute bottom-40 end-40 h-2 w-2 inline-flex items-center justify-center bg-primary text-white rounded-full"></span>
              <div class="hidden sm:block absolute -bottom-10 lg:bottom-10 lg:end-0 end-10">
                <div class="bg-default-50 rounded-full p-2 shadow-lg">
                  <div class="flex items-center gap-4">
                    <div class="h-14 w-14 rounded-full overflow-hidden">
                      <img src="@/assets/images/avatars/avatar4.png">
                    </div>
                    <div class="">
                      <h6 class="text-base font-medium text-default-900 mb-1">Richard Watson</h6>
                      <p class="text-sm font-medium text-default-500">Food Courier</p>
                    </div>
                    <div class="h-14 w-14 inline-flex items-center justify-center rounded-full bg-primary text-white">
                      <PhoneIcon/>
                    </div>
                  </div>
                </div>
              </div>
              <span
                  class="inline-flex py-2 px-4 text-sm text-primary rounded-full bg-primary/20 mb-6">Download App</span>
              <h2 class="text-3xl/relaxed font-semibold text-default-900 max-w-sm mb-6">Get Started With Us Today!</h2>
              <p class="text-default-900 text-base max-w-md mb-10">Discover food wherever and whenever and get your food
                delivered quickly.</p>
              <a href="javascript:void(0)"
                 class="inline-flex py-4 px-10 font-medium text-white bg-primary rounded-full hover:bg-primary-500 transition-all">Get
                started</a>
            </div>
            <div class="relative pt-20 px-20">
              <span class="absolute end-10 bottom-28 text-3xl -rotate-45">🔥</span>
              <span
                  class="absolute bottom-10 end-20 h-3 w-3 inline-flex items-center justify-center bg-primary text-white rounded-full"></span>
              <span
                  class="absolute top-1/4 end-10 h-2.5 w-2.5 inline-flex items-center justify-center bg-yellow-400 text-white rounded-full"></span>
              <span class="absolute end-1/4 top-12 text-xl -rotate-45">😋</span>
              <span
                  class="absolute start-10 top-12 h-2 w-2 inline-flex items-center justify-center bg-primary text-white rounded-full"></span>
              <img src="@/assets/images/home/mockup.png" class="max-w-full max-h-full">
            </div>
          </div>
        </div>
      </div>
    </section>

  </ClientLayout>
</template>

<script lang="ts" setup>
import ClientLayout from "@/layouts/ClientLayout.vue";
import SpecialMenu from '@/components/SpecialMenu.vue';
import TestimonialsSwiper from "@/components/swipers/TestimonialsSwiper.vue";

import {currentCurrency} from "@/helpers";
import {consumerReviews} from "@/helpers/other";

import {PlayIcon, StarIcon, PhoneIcon, Clock3Icon} from "lucide-vue-next";
</script>