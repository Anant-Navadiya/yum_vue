<template>
  <form @submit.prevent="register">
    <div v-if="error" class="mb-4 text-center">
      <span class="text-red-500">Please provide valid details</span>
    </div>
    <div class="mb-6">
      <label class="block text-sm font-medium text-default-900 mb-2" for="FullName">Full Name</label>
      <input v-model="user.fullName"
             class="block w-full rounded-full py-2.5 px-4 bg-white border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
             id="FullName" placeholder="Enter your Name" type="text">
    </div>
    <div class="mb-6">
      <label class="block text-sm font-medium text-default-900 mb-2" for="LoggingEmailAddress">Email</label>
      <input v-model="user.email"
             class="block w-full rounded-full py-2.5 px-4 bg-white border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
             id="LoggingEmailAddress" placeholder="Enter your email" type="email">
    </div>
    <div class="mb-6">

      <PasswordFormInput v-model="user.password"/>

    </div>
    <div class="flex justify-center mb-6">
      <button
          type="submit"
          class="relative inline-flex items-center justify-center px-6 py-3 rounded-full text-base bg-primary text-white capitalize transition-all hover:bg-primary-500 w-full"
      >
        Register
      </button>
    </div>
  </form>

</template>

<script setup lang="ts">
import PasswordFormInput from "@/components/widgets/PasswordFormInput.vue";
import {reactive, ref} from "vue";

import {useRoute} from "vue-router";
import {toast} from "vue-sonner";
import router from "@/router";

import {useAuthStore} from "@/stores/auth-store";
import type {IUserRegister} from "@/types/user";

const user = reactive<IUserRegister>({
  fullName: '',
  email: '',
  password: '',
  role: 'user'
})

const error = ref<boolean>(false)

const useAuth = useAuthStore()

const route = useRoute()
const query = route.query

const register = () => {
  if (useAuth.handleRegister(user)) {
    toast.success("Successfully registered.", {position: "top-right", duration: 2000});
    if (query.redirectFrom) {
      return router.push(`${query.redirectFrom}`)
    }
    return router.push('/home')
  }
  return error.value = true
}

</script>
