<template>

  <!-- Offer/Help Menu -->
  <OfferBanner/>

  <!-- Main Navigation Menu -->
  <StickyHeader>
    <div class="lg:h-20 h-14 flex items-center">
      <div class="container">
        <div class="grid lg:grid-cols-3 grid-cols-2 items-center gap-4">
          <div class="flex">
            <!-- Mobile Menu Toggle Button -->
            <button class="lg:hidden block" data-hs-overlay="#mobile-menu">
              <MenuIcon
                  :strokeWidth="2"
                  class="w-7 h-7 text-default-600 me-4 hover:text-primary"
              ></MenuIcon>
            </button>

            <!-- Navbar Brand Logo -->
            <router-link to="/home">
              <img :src="logoDarkImg" alt="logo" class="h-10 flex dark:hidden"/>
              <img :src="logoLightImg" alt="logo" class="h-10 hidden dark:flex"/>
            </router-link>
          </div>

          <!-- Nevigation Menu -->
          <HorizontalMenu :menu-items="getHorizontalMenuItems()"/>


          <ul class="flex items-center justify-end gap-x-6">
            <!-- Search Form Input -->
            <li class="2xl:flex relative menu-item hidden">
              <input
                  class="ps-10 pe-4 py-2.5 block w-64 border-transparent placeholder-primary-500 rounded-full text-sm bg-primary-400/40 text-primary"
                  placeholder="Search for items..."
                  type="search"
              />
              <span class="absolute start-4 top-3">
                  <SearchIcon class="w-4 h-4 text-primary-500" :strokeWidth="2"></SearchIcon>
                </span>
            </li>

            <!-- Search Button (small screen) -->
            <li class="2xl:hidden flex menu-item">
              <button
                  data-hs-overlay="#mobileSearchSidebar"
                  class="relative flex text-base transition-all text-default-600 hover:text-primary"
              >
                <SearchIcon class="w-5 h-5" :strokeWidth="2"></SearchIcon>
              </button>
            </li>

            <!-- Cart Page link -->
            <CartAndWishList/>

            <!-- User Dropdown -->
            <li class="flex menu-item">
              <UserDropdown :dropdown-options="dropdownOptions" :icon="UserIcon"/>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </StickyHeader>


  <!-- Mobile Nav (Bottom Navbar) -->
  <TabNavigation/>

  <!-- Mobile Menu (Sidebar Menu) -->
  <div
      id="mobile-menu"
      class="hs-overlay hs-overlay-open:translate-x-0 hidden -translate-x-full fixed top-0 left-0 transition-all transform h-full max-w-[270px] w-full z-60 border-r border-default-200 bg-white dark:bg-default-50"
      tabindex="-1"
  >
    <div
        class="flex justify-center items-center border-b border-dashed border-default-200 h-16 transition-all duration-300"
    >
      <router-link :to="{ name: 'client.home' }">
        <img :src="logoDarkImg" alt="logo" class="h-10 flex dark:hidden"/>
        <img :src="logoLightImg" alt="logo" class="h-10 hidden dark:flex"/>
      </router-link>
    </div>
    <div class="h-[calc(100%-4rem)]" data-simplebar>
      <nav class="hs-accordion-group p-4 w-full flex flex-col flex-wrap">
        <VerticalMenu :menu-items="getClientVerticalMenuItems()"/>
      </nav>
    </div>
  </div>

  <!-- Topbar Search Modal (Small Screen) -->
  <div
      id="mobileSearchSidebar"
      class="hs-overlay hidden w-full h-full fixed top-0 left-0 z-60 overflow-x-hidden overflow-y-auto"
  >
    <div
        class="hs-overlay-open:mt-7 hs-overlay-open:opacity-100 hs-overlay-open:duration-500 mt-0 opacity-0 ease-out transition-all sm:max-w-lg sm:w-full m-3 sm:mx-auto"
    >
      <div class="flex flex-col bg-white shadow-sm rounded-lg">
        <div class="relative flex w-full">
            <span class="absolute start-4 top-3">
              <SearchIcon class="w-4 h-4 text-primary-500" :strokeWidth="2"></SearchIcon>
            </span>

          <input
              class="px-10 py-2.5 block w-full border-transparent placeholder-primary-500 rounded-lg text-sm bg-transparent text-primary-500"
              placeholder="Search for items..."
              type="search"
          />

          <button class="absolute end-4 top-3" data-hs-overlay="#mobileSearchSidebar">
            <XIcon class="w-4 h-4 text-primary-500" :strokeWidth="2"></XIcon>
          </button>
        </div>
      </div>
    </div>
  </div>

</template>

<script lang="ts" setup>
import OfferBanner from '@/layouts/partials/client/OfferBanner.vue'
import StickyHeader from "@/components/StickyHeader.vue";
import CartAndWishList from "@/layouts/partials/client/topbar/CartAndWishList.vue";
import UserDropdown from "@/layouts/partials/client/topbar/UserDropdown.vue";
import HorizontalMenu from "@/layouts/partials/navbar/horizontal/HorizontalMenu.vue";
import TabNavigation from "@/layouts/partials/client/topbar/TabNavigation.vue";
import VerticalMenu from "@/layouts/partials/navbar/vertical/VerticalMenu.vue";

import {
  MenuIcon,
  SearchIcon,
  UserIcon,
  XIcon,
  UserCircle, ShoppingCartIcon, HeartIcon, LogOutIcon
} from 'lucide-vue-next'

import {
  logoLightImg,
  logoDarkImg
} from '@/helpers/images'

import {getClientVerticalMenuItems, getHorizontalMenuItems} from "@/helpers/menu";
import type {DropdownOptionsType} from "@/types/other";

const dropdownOptions: DropdownOptionsType[] = [
  {
    name: 'Admin',
    icon: UserCircle,
    route: 'admin.dashboard'
  },
  {
    name: 'Cart',
    icon: ShoppingCartIcon,
    route: 'client.cart'
  },
  {
    name: 'Wishlist',
    icon: HeartIcon,
    route: 'client.wishlist'
  },
  {
    name: 'Log Out',
    icon: LogOutIcon,
    route: 'auth.logout'
  },
]
</script>