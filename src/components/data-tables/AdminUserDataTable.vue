<template>
  <div class="rounded-lg border border-default-200">
    <div class="border-b border-b-default-200 px-6 py-4">
      <div class="flex flex-wrap items-center justify-between gap-6">
        <h2 class="text-xl font-medium text-default-900">{{ title }}</h2>

        <AdminAddButton :button-text="buttonText" :button-link="buttonLink"/>

      </div>
    </div>

    <div class="p-6">
      <div class="flex flex-wrap items-center justify-between gap-4">

        <div class="relative lg:flex hidden">
          <input type="search"
                 class="ps-12 pe-4 py-2.5 block w-64 bg-default-50/0 text-default-600 border-default-200 rounded-lg text-sm focus:border-primary focus:ring-primary"
                 placeholder="Search...">
          <span class="absolute start-4 top-2.5">
              <SearchIcon :size="16" class="w-5 h-5 text-default-600"/>
            </span>
        </div>

        <div class="flex flex-wrap items-center gap-2">

          <FilterDropdown filter-type="Sort" :filter-options="sortFilterOptions"/>

          <div class="relative">
              <span class="absolute top-1/2 start-2.5 -translate-y-1/2">
                <CalendarDaysIcon :size="16" class="h-4 w-4 text-default-700"/>
              </span>
            <span class="absolute top-1/2 end-2.5 -translate-y-1/2">
                <ChevronDownIcon :size="16" class="h-4 w-4 text-default-700"/>
              </span>
            <Flatpickr id="datepicker-basic" :options="flatpickrOptions"
                       class="py-2.5 w-40 px-9 block bg-default-100 rounded-md border-0 text-sm text-default-700 font-medium focus:border-default-200 focus:ring-0"/>
          </div>

          <FilterDropdown filter-type="Status" :filter-options="statusFilterOptions"/>

        </div>
      </div>
    </div>
    <div class="relative overflow-x-auto border-t border-default-200">
      <div class="inline-block min-w-full align-middle">
        <div class="overflow-hidden">
          <table class="min-w-full divide-y divide-default-200">
            <thead class="bg-default-100">
            <tr>
              <th scope="col" class="max-w-[1rem] px-6 py-4">
                <div class="flex h-5 items-center">
                  <input
                      id="hs-table-search-checkbox-all"
                      type="checkbox"
                      class="form-checkbox h-5 w-5 rounded border border-default-300 bg-transparent text-primary focus:border-primary-300 focus:ring focus:ring-primary-200 focus:ring-opacity-50 focus:ring-offset-0"
                  />
                  <label htmlFor="hs-table-search-checkbox-all" class="sr-only">
                    Checkbox
                  </label>
                </div>
              </th>

              <th v-for="(column,idx) in columns" :key="idx"
                  scope="col"
                  class="whitespace-nowrap px-6 py-4 text-start text-sm font-medium text-default-500"
              >
                {{ column.name }}
              </th>

            </tr>
            </thead>
            <tbody class="divide-y divide-default-200">


            <tr v-for="(row,idx) in rows" :key="idx">
              <td class="whitespace-nowrap px-6 py-4">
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
                <div v-if="column.key == 'joiningDate'" class="whitespace-nowrap px-6 py-4 text-base text-default-800">
                  {{ row[column.key] }} |&nbsp;
                  <span class="text-xs">{{ row['joiningTime'] }}</span>
                </div>

                <div v-else-if="column.key == 'status'" class="whitespace-nowrap px-6 py-4">
                  <span class="rounded-md px-3 py-1 text-xs font-medium"
                        :class="row[column.key] == 'active' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'">{{
                      toSentenceCase(row[column.key])
                    }}</span>
                </div>

                <div v-else-if="column.key == 'orderTotal'"
                     class="whitespace-nowrap px-6 py-4 text-base text-default-800">
                  {{ column.key == 'orderTotal' && '$' }}
                  {{ row[column.key] }}
                </div>

                <div v-else-if="column.key == 'name'" class="whitespace-nowrap px-6 py-4 text-base text-default-800">
                  <router-link :to="`/admin/${tableFor}/${row.id}`">
                    {{ row[column.key] }}
                  </router-link>
                </div>

                <div v-else class="whitespace-nowrap px-6 py-4 text-base text-default-800">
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
import AdminAddButton from "@/components/widgets/AdminAddButton.vue";
import FilterDropdown from "@/components/filters/DemoFilterDropdown.vue";
import Flatpickr from "@/components/custom/Flatpickr.vue";

import {CalendarDaysIcon, ChevronDownIcon, SearchIcon} from "lucide-vue-next";
import type {ColumnType} from "@/types/util";
import type {UserType} from "@/types/food";
import {toSentenceCase} from "@/utils/change-casing";

type DataTableProps = {
  id: UserType['id']
  joiningTime: UserType['joiningTime']
}

type UserDataTableProps<T extends DataTableProps> = {
  rows: T[]
  columns: Array<ColumnType<T>>
  title: string
  buttonText: string
  buttonLink: string
  tableFor:string
}

defineProps<UserDataTableProps<UserType>>()

const sortFilterOptions = ['Ascending', 'Descending']

const statusFilterOptions = ['All', 'Active', 'Blocked']

const flatpickrOptions = {defaultDate: new Date()}
</script>
