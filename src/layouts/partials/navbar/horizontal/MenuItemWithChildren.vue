<template>
  <li>
    <div class="hs-dropdown relative inline-flex [--placement:bottom]">
      <button
          :class="cn(
            'hs-dropdown-toggle inline-flex items-center rounded-full px-4 py-2 text-sm font-medium text-default-700 after:absolute after:inset-0 hover:text-primary hover:after:-bottom-10 lg:text-base',
            {'text-primary': open})"
          :aria-expanded="open"
          :data-menu-key="item.key"
          @click="toggleMenuItem"
      >
        {{ item.label }}
        <ChevronDownIcon class="ms-2 h-4 w-4"/>
      </button>
      <div
          class="hs-dropdown-menu z-10 mt-4 hidden min-w-[200px] rounded-lg border border-default-100 bg-white p-1.5 opacity-0 shadow-lg transition-[opacity,margin] hs-dropdown-open:opacity-100 dark:bg-default-50">
        <ul class="flex flex-col gap-1">

          <template v-for="(child, idx) in item.children ?? []" :key="idx">

            <MenuItemWithChildren
                v-if="child.children"
                :item="child"
                :toggleMenu="toggleMenu"
                :activeMenuItems="activeMenuItems"
                :link-class-name="cn(linkClassName ?? '', {'text-primary': activeChild.length>0?activeChild[0].key==child.key:false})"
            />

            <MenuItem
                v-else
                :item="child"
                :link-class-name="cn(linkClassName ?? '',{'text-primary': activeChild.length>0?activeChild[0].key==child.key:false})"
            />

          </template>

        </ul>
      </div>
    </div>
  </li>
</template>

<script setup lang="ts">
import MenuItem from "@/layouts/partials/navbar/horizontal/MenuItem.vue";

import {onMounted, ref} from "vue";
import {ChevronDownIcon} from "lucide-vue-next"

import type {SubMenus} from "@/types/menu";
import {cn} from "@/utils/cn-merge";
import router from "@/router";

const props = defineProps<SubMenus>()

const activeChild = props.item.children?.filter((child) => {
  return router.resolve({name: child.name, params: child.params}).fullPath == router.currentRoute.value.fullPath
}) ?? [];

console.info(router.resolve({name: props.item.name, params: props.item.params}).fullPath == router.currentRoute.value.fullPath)

const open = ref(activeChild.length != 0)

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
