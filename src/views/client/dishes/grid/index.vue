<template>
  <ClientLayout>

    <ClientPageTitle title="Grid" subtitle="Dishes"/>

    <section class="py-6 lg:py-8">
      <div class="container">
        <div class="">
          <div class="gap-6 lg:flex">
            <MegaProductFilter/>

            <div class="relative lg:w-3/4">
              <div class="mb-10 flex flex-wrap items-center justify-between gap-4 md:flex-nowrap">
                <div class="flex flex-wrap items-center gap-4 md:flex-nowrap">
                  <button
                      class="inline-flex items-center gap-4 rounded-full border border-default-200 px-4 py-2.5 text-sm text-default-950 transition-all lg:hidden xl:px-5"
                      data-hs-overlay="#filter_Offcanvas"
                      type="button"
                  >
                    Filter
                    <Settings2Icon class="h-4 w-4"/>
                  </button>

                  <FoundResultsCount/>
                </div>

                <div class="flex items-center">
                  <DemoFilterDropdown :filter-options="['Latest', 'Featured', 'Rating', 'Popularity']"
                                      filter-type="Sort By"/>
                </div>
              </div>

              <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                <div class="order-1 sm:col-span-2 xl:order-2">
                  <div class="order-1 h-full sm:col-span-2 xl:order-2">
                    <DiscountCard discount="52% Discount" link="/dishes"/>
                  </div>
                </div>

                <DishesGrid/>
              </div>
            </div>
          </div>
          <Pagination/>
        </div>
      </div>
    </section>

  </ClientLayout>
</template>

<script lang="ts" setup>
import ClientLayout from "@/layouts/ClientLayout.vue";
import ClientPageTitle from "@/layouts/partials/client/ClientPageTitle.vue";
import MegaProductFilter from "@/components/filters/MegaProductFilter.vue";
import DemoFilterDropdown from "@/components/filters/DemoFilterDropdown.vue";
import DiscountCard from "@/components/widgets/DiscountCard.vue";
import DishesGrid from "@/views/client/dishes/grid/DishesGrid.vue";
import Pagination from "@/components/Pagination.vue";

import {Settings2Icon} from "lucide-vue-next"
import FoundResultsCount from "@/views/client/dishes/FoundResultsCount.vue";

</script>
