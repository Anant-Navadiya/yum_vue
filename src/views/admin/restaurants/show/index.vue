<template>
  <AdminLayout>
    <AdminPageTitle title="Restaurant Details" subtitle="Restaurant"/>

    <div class="p-6 rounded-lg border border-default-200 mb-6">
      <img src="@/assets/images/restaurants/bg.png" class="w-full md:flex hidden">

      <div v-if="restaurant" class="flex md:items-end items-center gap-3 md:-mt-14">
        <img :src="restaurant.logo" alt="" class="w-28 h-28 bg-default-50 rounded-full">
        <div>
          <h4 class="text-base font-medium text-default-800 mb-1">{{ restaurant?.name ?? 'Restaurant Detail' }}</h4>
          <p class="text-sm text-default-600">Since 2013</p>
        </div>
      </div>
    </div>

    <div class="grid xl:grid-cols-3 grid-cols-1 gap-6">
      <div class="xl:col-span-2">
        <div class="p-6 rounded-lg border border-default-200 mb-6">
          <div class="flex justify-between">
            <h4 class="text-xl font-medium text-default-900">Cost & Usage by instance type</h4>

            <div class="hs-dropdown relative inline-flex [--placement:bottom-right]">
              <button type="button"
                      class="hs-dropdown-toggle flex items-center gap-2 font-medium text-default-700 text-sm py-2.5 px-4 xl:px-5 rounded-md bg-default-100 transition-all">
                Last Month
                <ChevronDownIcon class="h-4 w-4"/>
              </button><!-- end dropdown button -->

              <div
                  class="hs-dropdown-menu hs-dropdown-open:opacity-100 min-w-[200px] transition-[opacity,margin] mt-4 opacity-0 hidden z-20 bg-white shadow-[rgba(17,_17,_26,_0.1)_0px_0px_16px] dark:bg-default-50 rounded-lg border border-default-100 p-1.5">
                <ul class="flex flex-col gap-1">
                  <li><a
                      class="flex items-center gap-3 font-normal py-2 px-3 transition-all text-default-700 bg-default-100 rounded"
                      href="javascript:void(0)">Last Day</a></li>
                  <li><a
                      class="flex items-center gap-3 font-normal text-default-600 py-2 px-3 transition-all hover:text-default-700 hover:bg-default-100 rounded"
                      href="javascript:void(0)">Lat 6 Month</a></li>
                  <li><a
                      class="flex items-center gap-3 font-normal text-default-600 py-2 px-3 transition-all hover:text-default-700 hover:bg-default-100 rounded"
                      href="javascript:void(0)">Lat Year</a></li>
                </ul><!-- end dropdown items -->
              </div><!-- end dropdown menu -->
            </div>
          </div>

          <div class="w-100">
            <apexchart :height="370" :series="chartOptions.series" :options="chartOptions.options" class="apex-charts"
                       dir="ltr"/>
          </div>
        </div>

        <div class="rounded-lg border border-default-200 overflow-hidden">
          <AdminRestaurantMenuDataTable title="Menu" button-text="Add Dish" button-link="admin.dishes.create"
                                        :columns="columns" :rows="dishesData"/>
        </div>
      </div>


      <div class="xl:col-span-1">

        <div class="rounded-lg border border-default-200 mb-6">
          <div class="p-6 border-b border-b-default-300">
            <h4 class="text-xl font-medium text-default-900">Seller Personal Detail</h4>
          </div>

          <div class="px-6 py-5">
            <table cellpadding="10" v-if="seller">
              <tr>
                <td class="text-start text-base font-medium">Owner Name:</td>
                <td class="text-start">{{ seller.name }}</td>
              </tr>
              <tr>
                <td class="text-start text-base font-medium">Status:</td>
                <td class="text-start capitalize">{{ seller.status }}</td>
              </tr>
              <tr>
                <td class="text-start text-base font-medium">Email:</td>
                <td class="text-start">{{ seller.email }}</td>
              </tr>
              <tr>
                <td class="text-start text-base font-medium">Contact No:</td>
                <td class="text-start">{{ seller.contactNo }}</td>
              </tr>
              <tr>
                <td class="text-start text-base font-medium">Orders:</td>
                <td class="text-start">{{ seller.orders }}</td>
              </tr>
              <tr>
                <td class="text-start text-base font-medium">Location:</td>
                <td class="text-start">{{ seller.location }}</td>
              </tr>
            </table>
          </div>
        </div>

        <div class="rounded-lg border border-default-200 mb-6">
          <div class="p-6 border-b border-b-default-300">
            <h4 class="text-xl font-medium text-default-900">Customer Reviews</h4>
          </div>

          <div class="p-6">
            <div class="mb-6">
              <div class="flex items-center gap-2">
                <h5 class="text-sm">5</h5>
                <div class="flex bg-default-100 rounded-lg w-full h-2 overflow-hidden">
                  <div class="w-full bg-yellow-400 rounded-lg"></div>
                </div>
              </div>

              <div class="flex items-center gap-2">
                <h5 class="text-sm">4</h5>
                <div class="flex bg-default-100 rounded-lg w-full h-2 overflow-hidden">
                  <div class="w-4/5 bg-yellow-400 rounded-lg"></div>
                </div>
              </div>


              <div class="flex items-center gap-2">
                <h5 class="text-sm">3</h5>
                <div class="flex bg-default-100 rounded-lg w-full h-2 overflow-hidden">
                  <div class="w-3/5 bg-yellow-400 rounded-lg"></div>
                </div>
              </div>

              <div class="flex items-center gap-2">
                <h5 class="text-sm">2</h5>
                <div class="flex bg-default-100 rounded-lg w-full h-2 overflow-hidden">
                  <div class="w-2/5 bg-yellow-400 rounded-lg"></div>
                </div>
              </div>

              <div class="flex items-center gap-2">
                <h5 class="text-sm">1</h5>
                <div class="flex bg-default-100 rounded-lg w-full h-2 overflow-hidden">
                  <div class="w-1/5 bg-yellow-400 rounded-lg"></div>
                </div>
              </div>
            </div>

            <div class="flex justify-around mb-6">
              <div class="text-center">
                <h2 class="text-2xl font-medium text-default-900 mb-1">4.5
                  <StarIcon :size="18" class="inline-flex align-middle w-5 h-5 text-yellow-400 fill-yellow-400"/>
                </h2>
                <p class="block text-xs text-default-600">452 Reviews</p>
              </div>

              <div class="text-center">
                <h2 class="text-2xl font-medium text-default-900 mb-1">91%</h2>
                <p class="block text-xs text-default-600">Recommended</p>
              </div>
            </div>

            <div class="mb-4">
              <div class="flex gap-3 items-center mb-4">
                <img src="@/assets/images/avatars/avatar1.png" class="w-11 h-11 rounded-full">
                <div class="flex-grow">
                  <h4 class="text-xs text-default-700 mb-1">Kianna Stanton <span class="text-default-600">🇺🇸US</span>
                  </h4>
                  <h4 class="text-xs text-green-400">Verified Buyer</h4>
                </div>
                <div>
                  <StarIcon :size="18" class="inline-flex align-middle w-5 h-5 text-yellow-400 fill-yellow-400"/>
                  <StarIcon :size="18" class="inline-flex align-middle w-5 h-5 text-yellow-400 fill-yellow-400"/>
                  <StarIcon :size="18" class="inline-flex align-middle w-5 h-5 text-yellow-400 fill-yellow-400"/>
                  <StarIcon :size="18" class="inline-flex align-middle w-5 h-5 text-yellow-400 fill-yellow-400"/>
                  <StarIcon :size="18" class="inline-flex align-middle w-5 h-5 text-yellow-400 fill-yellow-400"/>
                </div>
              </div>

              <h5 class="text-sm text-default-600 mb-2">SO DELICIOUS 🍯💯</h5>
              <p class="text-sm text-default-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation.</p>
            </div>

            <div class="mb-4">
              <div class="flex gap-3 items-center mb-4">
                <img src="@/assets/images/avatars/avatar2.png" class="w-11 h-11 rounded-full">
                <div class="flex-grow">
                  <h4 class="text-xs text-default-700 mb-1">Ryan Rhiel Madsen <span class="text-default-600">🇺🇸US</span>
                  </h4>
                  <h4 class="text-xs text-green-400">Verified Buyer</h4>
                </div>
                <div>
                  <StarIcon :size="18" class="inline-flex align-middle w-5 h-5 text-yellow-400 fill-yellow-400"/>
                  <StarIcon :size="18" class="inline-flex align-middle w-5 h-5 text-yellow-400 fill-yellow-400"/>
                  <StarIcon :size="18" class="inline-flex align-middle w-5 h-5 text-yellow-400 fill-yellow-400"/>
                  <StarIcon :size="18" class="inline-flex align-middle w-5 h-5 text-yellow-400 fill-yellow-400"/>
                  <StarIcon :size="18" class="inline-flex align-middle w-5 h-5 text-yellow-400 fill-yellow-400"/>
                </div>
              </div>

              <h5 class="text-sm text-default-600 mb-2">SO DELICIOUS 🍯💯</h5>
              <p class="text-sm text-default-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation.</p>
            </div>

          </div>
        </div>

      </div>


    </div>
  </AdminLayout>
