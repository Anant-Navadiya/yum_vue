<template>
  <div class="p-6 rounded-lg border border-default-200">
    <img :src="customer.photo" alt=""
         class="w-24 rounded-full p-1 border border-gray-200 bg-gray-100 dark:bg-gray-700 dark:border-gray-600">
    <h4 class="mb-1 mt-3 text-lg">{{ customer.name }}</h4>

    <div class="text-start mt-6">
      <h4 class="text-sm uppercase mb-2.5">About Me :</h4>
      <p class="text-gray-400 mb-6">
        Hi I'm Kaiya Botosh,has been the industry's standard dummy text ever since the
        1500s, when an unknown printer took a galley of type.
      </p>
      <p class="text-zinc-400 mb-3"><b>Full Name :</b> <span class="ms-2">{{ customer.name }}</span></p>

      <p class="text-zinc-400 mb-3"><b>Mobile :</b><span class="ms-2">{{ customer.contactNo }}</span></p>

      <p class="text-zinc-400 mb-3"><b>Email :</b> <span class="ms-2 ">{{ customer.email }}</span></p>

      <p class="text-zinc-400 mb-1.5"><b>Location :</b> <span class="ms-2">{{ customer.location }}</span></p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type {CustomerType} from "@/types/food";
import type {PropType} from "vue";

defineProps({
  customer: {
    type: Object as PropType<CustomerType>,
    required: true
  }
})
</script>
