<template>
  <form>
    <div class="grid lg:grid-cols-2 gap-6">
      <div>
        <label class="block text-base/normal text-default-950 mb-2" for="firstName">First Name</label>
        <input id="firstName"
          class="block w-full rounded-full py-2.5 px-4 bg-transparent dark:bg-default-50 border border-default-200 focus:ring-transparent focus:border-default-200"
          type="text" placeholder="First name" required />
      </div>
      <div>
        <label class="block text-base/normal text-default-950 mb-2" for="lastName">Last Name</label>
        <input id="lastName"
          class="block w-full rounded-full py-2.5 px-4 bg-transparent dark:bg-default-50 border border-default-200 focus:ring-transparent focus:border-default-200"
          type="text" placeholder="Last Name" required />
      </div>
      <div class="lg:col-span-2">
        <label class="block text-base/normal text-default-950 mb-2" for="e_mail">E-mail</label>
        <input id="e_mail"
          class="block w-full rounded-full py-2.5 px-4 bg-transparent dark:bg-default-50 border border-default-200 focus:ring-transparent focus:border-default-200"
          type="email" placeholder="Enter your email" required>
      </div>
      <div class="lg:col-span-2">
        <label class="block text-base/normal text-default-950 mb-2" for="message">Message</label>
        <textarea id="message"
          class="block w-full rounded-lg py-2.5 px-4 bg-transparent dark:bg-default-50 border border-default-200 focus:ring-transparent focus:border-default-200"
          rows="5" type="text" placeholder="Enter your message" required></textarea>
      </div>
      <div>
        <button type="submit"
          class="inline-flex items-center justify-center px-10 py-3 rounded-full text-base font-medium bg-primary text-white capitalize transition-all hover:bg-primary-500">Send
          Message</button>
      </div>
    </div>
  </form>

</template>

<script setup lang="ts">

</script>
