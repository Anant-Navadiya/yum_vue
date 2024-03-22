<template>
  <AdminLayout>
    <AdminPageTitle title="Customers Details" subtitle="Customers"/>

    <div class="grid lg:grid-cols-3 grid-cols-1 gap-6">
      <div class="lg:col-span-1" v-if="customer">
        <CustomerDetailCard :customer="customer"/>
      </div>

      <div class="lg:col-span-2">
        <AdminOrderDataTable title="Customer Order history" :columns="columns" :rows="orderRows"/>
      </div>
    </div>
  </AdminLayout>
</template>

<script lang="ts" setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";
import AdminOrderDataTable from "@/components/data-tables/AdminOrderDataTable.vue";

import router from "@/router";
import {onMounted, ref} from "vue";
import {useRoute} from "vue-router";

import type {SellerType} from "@/types/food";
import type {ColumnType} from "@/types/util";
import type {OrderType} from "@/types/other";

import {getSellerById} from "@/helpers/data";
import {orderRows} from "@/utils/other";
import CustomerDetailCard from "@/components/widgets/CustomerDetailCard.vue";


const route = useRoute()
const id = route.params.id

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
    name: 'Amount',
  },
  {
    key: 'status',
    name: 'Status',
  },
]

let customer = ref<SellerType | null>(null);

onMounted(() => {
  (async () => {
    const foundSeller = await getSellerById(Number(id))
    if (!foundSeller) {
      router.push({path: '/not-found'})
    } else {
      customer.value = foundSeller
    }
  })()
})

</script>
