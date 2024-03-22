<template>
  <li :class="className">
    <router-link :class="linkClassName" :to="{name:item.name,params:item.params}" :target="item.target"
                 :data-menu-key="item.key">
      {{ item.label }}
    </router-link>
  </li>
</template>

<script setup lang="ts">
import type {SubMenus} from "@/types/menu";

const props = defineProps<SubMenus>()

</script>