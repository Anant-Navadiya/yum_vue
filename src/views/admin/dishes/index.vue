<template>
  <AdminLayout>
    <AdminPageTitle title="Dish Add" subtitle="Dish"/>

    <div class="grid grid-cols-1">
      <AdminDishDataTable title="Dishes List" button-text="Add Dish" button-link="admin.dishes.create"
                             :columns="columns" :rows="rows"/>
    </div>

  </AdminLayout>
</template>

<script lang="ts" setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";

import AdminDishDataTable from "@/components/data-tables/AdminDishDataTable.vue";

import type {ColumnType} from "@/types/util";
import type {DishType} from "@/types/food";
import type {AdminDishType} from "@/types/other";

import {dishesData} from "@/helpers/dishes";
import {adminDishListData} from "@/helpers/other";

const columns: Array<ColumnType<DishType & AdminDishType>> = [
  {
    key: 'name',
    name: 'Dish Name',
  },
  {
    key: 'categoryId',
    name: 'Category',
  },
  {
    key: 'price',
    name: 'Price',
  },
  {
    key: 'quantity',
    name: 'Quantity',
  },
  {
    key: 'createBy',
    name: 'Created By',
  },
  {
    key: 'status',
    name: 'Status',
  },
]

const rows = dishesData.map((dish, idx) => {
  return {
    ...dish,
    ...adminDishListData[idx],
  }
})
</script>
