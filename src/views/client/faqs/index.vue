<template>
  <ClientLayout>
    <ClientPageTitle title="FAQs"/>

    <section class="py-6 lg:py-16">
      <div class="container">
        <h1 class="mb-6 text-4xl font-medium text-default-800">Frequently Asked Questions</h1>
        <div class="grid gap-10 lg:grid-cols-6">
          <div class="lg:col-span-4">
            <div class="hs-accordion-group space-y-4">

              <div v-for="(faq, idx) in faqContent"
                   :key="idx"
                   class="hs-accordion overflow-hidden rounded-lg border border-default-200 hs-accordion-active:border-primary hs-accordion-active:shadow-[0px_8px_20px_0px_rgba(0,0,0,0.1)]"
                   :class="{active: idx == 0}"
                   :id="`faq-${idx}`"
              >
                <button
                    class="hs-accordion-toggle inline-flex w-full items-center justify-between gap-x-3 px-6 py-4 text-left capitalize text-default-950 transition-all hs-accordion-active:bg-primary hs-accordion-active:text-white"
                    :aria-controls="`faq-accordion-${idx}`"
                >
                  <h5 class="text-base font-semibold">{{ faq.title }}</h5>
                  <div class="hs-accrdion-active:text-white inline-flex items-center justify-center rounded-full">
                    <PlusIcon :size="16" class="block hs-accordion-active:hidden"/>
                    <MinusIcon :size="16" class="hidden hs-accordion-active:block"/>
                  </div>
                </button>
                <div
                    :id="`faq-accordion-${idx}`"
                    class="hs-accordion-content w-full overflow-hidden transition-[height] duration-300"
                    :class="{ hidden: idx != 0 }"
                    :aria-labelledby="`faq-${idx}`"
                >
                  <div class="px-6 py-4">
                    <p class="mb-4 text-sm font-medium text-default-600">{{ faq.description }}</p>

                    <ul v-if="faq.points" class="list-disc ps-6 text-default-600">

                      <li v-for="(point, idx) in faq.points" :key="idx" class="mb-1">
                        {{ point }}
                      </li>
                    </ul>

                  </div>
                </div>
              </div>

            </div>
          </div>
          <div class="lg:col-span-2">
            <div class="rounded-lg bg-primary/10">
              <div class="p-8">
                <h4 class="mb-2 text-xl font-medium text-default-950">Don’t find your answer, Ask for support.</h4>
                <p class="mb-6 text-base">
                  Interdum et malesuada fames ac ante ipsum primis in faucibus. Sed molestie accumsan dui, non iaculis
                  primis in faucibu raesent
                  eget sem purus.
                </p>
                <ContactForm/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

  </ClientLayout>
</template>

<script setup lang="ts">
import ClientLayout from "@/layouts/ClientLayout.vue";
import ClientPageTitle from "@/layouts/partials/client/ClientPageTitle.vue";
import ContactForm from "@/views/client/faqs/ContactForm.vue";

import {faqContent} from "@/views/client/faqs/data";

import {PlusIcon, MinusIcon} from "lucide-vue-next"
</script>
