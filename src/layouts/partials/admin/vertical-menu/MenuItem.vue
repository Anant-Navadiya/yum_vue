<template>
  <li :class="className">
    <router-link :class="linkClassName" :to="{name:item.name,params:item.params}" :target="item.target"
                 :data-menu-key="item.key">
      <component :is="menuIcon" :size="item.icon ? 20 : 24"/>
      {{ item.label }}
    </router-link>
  </li>
</template>

<script setup lang="ts">
import type {AdminSubMenus} from "@/types/menu";
import {type Icon as IconType, DotIcon} from "lucide-vue-next"

const props = defineProps<AdminSubMenus>()
const menuIcon: IconType = props.item.icon ?? DotIcon

</script>