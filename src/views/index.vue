<template>
  <LandingNavbar />

  <section
    class="lg:pt-24 lg:pb-36 py-6 relative bg-gradient-to-t from-orange-600/20 via-orange-600/5 to-orange-600/0"
    id="home">
    <div class="absolute inset-0 "></div>
    <div class="container relative">
      <div class="grid lg:grid-cols-10 gap-12">
        <div class=" z-10 self-center lg:col-span-4">
          <div class="text-center lg:text-start">
            <h1
              class="lg:text-4xl/normal md:text-3xl/snug text-2xl font-medium capitalize  text-primary-950 dark:text-primary-50">
              Multipurpose <span class="text-primary font-semibold">Food</span> Client & Admin App with Tailwind
            </h1>

            <p class="mt-5">Discover the ease of having your preferred dishes delivered straight to your door. 🚪</p>

            <a
              class="w-auto inline-flex items-center font-semibold gap-2 px-6 py-2.5 rounded-full transition-all duration-300 text-white bg-primary hover:shadow-primary-200/10 hover:shadow-xl mt-10"
              href="#demo">View
              Demos
              <EyeIcon class="h-5 w-5" :strokeWidth="2"></EyeIcon>
            </a>
          </div>
        </div>

        <div class="relative flex items-center justify-center lg:col-start-6 lg:col-end-11">
          <img :src="demo1Img" class="mx-auto shadow-lg rounded-lg">
        </div>

      </div>
      <div class="text-center mt-20">
        <p class="text-2xl font-medium">Developed Using</p>
        <div class="inline-flex flex-wrap items-center justify-center gap-4 mt-8">
          <div class="w-16 h-16 flex justify-center items-center rounded-full bg-white dark:bg-default-200"
               v-for="(frame,idx) in frameworksData" :key="idx">
            <img :src="frame.icon" class="w-9 h-9">
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="py-20" id="demo">
    <div class="container">
      <div class=" mx-auto text-center mb-14">
          <span
            class="inline-flex text-base border-x-2 border-x-primary-600 text-primary-700 font-semibold px-2 rounded-full bg-primary-100  mb-2">Apps</span>
        <h2 class="text-3xl font-semibold text-default-950 mb-2.5">Client & Admin Apps</h2>
        <p class="text-base font-medium text-default-900">
          Empowering Food Business: Seamless Control for Clients, Effortless Management for Admins!
        </p>
      </div>

      <!-- =========== demos Section Start =========== -->

      <div class="grid lg:grid-cols-2 grid-cols-1 gap-8 justify-content-center" data-aos="fade-up"
           data-aos-duration="1000">
        <LandingDemoCard v-for="(preview,idx) in mainDemosData" :key="idx" :preview="preview" />
      </div>
    </div>
  </section>

  <section class="py-20">
    <div class="container">
      <div class=" mx-auto text-center mb-14">
          <span
            class="inline-flex text-base border-x-2 border-x-primary-600 text-primary-700 font-semibold px-2 rounded-full bg-primary-100 mb-2">User</span>
        <h2 class="text-3xl font-semibold text-default-950 mb-2.5">Client App</h2>
        <p class="text-base font-medium text-default-900">
          Instant Flavor, Effortless Ordering: Your Culinary Journey Starts Here with Our Food Client Web App!
        </p>
      </div>

      <div class="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8 justify-content-center" data-aos="fade-up"
           data-aos-duration="1000">
        <LandingDemoCard v-for="(preview,idx) in clientAppDemosData" :key="idx" :preview="preview" />
      </div>
    </div>
  </section>

  <section class="py-20" id="admin">
    <div class="container">
      <div class=" mx-auto text-center mb-14">
          <span
            class="inline-flex text-base border-x-2 border-x-primary-600 text-primary-700 font-semibold px-2 rounded-full bg-primary-100  mb-2">Control</span>
        <h2 class="text-3xl font-semibold text-default-950 mb-2.5">Admin Panel</h2>
        <p class="text-base font-medium text-default-900">
          Effortless Kitchen Management: Elevate Your Culinary Business with Our Admin Web App!
        </p>
      </div>

      <!-- =========== demos Section Start =========== -->
      <div class="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 justify-content-center" data-aos="fade-up"
           data-aos-duration="1000">
        <LandingDemoCard v-for="(preview,idx) in adminPanelDemosData" :key="idx" :preview="preview" />
      </div>
    </div>
  </section>

  <section class="py-20">
    <div class="container">
      <div class=" mx-auto text-center mb-14">
          <span
            class="inline-flex text-base border-x-2 border-x-primary-600 text-primary-700 font-semibold px-2 rounded-full bg-primary-100  mb-2">Security</span>
        <h2 class="text-3xl font-semibold text-default-950 mb-2.5">Auth Pages</h2>
        <p class="text-base font-medium text-default-900">
          Well, of course we would provide Authentication pages, which are just right for your App.
        </p>
      </div>

      <!-- =========== demos Section Start =========== -->
      <div class="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 justify-content-center" data-aos="fade-up"
           data-aos-duration="1000">
        <LandingDemoCard v-for="(preview,idx) in authDemosData" :key="idx" :preview="preview" />
      </div>
    </div>
  </section>

  <section class="py-20">
    <div class="container">
      <div class=" mx-auto text-center mb-14">
          <span
            class="inline-flex text-base border-x-2 border-x-primary-600 text-primary-700 font-semibold px-2 rounded-full bg-primary-100  mb-2">Helper</span>
        <h2 class="text-3xl font-semibold text-default-950 mb-2.5">Extra Pages</h2>
        <p class="text-base font-medium text-default-900">
          Beyond Taste: Explore Food Varieties with our Extra Pages Web App – Where Culinary Diversity Meets
          Innovation!
        </p>
      </div>

      <!-- =========== demos Section Start =========== -->
      <div class="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8 justify-content-center" data-aos="fade-up"
           data-aos-duration="1000">
        <LandingDemoCard v-for="(preview,idx) in extraDemosData" :key="idx" :preview="preview" />
      </div>
    </div>
  </section>

  <section class="py-20 bg-default-50/80" id="features">
    <div class="container">
      <div class=" mx-auto text-center mb-14">
          <span
            class="inline-flex text-base border-x-2 border-x-primary-600 text-primary-700 font-semibold px-2 rounded-full bg-primary-100  mb-2">Features</span>
        <h2 class="text-3xl font-semibold text-default-950 mb-2.5">Awesome Template Features</h2>
      </div>

      <div class="grid lg:grid-cols-4 md:grid-cols-2 gap-6">
        <LandingFeatureCard v-for="(feature,idx) in landingFeaturesData" :key="idx" :feature="feature" />
      </div>

      <p class="text-base text-center mt-6 font-medium text-primary-900">All these sounds yummy, right? Wait until you
        purchase it. 😉</p>
    </div>
  </section>

  <footer class="relative  bg-[url(../images/other/offer-bg.png)]">
    <div class="pt-20 pb-10" data-aos="fade-up" data-aos-duration="1000">
      <div class="container relative">
        <div class="text-center">
          <div class=" mx-auto mb-12">
            <a class="flex items-center justify-center" href="#">
              <img class="h-10" :src="logoDarkImg">
            </a>
            <h2 class="md:text-3xl text-xl font-semibold text-default-900 capitalize my-5">Get Food for yourself</h2>
            <p class="font-semibold text-default-800">Start working with <span class="text-primary">Food</span>
              to showcase your app to millions of people.</p>
          </div>

          <a
            class="inline-flex items-center gap-2.5 text-white focus:outline-none font-semibold rounded text-sm px-4 py-2 text-center md:me-0  shadow-lg shadow-transparent transition-all duration-500 ease-in-out hover:-translate-y-[2px] bg-primary"
            href="#">
            <ShoppingCartIcon class="h-5 w-5" :strokeWidth="2"></ShoppingCartIcon>
            Buy Now
          </a>
        </div>
      </div>
    </div>

    <div class="container relative">
      <p class="py-6 text-center font-medium text-default-900">
        {{ year }}
        © Yum.
        Crafted and Coded with <span class="text-red-500">❤️</span> by <a class="text-primary-700"
                                                                          href="https://anantnavadiya.com/"
                                                                          target="_blank">Anant Navadiya</a>
      </p>
    </div>
  </footer>

  <BackToTop />
</template>

<script lang="ts" setup>
import LandingNavbar from '@/layouts/partials/LandingNavbar.vue'
import LandingDemoCard from '@/components/widgets/LandingDemoCard.vue'
import LandingFeatureCard from '@/components/widgets/LandingFeatureCard.vue'
import BackToTop from '@/layouts/partials/BackToTop.vue'

import { ShoppingCartIcon, EyeIcon } from 'lucide-vue-next'

import { adminPanelDemosData, authDemosData, frameworksData } from '@/helpers/landing'
import { logoDarkImg, demo1Img } from '@/helpers/images'
import { mainDemosData, extraDemosData, clientAppDemosData, landingFeaturesData } from '@/helpers/landing'

const year = new Date().getFullYear()
</script>