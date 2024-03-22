<template>
  <div class="hs-dropdown relative inline-flex [--placement:bottom-right]">
    <button
        id="hs-dropdown-with-header"
        type="button"
        class="hs-dropdown-toggle inline-flex h-10 w-10 flex-shrink-0 items-center justify-center gap-2 rounded-full bg-default-100 align-middle text-xs font-medium text-default-700 transition-all hover:text-primary"
    >
      <GlobeIcon class="w-6 h-6"/>
    </button>
    <div
        class="hs-dropdown-menu duration mt-2 hidden min-w-[12rem] rounded-lg border border-default-200 bg-white p-2 opacity-0 shadow-md transition-[opacity,margin] hs-dropdown-open:opacity-100 dark:bg-default-50">
      <a v-for="(lang,idx) in languages" :key="idx"
         class="flex items-center gap-x-3.5 py-2 px-3 text-sm rounded transition-all hover:bg-default-100"
         href="javascript:void(0)">
        <img :src="lang.image" alt="user-image" class="h-4">
        <span class="align-middle">{{ lang.name }}</span>
      </a>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {GlobeIcon} from "lucide-vue-next";
import {languages} from "@/helpers/other";
</script>

