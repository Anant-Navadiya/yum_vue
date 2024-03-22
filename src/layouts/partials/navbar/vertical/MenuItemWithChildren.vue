<template>
  <li :class="className">
    <button
        :class="cn(
          'hs-accordion-toggle flex w-full items-center gap-x-3.5 rounded-md px-2.5 py-2 text-sm font-medium text-default-700 hover:bg-default-100 hs-accordion-active:bg-default-100 hs-accordion-active:text-primary',
         {'text-primary': open})"
        :aria-expanded="open"
        :data-menu-key="item.key"
        @click="toggleMenuItem"
    >
      {{ item.label }}
      <ChevronDownIcon :size="20" class="ms-auto h-5 w-5 transition-all hs-accordion-active:rotate-180"/>
    </button>

    <div
        class="hs-accordion-content w-full overflow-hidden transition-[height]" :class="{'hidden':!open}">
      <ul class="ps-2 pt-2">

        <template v-for="(child, idx) in item.children ?? []" :key="idx">

          <MenuItemWithChildren
              v-if="child.children"
              :item="child"
              class="hs-accordion"
              :toggleMenu="toggleMenu"
              :activeMenuItems="activeMenuItems"
              :link-class-name="cn(linkClassName ?? '', {'text-primary': activeMenuItems?.includes(child.key)})"
          />

          <MenuItem
              v-else
              :item="child"
              :link-class-name="cn(linkClassName ?? '', {'text-primary': activeChild.length>0?activeChild[0].key==child.key:false})"
          />

        </template>

      </ul>
    </div>
  </li>
</template>

<script setup lang="ts">
import {onMounted, ref} from "vue";
import {ChevronDownIcon} from "lucide-vue-next"

import type {SubMenus} from "@/types/menu";
import {cn} from "@/utils/cn-merge";
import MenuItemWithChildren from "@/layouts/partials/navbar/horizontal/MenuItemWithChildren.vue";
import MenuItem from "@/layouts/partials/navbar/horizontal/MenuItem.vue";
import router from "@/router";

const props = defineProps<SubMenus>()

const activeChild = props.item.children?.filter((child) => {
  return router.resolve({name: child.name, params: child.params}).fullPath == router.currentRoute.value.fullPath
}) ?? [];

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

