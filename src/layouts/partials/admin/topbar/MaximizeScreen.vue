<template>
  <button
      @click="toggleFullScreen"
      class="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center gap-2 rounded-full bg-default-100 align-middle text-xs font-medium text-default-700 transition-all hover:text-primary"
  >
    <MinimizeIcon v-if="fullScreenOn" :size="24"/>
    <MaximizeIcon v-else :size="24"/>
  </button>
</template>

<script lang="ts" setup>
import {MinimizeIcon, MaximizeIcon} from "lucide-vue-next";
import {ref} from "vue";

let fullScreenOn = ref<boolean>(false)
const toggleFullScreen = () => {
  const document: any = window.document
  if (!document.fullscreenElement && /* alternative standard method */ !document.mozFullScreenElement && !document.webkitFullscreenElement) {
    // current working methods
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen()
    } else if (document.documentElement.mozRequestFullScreen) {
      document.documentElement.mozRequestFullScreen()
    } else if (document.documentElement.webkitRequestFullscreen) {
      document.documentElement.webkitRequestFullscreen()
    }
    fullScreenOn.value = true
  } else {
    if (document.cancelFullScreen) {
      document.cancelFullScreen()
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen()
    } else if (document.webkitCancelFullScreen) {
      document.webkitCancelFullScreen()
    }
    fullScreenOn.value = false
  }
}

</script>
