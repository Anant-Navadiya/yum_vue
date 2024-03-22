<template>
  <div class="rounded-lg border border-default-200">
    <div class="overflow-hidden p-6 ">
      <div class="flex flex-wrap items-center gap-4 sm:justify-between lg:flex-nowrap">
        <h2 class="text-xl font-semibold text-default-800">{{ title }}</h2>
        <div class="flex flex-wrap items-center justify-end gap-2">

          <FilterDropdown filterType="Sort" :filter-options="sortFilterOptions"/>
          <FilterDropdown filterType="Status" :filter-options="statusFilterOptions"/>

        </div>
      </div>
    </div>
    <div class="relative overflow-x-auto">
      <div class="inline-block min-w-full align-middle">
        <div class="overflow-hidden">
          <table class="w-full divide-y divide-default-200">
            <thead class="bg-default-100">
            <tr class="text-start">

              <th v-for="(column,idx) in columns" :key="idx"
                  class="whitespace-nowrap px-6 py-3 text-start text-sm font-medium text-default-800">
                {{ column.name }}
              </th>

            </tr>
            </thead>
            <tbody class="divide-y divide-default-200">

            <tr v-for="(row,idx) in rows" :key="idx">


              <td v-for="(column,idx) in columns" :key="idx">

                <div v-if="column.key == 'dishId'"
                     class="whitespace-nowrap px-6 py-4 text-sm font-medium text-default-800">
                  <div class="flex items-center gap-4">
                    <div class="shrink">
                      <div class="h-18 w-18">
                        <img :src="row.dish?.images[0] ?? ''" class="h-full max-w-full" alt=""/>
                      </div>
                    </div>
                    <div class="grow">
                      <p class="mb-1 text-sm text-default-500">{{ row.dish?.name }}</p>
                      <div class="flex items-center gap-2">
                        <div class="flex gap-1.5">

                          <StarIcon :size="18" v-for="(star,idx) in Array.from(new Array(Math.floor(row.dish?.review.stars ?? 0)))"
                                    :key="idx" class="fill-yellow-400 text-yellow-400"/>

                          <StarIcon :size="18"
                              v-for="(star,idx) in Array.from(new Array(5 - Math.ceil(row.dish?.review.stars ?? 0)))"
                              :key="idx" class="text-default-400 text-yellow-400"/>

                        </div>
                        <h6 class="mt-1 text-xs text-default-500">({{ row.dish?.review.count }})</h6>
                      </div>
                    </div>
                  </div>
                </div>

                <div v-else-if="column.key == 'status'" class="px-6 py-4">
                  <span class="rounded-md px-3 py-1 text-xs font-medium"
                        :class="row[column.key] == 'paid' ? 'bg-green-500/10 text-green-500' : row[column.key] == 'refunded' ? 'bg-yellow-500/10 text-yellow-500 ' : 'bg-red-500/10 text-red-500'">{{
                      toSentenceCase(row[column.key])
                    }}</span>
                </div>

                <div v-else-if="column.key == 'id'"
                     class="whitespace-nowrap px-6 py-4 text-sm font-medium text-default-500 hover:text-primary-500">
                  <router-link :to="`/admin/orders/${row.id.slice(1)}`">{{ row.id.toUpperCase() }}</router-link>
                </div>

                <div v-else-if="column.key == 'amount'" class="whitespace-nowrap px-6 py-4 text-sm font-medium text-default-500">
                  {{ column.key == 'amount' && '$' }}
                  {{ row[column.key] }}
                </div>

                <div v-else class="whitespace-nowrap px-6 py-4 text-sm font-medium text-default-500">
                  {{ row[column.key] }}
                </div>

              </td>

            </tr>

            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import FilterDropdown from "@/components/filters/DemoFilterDropdown.vue";
import {StarIcon} from "lucide-vue-next"

import {toSentenceCase} from "@/utils/change-casing";

import type {ColumnType} from "@/types/util";
import type {DishType} from "@/types/food";
import type {OrderType} from "@/types/other";

type DataTableProps = {
  id: string
  dish?: DishType
}

type OrderDataTableProps<T extends DataTableProps> = {
  rows: T[]
  columns: Array<ColumnType<T>>
  title: string
}

defineProps<OrderDataTableProps<OrderType>>()

const sortFilterOptions = ['Ascending', 'Descending']

const statusFilterOptions = ['All', 'Paid', 'Cancelled', 'Refunded']
</script>

