<template>
  <form class="">
    <div class="mb-4">
      <label class="sr-only" for="EmailAddress">Email</label>
      <input id="EmailAddress"
             class="block w-full bg-white dark:bg-default-50 rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200"
             type="email" placeholder="Email Address">
    </div>
    <div class="mb-4">
      <label class="sr-only" for="subject">Subject</label>
      <input id="subject"
             class="block w-full bg-white dark:bg-default-50 rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200"
             type="text" placeholder="Subject">
    </div>
    <div class="mb-4">
      <label class="sr-only" for="message">Message (Optional)</label>
      <textarea id="message"
                class="block w-full bg-white dark:bg-default-50 rounded-lg py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200"
                rows="5" type="text" placeholder="Message (Optional)"></textarea>
    </div>
    <div>
      <a href="javascript:void(0)"
         class="py-2.5 px-10 flex justify-center w-full text-center font-medium text-white bg-primary rounded-lg hover:bg-primary-500 transition-all">Contact
        us</a>
    </div>
  </form>
</template>

<script setup lang="ts">

</script>
