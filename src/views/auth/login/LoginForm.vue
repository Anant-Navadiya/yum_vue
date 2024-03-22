<template>
  <form @submit.prevent="login">
    <div v-if="error" class="mb-4 text-center">
      <span class="text-red-500">Please provide valid credentials</span>
    </div>
    <div class="mb-6">
      <label class="block text-sm font-medium text-default-900 mb-2" for="LoggingEmailAddress" required>Email</label>
      <input
          id="LoggingEmailAddress"
          v-model="user.email"
          class="block w-full rounded-full py-2.5 px-4 bg-white border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
          type="email"
          placeholder="Enter your email"/>
      <span data-x-field-error="email" class="text-red-500"></span>
    </div>
    <div class="mb-6">

      <PasswordFormInput v-model="user.password"/>

    </div>
    <div class="text-end">
      <router-link
          :to="{ name: 'auth.forgot-password' }"
          class="text-sm text-default-600 underline mt-5"
      >
        Forgot Password?
      </router-link>
    </div>

    <div class="flex justify-center mb-6 mt-5">
      <button
          type="submit"
          class="relative inline-flex items-center justify-center px-6 py-3 rounded-full text-base bg-primary text-white capitalize transition-all hover:bg-primary-500 w-full"
      >
        Log In
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import PasswordFormInput from '@/components/widgets/PasswordFormInput.vue'
import {reactive, ref} from "vue";

import type {IUserLogin} from "@/types/user";

import {toast} from "vue-sonner";

import router from "@/router";
import {useRoute} from "vue-router";
import {useAuthStore} from "@/stores/auth-store";

const user = reactive<IUserLogin>({
  email: 'user@coderthemes.com',
  password: 'password',
  role: 'admin'
})

const error = ref<boolean>(false)

const useAuth = useAuthStore()

const route = useRoute()
const query = route.query

const login = () => {
  if (useAuth.handleLogin(user)) {
    toast.success("Successfully logged in.", {position: "top-right", duration: 2000});
    if (query.redirectFrom) {
      return router.push(`${query.redirectFrom}`)
    }
    return router.push('/home')
  }
  return error.value = true
}
</script>
