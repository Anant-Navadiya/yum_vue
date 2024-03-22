<template>
  <div>
    <h4 class="text-xl font-medium text-default-900 mb-4">Change Password</h4>

    <div class="mb-4" data-x-password>
      <label class="block text-sm font-medium text-default-900 mb-2" for="current_password">Current Password</label>
      <div class="flex">
        <input type="password" id="current_password"
               class="form-password block w-full rounded-s-full py-2.5 px-4 bg-transparent border border-default-200 focus:ring-transparent focus:border-default-200"
               placeholder="Enter your password">
        <button id="current_password"
                class="password-toggle inline-flex items-center justify-center py-2.5 px-4 border rounded-e-full bg-transparent -ms-px border-default-200">
          <i class="password-eye-on h-5 w-5 text-default-600" data-lucide="eye"></i>
          <i class="password-eye-off h-5 w-5 text-default-600" data-lucide="eye-off"></i>
        </button>
      </div>
    </div>

    <div class="mb-4" data-x-password>
      <label class="block text-sm font-medium text-default-900 mb-2" for="new_password">New Password</label>
      <div class="flex">
        <input type="password" id="new_password"
               class="form-password block w-full rounded-s-full py-2.5 px-4 bg-transparent border border-default-200 focus:ring-transparent focus:border-default-200"
               placeholder="Enter your password">
        <button id="new_password"
                class="password-toggle inline-flex items-center justify-center py-2.5 px-4 border rounded-e-full bg-transparent -ms-px border-default-200">
          <i class="password-eye-on h-5 w-5 text-default-600" data-lucide="eye"></i>
          <i class="password-eye-off h-5 w-5 text-default-600" data-lucide="eye-off"></i>
        </button>
      </div>
    </div>

    <div class="mb-4" data-x-password>
      <label class="block text-sm font-medium text-default-900 mb-2" for="confirm_password">Confirm Password</label>
      <div class="flex">
        <input type="password" id="confirm_password"
               class="form-password block w-full rounded-s-full py-2.5 px-4 bg-transparent border border-default-200 focus:ring-transparent focus:border-default-200"
               placeholder="Enter your password">
        <button id="confirm_password"
                class="password-toggle inline-flex items-center justify-center py-2.5 px-4 border rounded-e-full bg-transparent -ms-px border-default-200">
          <i class="password-eye-on h-5 w-5 text-default-600" data-lucide="eye"></i>
          <i class="password-eye-off h-5 w-5 text-default-600" data-lucide="eye-off"></i>
        </button>
      </div>
    </div>

    <div>
      <button
          class="flex items-center justify-center gap-2 rounded-full border border-primary bg-primary px-6 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:border-primary-700 hover:bg-primary-500">
        Save Changes
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>

</script>

