<template>
  <div class="">
    <form action="/target" id="my-dropzone"
      class="dropzone flex items-center justify-center bg-primary/10 border-dashed border-primary/50 p-0 min-h-0">
      <div class="fallback">
        <input type="file" name="file" />
      </div>
      <div class="dz-message needsclick w-full">
        <p class="text-sm text-primary">Drop here to add item</p>
      </div>
    </form>
  </div>
</template>

<script lang="ts" setup>
import Dropzone from 'dropzone'
import { onMounted } from "vue";

onMounted(() => {
  const ele = document.querySelector<HTMLElement>('.dropzone')
  if (ele) {
    new Dropzone(ele, {})
  }
})
</script>

