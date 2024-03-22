<template>
  <div id="application-sidebar"
       class="hs-overlay fixed inset-y-0 start-0 z-60 hidden w-64 -translate-x-full transform overflow-y-auto border-e border-default-200 bg-white transition-all duration-300 hs-overlay-open:translate-x-0 dark:bg-default-50 lg:bottom-0 lg:right-auto lg:block lg:translate-x-0">
    <div class="sticky top-0 flex h-18 items-center justify-center border-b border-dashed border-default-200 px-6">
      <router-link :to="{ name: 'client.home'}">
        <img src="@/assets/images/logo-dark.png" alt="logo" class="h-10 flex dark:hidden">
        <img src="@/assets/images/logo-light.png" alt="logo" class="h-10 hidden dark:flex">
      </router-link>
    </div>

    <div class="h-[calc(100%-390px)]" data-simplebar>
      <VerticalMenu :menu-items="getAdminVerticalMenuItems()"/>
    </div>

    <ul class="admin-menu px-4 pt-10 flex flex-col gap-2">
      <li class="menu-item">
        <div
            class="flex flex-col items-center text-center p-4 text-sm text-default-700 rounded-md bg-no-repeat bg-cover bg-[url(../images/other/offer-bg.png)] bg-primary/5">
          <div
              class="h-16 w-16 border border-default-100 bg-white dark:bg-default-50 text-primary shadow-lg rounded-full flex items-center justify-center -mt-10 mb-4">
            <ZapIcon class="w-6 h-6"/>
          </div>
          <p class="text-sm text-default-700 mb-4">🔥 Upgrade Your Plan. Find Out here</p>
          <button
              class="px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded transition-all hover:bg-primary hover:text-white">
            Contact Support
          </button>
        </div>
      </li>

      <li class="menu-item">
        <router-link :to="{name:'admin.profile'}"
                     class="flex items-center gap-x-3.5 py-3 px-4 text-sm text-default-700 rounded-md hover:bg-default-100">
          <UserCircle2 class="w-5 h-5"/>
          Profile
        </router-link>
      </li>

      <li class="menu-item">
        <router-link
            class="flex items-center gap-x-3.5 py-3 px-4 text-sm text-red-700 rounded-md hover:bg-red-400/10 hover:text-red-800"
            :to="{name:'auth.login'}">
          <LogOutIcon class="w-5 h-5"/>
          Logout
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
import {
  ZapIcon,
  LogOutIcon,
  UserCircle2
} from "lucide-vue-next";

import VerticalMenu from "@/layouts/partials/admin/vertical-menu/VerticalMenu.vue";

import {getAdminVerticalMenuItems} from "@/helpers/menu";
</script>
