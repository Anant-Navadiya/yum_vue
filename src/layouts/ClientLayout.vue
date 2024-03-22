<template>
  <ClientTopbar/>
  <slot/>
  <ClientFooter/>
  <BackToTop/>
</template>

<script lang="ts" setup>
import ClientTopbar from '@/layouts/partials/client/topbar/index.vue'
import ClientFooter from '@/layouts/partials/client/ClientFooter.vue'
import BackToTop from "@/layouts/partials/BackToTop.vue";
</script>
