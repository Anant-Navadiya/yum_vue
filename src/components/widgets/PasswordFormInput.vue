<template>

  <div class="flex items-center justify-between mb-2">
    <label class="block text-sm font-medium text-default-900"
           :for="id ?? 'form-password'">{{ label ?? 'Password' }}</label>
  </div>

  <div class="flex">

    <input :type="showPassword ? 'text' : 'password'" :id="id ?? 'form-password'"
           class="form-password block w-full rounded-s-full py-2.5 px-4 bg-white border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
           :placeholder="placeHolder ?? 'Enter your password'" :value="modelValue"
           @input="updateValue" v-bind="$attrs">

    <button type="button" id="password-addon" @click="setShowPassword"
            class="password-toggle inline-flex items-center justify-center py-2.5 px-4 border rounded-e-full bg-white -ms-px border-default-200 dark:bg-default-50">
      <EyeIcon v-if="showPassword" class="password-eye-on h-5 w-5 text-default-600"/>
      <EyeOffIcon v-else class="password-eye-off h-5 w-5 text-default-600"/>
    </button>

  </div>
  <span v-if="error" class="text-red-500">{{ error }}</span>

</template>

<script setup lang="ts">
import {EyeIcon, EyeOffIcon} from "lucide-vue-next";
import {ref} from "vue";

type PasswordInputType = {
  id?: string;
  value?: string;
  label?: string;
  placeHolder?: string;
  error?: string;
  modelValue?: string
}

const emit = defineEmits(['update:modelValue'])

const props = defineProps<PasswordInputType>()

const showPassword = ref<boolean>(false)

const setShowPassword = () => {
  return showPassword.value = !showPassword.value
}

const updateValue = (e: Event) => {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
}
</script>
