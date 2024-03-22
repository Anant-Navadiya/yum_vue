<template>
  <AdminLayout>
    <AdminPageTitle title="Add Dish" subtitle="Dish"/>

    <div class="grid lg:grid-cols-3 gap-6">

      <div>
        <DishesUploader/>
      </div>

      <DishesCreateForm/>
    </div>
  </AdminLayout>
</template>

<script lang="ts" setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";
import DishesUploader from "@/views/admin/dishes/create/DishesUploader.vue";
import DishesCreateForm from "@/views/admin/dishes/create/DishesCreateForm.vue";
</script>
