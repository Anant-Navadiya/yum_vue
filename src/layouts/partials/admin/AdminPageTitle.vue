<template>
  <div class="flex items-center justify-between w-full mb-6">

    <h4 v-if="title" class="text-xl font-medium">
      {{ title }}
    </h4>

    <ol aria-label="Breadcrumb" class="hidden md:flex items-center whitespace-nowrap min-w-0 gap-2">

      <li v-if="subtitle" class="text-sm">
        <a class="flex items-center gap-2 align-middle text-default-800 transition-all leading-none hover:text-primary-500"
           href="javascript:void(0)">
          {{ subtitle }}
          <ChevronRightIcon class="w-4 h-4"/>
        </a>
      </li>

      <li v-if="title" aria-current="page"
          class="text-sm font-medium text-primary truncate leading-none hover:text-primary-500">
        {{ title }}
      </li>

    </ol>
  </div>
</template>

<script lang="ts" setup>
import {ChevronRightIcon} from "lucide-vue-next";

defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    required: true
  },
})
</script>

