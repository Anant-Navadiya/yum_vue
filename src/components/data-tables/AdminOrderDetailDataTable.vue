<template>
  <div class="overflow-hidden rounded-lg border border-default-200">
    <div class="relative overflow-x-auto">
      <div class="inline-block min-w-full align-middle">
        <div class="overflow-hidden">
          <table class="min-w-full divide-y divide-default-200">
            <thead class="bg-default-400/10">
            <tr>

              <th v-for="(column,idx) in columns"
                  :key="idx"
                  scope="col"
                  class="whitespace-nowrap px-5 py-3 text-start text-xs font-medium uppercase text-default-500"
              >
                {{ column.name }}
              </th>

              <th scope="col"
                  class="whitespace-nowrap px-5 py-3 text-start text-xs font-medium uppercase text-default-500">
                Sub Total
              </th>
            </tr>
            </thead>
            <tbody class="divide-y divide-default-200">

            <tr v-for="(row,idx) in rows.slice(0,3)" :key="idx">

              <td v-for="(column,idx) in columns" :key="idx">
                <div v-if="column.key == 'name'" class="min-w-[190px] whitespace-nowrap px-5 py-3">
                  <div class="flex items-center gap-2">
                    <img :src="row.images[0]" class="h-18 w-18" alt="onion"/>
                    <h4 class="text-sm font-medium text-default-800">{{ row[column.key] }}</h4>
                  </div>
                </div>

                <div v-else-if="column.key == 'price'" class="whitespace-nowrap px-5 py-3 text-sm text-default-800">
                  {{ column.key == 'price' && '$' }}
                  {{ row[column.key] }}
                </div>

                <div v-else class="whitespace-nowrap px-5 py-3 text-sm text-default-800">
                  {{ column.key == 'quantity' && 'x' }}
                  {{ row[column.key] }}
                </div>
              </td>

              <td class="whitespace-nowrap px-5 py-3 text-sm text-default-800">
                $
                {{ row.price * row.quantity }}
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

import type {ColumnType} from "@/types/util";
import type {DishType} from "@/types/food";

type DataTableProps = {
  images: string[]
  price: number
  quantity: number
}

type OrderDetailsDataTableProps<T extends DataTableProps> = {
  rows: T[]
  columns: Array<ColumnType<T>>
}

defineProps<OrderDetailsDataTableProps<DishType>>()

</script>