</template>

<script lang="ts" setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";
import AdminRestaurantMenuDataTable from "@/components/data-tables/AdminRestaurantMenuDataTable.vue";

import {ChevronDownIcon, StarIcon} from "lucide-vue-next"

import router from "@/router";
import {onMounted, ref} from "vue";
import {useRoute} from "vue-router";
import colors from 'tailwindcss/colors'

import type {DishType, RestaurantType} from "@/types/food";
import type {SellerType} from "@/types/food";
import type {ColumnType} from "@/types/util";

import {getRestaurantById, getSellerById} from "@/helpers/data";
import {dishesData} from "@/helpers/dishes";


const route = useRoute()
const id = route.params.id

const columns: Array<ColumnType<DishType>> = [
  {
    key: 'name',
    name: 'Dish',
  },
  {
    key: 'category',
    name: 'Category',
  },
  {
    key: 'price',
    name: 'Price',
  },
  {
    key: 'id',
    name: 'Order ID',
  },
  {
    key: 'review',
    name: 'Rating',
  },
]

let restaurant = ref<RestaurantType | null>(null);
let seller = ref<SellerType | null>(null);

onMounted(() => {
  (async () => {
        const foundRestaurant = await getRestaurantById(Number(id))
        let foundSeller
        if (foundRestaurant) foundSeller = await getSellerById(foundRestaurant.sellerId)

        if (!foundRestaurant || !foundSeller) {
          router.push({path: '/not-found'})
        } else {
          restaurant.value = foundRestaurant
          seller.value = foundSeller
        }
      }
  )()
})

