<template>
  <AdminLayout>
    <AdminPageTitle title="Order List" subtitle="Orders"/>

    <div class="grid xl:grid-cols-12 gap-6">
      <div class="xl:col-span-9">
        <div class="space-y-6">
          <div class="grid lg:grid-cols-3 sm:grid-cols-2 gap-6">
            <AdminOrderStatCard v-for="(item,idx) in orderStatData" :stat="item" :key="idx"/>
          </div>

          <div class="grid grid-cols-1">
            <AdminOrderDataTable title="Order History" :columns="columns" :rows="orderRows.slice(0,7)"/>
          </div><!-- end grid -->
        </div>
      </div><!-- end grid-cols -->

      <div class="xl:col-span-3">
        <div class="border border-default-200 rounded-lg">
          <div class="p-6">
            <div class="mb-6">
              <h2 class="text-xl text-default-800 font-semibold mb-4">Ongoing Orders</h2>
              <div class="relative">
                <span class="absolute top-1/2 start-2.5 -translate-y-1/2">
                  <CalendarIcon class="h-4 w-4 text-default-700"/></span>
                <span class="absolute top-1/2 end-2.5 -translate-y-1/2"><ChevronDownIcon
                    class="h-4 w-4 text-default-700"/></span>
                <Flatpickr id="datepicker-basic" :options="flatpickrOptions"
                           class="py-2 px-9 block w-full bg-transparent rounded-md border-default-200 text-sm text-default-700 font-medium focus:border-default-200 focus:ring-0"/>
              </div><!-- end relative -->
            </div>

            <div class="mb-6">
              <div class="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <h2 class="text-xl text-default-800 font-semibold mb-0.5">Waiting</h2>
                </div>
                <router-link :to="{name: ''}"
                   class="inline-flex items-center justify-center group gap-2 text-sm font-medium py-1.5 px-3 transition-all duration-300"><EyeIcon :size="18"></EyeIcon></router-link>
              </div><!-- end flex -->
              <div class="flex flex-col gap-4">
                <div class="flex items-center gap-4 bg-primary/10 p-2 rounded-lg">
                  <div class="h-16 w-16">
                    <img src="@/assets/images/dishes/small/bread.png">
                  </div>
                  <div class="">
                    <h6 class="text-base font-medium text-default-900 mb-1">Butter Bread</h6>
                    <p class="text-default-600 font-medium">$125 <span class="text-default-400 line-through">$150</span>
                    </p>
                  </div>
                </div><!-- end offer-item -->
                <div class="flex items-center gap-4 bg-primary/10 p-2 rounded-lg">
                  <div class="h-16 w-16">
                    <img src="@/assets/images/dishes/small/salad.png">
                  </div>
                  <div class="">
                    <h6 class="text-base font-medium text-default-900 mb-1">Fresh Salad</h6>
                    <p class="text-default-600 font-medium">$78 <span class="text-default-400 line-through">$89</span>
                    </p>
                  </div>
                </div><!-- end offer-item -->
              </div><!-- end flex -->
            </div>

            <div class="mb-6">
              <div class="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <h2 class="text-xl text-default-800 font-semibold mb-0.5">Waiting</h2>
                  <p class="text-xs text-default-400 font-medium">6.25 AM</p>
                </div>
                <a href="javascript:void(0)"
                   class="inline-flex items-center justify-center group gap-2 border border-yellow-500 text-yellow-500 text-sm font-medium rounded-full py-1.5 px-3 transition-all duration-300 hover:bg-yellow-500 hover:text-white">Being
                  Order</a>
              </div><!-- end flex -->
              <div class="flex flex-col gap-4">
                <div class="flex items-center gap-4 bg-primary/10 p-2 rounded-lg">
                  <div class="h-16 w-16">
                    <img src="@/assets/images/dishes/small/rice.png">
                  </div>
                  <div class="">
                    <h6 class="text-base font-medium text-default-900 mb-1">Curry Fried Rice</h6>
                    <p class="text-default-600 font-medium">$125 <span class="text-default-400 line-through">$150</span>
                    </p>
                  </div>
                </div><!-- end offer-item -->
                <div class="flex items-center gap-4 bg-primary/10 p-2 rounded-lg">
                  <div class="h-16 w-16">
                    <img src="@/assets/images/dishes/small//bbq.png">
                  </div>
                  <div class="">
                    <h6 class="text-base font-medium text-default-900 mb-1">Barbeque</h6>
                    <p class="text-default-600 font-medium">$78 <span class="text-default-400 line-through">$89</span>
                    </p>
                  </div>
                </div><!-- end offer-item -->
              </div><!-- end flex -->
            </div>

            <div class="">
              <div class="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <h2 class="text-xl text-default-800 font-semibold mb-0.5">Dinner</h2>
                  <p class="text-xs text-default-400 font-medium">08.30 PM</p>
                </div>
                <a href="javascript:void(0)"
                   class="inline-flex items-center justify-center group gap-2 border border-red-500 text-red-500 text-sm font-medium rounded-full py-1.5 px-3 transition-all duration-300 hover:bg-red-500 hover:text-white">Have
                  not order yet</a>
              </div><!-- end flex -->
              <div class="flex flex-col gap-4">

                <Dropzone />

              </div><!-- end flex -->
            </div>
          </div><!-- end p-6 -->
        </div><!-- end card -->
      </div><!-- end grid-cols -->
    </div><!-- end grid -->

  </AdminLayout>
</template>

<script lang="ts" setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";

import AdminOrderStatCard from "@/components/widgets/AdminOrderStatCard.vue";
import AdminOrderDataTable from "@/components/data-tables/AdminOrderDataTable.vue";

import { ChevronDownIcon, CalendarIcon, EyeIcon} from "lucide-vue-next";

import Flatpickr from "@/components/custom/Flatpickr.vue";
import Dropzone from "@/components/custom/Dropzone.vue";

import {orderStatData} from "@/helpers/orders";

import type {ColumnType} from "@/types/util";
import type {OrderType} from "@/types/other";

import {orderRows} from "@/utils/other";

const columns: Array<ColumnType<OrderType>> = [
  {
    key: 'date',
    name: 'Date',
  },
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
  {
    key: 'status',
    name: 'Status',
  },
]

const flatpickrOptions = {defaultDate: new Date()}
</script>
