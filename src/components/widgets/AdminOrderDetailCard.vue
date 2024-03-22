<template>
  <div class="rounded-lg border border-default-200">
    <div class="p-4 border-b border-default-200">
      <h4 class="text-sm font-medium text-default-800">{{ title }}</h4>
    </div>

    <div class="p-4">
      <h4 class="text-base font-medium text-default-800 mb-1">{{ details.name }}</h4>
      <p class="text-sm text-default-600 mb-4">{{ details.address }}</p>

      <h4 class="text-base font-medium text-default-800 mb-1">Email</h4>
      <p class="text-sm text-default-600 mb-4">{{ details.email }}</p>

      <h4 class="text-base font-medium text-default-800 mb-1">Phone</h4>
      <p class="text-sm text-default-600 mb-4">{{ details.phoneNo }}</p>
    </div>
  </div>
</template>

<script lang="ts" setup>

import type {PropType} from "vue";

type OrderCardDetailsProps = {
  name: string
  address: string
  email: string
  phoneNo: string
}

defineProps({
  title: {
    type: String,
    required: true
  },
  details: {
    type: Object as PropType<OrderCardDetailsProps>,
    required: true
  }
})
</script>
