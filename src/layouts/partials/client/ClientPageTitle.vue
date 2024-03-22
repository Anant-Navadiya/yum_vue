<template>
  <section class="lg:flex items-center hidden bg-default-400/10 h-14">
    <div class="container">
      <div class="flex items-center">
        <ol aria-label="Breadcrumb" class="flex items-center whitespace-nowrap min-w-0 gap-2">
          <li class="text-sm">
            <a class="flex items-center gap-2 align-middle text-default-800 transition-all leading-none hover:text-primary-500"
               href="javascript:void(0)">
              <HomeIcon class="w-4 h-4"/>
              Home
              <ChevronRightIcon class="w-4 h-4"/>
            </a>
          </li>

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
    </div>
  </section>
</template>

<script lang="ts" setup>
import {HomeIcon, ChevronRightIcon} from "lucide-vue-next";

defineProps({
  title: {
    type: String,
  },
  subtitle: {
    type: String,
  },
})
</script>

