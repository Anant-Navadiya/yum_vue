<template>
  <section class="py-6 lg:py-16">
    <div class="container">
      <div class="grid gap-6 lg:grid-cols-4 lg:gap-10">
        <div>
          <div>
            <span class="mb-6 inline-flex rounded-full bg-primary/20 px-4 py-2 text-sm text-primary">Menu</span>
            <h2 class="mb-6 text-3xl font-semibold text-default-900">Special Menu for you...</h2>
          </div>
          <div class="flex w-full flex-wrap">
            <div class="custom-scroll -mx-4 h-auto w-screen overflow-auto px-2 lg:mx-0 lg:h-[30rem] lg:w-full">
              <nav class="flex gap-2 lg:flex-col" aria-label="Tabs" role="tablist" data-hs-tabs-vertical="true">

                <button v-for="(category,idx) in categoriesData" :key="idx"
                        type="button"
                        role="tab"
                        class="flex p-1"
                        :class="selectedCategory == category.id && 'active'"
                        :id="category.name +'-menu-toggle'"
                        :data-hs-tab="'#' + category.name + '-menu'"
                        :aria-controls="category.name + '-menu'"
                        @click="setSelectedCategory(category.id)"
                >
                <span
                    class="flex w-full items-center justify-start gap-4 rounded-full p-2 pe-6 text-default-900 transition-all hover:text-primary hs-tab-active:bg-primary xl:w-2/3">
                        <div>
                          <span
                              class="inline-flex h-14 w-14 grow items-center justify-center rounded-full hs-tab-active:bg-white">
                            <img :src="category.image" :height="32" :width="32" class="h-8 w-8" alt="category-img"/>
                          </span>
                        </div>
                        <span class="shrink text-base font-medium hs-tab-active:text-white">{{ category.name }}</span>
                      </span>
                </button>

              </nav>
            </div>
          </div>
        </div>
        <div class="lg:col-span-3">
          <div class="relative lg:mt-24">
            <div class="absolute -top-14 end-15 hidden items-center gap-1 lg:flex">
              <div
                  class="special-menu-left flex !h-12 !w-12 cursor-pointer items-center justify-center rounded-full bg-primary transition-all after:hidden after:content-[]">
                <ChevronLeftIcon class="!h-4 !w-4 text-white"/>
              </div>
              <div
                  class="special-menu-right flex !h-12 !w-12 cursor-pointer items-center justify-center rounded-full bg-primary text-white transition-all after:hidden after:content-[]">
                <ChevronRightIcon class="!h-4 !w-4 text-white"/>
              </div>
            </div>

            <div class="rounded-lg bg-primary/10 lg:pb-16">
              <div class="p-4 lg:p-6">

                <div v-for="(category,idx) in categoriesData" :key="idx"
                     :id="category.name + '-menu'"
                     role="tabpanel"
                     aria-labelledby="pizza-menu-item"
                     :class="selectedCategory !=category.id && 'hidden'"
                >
                  <div class="grid grid-cols-1">
                    <SpecialMenuSwiper :dishes="specialMenuData.filter((dish) => dish.categoryId == selectedCategory)" />
                  </div>
                </div>

              </div>
            </div>

            <div class="hidden lg:flex">
              <div class="swiper-pagination !bottom-12 !start-0"/>
              <span class="absolute bottom-0 start-1/4 z-10">
                  <img src="../assets/images/home/onion.png" alt="onion"/>
                </span>
              <span class="absolute -bottom-12 -end-0 z-10">
                  <img src="../assets/images/home/leaf.png" alt="leaf"/>
                </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import {ref} from "vue";

import SpecialMenuSwiper from "@/components/swipers/SpecialMenuSwiper.vue";
import {ChevronLeftIcon, ChevronRightIcon} from "lucide-vue-next"

import type {CategoryType} from "@/types/food";

import {categoriesData, specialMenuData} from "@/helpers/dishes";

const selectedCategory = ref<CategoryType['id']>(categoriesData[0].id)

const setSelectedCategory = (id: CategoryType['id']) => {
  return selectedCategory.value = id
}
</script>
