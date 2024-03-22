<template>
  <AuthFormLayout title="Login" helpText="Enter your credentials to access Yum." has-third-party-auth>

    <LoginForm/>

    <template v-slot:bottom-link>
      <p class="mt-auto text-center text-default-950">
        Don’t have an account ?{{ ' ' }}
        <router-link :to="{name:'auth.register'}" class="ms-1 text-primary">
          <span class="font-medium">Register</span>
        </router-link>
      </p>
    </template>

  </AuthFormLayout>
</template>

<script setup lang="ts">
import AuthFormLayout from "@/layouts/AuthFormLayout.vue";
import LoginForm from "@/views/auth/login/LoginForm.vue";
</script>
