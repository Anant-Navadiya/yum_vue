<template>
  <li :class="className">
    <button
        :class="cn('hs-accordion-toggle flex w-full items-center gap-x-3.5 rounded-md px-4 py-3 text-sm text-default-700 hover:bg-default-100', {active: open})"
        :aria-expanded="open"
        :data-menu-key="item.key"
        @click="toggleMenuItem"
    >
      <component :is="menuIcon" :size="20"/>
      {{ item.label }}
      <ChevronDownIcon :size="16" class="ms-auto transition-all hs-accordion-active:rotate-180"/>
    </button>

    <div class="hs-accordion-content w-full overflow-hidden transition-[height] open" :class="{'hidden':!open}">
      <ul class="mt-2 space-y-2">

        <template v-for="(child, idx) in item.children ?? []" :key="idx">

          <MenuItemWithChildren
              v-if="child.children"
              :item="child"
              class="hs-accordion"
              :toggleMenu="toggleMenu"
              :activeMenuItems="activeMenuItems"
              :link-class-name="cn(linkClassName ?? '', {active: activeMenuItems?.includes(child.key)})"
          />

          <MenuItem
              v-else
              :item="child"
              :class="cn('group', {active: activeChild.length > 0 ? activeChild[0].key == child.key : false})
          "
              :link-class-name="cn(linkClassName ?? '', 'group-[.active]:text-primary group-[.active]:bg-primary/10')"
          />

        </template>

      </ul>
    </div>
  </li>
</template>

<script setup lang="ts">
import MenuItem from "@/layouts/partials/admin/vertical-menu/MenuItem.vue";
import {onMounted, ref} from "vue";
import {ChevronDownIcon} from "lucide-vue-next"

import type {AdminSubMenus, MenuItemType} from "@/types/menu";
import {cn} from "@/utils/cn-merge";

import {type Icon as IconType, LayoutGridIcon} from "lucide-vue-next"
import router from "@/router";

const props = defineProps<AdminSubMenus>()

const activeChild = props.item.children?.filter((child) => {
  return router.resolve({name: child.name, params: child.params}).fullPath == router.currentRoute.value.fullPath
}) ?? [];

const open = ref(activeChild.length != 0)

const menuIcon: IconType = props.item.icon ?? LayoutGridIcon

onMounted(() => {
  if (props.activeMenuItems) {
    props.activeMenuItems.includes(props.item.key)
  }
})

const toggleMenuItem = () => {
  const status = !open.value
  open.value = status
  if (props.toggleMenu) {
    props.toggleMenu(props.item, status)
  }
  return false
}
</script>

