<template>
  <AdminTopbar/>
  <AdminMenu/>

  <div class="w-full lg:ps-64">
    <div class="p-6 page-content">

      <slot/>

    </div>
  </div>

  <AdminFooter/>
  <BackToTop/>
</template>

<script lang="ts" setup>
import AdminTopbar from "@/layouts/partials/admin/topbar/index.vue";
import AdminMenu from "@/layouts/partials/admin/vertical-menu/AdminMenu.vue";
import AdminFooter from "@/layouts/partials/admin/AdminFooter.vue";
import BackToTop from "@/layouts/partials/BackToTop.vue";
</script>

