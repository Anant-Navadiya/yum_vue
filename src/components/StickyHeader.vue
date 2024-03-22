<template>
  <header
      class="sticky inset-x-0 top-0 z-40 w-full items-center backdrop-blur transition-all duration-300"
      :class="scrollY >= 80 ? 'bg-white shadow-none dark:bg-default-50 lg:shadow-md' : 'bg-transparent'"
  >
    <slot/>
  </header>
</template>

<script lang="ts" setup>

import {onMounted, ref} from "vue";

const scrollPassed = ref<number>(0)
const scrollY = ref<number>(0)
const scrollHeight = ref<number>(0)

const handleScroll = () => {
  scrollY.value = window.scrollY
  scrollPassed.value = ((window.scrollY + window.innerHeight) * 100) / document.body.offsetHeight
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, {passive: true})
  scrollY.value = window.scrollY
  scrollHeight.value = document.body.offsetHeight
})

</script>
