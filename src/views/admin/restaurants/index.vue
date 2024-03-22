<template>
  <AdminLayout>
    <AdminPageTitle title="Restaurants List" subtitle="Restaurant"/>

    <div class="grid 2xl:grid-cols-4 md:grid-cols-2 gap-6 mb-6">
      <AdminRestaurantDetailCard v-for="(item,idx) in restaurantData" :key="idx" :restaurant="item"/>
    </div>

    <Pagination/>

  </AdminLayout>
</template>

<script lang="ts" setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";

import AdminRestaurantDetailCard from "@/components/widgets/AdminRestaurantDetailCard.vue";
import Pagination from "@/components/Pagination.vue";

import {restaurantData} from "@/helpers/other";

</script>
