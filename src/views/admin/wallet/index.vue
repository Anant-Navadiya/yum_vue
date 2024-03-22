<template>
  <AdminLayout>
    <AdminPageTitle title="Wallet" subtitle="Admin"/>

    <div class="grid xl:grid-cols-4 gap-6">
      <div class="xl:col-span-3">
        <div class="grid lg:grid-cols-3 grid-cols-1 gap-6 mb-6">
          <div class="lg:col-span-2">

            <AdminWalletDetailCard/>

          </div><!-- end grid-col -->

          <div class="lg:col-span-1">
            <div class="space-y-6">
              <AdminWalletTurnoverCard title="Received Amount" :amount="23568.0" :change="23"/>
              <AdminWalletTurnoverCard title="Expenditure Amount" :amount="5631.5" :change="-5"/>
            </div><!-- end space-y-6 -->
          </div><!-- end grid-col -->
        </div><!-- end grid -->

        <div class="grid grid-cols-1">
          <AdminTransactionDataTable title="Transaction History" :columns="columns" :rows="transactionHistoryData"/>
        </div>
      </div><!-- end grid-col -->

      <div class="xl:col-span-1">
        <div class="border border-default-200 rounded-lg">
          <div class="p-6">
            <div class="bg-white rounded-lg shadow dark:bg-default-100 border border-default-100 mb-6">
              <div class="p-4 w-full">
                <span class="flex items-center justify-start gap-4 w-full">
                  <span class="shrink">
                    <span class="inline-flex h-12 w-12 rounded-full overflow-hidden">
                      <img src="@/assets/images/avatars/avatar3.png"
                           class="max-w-full h-full rounded-full">
                    </span>
                  </span>
                  <div class="flex items-center w-full">
                    <span class="grow text-start">
                      <span
                          class="block text-lg font-medium text-default-950">Kaiya Botosh</span>
                      <span class="block text-xs font-medium text-default-950">demoexample@mail.com</span>
                    </span>
                    <span class="shrink">
                      <ChevronDownIcon class="h-5 w-5"/>
                    </span>
                  </div>
                </span>
              </div>
            </div><!-- end flex -->

            <div class="text-center mb-6">
              <h6 class="text-lg text-default-600 font-semibold mb-2">Total Balance</h6>
              <h3 class="text-3xl text-default-900 font-semibold mb-2">$81,957.50</h3>
              <div class="flex items-center justify-center gap-2 mb-6">
                <span
                    class="inline-flex items-center justify-center h-8 w-8 rounded-full bg-green-500/20 text-green-500">
                  <TrendingUpIcon class="h-4 w-4"/>
                </span>
                <span class="text-base text-default-500 font-medium">23.47%</span>
              </div><!-- end flex -->
              <div class="flex items-center justify-center flex-wrap gap-4">
                <button
                    class="flex items-center justify-center gap-2 rounded-full border border-primary bg-primary px-10 py-3 text-center text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:border-primary-700 hover:bg-primary-500">
                  Send
                </button>
                <button
                    class="flex items-center justify-center gap-2 rounded-full border border-primary bg-primary px-10 py-3 text-center text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:border-primary-700 hover:bg-primary-500">
                  Received
                </button>
              </div><!-- end flex -->
            </div><!-- end text-center -->

            <div class="bg-white rounded-lg shadow dark:bg-default-100 border border-default-100 mb-6">
              <div class="p-4">
                <h6 class="text-lg text-default-900 font-semibold mb-3">Quick transfer</h6>
                <div class="flex flex-wrap 2xl:flex-nowrap items-center gap-2 mb-6">
                  <div class="flex flex-col items-center gap-1 cursor-pointer">
                    <div class="h-12 w-12">
                      <img src="@/assets/images/avatars/avatar3.png" class="rounded-full">
                    </div>
                    <p class="text-xs font-medium text-default-700">Hanna</p>
                  </div><!-- end flex -->
                  <div class="flex flex-col items-center gap-1 cursor-pointer">
                    <div class="h-12 w-12">
                      <img src="@/assets/images/avatars/avatar4.png" class="rounded-full">
                    </div>
                    <p class="text-xs font-medium text-default-700">Alena</p>
                  </div><!-- end flex -->
                  <div class="flex flex-col items-center gap-1 cursor-pointer">
                    <div class="h-12 w-12">
                      <img src="@/assets/images/avatars/avatar6.png" class="rounded-full">
                    </div>
                    <p class="text-xs font-medium text-default-700">Angel</p>
                  </div><!-- end flex -->
                  <div class="flex flex-col items-center gap-1 cursor-pointer">
                    <div class="h-12 w-12">
                      <img src="@/assets/images/avatars/avatar5.png" class="rounded-full">
                    </div>
                    <p class="text-xs font-medium text-default-700">Jhon</p>
                  </div><!-- end flex -->
                  <div class="flex flex-col items-center gap-1 cursor-pointer">
                    <div class="h-12 w-12">
                      <img src="@/assets/images/avatars/avatar1.png" class="rounded-full">
                    </div>
                    <p class="text-xs font-medium text-default-700">Jocelyn</p>
                  </div><!-- end flex -->
                </div><!-- end flex -->
                <div class="flex items-center gap-3">
                  <div class="grow">
                    <input type="text"
                           class="py-2.5 px-4 block w-full bg-transparent border-default-200 rounded-full text-sm focus:border-default-200 focus:ring-0"
                           placeholder="0">
                  </div><!-- end grow -->
                  <div class="shrink">
                    <button
                        class="flex items-center justify-center gap-2 rounded-full border border-primary bg-primary px-10 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:border-primary-700 hover:bg-primary-500">
                      Send
                    </button>
                  </div><!-- end shrink -->
                </div><!-- end flex -->
              </div>
            </div><!-- end card -->

            <div class="">
              <h6 class="relative inline-block text-lg text-default-900 font-semibold mb-3">Notifications <span
                  class="absolute top-1 start-full inline-flex items-center w-2 h-2 rounded-full bg-primary"></span>
              </h6>

              <div class="flex items-start flex-wrap sm:flex-nowrap gap-4 w-full mb-4">
                <div class="shrink">
                                        <span class="inline-flex h-12 w-12 rounded-full overflow-hidden">
                                            <img src="@/assets/images/avatars/avatar3.png"
                                                 class="max-w-full h-full rounded-full">
                                        </span>
                </div>
                <div class="flex items-center w-full">
                                        <span class="grow text-start">
                                            <span
                                                class="block text-lg font-medium text-default-900">Madelyn Torff</span>
                                            <span class="block text-xs font-medium text-default-600 mb-0.5">Just sent you $500</span>
                                            <span
                                                class="inline-block text-xs font-medium text-primary border-b border-primary">Click for more detail</span>
                                        </span>
                  <span class="text-sm text-default-800 font-medium shrink">Just now</span>
                </div>
              </div>
              <div class="flex items-start flex-wrap sm:flex-nowrap gap-4 w-full mb-4">
                <div class="shrink">
                                        <span
                                            class="inline-flex items-center justify-center h-12 w-12 bg-yellow-500/20 text-yellow-500 rounded-full overflow-hidden">
                                          <WalletIcon class="h-6 w-6"/>
                                        </span>
                </div>
                <div class="flex items-center w-full">
                                        <span class="grow text-start">
                                            <span
                                                class="block text-lg font-medium text-default-900">Madelyn Torff</span>
                                            <span class="block text-xs font-medium text-default-600 mb-0.5">Just sent you $500</span>
                                        </span>
                  <span class="text-sm text-default-800 font-medium shrink">Just now</span>
                </div>
              </div>

              <div class="flex justify-end gap-2">
                <a href="javascript:void(0)"
                   class="flex items-center justify-center gap-2 rounded-full border border-primary bg-primary px-6 py-2.5 text-center text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:border-primary-700 hover:bg-primary-500">Pay
                  now</a>
                <a href="javascript:void(0)"
                   class="flex items-center justify-center gap-2 rounded-full border border-primary px-6 py-2.5 text-center text-xs font-semibold text-primary shadow-sm transition-all duration-200 hover:border-primary hover:bg-primary hover:text-white">Later</a>
              </div>
            </div>
          </div><!-- end p-6 -->
        </div><!-- end card -->
      </div><!-- end grid-col -->
    </div><!-- end grid -->
  </AdminLayout>
</template>

<script lang="ts" setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";

import AdminWalletDetailCard from "@/components/widgets/AdminWalletDetailCard.vue";
import AdminWalletTurnoverCard from "@/components/widgets/AdminWalletTurnoverCard.vue";
import AdminTransactionDataTable from "@/components/data-tables/AdminTransactionDataTable.vue";

import {transactionHistoryData} from "@/helpers/other";

import type {ColumnType} from "@/types/util";
import type {TransactionType} from "@/types/other";

import {ChevronDownIcon, TrendingUpIcon, WalletIcon} from "lucide-vue-next";

const columns: Array<ColumnType<TransactionType>> = [
  {
    key: 'asset',
    name: 'Assets',
  },
  {
    key: 'type',
    name: 'Type',
  },
  {
    key: 'date',
    name: 'Date',
  },
  {
    key: 'status',
    name: 'Status',
  },
  {
    key: 'amount',
    name: 'Amount',
  },
]
</script>
