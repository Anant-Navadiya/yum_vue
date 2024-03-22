<template>
  <div class="border border-default-200 rounded-lg">
    <div class="p-6">
      <p class="text-base font-medium text-default-600 mb-6">{{ title }}</p>
      <h3 class="text-2xl font-semibold text-default-900 mb-6">$ {{ amount }}</h3>
      <div class="flex items-center gap-2">
        <span
            class="inline-flex items-center justify-center h-10 w-10 rounded-full"
            :class="change > 0 ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'">
          <TrendingUp v-if="change >= 0 " class="h-5 w-5"/>
          <TrendingDown v-else class="h-5 w-5" />
        </span>
        <span class="text-lg text-default-500 font-medium">{{ Math.abs(change) }}%</span>
      </div>
    </div>
  </div><!-- end cad -->
</template>

<script lang="ts" setup>
import {TrendingDown, TrendingUp} from "lucide-vue-next";

type TurnoverCardType = {
  title: string
  amount: number
  change: number
}

defineProps<TurnoverCardType>()
</script>
