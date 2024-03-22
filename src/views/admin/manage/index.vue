<template>
  <AdminLayout>
    <AdminPageTitle title="Manage" subtitle="Admin"/>
    <div class="grid lg:grid-cols-12 grid-cols-1 gap-6">
      <div class="lg:col-span-5">
        <div class="space-y-6">
          <div class="border border-default-200 rounded-lg">
            <div class="p-5">
              <h3 class="text-lg font-semibold text-default-800 mb-4">Offer Zone</h3>
              <div class="space-y-4">
                <div class="bg-cyan-500/10 p-4 rounded-lg">
                  <div class="flex items-center justify-center">
                    <h4 class="shrink text-lg text-default-950 font-medium">Up to 50% OFF, Flat Discount and other <br
                        class="hidden md:block"> great offers</h4>
                    <div class="grow flex justify-end">
                      <img src="@/assets/images/icons/bag.svg" class="max-w-full h-full">
                    </div>
                  </div>
                </div><!-- end card -->
                <div class="bg-pink-500/10 p-4 rounded-lg">
                  <div class="flex items-center justify-center">
                    <h4 class="shrink text-lg text-default-950 font-medium">Up to 50% OFF, Flat Discount and other <br
                        class="hidden md:block"> great offers</h4>
                    <div class="grow flex justify-end">
                      <img src="@/assets/images/icons/special-offer.svg" class="max-w-full h-full">
                    </div>
                  </div>
                </div><!-- end card -->
              </div>
            </div>
          </div>

          <div class="border border-default-200 rounded-lg overflow-hidden">

            <div class="px-6 py-4">
              <h3 class="text-lg font-semibold text-default-800">Upcoming New Menu</h3>
            </div>

            <div class="h-[40rem] overflow-y-scroll custom-scroll">
              <div class="space-y-4 px-6 pb-6">

                <AdminUpcomingItemCard v-for="(item,idx) in upComingMenuData" :key="idx" :menu-item="item"/>

              </div>
            </div>
          </div>
        </div><!-- end space-y -->
      </div><!-- end grid-col -->

      <div class="lg:col-span-4">
        <div class="border border-default-200 rounded-lg">
          <div class="p-5">
            <h3 class="text-lg font-semibold text-default-800 mb-4">New Menu</h3>
            <div class="space-y-4">

              <AdminNewMenuCard v-for="(item,idx) in dishesData" :key="idx" :dish="item"/>

              <div class="text-end">
                <a href="javascript:void(0)"
                   class="inline-flex items-center justify-center gap-2 rounded-lg border border-primary bg-primary px-10 py-4 text-center text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:border-primary-700 hover:bg-primary-500">Add
                  Menu items</a>
              </div>
            </div>
          </div>
        </div>
      </div><!-- end grid-col -->

      <div class="lg:col-span-3">
        <div class="space-y-4">
          <div class="border border-default-200 rounded-lg">
            <div class="p-4">
              <h5 class="text-lg text-default-900 font-semibold mb-6">New Order</h5>

              <div class="flex items-center justify-center gap-4">
                <div class="w-1/4">

                  <apexchart id="new_order" height="80" :options="newOrderOptions.options"
                             :series="newOrderOptions.series"></apexchart>

                </div>
                <div class="w-4/5">
                  <p class="text-sm text-default-500 font-medium">34% Payment</p>
                  <h3 class="text-lg text-default-950 font-medium">Increase Orders</h3>
                </div>
              </div>
            </div>
          </div>

          <div class="border border-default-200 rounded-lg">
            <div class="p-4">
              <h5 class="text-lg text-default-900 font-semibold mb-6">Cancelled Orders</h5>

              <div class="flex items-center justify-center gap-4">
                <div class="w-1/4">
                  <apexchart id="cancelled_order" height="80" :options="cancelOrderOptions.options"
                             :series="cancelOrderOptions.series"></apexchart>
                </div>
                <div class="w-4/5">
                  <p class="text-sm text-default-500 font-medium">45% Payment</p>
                  <h3 class="text-lg text-default-950 font-medium">Decrease Order</h3>
                </div>
              </div>
            </div>
          </div>

          <div class="border border-default-200 rounded-lg">
            <div class="p-4 text-center">
              <div class="h-16 w-16 mx-auto mb-6">
                <img src="@/assets/images/icons/combo.svg" class="max-w-full h-full">
              </div>
              <h4 class="text-xl text-default-950 font-semibold mb-6">Add new Best food now</h4>
              <a href="javascript:void(0)"
                 class="inline-flex items-center justify-center gap-2 rounded-lg border border-primary bg-primary px-10 py-4 text-center text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:border-primary-700 hover:bg-primary-500">Add
                Food</a>
            </div>
          </div>

          <div class="rounded-lg bg-primary/10 bg-[url(../images/other/offer-bg3.png)]">
            <div class="p-4 text-center">
              <div class="flex items-center justify-center mb-10">
                <div class="w-1/2">
                  <h4 class="text-xl text-primary font-semibold -rotate-12">Today’s <br> Special <br> Menu</h4>
                </div>
                <div class="w-1/2">
                  <span
                      class="inline-flex items-center justify-center text-xl text-default-900 font-medium h-20 w-20 border-2 border-orange-400 rounded-full">
                    50% <br> OFF
                  </span>
                </div>
              </div>
              <div class="flex items-center justify-center mb-6">
                <img src="@/assets/images/other/filter-offer-dish-2.png" class="relative h-full max-w-full rounded-lg">
              </div>
              <a href="javascript:void(0)"
                 class="inline-flex w-auto items-center justify-center gap-2 rounded-lg border border-primary bg-primary px-10 py-3 text-center text-base font-semibold text-white shadow-sm transition-all duration-200 hover:border-primary-700 hover:bg-primary-500 xl:w-full">Manage
                </a>
            </div>
          </div>
        </div><!-- end space -->
      </div><!-- end grid-col -->
    </div><!-- end grid -->
  </AdminLayout>
</template>

<script lang="ts" setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";

import AdminUpcomingItemCard from "@/components/widgets/AdminUpcomingItemCard.vue";
import AdminNewMenuCard from "@/components/widgets/AdminNewMenuCard.vue";

import {upComingMenuData, dishesData} from "@/helpers/dishes";

const newOrderOptions = {
  series: [{data: [45, 80]}],
  options: {
    chart: {
      type: "bar",
      height: 80,
      sparkline: {enabled: true},
    },
    plotOptions: {
      bar: {
        columnWidth: "90%",
        borderRadius: 7,
      },
    },
    colors: ['#009400'],
    labels: [1, 2],
    xaxis: {crosshairs: {width: 4}},
    tooltip: {
      theme: 'dark',
      fixed: {enabled: false},
      x: {show: false},
      y: {
        title: {
          formatter: function () {
            return "";
          },
        },
      },
      marker: {show: false},
    },
  }
}

const cancelOrderOptions = {
  series: [{data: [45, 80]}],
  options: {
    chart: {
      type: "bar",
      height: 80,
      sparkline: {enabled: true},
    },
    plotOptions: {
      bar: {
        columnWidth: "90%",
        borderRadius: 7,
      },
    },
    colors: ['#D40000'],
    labels: [1, 2],
    xaxis: {crosshairs: {width: 4}},
    tooltip: {
      theme: 'dark',
      fixed: {enabled: false},
      x: {show: false},
      y: {
        title: {
          formatter: function () {
            return "";
          },
        },
      },
      marker: {show: false},
    },
  }
}

</script>