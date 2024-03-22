<template>
  <div class="hs-dropdown relative inline-flex">
    <button
        type="button"
        class="hs-dropdown-toggle flex items-center gap-2 rounded-md bg-default-100 px-4 py-3 text-sm font-medium text-default-700 transition-all xl:px-5"
    >
      {{ filterType && filterType + ' : ' }} {{ selectedOption ?? '' }}
      <ChevronDownIcon :size="16"/>
    </button>
    <div
        class="hs-dropdown-menu z-20 mt-4 hidden min-w-[200px] rounded-lg border border-default-100 bg-white p-1.5 opacity-0 shadow-[rgba(17,_17,_26,_0.1)_0px_0px_16px] transition-[opacity,margin] hs-dropdown-open:opacity-100 dark:bg-default-50">
      <ul class="flex flex-col gap-1">

        <li v-for="(option, idx) in filterOptions" :key="idx">
              <span
                  @click="setSelectedOption(option)"
                  class="flex items-center gap-3 rounded px-3 py-2 font-normal transition-all hover:bg-default-100 hover:text-default-700"
                  :class="selectedOption == option ? ' bg-default-100 text-default-700' : 'text-default-600'"
              >
          {{ option }}
          </span>
        </li>

      </ul>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {ChevronDownIcon} from "lucide-vue-next"
import {ref} from "vue";

type DemoFilterDropdownType = {
  filterType?: string
  filterOptions: string[]
}

const props = defineProps<DemoFilterDropdownType>()

const selectedOption = ref<string>(props.filterOptions[0])

const setSelectedOption = (option: string) => {
  selectedOption.value = option
}
</script>