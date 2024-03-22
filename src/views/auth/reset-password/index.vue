<template>
  <AuthFormLayout title="Reset Password" help-text="Create a new strong password">


    <ResetPasswordForm/>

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
import ResetPasswordForm from "@/views/auth/reset-password/ResetPasswordForm.vue";
</script>
