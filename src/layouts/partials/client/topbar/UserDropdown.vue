<template>
  <div
      class="hs-dropdown relative inline-flex [--trigger:hover] [--placement:bottom]">
    <a
        class="hs-dropdown-toggle after:absolute hover:after:-bottom-10 after:inset-0 relative flex items-center text-base transition-all text-default-600 hover:text-primary"
        href="javascript:void(0)">
      <component :is="icon" class="w-5 h-5" :strokeWidth="2"/>
    </a>

    <div
        class="hs-dropdown-menu hs-dropdown-open:opacity-100 min-w-[200px] transition-[opacity,margin] mt-4 opacity-0 hidden z-20 bg-white shadow-[rgba(17,_17,_26,_0.1)_0px_0px_16px] rounded-lg border border-default-100 p-1.5 dark:bg-default-50"
    >
      <ul class="flex flex-col gap-1">

        <li v-for="(item,idx) in dropdownOptions" :key="idx">
          <router-link
              :to="{ name: item.route,params:item.params }"
              class="flex items-center gap-3 font-normal text-default-600 py-2 px-3 transition-all hover:text-default-700 hover:bg-default-100 rounded"
              target="_blank"
          >
            <component :is="item.icon" class="h-4 w-4"/>
            {{ item.name }}
          </router-link>
        </li>

      </ul>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type {UserDropdownType} from "@/types/other";

defineProps<UserDropdownType>()
</script>
