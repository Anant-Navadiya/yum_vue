<template>
  <div class="fixed lg:bottom-5 end-5 bottom-18 flex flex-col items-center bg-primary/25 rounded-full z-10">
    <button class="rounded-full h-10 w-10 bg-primary text-white flex justify-center items-center z-20"
            @click="toggleTheme">
      <SunIcon v-if="themeStore.theme==='light'" class="h-5 w-5"/>
      <MoonIcon v-if="themeStore.theme==='dark'" class="h-5 w-5"/>
    </button>
  </div>
</template>

<script lang="ts" setup>
import {MoonIcon, SunIcon} from "lucide-vue-next"
import {useThemeStore} from "@/stores/theme";

const themeStore = useThemeStore();

const toggleTheme = () => {
  const theme = themeStore.theme == 'light' ? 'dark' : 'light';
  themeStore.setTheme(theme);
  const html = document.getElementsByTagName('html')[0];
  if (theme == 'light') {
    html.classList.remove('dark');
  } else {
    html.classList.add('dark');
  }
}
</script>
