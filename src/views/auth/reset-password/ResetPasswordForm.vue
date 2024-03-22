<template>
  <form class="">
    <div class="mb-6">
      <PasswordFormInput id="new_password" label="New Password" place-holder="Enter Your New Password" />
    </div>
    <div class="mb-6">
      <PasswordFormInput id="confirm_new_password" label="Confirm New Password" place-holder="Re-Enter Your New Password" />
    </div>
    <div class="flex flex-col justify-center gap-4 mb-6">
      <router-link :to="{name:'auth.login'}"
                   class="relative inline-flex items-center justify-center px-6 py-3 rounded-full text-base bg-primary text-white capitalize transition-all hover:bg-primary-500 w-full">
        Reset Password
      </router-link>
    </div>
  </form>
</template>

<script lang="ts" setup>

import PasswordFormInput from "@/components/widgets/PasswordFormInput.vue";
</script>
