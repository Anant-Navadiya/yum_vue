<template>
  <div class="border rounded-lg border-default-200">
    <div class="px-6 py-4 overflow-hidden ">
      <div class="flex flex-wrap md:flex-nowrap items-center justify-between gap-4">
        <h2 class="text-xl text-default-800 font-semibold">{{ title }}</h2>

        <div class="flex flex-wrap items-center gap-4">
          <FilterDropdown filterType="Sort" :filter-options="sortFilterOptions"/>

          <AdminAddButton :button-text="buttonText" :button-link="buttonLink"/>
        </div>
      </div>
    </div>

    <div class="relative overflow-x-auto">
      <div class="min-w-full inline-block align-middle">
        <div class="overflow-hidden">
          <table class="min-w-full divide-y divide-default-200">
            <thead class="bg-default-100">
            <tr class="text-start">
              <th v-for="(column,idx) in columns" :key="idx"
                  class="px-6 py-3 text-start text-sm whitespace-nowrap font-medium text-default-800">
                {{ column.name }}
              </th>
            </tr>
            </thead>
            <tbody class="divide-y divide-default-200">

            <tr v-for="(row,idx) in rows" :key="idx">

              <td v-for="(column,idx) in columns" :key="idx"
                  class="whitespace-nowrap px-6 py-4 text-sm font-medium text-default-800">
                <div v-if="column.key == 'categoryId'">
                  <div class="flex items-center gap-3">
                    <div class="h-12 w-12 shrink">
                      <img :src="row.images[0]" height="48" width="48" alt="" class="h-full max-w-full"/>
                    </div>
                    <p class="text-base text-default-500 transition-all ">{{ row.category.name }}</p>
                  </div>
                </div>

                <div v-else-if="column.key == 'name'" class="px-6 py-4">
                  <router-link :to="`/admin/dishes/${row['id']}`" class="flex items-center gap-3">
                    <p class="text-base text-default-500 transition-all hover:text-primary ">{{ row[column.key] }}</p>
                  </router-link>
                </div>

                <div v-else-if="column.key == 'status'" class="px-6 py-4">
                  <span class="rounded-md px-3 py-1 text-xs font-medium" :class="row[column.key] == 'published'
                    ? 'bg-green-500/10 text-green-500'
                    : row[column.key] == 'reviewing'
                      ? 'bg-yellow-500/10 text-yellow-500'
                      : 'bg-pink-500/10 text-pink-500'">{{ toSentenceCase(row[column.key]) }}</span>
                </div>

                <div v-else-if="column.key == 'price'"
                     class="whitespace-nowrap px-6 py-4 text-sm font-medium text-default-500">
                  {{ column.key == 'price' && '$' }}
                  {{
                    row[column.key]
                  }}
                </div>

                <div v-else class="whitespace-nowrap px-6 py-4 text-sm font-medium text-default-500">
                  {{
                    row.category ? row[column.key] : row.category.name
                  }}
                </div>
              </td>
            </tr>
<!-- 
            <tr v-for="(row, idx) in rows" :key="idx">
              <td class="px-6 py-4">
                <div class="flex gap-3">
                  <PencilIcon  class="cursor-pointer transition-colors hover:text-primary" />
                  <EyeIcon  class="cursor-pointer transition-colors hover:text-primary" />
                  <Trash2Icon class="cursor-pointer transition-colors hover:text-red-500" />
                </div>
              </td>
            </tr> -->

            </tbody><!-- end t-body -->
          </table><!-- end table -->
        </div><!-- end overflo-hidden -->
      </div><!-- end table-responsive -->
    </div>
  </div>
</template>

<script lang="ts" setup>
import type {ColumnType} from "@/types/util";
import type {CategoryType, DishType} from "@/types/food";

import FilterDropdown from "@/components/filters/DemoFilterDropdown.vue";
import AdminAddButton from "@/components/widgets/AdminAddButton.vue";

import {toSentenceCase} from "@/utils/change-casing";
import type{AdminDishType} from "@/types/other";
import { EyeIcon, PencilIcon, Trash2Icon } from "lucide-vue-next";

type DataTableProps = {
  category_id: DishType['category_id']
  images: DishType['images']
  category?: {
    name: CategoryType['name']
  }
}

type DishDataTableProps<T extends DataTableProps> = {
  rows: T[]
  columns: Array<ColumnType<T>>
  title: string
  buttonText: string
  buttonLink: string
}

defineProps<DishDataTableProps<DishType & AdminDishType>>()

const sortFilterOptions = ['Ascending', 'Descending', 'Trending', 'Recent']
</script>
