<template>
  <ul class="menu lg:flex items-center justify-center hidden relative">


    <template v-for="(item,idx) in menuItems" :key="idx">
      <MegaMenuDropdown v-if="item.isMega"/>

      <MenuItemWithChildren v-else-if="item.children" :item="item" :toggle-menu="toggleMenu"
                            :active-menu-items="activeMenuItems"
                            :link-class-name="cn('flex items-center font-normal text-default-600 py-2 px-3 transition-all hover:text-default-700 hover:bg-default-100 rounded')"/>

      <MenuItem v-else :item="item"
                :link-class-name="cn('inline-flex items-center text-sm lg:text-base font-medium text-default-800 py-2 px-4 rounded-full hover:text-primary',
                  { 'text-primary': activeMenuItems.includes(item.key) })"/>

    </template>


  </ul>
</template>

<script lang="ts" setup>
import MegaMenuDropdown from "@/layouts/partials/navbar/horizontal/MegaMenuDropdown.vue";
import MenuItemWithChildren from "@/layouts/partials/navbar/horizontal/MenuItemWithChildren.vue";
import MenuItem from "@/layouts/partials/navbar/horizontal/MenuItem.vue";

import {onMounted, ref} from "vue";
import {useBrowserLocation} from "@vueuse/core";

import type {MenuItemType} from "@/types/menu";
import {findAllParent, findMenuItem, getMenuItemFromURL} from "@/helpers/menu";

import {cn} from "@/utils/cn-merge";


type AppMenuProps = {
  menuItems: MenuItemType[]
}

const props = defineProps<AppMenuProps>()

const activeMenuItems = ref<string[]>([])

const location = useBrowserLocation()
const pathname = location.value.pathname

const toggleMenu = (menuItem: MenuItemType, show: boolean) => {
  if (show) {
    activeMenuItems.value = [menuItem['key']]
  }
}

const activeMenu = () => {

  const matchingMenuItem = getMenuItemFromURL(props.menuItems, pathname!)

  if (matchingMenuItem) {
    const activeMt = findMenuItem(props.menuItems, matchingMenuItem.key)
    if (activeMt) {
      activeMenuItems.value = [activeMt['key'], ...findAllParent(props.menuItems, activeMt)]
    }
  }
}

onMounted(() => {
  if (props.menuItems && props.menuItems.length > 0) activeMenu()
})
</script>
