<template>
  <footer class="p-6 border-t border-default-200 absolute lg:start-64 start-0 end-0">
    <div class="grid lg:grid-cols-2 items-center gap-6">
      <p class="text-default-600 lg:text-start text-center">
        Designed, crafted and coded with <HeartIcon :size="16" class="inline h-4 w-4 text-red-500 fill-red-500"></HeartIcon> by Coderthemes.com
      </p>
    </div>
  </footer>
</template>

<script lang="ts" setup>
import {HeartIcon} from 'lucide-vue-next'
</script>
