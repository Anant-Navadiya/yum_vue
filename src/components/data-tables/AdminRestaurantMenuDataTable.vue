<template>
  <div class="overflow-hidden rounded-lg border border-default-200">
    <div class="border-b border-b-default-200 p-6">
      <h4 class="mb-4 text-xl font-medium text-default-900">{{ title }}</h4>
      <div class="flex flex-wrap items-center gap-4">

        <FilterDropdown filterType="Popular" :filter-options="['Best Seller', 'High to Low', 'Low to High']"/>
        <FilterDropdown filterType="Upload Date" :filterOptions="['Newest', 'Oldest']"/>
        <FilterDropdown filterType="Rating" :filterOptions="['Average', 'Good', 'Best']"/>

        <div class="ms-auto">
          <AdminAddButton :button-text="buttonText" :button-link="buttonLink"/>
        </div>
      </div>
    </div>
    <div class="overflow-x-auto">
      <div class="inline-block min-w-full align-middle">
        <div class="divide-y divide-default-200 rounded-lg">
          <div class="overflow-hidden">
            <table class="min-w-full divide-y divide-default-200">
              <thead class="bg-default-100/75">
              <tr>
                <th scope="col" class="px-4 py-3 pr-0">
                  <div class="flex h-5 items-center">
                    <input
                        id="hs-table-search-checkbox-all"
                        type="checkbox"
                        class="form-checkbox h-5 w-5 rounded border border-default-300 bg-transparent text-primary focus:border-primary-300 focus:ring focus:ring-primary-200 focus:ring-opacity-50 focus:ring-offset-0"
                    />
                    <label html-for="hs-table-search-checkbox-all" class="sr-only">
                      Checkbox
                    </label>
                  </div>
                </th>

                <th v-for="(column,idx) in columns" :key="idx"
                    scope="col"
                    class="whitespace-nowrap px-6 py-3 text-start text-base font-medium text-default-500"
                >
                  {{ column.name }}
                </th>

                <th scope="col" class="whitespace-nowrap px-6 py-3 text-start text-base font-medium text-default-500">
                  Actions
                </th>
              </tr>
              </thead>
              <tbody class="divide-y divide-default-200">

              <tr v-for="(row, idx) in rows" :key="idx">
                <td class="py-3 pl-4">
                  <div class="flex h-5 items-center">
                    <input
                        id="hs-table-search-checkbox-1"
                        type="checkbox"
                        class="form-checkbox h-5 w-5 rounded border border-default-300 bg-transparent text-primary focus:border-primary-300 focus:ring focus:ring-primary-200 focus:ring-opacity-50 focus:ring-offset-0"
                    />
                    <label html-for="hs-table-search-checkbox-1" class="sr-only">
                      Checkbox
                    </label>
                  </div>
                </td>


                <td v-for="(column,idx) in columns" :key="idx">

                  <div v-if="column.key == 'name'" class="whitespace-nowrap px-6 py-4">
                    <div class="flex items-start gap-3">
                      <img :src="row?.images[0] ?? ''" :height="48" :width="48" class="h-12 w-12 rounded-full" alt=""/>
                      <h5 class="text-base font-medium text-default-700 self-center">{{ row[column.key] }}</h5>
                    </div>
                  </div>

                  <div v-else-if="column.key == 'review'"
                       class="whitespace-nowrap px-6 py-4 text-base text-default-800">
                    <div className="flex items-center justify-start gap-1">
                      <StarIcon :size="18" v-for="(star,idx) in Array.from(new Array(Math.floor(row.review.stars ?? 0)))"
                                :key="idx" class="fill-yellow-400 text-yellow-400"/>

                      <StarIcon :size="18"
                          v-for="(star,idx) in Array.from(new Array(5 - Math.ceil(row.review.stars ?? 0)))"
                          :key="idx" class="text-yellow-400"/>
                    </div>

                  </div>

                  <div v-else-if="column.key == 'price'" class="whitespace-nowrap px-6 py-4 text-base text-default-800">
                    {{ column.key == 'price' && '$' }}{{ ' ' }}
                    {{ typeof row[column.key] == 'object' && row.category ? row.category.name : row[column.key] }}
                  </div>

                  <div v-else class="whitespace-nowrap px-6 py-4 text-base text-default-800">
                    {{ typeof row[column.key] == 'object' && row.category ? row.category.name : row[column.key] }}
                  </div>

                </td>


                <td class="whitespace-nowrap px-6 py-4 text-center">
                  <div class="hs-dropdown relative inline-flex [--placement:bottom-right]">
                    <button type="button"
                            class="hs-dropdown-toggle inline-flex font-medium text-default-600 transition-all">
                      <MoreVerticalIcon/>
                    </button>

                    <div
                        class="hs-dropdown-menu z-20 mt-4 hidden min-w-[150px] rounded-lg border border-default-100 bg-white p-1.5 opacity-0 shadow-[rgba(17,_17,_26,_0.1)_0px_0px_16px] transition-[opacity,margin] hs-dropdown-open:opacity-100 dark:bg-default-50">
                      <ul class="flex flex-col gap-1">
                        <li>
                          <button
                              class="flex w-full items-center gap-3 rounded px-3 py-2 font-normal text-default-600 transition-all hover:bg-default-100 hover:text-default-700">
                            Edit
                          </button>
                        </li>
                        <li>
                          <button
                              class="flex w-full items-center gap-3 rounded px-3 py-2 font-normal text-default-600 transition-all hover:bg-default-100 hover:text-default-700">
                            View
                          </button>
                        </li>
                        <li>
                          <button
                              class="flex w-full items-center gap-3 rounded px-3 py-2 font-normal text-default-600 transition-all hover:bg-default-100 hover:text-default-700">
                            Delete
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>
                </td>
              </tr>

              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>

import AdminAddButton from "@/components/widgets/AdminAddButton.vue";
import FilterDropdown from "@/components/filters/DemoFilterDropdown.vue";

import type {ColumnType} from "@/types/util";
import type {CategoryType, DishType} from "@/types/food";

import {MoreVerticalIcon, StarIcon} from "lucide-vue-next"

type DataTableProps = {
  images: DishType['images']
  name: DishType['name']
  review: DishType['review']
  category?: CategoryType
}

type RestaurantMenuDataTableProps<T extends DataTableProps> = {
  rows: T[]
  columns: Array<ColumnType<T>>
  title: string
  buttonText: string
  buttonLink: string
}

defineProps<RestaurantMenuDataTableProps<DishType>>()

</script>
