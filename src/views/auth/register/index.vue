<template>
  <AuthFormLayout title="Register"
              help-text="Don't have an account? Create your account, it takes less than a minute at Yum"
              has-third-party-auth>

    <RegisterForm/>

    <template v-slot:bottom-link>
      <p class="mt-auto text-center text-default-950">
        Already have an account ?{{ ' ' }}
        <router-link :to="{name:'auth.login'}" class="ms-1 text-primary">
          <span class="font-medium">Login</span>
        </router-link>
      </p>
    </template>

  </AuthFormLayout>
</template>

<script lang="ts" setup>

import AuthFormLayout from "@/layouts/AuthFormLayout.vue";
import RegisterForm from "@/views/auth/register/RegisterForm.vue";
</script>
