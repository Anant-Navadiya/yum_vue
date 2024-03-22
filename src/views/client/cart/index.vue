<template>
  <ClientLayout>
    <ClientPageTitle title="Cart"/>

    <section class="py-6 lg:py-10">
      <div class="container">
        <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div class="col-span-1 lg:col-span-2">
            <div class="rounded-lg border border-default-200">
              <div class="border-b border-default-200 px-6 py-5">
                <h4 class="text-lg font-medium text-default-800">Shopping Cart</h4>
              </div>
              <div class="flex flex-col overflow-hidden">
                <div class="-m-1.5 overflow-x-auto">
                  <div class="inline-block min-w-full p-1.5 align-middle">
                    <div class="overflow-hidden">
                      <table class="min-w-full divide-y divide-default-200">
                        <thead class="bg-default-400/10">
                        <tr>
                          <th scope="col"
                              class="min-w-[14rem] px-5 py-3 text-start text-xs font-medium uppercase text-default-500">
                            Products
                          </th>
                          <th scope="col" class="px-5 py-3 text-start text-xs font-medium uppercase text-default-500">
                            Price
                          </th>
                          <th scope="col" class="px-5 py-3 text-start text-xs font-medium uppercase text-default-500">
                            Quantity
                          </th>
                          <th scope="col" class="px-5 py-3 text-center text-xs font-medium uppercase text-default-500">
                            Sub-Total
                          </th>
                        </tr>
                        </thead>
                        <tbody class="divide-y divide-default-200">
                        <AllCartItems/>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
              <div class="border-t border-default-200 px-6 py-5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <router-link
                      :to="{name:'dishes.index'}"
                      class="inline-flex items-center justify-center rounded-lg border border-primary px-5 py-3 text-center text-sm font-medium text-primary shadow-sm transition-all duration-500 hover:bg-primary hover:text-white"
                  >
                    Shop More
                  </router-link>
                </div>
              </div>
            </div>
          </div>
          <div>
            <CartTotal/>

            <CouponCodeForm/>
          </div>
        </div>
      </div>
    </section>
  </ClientLayout>
</template>

<script lang="ts" setup>
import ClientLayout from "@/layouts/ClientLayout.vue";
import ClientPageTitle from "@/layouts/partials/client/ClientPageTitle.vue";
import AllCartItems from "@/views/client/cart/AllCartItems.vue";
import CartTotal from "@/views/client/cart/CartTotal.vue";
import CouponCodeForm from "@/views/client/cart/CouponCodeForm.vue";
</script>
