<template>
  <AdminLayout>
    <AdminPageTitle title="Dish Edit" subtitle="Dish"/>
    <div class="grid lg:grid-cols-3 gap-6">
      <div>
        <DishesEditUploader/>
      </div>

      <DishesEditForm/>
    </div>
  </AdminLayout>
</template>

<script lang="ts" setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";
import DishesEditForm from "@/views/admin/dishes/edit/DishesEditForm.vue";
import DishesEditUploader from "@/views/admin/dishes/edit/DishesEditUploader.vue";
</script>
