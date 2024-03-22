<template>
  <AdminLayout v-if="dish">
    <AdminPageTitle :title="dish.name" subtitle="Dish"/>


    <div class="grid lg:grid-cols-2 gap-6">
      <div class="p-6 border rounded-lg border-default-200">
        <AdminDishDetailSwiper :images="dish.images"/>
      </div>

      <div class="p-6 border rounded-lg border-default-200">
        <AdminDishDetailView :dish="dish" :show-buttons="false"/>
      </div>
    </div><!-- end grid -->

  </AdminLayout>
</template>

<script lang="ts" setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";

import AdminDishDetailSwiper from "@/components/swipers/AdminDishDetailSwiper.vue";
import AdminDishDetailView from "@/components/dish-detail-view/index.vue";

import {onMounted} from "vue";
import {ref} from "vue";
import {useRoute} from "vue-router";
import router from "@/router";

import type {DishType} from "@/types/food";

import {getDishById} from "@/helpers/data";


const route = useRoute()
const id = route.params.id

let dish = ref<DishType | null>(null);

onMounted(() => {
  (async () => {
        const foundDish = await getDishById(Number(id))
        if (!foundDish) {
          router.push({path: '/not-found'})
        } else {
          dish.value = foundDish
        }
      }
  )()
})
</script>

