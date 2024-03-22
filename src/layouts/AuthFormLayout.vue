<template>
  <AuthLayout>

    <div class="flex justify-center items-center lg:max-w-lg">
      <div class="flex flex-col h-full">
        <div class="shrink">
          <div>
            <router-link :to="{name:'landing'}" class="flex items-center">
              <img src="@/assets/images/logo-dark.png" alt="logo" class="h-12 flex dark:hidden">
              <img src="@/assets/images/logo-light.png" alt="logo" class="h-12 hidden dark:flex">
            </router-link>
          </div>
          <div class="py-10">
            <h1 class="text-3xl font-semibold text-default-800 mb-2">{{ title }}</h1>
            <p class="text-sm text-default-500 max-w-md">{{ helpText }}</p>
          </div>

          <slot/>

          <div v-if="hasThirdPartyAuth" class="my-6 mt-8 flex items-center justify-center gap-4">
            <img :height="32" :width="32" alt="social-login-google" :src="googleIconImg" class="h-8 w-8"/>
            <img :height="32" :width="32" alt="social-login-facebook" :src="facebookIconImg" class="h-8 w-8"/>
          </div>

          <div class=" flex grow items-end justify-center">
            <slot name="bottom-link"/>
          </div>

        </div>
      </div>
    </div>
  </AuthLayout>
</template>

<script setup lang="ts">
import {facebookIconImg, googleIconImg} from "@/helpers/images";
import AuthLayout from "@/layouts/AuthLayout.vue";

type AuthLayoutProps = {
  title: string
  helpText?: string
  hasThirdPartyAuth?: boolean
}

defineProps<AuthLayoutProps>()
</script>
