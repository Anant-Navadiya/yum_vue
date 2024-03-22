<template>
  <ClientLayout>
    <ClientPageTitle title="Checkout" subtitle="Order"/>

    <section class="py-6 lg:py-10">
      <div class="container">
        <BillingForm/>
      </div>
    </section>

  </ClientLayout>
</template>

<script lang="ts" setup>
import ClientLayout from "@/layouts/ClientLayout.vue";
import ClientPageTitle from "@/layouts/partials/client/ClientPageTitle.vue";
import BillingForm from "@/views/client/checkout/BillingForm.vue";
</script>
