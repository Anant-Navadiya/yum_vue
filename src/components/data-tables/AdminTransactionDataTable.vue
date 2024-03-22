<template>
  <div class="overflow-hidden rounded-lg border border-default-200">
    <h2 class="px-6 py-4 text-lg font-semibold text-default-800">{{ title }}</h2>
    <div class="relative overflow-x-auto">
      <div class="inline-block min-w-full align-middle">
        <div class="overflow-hidden">
          <table class="min-w-full divide-y divide-default-200">
            <thead>
            <tr class="bg-default-100 text-start">

              <th v-for="(column,idx) in columns" :key="idx" scope="col"
                  class="px-6 py-3 text-start text-sm font-medium text-default-800">
                {{ column.name }}
              </th>

            </tr>
            </thead>
            <tbody class="divide-y divide-default-200">

            <tr v-for="(row,idx) in rows" :key="idx">

              <td v-for="(column,idx) in columns" :key="idx">
                <div v-if="column.key == 'status'" class="whitespace-nowrap px-6 py-4 text-sm font-medium">
                  <span class="rounded-md px-3 py-1 text-xs font-medium" :class="row[column.key] == 'cancelled'
                  ? 'text-red-500 bg-red-500/10'
                  : row[column.key] == 'refunded'
                  ? 'text-yellow-500 bg-yellow-500/10'
                  : 'text-green-500 bg-green-500/10'">{{ toSentenceCase(row[column.key]) }}</span>
                </div>

                <div v-else-if="column.key == 'amount'" class="whitespace-nowrap px-6 py-4 text-sm font-medium text-default-600">
                  {{ column.key == 'amount' && '$' }}
                  {{ row[column.key] }}
                </div>

                <div v-else class="whitespace-nowrap px-6 py-4 text-sm font-medium text-default-600">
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
import type {ColumnType} from "@/types/util";
import {toSentenceCase} from "@/utils/change-casing";

type DataGridTableProps<T> = {
  rows: T[]
  columns: Array<ColumnType<T>>
  title: string
}

defineProps<DataGridTableProps<any>>()
</script>

