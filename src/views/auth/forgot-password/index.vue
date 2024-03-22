<template>
  <AuthFormLayout title="Forgot Password"
                  help-text="Enter your email address and we'll send you an email with instructions to reset your password.">

    <ForgotPasswordForm/>

    <template v-slot:bottom-link>
      <p class="mt-auto text-center text-default-950">
        Back to{{ ' ' }}
        <router-link :to="{name:'auth.login'}" class="ms-1 text-primary">
          <span class="font-medium">Login</span>
        </router-link>
      </p>
    </template>
  </AuthFormLayout>
</template>

<script setup lang="ts">
import AuthFormLayout from "@/layouts/AuthFormLayout.vue";
import ForgotPasswordForm from "@/views/auth/forgot-password/ForgotPasswordForm.vue";
</script>
