<template>
  <AdminLayout>
    <AdminPageTitle title="Sellers Details" subtitle="Sellers"/>

    <div class="grid lg:grid-cols-3 grid-cols-1 gap-6">
      <div class="lg:col-span-1">

        <SellerDetailCard v-if="seller" :seller="seller"/>

      </div>

      <div class="lg:col-span-2" >
        <AdminOrderDataTable title="Sales Order history" :columns="columns" :rows="orderRows"/>
      </div>
    </div>
  </AdminLayout>
</template>

<script lang="ts" setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";
import SellerDetailCard from "@/components/widgets/SellerDetailCard.vue";
import AdminOrderDataTable from "@/components/data-tables/AdminOrderDataTable.vue";

import router from "@/router";
import {useRoute} from "vue-router";
import {onMounted, ref} from "vue";

import type {ColumnType} from "@/types/util";
import type {OrderType} from "@/types/other";
import {type SellerType} from "@/types/food";

import {getSellerById} from "@/helpers/data";
import {orderRows} from "@/utils/other";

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

let seller = ref<SellerType | null>(null);

onMounted(() => {
  (async () => {
    const foundSeller = await getSellerById(Number(id))
    if (!foundSeller) {
      router.push({path: '/not-found'})
    } else {
      seller.value = foundSeller
    }
  })()
})
</script>
