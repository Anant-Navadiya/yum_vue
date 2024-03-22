<template>
  <AdminLayout>
    <AdminPageTitle title="Dashboard" subtitle="Admin"/>

    <div class="grid gap-6 sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-6 mb-6">

      <div v-for="(overview,idx) in analyticsOverviewData" :key="idx"
           class="flex flex-col justify-between overflow-hidden rounded-lg border border-default-200 p-4 text-center transition-all duration-300 hover:border-primary">
        <h4 class="mb-2 text-2xl font-semibold text-primary">{{ toAlphaNumber(overview.amount) }}</h4>
        <h6 class="mb-4 text-lg font-medium text-default-950">{{ overview.name }}</h6>
        <p class="text-sm font-medium"
           :class="overview.change > 0 ? 'text-green-500' : 'text-red-500'">{{ Math.abs(overview.change) }}%
          {{ overview.change > 0 ? 'Increase' : 'Decrease' }}</p>
      </div>

    </div>

    <div class="grid grid-cols-1 gap-6 2xl:grid-cols-2">
      <div class="pb-10">
        <div class="space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <h3 class="text-xl font-semibold text-default-950">Category</h3>
            <router-link to="/dishes"
                         class="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-500">
              View all
              <ChevronRightIcon class="h-6 w-6"/>
            </router-link>
          </div>
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">

            <router-link v-for="(category,idx) in topCategoriesData" :key="idx"
                         to=""
                         class="space-y-4 rounded-lg border border-default-200 py-4 text-center transition-colors duration-300 hover:border-primary"
            >
              <div>
                <img :src="category.image" width="56px" height="56px" class="mx-auto h-full max-w-full" alt="tea"/>
              </div>
              <h5 class="text-lg text-default-600">{{ category.name }}</h5>
            </router-link>

          </div>
        </div>

        <div class="pt-10">
          <div class="mb-10 flex flex-wrap items-center justify-between gap-4">
            <h3 class="text-xl font-semibold text-default-950">Best Selling Products</h3>
            <router-link to="/dishes"
                         class="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-500">
              View all
              <ChevronRightIcon/>
            </router-link>
          </div>
          <div class="grid grid-cols-2 gap-6 lg:grid-cols-3">
            <AdminBestSellingProductCard v-for="(item,idx) in popularDishesData" :key="idx" :product="item"/>
          </div>
        </div>
      </div>

      <div class="pb-10 ">
        <AdminOrderDataTable :columns="columns" :rows="orderRows.slice(0, 6)" title="Recent Orders"/>
      </div>
    </div>

  </AdminLayout>
</template>

<script setup lang="ts">
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";
import AdminBestSellingProductCard from "@/components/widgets/AdminBestSellingProductCard.vue";
import AdminOrderDataTable from "@/components/data-tables/AdminOrderDataTable.vue";

import {ChevronRightIcon} from "lucide-vue-next"

import {analyticsOverviewData} from "@/helpers/other";
import {categoriesData, dishesData} from "@/helpers/dishes";

import type {ColumnType} from "@/types/util";
import type {OrderType} from "@/types/other";

import {toAlphaNumber} from "@/utils/format-numbers";
import {orderRows} from "@/utils/other";

let topCategoriesData = categoriesData.slice(0, 4)
let popularDishesData = dishesData.filter((dish) => dish.isPopular).slice(0, 3)


const columns: Array<ColumnType<OrderType>> = [
  {
    key: 'id',
    name: 'Order ID',
  },
  {
    key: 'dishId',
    name: 'Dish',
  },
  {
    key: 'amount',
    name: 'Total',
  },
]
</script>