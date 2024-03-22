<template>
  <div class="hs-dropdown relative inline-flex ">
    <button
        id="hs-dropdown-with-header"
        type="button"
        class="hs-dropdown-toggle inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-full align-middle text-xs font-medium text-default-700 transition-all"
    >
      <img class="inline-block h-10 w-10 rounded-full" alt="avatar" :src="avatar1Img"/>
      <div class="hidden text-start lg:block">
        <p class="text-sm font-medium text-default-700">Kaiya Botosh</p>
        <p class="mt-1 text-xs text-default-500">Admin</p>
      </div>
    </button>
    <div
        class="hs-dropdown-menu duration mt-2 hidden min-w-[12rem] rounded-lg border border-default-200 bg-white p-2 opacity-0 shadow-md transition-[opacity,margin] hs-dropdown-open:opacity-100 dark:bg-default-50">

      <div v-for="(item,idx) in profileDropdownItems" :key="idx">

        <hr v-if="profileDropdownItems.length - 1 == idx" class="-mx-2 my-2 border-default-200"/>

        <router-link
            :to="{name:item.link}"
            class="flex items-center gap-x-3.5 rounded-md px-3 py-2 text-sm text-default-800 hover:bg-default-100"
            :class="profileDropdownItems.length - 1 == idx && 'text-red-500 hover:bg-red-400/10'"
        >
          <component :is="item.icon" :size="16"/>
          {{ item.name }}
        </router-link>
      </div>

    </div>
  </div>
</template>

<script lang="ts" setup>
import {avatar1Img} from '@/helpers/images'
import type {Icon as IconType} from "lucide-vue-next"

import {
  UserIcon,
  NewspaperIcon,
  LogOutIcon,
  HomeIcon
} from "lucide-vue-next";

type ProfileDropdownItemType = {
  icon: IconType
  link: string
  name: string
}

const profileDropdownItems: ProfileDropdownItemType[] = [
  {
    icon: UserIcon,
    name: 'My Profile',
    link: 'admin.profile',
  },
  {
    icon: NewspaperIcon,
    name: 'Landing',
    link: 'landing',
  },
  {
    icon: HomeIcon,
    name: 'Home',
    link: 'client.home',
  },
  {
    icon: LogOutIcon,
    name: 'Log Out',
    link: 'auth.logout',
  },
]

</script>
