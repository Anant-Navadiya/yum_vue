<template>
  <div class="hs-dropdown relative inline-flex [--trigger:hover] [--placement:bottom]">
    <a class="hs-dropdown-toggle after:absolute hover:after:-bottom-10 after:inset-0 relative flex items-center text-base"
       href="javascript:void(0)">
      <img alt="Image" class="h-3.5 me-3" :src="usaImg">
      <span class="font-medium text-xs">English (USA)</span>
    </a>

    <div
        class="hs-dropdown-menu hs-dropdown-open:opacity-100 min-w-[140px] transition-[opacity,margin] mt-4 opacity-0 hidden z-50 bg-white shadow-[rgba(17,_17,_26,_0.1)_0px_0px_16px] rounded-lg border border-default-100 p-1.5 dark:bg-default-50">
      <ul class="flex flex-col gap-1" v-for="(language,idx) in languages" :key="idx">
        <li>
          <a class="flex items-center gap-2 font-normal text-default-600 py-2 px-3 transition-all hover:text-default-700 hover:bg-default-100 rounded"
             href="javascript:void(0)"><img alt="flag" class="h-4" :src="language.image">
            {{ language.name }}</a>
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {usaImg} from '@/helpers/images';
import {languages} from "@/helpers/other";
</script>