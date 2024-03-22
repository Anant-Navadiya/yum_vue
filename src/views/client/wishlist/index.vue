<template>
  <ClientLayout>
    <ClientPageTitle title="Wishlist"/>

    <section class="py-6 lg:py-10">
      <div class="container">
        <div class="divide-y divide-default-200 overflow-hidden rounded-lg border border-default-200 ">
          <AllWishList />
        </div>
      </div>
    </section>
    
  </ClientLayout>
</template>

<script lang="ts" setup>
import ClientLayout from "@/layouts/ClientLayout.vue";
import ClientPageTitle from "@/layouts/partials/client/ClientPageTitle.vue";
import AllWishList from "@/views/client/wishlist/AllWishList.vue";
</script>
