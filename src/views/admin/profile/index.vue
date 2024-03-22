<template>
  <AdminLayout>
    <AdminPageTitle title="Profile" subtitle="Admin"/>

    <div class="p-6 border rounded-lg border-default-200 mb-6">
      <PersonalDetailsForm/>
    </div>

    <div class="p-6 border rounded-lg border-default-200 mb-6">
      <CredentialsManagementForm/>
    </div>

    <div class="grid lg:grid-cols-2 gap-6">
      <BillingManagementForm/>

      <ShippingManagementForm/>
    </div>

  </AdminLayout>
</template>

<script lang="ts" setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";

import PersonalDetailsForm from "@/views/admin/profile/PersonalDetailsForm.vue";
import CredentialsManagementForm from "@/views/admin/profile/CredentialsManagementForm.vue";
import BillingManagementForm from "@/views/admin/profile/BillingManagementForm.vue";
import ShippingManagementForm from "@/views/admin/profile/ShippingManagementForm.vue";
</script>
