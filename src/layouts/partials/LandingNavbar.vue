<template>
<header class="sticky top-0 inset-x-0 items-center z-40 w-full bg-transparent transition-all duration-300 backdrop-blur" id="navbar">
    <div class="h-16 flex items-center">
        <div class="container">
            <nav class="flex items-center justify-between gap-4">
                <div class="flex items-center gap-4">
                    <!-- Navbar Brand Logo -->
                    <router-link to="/">
                        <img :src="logoDarkImg" alt="logo" class="h-10 flex dark:hidden">
                        <img :src="logoLightImg" alt="logo" class="h-10 hidden dark:flex">
                    </router-link>
                </div>

                <!-- Navigation Menu -->
                <div class="flex-grow hidden lg:block mx-auto relative">
                    <ul class="menu flex items-center justify-center">
                        <!-- Contact us Link -->
                        <li class="menu-item">
                            <div class="flex items-center">
                                <a class="inline-flex items-center text-sm lg:text-base font-medium text-primary-500/75 py-2 px-4 rounded-full hover:text-primary-600" href="#home">Home</a>
                            </div>
                        </li>
                        <!-- Contact us Link -->
                        <li class="menu-item">
                            <div class="flex items-center">
                                <a class="inline-flex items-center text-sm lg:text-base font-medium  text-primary-500/75 py-2 px-4 rounded-full hover:text-primary-600" href="#demo">Demos</a>
                            </div>
                        </li>
                        <!-- Contact us Link -->
                        <li class="menu-item">
                            <div class="flex items-center">
                                <a class="inline-flex items-center text-sm lg:text-base font-medium  text-primary-500/75 py-2 px-4 rounded-full hover:text-primary-600" href="#features">Features</a>
                            </div>
                        </li>
                    </ul>
                </div>

                <div>
                    <a href="#demo" class="inline-flex items-center gap-2.5 text-white focus:outline-none font-semibold rounded text-sm px-4 py-2 text-center md:me-0  shadow-lg shadow-transparent transition-all duration-500 ease-in-out hover:-translate-y-[2px] bg-primary">
                        <ShoppingCartIcon :strokeWidth="2" class="h-5 w-5"></ShoppingCartIcon> Order Now
                    </a>
                </div>
            </nav>
        </div>
    </div>
</header>
</template>

<script lang="ts" setup>
import {
    logoDarkImg,
    logoLightImg
} from '@/helpers/images';
import {
    ShoppingCartIcon
} from 'lucide-vue-next';
import {
    onMounted
} from 'vue';

function initStickyNav() {
    function windowScroll() {
        const navbar = document.getElementById("navbar");
        if (navbar) {
            if (
                document.body.scrollTop >= 75 ||
                document.documentElement.scrollTop >= 75
            ) {
                navbar.classList.add("nav-sticky");
            } else {
                navbar.classList.remove("nav-sticky");
            }
        }
    }

    window.addEventListener("scroll", (ev) => {
        ev.preventDefault();
        windowScroll();
    });
}


onMounted(() => {
    initStickyNav();
})
</script>
@/helpers/images