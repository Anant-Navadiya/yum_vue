<template>
  <AdminLayout>
    <AdminPageTitle title="Order Details" subtitle="Order"/>

    <div class="rounded-lg border border-default-200">
      <div class="p-6 flex flex-wrap items-center gap-3 border-b border-default-200">
        <h4 class="text-xl font-medium text-default-900" v-if="order">Order {{order.id}}</h4>
        <div class="flex flex-wrap items-center gap-3">
          <DotIcon :size="16"></DotIcon>
          <h4 class="text-sm text-default-600">September 23, 2023</h4>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <DotIcon :size="16"></DotIcon>
          <h4 class="text-sm text-default-600">3 Dishes</h4>
        </div>

        <router-link :to="{name:'admin.orders.index'}" class="ms-auto text-base font-medium text-primary">Back to List
        </router-link>
      </div>

      <div class="p-6">
        <div class="grid xl:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-6">

          <AdminOrderDetailCard title="Billing Address" :details="billingAddressDetails"/>

          <AdminOrderDetailCard title="Shipping Address" :details="shippingAddressDetails"/>

          <div>
            <TotalPayment/>
          </div>

          <div>
            <DeliveryDetail/>
          </div>

          <div class="xl:col-span-3 md:col-span-2">
            <OrderProgress/>

            <AdminOrderDetailDataTable :columns="columns" :rows="dishesData"/>
          </div>

          <div class="xl:col-span-1 md:col-span-2">
            <LogisticsDetails/>
          </div>
        </div>
      </div>
    </div>

  </AdminLayout>
</template>

<script lang="ts" setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";

import router from "@/router";
import {useRoute} from "vue-router";
import {onMounted, ref} from "vue";
import {getOrderHistoryById} from "@/helpers/data";
import type {ColumnType} from "@/types/util";
import type {DishType} from "@/types/food";
import type {OrderType} from "@/types/other";
import {dishesData} from "@/helpers/dishes";

import AdminOrderDetailCard from "@/components/widgets/AdminOrderDetailCard.vue";
import TotalPayment from "@/views/admin/orders/show/TotalPayment.vue";
import OrderProgress from "@/views/admin/orders/show/OrderProgress.vue";
import LogisticsDetails from "@/views/admin/orders/show/LogisticsDetails.vue";
import AdminOrderDetailDataTable from "@/components/data-tables/AdminOrderDetailDataTable.vue";
import DeliveryDetail from "@/views/admin/orders/show/DeliveryDetail.vue";
import { DotIcon } from "lucide-vue-next";


const route = useRoute()
const id = route.params.id

const columns: Array<ColumnType<DishType>> = [
  {
    key: 'name',
    name: 'Dish',
  },
  {
    key: 'price',
    name: 'Price',
  },
  {
    key: 'quantity',
    name: 'Quantity',
  },
]

let order = ref<OrderType|null>(null);

onMounted(() => {
  (async () => {
    const foundOrder = await getOrderHistoryById('#' + id)
    if (!foundOrder) {
      router.push({path: '/not-found'})
    } else {
      order.value = foundOrder
    }
  })()
})

const billingAddressDetails = {
  name: 'Jaylon Calzoni',
  address: '2123 Parker st. Allentown, New Mexico 123456',
  email: 'jaylon.calzoni@mail.com',
  phoneNo: '(123) 456-7890'
}

const shippingAddressDetails = {
  name: 'Ryan Westervelt',
  address: '2123 Parker st. Allentown, New Mexico 123456',
  email: 'ryanwestenvelt@mail.com',
  phoneNo: '(123) 456-7890'
}
</script>
