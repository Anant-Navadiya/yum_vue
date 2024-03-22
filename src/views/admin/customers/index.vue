<template>
  <AdminLayout>
    <AdminPageTitle title="Customers List" subtitle="Customers"/>


    <AdminUserDataTable title="Customers" button-text="Add a new Customer" button-link="admin.customers.create"
                            :columns="columns" :rows="customerData" table-for="customers"/>

  </AdminLayout>
</template>

<script lang="ts" setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";
import AdminUserDataTable from "@/components/data-tables/AdminUserDataTable.vue";

import {customerData} from "@/helpers/other";
import type {ColumnType} from "@/types/util";
import type {SellerType} from "@/types/food";

const columns: Array<ColumnType<SellerType>> = [
  {
    key: 'name',
    name: 'Name',
  },
  {
    key: 'contactNo',
    name: 'Phone',
  },
  {
    key: 'email',
    name: 'Email',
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