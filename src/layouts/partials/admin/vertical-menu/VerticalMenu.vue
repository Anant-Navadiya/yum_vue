<template>
  <ul class="admin-menu hs-accordion-group flex w-full flex-col gap-1.5 p-4">


    <template v-for="(item,idx) in menuItems ?? []" :key="idx">

      <MenuItemWithChildren v-if="item.children"
                            :item="item"
                            class="hs-accordion"
                            :toggle-menu="toggleMenu"
                            :active-menu-items="activeMenuItems"
                            :link-class-name="cn('flex items-center gap-x-3.5 py-2 px-2.5 text-sm font-medium text-default-700 rounded-md hover:bg-default-100')"/>

      <MenuItem v-else
                :item="item"
                :class-name="cn('group', {active: activeMenuItems.includes(item.key)})"
                :link-class-name="cn(
                  'flex items-center gap-x-3.5 py-3 px-4 text-sm text-default-700 rounded-md hover:bg-default-100 group-[.active]:text-primary group-[.active]:bg-primary/10',{ active: activeMenuItems.includes(item.key) })"/>

    </template>


  </ul>
</template>

<script setup lang="ts">
import MenuItemWithChildren from "@/layouts/partials/admin/vertical-menu/MenuItemWithChildren.vue";
import MenuItem from "@/layouts/partials/admin/vertical-menu/MenuItem.vue";

import {onMounted, ref} from "vue";
import {useBrowserLocation} from "@vueuse/core";

import {findAllParent, findMenuItem, getMenuItemFromURL} from "@/helpers/menu";
import {type MenuItemType} from "@/types/menu";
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
