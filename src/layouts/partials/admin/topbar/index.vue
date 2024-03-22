<template>
  <header class="sticky top-0 z-40 flex h-18 w-full border-b border-default-200 bg-white dark:bg-default-50 lg:ps-64">
    <nav class="flex w-full items-center gap-4 px-6">
      <!-- Navigation Toggle (in Small Screen) -->
      <div class="lg:hidden flex">
        <button
            type="button"
            class="text-default-500 hover:text-default-600"
            data-hs-overlay="#application-sidebar"
            aria-controls="application-sidebar"
            aria-label="Toggle navigation"
        >
          <AlignJustifyIcon :size="24"></AlignJustifyIcon>
        </button>
      </div>

      <!-- Logo -->
      <div class="lg:hidden flex">
        <router-link :to="{name:'admin.dashboard'}">
          <img src="@/assets/images/logo-dark.png" alt="logo" class="h-10 w-full flex dark:hidden">
          <img src="@/assets/images/logo-light.png" alt="logo" class="h-10 w-full hidden dark:flex">
        </router-link>
      </div>

      <!-- Search Input -->
      <div class="lg:flex hidden">
        <label for="icon" class="sr-only">Search</label>
        <div class="relative lg:flex hidden">
          <input type="search"
                 class="ps-12 pe-4 py-2.5 block w-64 bg-default-50 text-default-600 border-default-200 rounded-full text-sm focus:border-primary focus:ring-primary"
                 placeholder="Search for items...">
          <span class="absolute start-4 top-2.5">
            <SearchIcon class="w-5 h-5 text-default-600"/>
                </span>
        </div>
      </div>

      <!-- Topbar Link and Dropdown Button -->
      <div class="flex items-center gap-4 ms-auto">

        <div class="lg:flex hidden">
          <LanguageDropdown/>
        </div>

        <!-- Fullscreen Button -->
        <div class="lg:flex hidden">
          <MaximizeScreen/>
        </div>

        <!-- Profile Button -->
        <!-- <div class="md:flex hidden">
          <router-link :to="{name:'admin.profile'}"
                       class="inline-flex flex-shrink-0 justify-center items-center gap-2 h-10 w-10 rounded-full font-medium text-default-700 align-middle bg-default-100 hover:text-primary transition-all text-xs">
            <UserIcon class="w-6 h-6"/> 
          </router-link>
        </div> -->

        <!-- Notification Dropdown -->
        <NotificationDropdown :notifications="notificationsData"/>

        <!-- Profile Dropdown -->
        <div class="flex">
            <ProfileDropdown/>
        </div>
      </div>
    </nav>
  </header>
</template>

<script lang="ts" setup>
import {
  UserIcon,
  AlignJustifyIcon,
  SearchIcon
} from "lucide-vue-next";
import NotificationDropdown from "@/layouts/partials/admin/topbar/NotificationDropdown.vue";
import MaximizeScreen from "@/layouts/partials/admin/topbar/MaximizeScreen.vue";
import LanguageDropdown from "@/layouts/partials/admin/topbar/LanguageDropdown.vue";
import ProfileDropdown from "@/layouts/partials/admin/topbar/ProfileDropdown.vue";

import {notificationsData} from "@/helpers/other";

</script>