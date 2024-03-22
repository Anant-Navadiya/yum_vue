<template>
  <AdminLayout>
    <AdminPageTitle title="Sellers List" subtitle="Sellers"/>

    <AdminUserDataTable title="Sellers" button-text="Add new Sellers" button-link="admin.sellers.create"
                            :columns="columns" :rows="sellerData" table-for="sellers"/>
  </AdminLayout>
</template>

<script lang="ts" setup>

import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";
import AdminUserDataTable from "@/components/data-tables/AdminUserDataTable.vue";

import {sellerData} from "@/helpers/other";

import type {SellerType} from "@/types/food";
import type {ColumnType} from "@/types/util";


const columns: Array<ColumnType<SellerType>> = [
  {
    key: 'name',
    name: 'Customer Name',
  },
  {
    key: 'email',
    name: 'Email',
  },
  {
    key: 'contactNo',
    name: 'Phone',
  },
  {
    key: 'orders',
    name: 'Orders',
  },
  {
    key: 'orderTotal',
    name: 'Order Total',
  },
  {
    key: 'joiningDate',
    name: 'Customer Since',
  },
  {
    key: 'status',
    name: 'Status',
  },
]

</script>
