<template>
  <section class="py-10">
    <div class="container">
      <div class="flex items-center justify-center">
        <div>
          <div class="mb-10 flex h-full w-full justify-center">
            <img src="@/assets/images/other/error404.png" :width="450" :height="450" alt="not-found-image"
                 class="h-full max-w-full"/>
          </div>
          <div class="max-w-xl text-center">
            <h1 class="mb-4 text-5xl font-semibold text-default-800">Ooops...</h1>
            <h3 class="mb-4 text-2xl font-medium text-default-800">It’s look like you’re lost...</h3>
            <p class="mx-auto mb-8 max-w-xl text-base text-default-600">
              Something went wrong. It’s look that your requested could not be found. It’s look like the link is broken
              or the page is removed.
            </p>
            <div class="flex flex-wrap items-center justify-center gap-4">
              <GoBackButton/>
              <router-link
                  :to="{name:'client.home'}"
                  class="relative inline-flex w-1/2 items-center justify-center rounded-lg border border-primary px-6 py-3 text-base font-medium capitalize text-primary transition-all hover:bg-primary hover:text-white lg:w-2/6"
              >
                Go To home
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import GoBackButton from "@/components/GoBackButton.vue";
</script>
