<template>
  <ClientLayout>
    <ClientPageTitle title="Dishes List" subtitle="Dishes"/>

    <section class="py-10">
      <div class="container">
        <div class="gap-6 lg:flex">
          <MegaProductFilter/>
          <div class="lg:w-3/4">
            <div class="mb-10 flex flex-wrap items-center justify-between gap-4 md:flex-nowrap">
              <div class="flex flex-wrap items-center gap-4 md:flex-nowrap">
                <button
                    type="button"
                    class="inline-flex items-center gap-4 rounded-full border border-default-200 px-4 py-2.5 text-sm text-default-950 transition-all lg:hidden xl:px-5"
                    data-hs-overlay="#filter_Offcanvas"
                >
                  Filter
                  <Settings2Icon class="h-4 w-4"/>
                </button>
                <FoundResultsCount/>
              </div>
              <div class="flex items-center">
                <DemoFilterDropdown :filter-options="['Latest', 'Featured', 'Release Date', 'Avg. Rating']"
                                    filter-type="Sort By"/>
              </div>
            </div>
            <div class="grid grid-cols-1 gap-5">
              <DishesList />
            </div>
          </div>
        </div>
        <Pagination/>
      </div>
    </section>

  </ClientLayout>
</template>

<script lang="ts" setup>

import ClientLayout from "@/layouts/ClientLayout.vue";
import ClientPageTitle from "@/layouts/partials/client/ClientPageTitle.vue";
import MegaProductFilter from "@/components/filters/MegaProductFilter.vue";
import FoundResultsCount from "@/views/client/dishes/FoundResultsCount.vue";
import Pagination from "@/components/Pagination.vue";
import DemoFilterDropdown from "@/components/filters/DemoFilterDropdown.vue";
import DishesList from "@/views/client/dishes/DishesList.vue";

import {Settings2Icon} from "lucide-vue-next";
</script>
