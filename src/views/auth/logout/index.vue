<template>
  <AuthFormLayout title="Logout" help-text="We are Sorry to see you go, please come back soon. 😢">
    <template v-slot:bottom-link>
      <p class="mt-auto text-center text-default-950">
        Please come back and
        <router-link :to="{name:'auth.login'}" class="ms-1 text-primary">
          <span class="font-medium">Login</span>
        </router-link>
      </p>
    </template>
  </AuthFormLayout>
</template>

<script lang="ts" setup>
import AuthFormLayout from "@/layouts/AuthFormLayout.vue";
import {useAuthStore} from "@/stores/auth-store";
import {onMounted} from "vue";

const useAuth = useAuthStore()

onMounted(() => {
  useAuth.handleLogout()
})
</script>
