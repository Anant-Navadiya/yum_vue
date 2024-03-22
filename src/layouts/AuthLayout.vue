<template>
  <div class="bg-gradient-to-b from-primary/5 via-primary/5 to-primary/10">
    <div
        class="relative md:h-screen sm:py-16 py-36 flex items-center bg-gradient-to-b from-primary/5 via-primary/5 to-primary/10">
      <div class="container">

        <slot/>

      </div>

      <div>
        <div class="absolute top-1/2 -translate-y-1/3 start-0 end-0 w-full -z-10">
          <img src="@/assets/images/other/wave.png" class="w-full opacity-50 flex">
        </div>

        <div class="absolute top-0 end-0 hidden xl:flex h-5/6">
          <img src="@/assets/images/other/auth-bg.png" class="w-full z-0">
        </div>
      </div>

    </div>
  </div>
  <ThemeToggler/>
</template>

<script setup lang="ts">
import ThemeToggler from "@/components/ThemeToggler.vue";
</script>
