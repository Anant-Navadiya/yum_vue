<template>
  <div class="border border-default-200 rounded-lg">
    <div class="p-6">
      <h3 class="text-lg font-semibold text-default-800 mb-6">Card Details</h3>
      <div
          class="grid lg:grid-cols-3 grid-cols-1 gap-x-6 gap-y-10 divide-y divide-default-200 lg:divide-y-0 lg:divide-x">
        <div class="lg:col-span-2 col-span-1">

          <AdminWalletCardSwiper :cards="cardsData"/>

          <div class="px-6">
            <div class="space-y-2">
              <div class="relative flex h-2 w-full overflow-hidden rounded-full bg-default-200">
                <div
                    class="w-[35%] flex h-full items-center justify-center bg-primary rounded-full text-white"
                    role="progressbar" aria-valuenow="35" aria-valuemin="0" aria-valuemax="100"></div>
              </div>
              <div class="flex flex-wrap gap-3 items-center justify-between">
                <div class="font-medium text-default-400">Weekly payment limit</div>
                <div class="text-sm font-medium text-default-950"><span
                    class="text-default-400">$11200.10</span> / $4000
                </div>
              </div>
            </div>
          </div>
        </div><!-- end grid-cols -->

        <div class="lg:col-span-1">
          <div class="pt-10 lg:pt-0 lg:ps-10 lg:text-end text-start">
            <h1 class="text-2xl font-semibold text-primary">$2850.75</h1>
            <p class="text-base mb-6">Current Balance</p>

            <h2 class="text-xl text-green-500 font-semibold">$4595.50</h2>
            <p class="text-base mb-6">Income</p>

            <h2 class="text-lg text-red-500 font-semibold mb-1">$412.40</h2>
            <p class="text-base mb-6">Outgoing</p>

            <div class="mb-4">
              <input type="checkbox" id="hs-basic-usage" v-model="isActive" @onchange="() => toggleActive()"
                     class="relative w-[3.25rem] h-7 bg-default-200 focus:ring-0 checked:bg-none checked:!bg-primary border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 appearance-none focus:ring-transparent before:inline-block before:w-6 before:h-6 before:bg-white before:translate-x-0 checked:before:translate-x-full before:shadow before:rounded-full before:transform before:transition before:ease-in-out before:duration-200">
              <label for="hs-basic-usage" class="sr-only">switch</label>
            </div>

            <p class="text-base">card {{isActive ? 'Activated' : 'Deactivated'}}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import AdminWalletCardSwiper from "@/components/swipers/AdminWalletCardSwiper.vue";
import {cardsData} from "@/helpers/other";
import {ref} from "vue";


const isActive = ref(true)

const toggleActive = () => {
  isActive.value = !isActive.value
}
</script>