const chartOptions = {
  series: [
    {
      name: "Orders",
      type: "area",
      data: [34, 65, 46, 68, 49, 61, 42, 44, 78, 52, 63, 67],
    },
    {
      name: "Earnings",
      type: "bar",
      data: [
        89.25, 98.58, 68.74, 108.87, 77.54, 84.03, 51.24, 28.57, 92.57, 42.36,
        88.51, 36.57,
      ],
    },
  ],
  options: {
    chart: {
      height: 370,
      type: "line",
      toolbar: {
        show: false,
      },
    },
    stroke: {
      curve: "smooth",
      dashArray: [0, 0, 8],
      width: [2, 0, 2.2],
    },
    fill: {
      opacity: [0.1, 0.9, 1],
    },
    markers: {
      size: 5,
      strokeWidth: 2,
      hover: {
        size: 9
      }
    },
    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
      labels: {
        style: {
          colors: '#90A4AE80',
        },
      },
      axisBorder: {
        show: true,
        color: '#90A4AE50',
      },
      axisTicks: {
        show: false,
      },
      // axisBorder: {
      //   show: false,
      // },
    },
    grid: {
      show: true,
      borderColor: '#90A4AE25',
      strokeDashArray: 5,
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
      padding: {
        top: 0,
        right: -2,
        bottom: 15,
        left: 10,
      },
    },

    yaxis: {
      labels: {
        style: {
          colors: '#90A4AE80',
        },
      },

    },
    legend: {
      show: true,
      horizontalAlign: "center",
      offsetX: 0,
      offsetY: -5,
      markers: {
        width: 9,
        height: 9,
        radius: 6,
      },
      itemMargin: {
        horizontal: 10,
        vertical: 0,
      },
    },
    plotOptions: {
      bar: {
        columnWidth: "30%",
        barHeight: "70%",
        borderRadius: 4,
      },
    },
    colors: [colors.sky[400], colors.emerald[400], colors.purple[400]],
    tooltip: {
      theme: 'dark',
      shared: true,
      y: [{
        formatter: function (y:number) {
          if (typeof y !== "undefined") {
            return y.toFixed(0);
          }
          return y;
        },
      },
        {
          formatter: function (y:number) {
            if (typeof y !== "undefined") {
              return "$" + y.toFixed(2) + "k";
            }
            return y;
          },
        },
        {
          formatter: function (y:number) {
            if (typeof y !== "undefined") {
              return y.toFixed(0) + " Sales";
            }
            return y;
          },
        },
      ],
    },
  }
}
</script>
