<template>
  <div class="h-8 lg:flex items-center hidden bg-primary-950 text-white z-20">
    <div class="container">
      <nav class="grid lg:grid-cols-3 items-center gap-4">
        <!-- Language Dropdown -->
        <div class="flex relative">
          <LanguageDropdown/>
        </div>

        <!-- Offer Link -->
        <h5 class="text-sm text-primary-50 text-center">Free Delivery Over $50 <a class="font-semibold underline"
                                                                                  href="javascript:void(0)">Claim
          Offer</a></h5>

        <ul class="flex items-center justify-end gap-4">
          <li class="flex menu-item">
            <router-link :to="{name:'client.faqs'}" class="text-sm hover:text-primary">Help</router-link>
          </li>

          <li class="flex menu-item">
            <router-link :to="{name:'client.contact'}" class="text-sm hover:text-primary">Contact Us</router-link>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<script lang="ts" setup>
import LanguageDropdown from "@/layouts/partials/client/LanguageDropdown.vue";
</script>
