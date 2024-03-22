<template>
  <div class="fixed lg:bottom-5 end-5 bottom-18 flex flex-col items-center bg-primary/25 rounded-full z-10">
    <button class=" w-8 flex justify-center items-center transition-all duration-500 translate-y-5 z-10"
            @click="backToTop" :class="isButtonVisible ? 'h-8 opacity-100' : 'h-0 opacity-0' ">
      <ChevronUp class="h-5 w-5 text-primary-500 mt-[-30px]"/>
    </button>
    <button class="rounded-full h-10 w-10 bg-primary text-white flex justify-center items-center z-20"
            @click="toggleTheme">
      <MoonIcon v-if="themeStore.theme==='light'" class="h-5 w-5"/>
      <SunIcon v-if="themeStore.theme==='dark'" class="h-5 w-5"/>
    </button>
  </div>
</template>

<script lang="ts" setup>
import {ChevronUp, MoonIcon, SunIcon} from "lucide-vue-next"
import {useThemeStore} from "@/stores/theme";
import {onMounted, ref} from "vue";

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

const backToTop = (e:any) => {
  e.preventDefault();
  window.scrollTo({top: 0, behavior: "smooth"});
}

let isButtonVisible = ref(false)

onMounted(() => {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 72) {
      isButtonVisible.value = true
    } else {
      isButtonVisible.value = false
    }
  })
})
</script>
