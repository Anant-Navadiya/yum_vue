<template>
  <ClientLayout>
    <ClientPageTitle title="Contact us"/>

    <section class="lg:py-16 py-6">
      <div class="container">
        <div class="grid lg:grid-cols-5 gap-10">
          <div class="lg:col-span-2">
            <h1 class="text-2xl font-semibold text-default-800 mb-2">Contact Information</h1>
            <p class="text-sm text-default-600 max-w-xl mb-8">Loremum et malesuada fames ac ante ipsum primis in
              faucibus. Sed molestie accumsan dui, non iaculis.</p>

            <div class="flex items-center justify-center">
              <img src="@/assets/images/other/contact.png" class="max-w-full h-full">
            </div>
          </div>

          <div class="lg:col-span-3">
            <ContactForm/>
          </div>
        </div>
      </div>
    </section>

    <section class="py-6 lg:py-16">
      <div class="container">
        <div class="grid gap-6 lg:grid-cols-3">
          <div class="rounded-lg bg-default-400/10">
            <div class="p-8">
              <a class="mb-6 flex items-center gap-4">
                  <span class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                    <PhoneIcon :size="20" class="fill-white text-primary"/>
                  </span>
                <h4 class="text-lg font-medium text-default-950">Call Us</h4>
              </a>
              <a class="mb-2 text-sm text-default-500 block">
                +1 234 XXXX 123
              </a>
              <a class="text-sm text-default-500 block">
                +1 234 XXXX 567
              </a>
            </div>
          </div>
          <div class="rounded-lg bg-default-400/10">
            <div class="p-8">
              <a class="mb-6 flex items-center gap-4">
                  <span class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
                    <MailIcon :size="20" class="fill-white text-primary"/>
                  </span>
                <h4 class="text-lg font-medium text-default-950">Email</h4>
              </a>
              <a class="mb-2 text-sm text-default-500 block">
                support@coderthemes.com
              </a>
              <a class="text-sm text-default-500 block">
                helpdemo123@mail.com
              </a>
            </div>
          </div>
          <div class="rounded-lg bg-default-400/10">
            <div class="p-8">
              <div class="mb-6 flex items-center gap-4">
                  <span class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
                    <MapPinIcon :size="20" class="fill-white text-primary"/>
                  </span>
                <h4 class="text-lg font-medium text-default-950">Address</h4>
              </div>
              <p class="mb-2 text-sm text-default-500">37125 Maya Estate Dr, Victoria Road,</p>
              <p class="text-sm text-default-500">Warsaw, Poland - 234834</p>
            </div>
          </div>
        </div>
      </div>
    </section>

  </ClientLayout>
</template>

<script lang="ts" setup>
import ClientLayout from "@/layouts/ClientLayout.vue";
import ClientPageTitle from "@/layouts/partials/client/ClientPageTitle.vue";

import {PhoneIcon, MailIcon, MapPinIcon} from "lucide-vue-next";
import ContactForm from "@/views/client/contact/ContactForm.vue";
</script>
