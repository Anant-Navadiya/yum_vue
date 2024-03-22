<template>
  <router-link :to="{name:buttonLink}"
               class="px-6 py-2.5 inline-flex text-white text-sm rounded-md bg-primary ">
    <Plus class="w-5 h-5 inline-flex align-middle me-2"/>
    {{ buttonText }}
  </router-link>
</template>

<script lang="ts" setup>
import {Plus} from "lucide-vue-next";

defineProps({
  buttonLink: {
    type: String,
    required: true
  },
  buttonText: {
    type: String,
    required: true
  }
})
</script>
