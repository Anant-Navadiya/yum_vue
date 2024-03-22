<template>
  <div class="lg:col-span-2">
    <div class="p-6 rounded-lg border border-default-200">
      <div class="grid lg:grid-cols-2 gap-6 mb-6">
        <div class="space-y-6">
          <div>
            <input 
                class="block w-full bg-transparent rounded-lg py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                type="text" placeholder="Product Name">
          </div>

          <div>
            <select
                class="block w-full bg-transparent rounded-lg py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                type="text" placeholder="Select Product Category">
              <option selected>Select Product Category</option>
              <option value="italian">Italian</option>
              <option value="bbq">BBQ</option>
              <option value="mexican">Mexican</option>
            </select>
          </div>

          <div class="grid lg:grid-cols-2 gap-6">
            <div>
              <input 
                  class="block w-full bg-transparent rounded-lg py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                  type="text" placeholder="Selling Price">
            </div>

            <div>
              <input
                  class="block w-full bg-transparent rounded-lg py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                  type="text" placeholder="Cost Price">
            </div>
          </div>

          <div>
            <input
                class="block w-full bg-transparent rounded-lg py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                type="number" placeholder="Quantity in Stock">
          </div>

          <div>
            <select
                class="block w-full bg-transparent rounded-lg py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                type="text" placeholder="Select Product Category">
              <option>Order Type</option>
              <option value="delivery" selected>Delivery</option>
              <option value="pickup">Pickup</option>
              <option value="dine-in">Dine-in</option>
            </select>
          </div>

          <div class="flex justify-between">
            <h4 class="text-sm font-medium text-default-600">Discount</h4>
            <div class="flex items-center gap-4">
              <label class="block text-sm text-default-600" for="addDiscount">Add Discount</label>
              <input type="checkbox" id="addDiscount"
                     class="relative w-[3.25rem] h-7 bg-default-200 focus:ring-0 checked:bg-none checked:!bg-primary border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 appearance-none focus:ring-transparent before:inline-block before:w-6 before:h-6 before:bg-white before:translate-x-0 checked:before:translate-x-full before:shadow before:rounded-full before:transform before:transition before:ease-in-out before:duration-200">
            </div>
          </div>

          <div class="flex justify-between">
            <h4 class="text-sm font-medium text-default-600">Expiry Date</h4>
            <div class="flex items-center gap-4">
              <label class="block text-sm text-default-600" for="addExpiryDate">Add Expiry Date</label>
              <input type="checkbox" id="addExpiryDate"
                     class="relative w-[3.25rem] h-7 bg-default-200 focus:ring-0 checked:bg-none checked:!bg-primary border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 appearance-none focus:ring-transparent before:inline-block before:w-6 before:h-6 before:bg-white before:translate-x-0 checked:before:translate-x-full before:shadow before:rounded-full before:transform before:transition before:ease-in-out before:duration-200">
            </div>
          </div>
        </div>

        <div class="space-y-6">
          <div>
                <textarea 
                    class="block w-full bg-transparent rounded-lg py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                    rows="5" placeholder="Short Description"></textarea>
          </div>

          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="editor">Product Long
              Description</label>

            <QuillEditor
                class="h-36 mb-2"
                theme="snow"
                content-type="html"
            />


            <p class="text-sm text-default-600">Add a long description for your product</p>
          </div>

          <div class="flex justify-between">
            <h4 class="text-sm font-medium text-default-600">Return Policy</h4>
            <div class="flex items-center gap-4">
              <label class="block text-sm text-default-600" for="returnPolicy">Return Policy</label>
              <input type="checkbox" id="returnPolicy"
                     class="relative w-[3.25rem] h-7 bg-default-200 focus:ring-0 checked:bg-none checked:!bg-primary border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 appearance-none focus:ring-transparent before:inline-block before:w-6 before:h-6 before:bg-white before:translate-x-0 checked:before:translate-x-full before:shadow before:rounded-full before:transform before:transition before:ease-in-out before:duration-200">
            </div>
          </div>

          <div>
            <p class="text-xs text-default-500 mb-3">Date Added</p>
            <div class="grid lg:grid-cols-2 gap-6">
              <div>
                <div class="relative">
                      <span class="absolute top-1/2 start-2.5 -translate-y-1/2">
                        <CalendarDaysIcon class="h-4 w-4 text-default-700"/>
                      </span>
                  <span class="absolute top-1/2 end-2.5 -translate-y-1/2">
                        <ChevronDownIcon class="h-4 w-4 text-default-700"/>
                      </span>

                  <Flatpickr id="datepicker" :options="datePickerOptions"
                             class="py-2.5 w-full px-9 block bg-default-100 rounded-md border-0 text-sm text-default-700 font-medium focus:border-default-200 focus:ring-0"/>

                </div><!-- end relative -->
              </div>

              <div>
                <div class="relative">
                      <span class="absolute top-1/2 start-2.5 -translate-y-1/2">
                        <CalendarDaysIcon class="h-4 w-4 text-default-700"/>
                      </span>
                  <span class="absolute top-1/2 end-2.5 -translate-y-1/2">
                        <ChevronDownIcon class="h-4 w-4 text-default-700"/>
                      </span>

                  <Flatpickr id="timepicker" :options="timePickerOptions"
                             class="py-2.5 w-full px-9 block bg-default-100 rounded-md border-0 text-sm text-default-700 font-medium focus:border-default-200 focus:ring-0"/>
                </div><!-- end relative -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="lg:col-span-3">
    <div class="flex flex-wrap justify-end items-center gap-4">
      <div class="flex flex-wrap items-center gap-4">
        <div class="hs-dropdown relative inline-flex [--placement:bottom-right]">
          <button type="button"
                  class="hs-dropdown-toggle flex items-center gap-2 font-medium text-default-700 text-sm py-2.5 px-4 rounded-md bg-default-100 transition-all">
            Save as Draft
            <ChevronDownIcon class="h-4 w-4"/>
          </button><!-- end dropdown button -->

          <div
              class="hs-dropdown-menu hs-dropdown-open:opacity-100 min-w-[200px] transition-[opacity,margin] mt-4 opacity-0 hidden z-20 bg-white shadow-[rgba(17,_17,_26,_0.1)_0px_0px_16px] rounded-lg border border-default-100 p-1.5 dark:bg-default-50">
            <ul class="flex flex-col gap-1">
              <li><a
                  class="flex items-center gap-3 font-normal text-default-600 py-2 px-3 transition-all hover:text-default-700 hover:bg-default-100 rounded"
                  href="javascript:void(0)">Publish</a></li>
              <li><a
                  class="flex items-center gap-3 font-normal text-default-600 py-2 px-3 transition-all hover:text-default-700 hover:bg-default-100 rounded"
                  href="javascript:void(0)">Save as Darft</a></li>
              <li><a
                  class="flex items-center gap-3 font-normal text-default-600 py-2 px-3 transition-all hover:text-default-700 hover:bg-default-100 rounded"
                  href="javascript:void(0)">Discard</a></li>
            </ul><!-- end dropdown items -->
          </div><!-- end dropdown menu -->
        </div>
        <button
            class="py-2.5 px-4 inline-flex rounded-lg text-sm font-medium bg-primary text-white transition-all hover:bg-primary-500">
          Save
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {CalendarDaysIcon, ChevronDownIcon} from "lucide-vue-next";
import Flatpickr from "@/components/custom/Flatpickr.vue";
import {QuillEditor} from "@vueup/vue-quill";

const datePickerOptions = {defaultDate: new Date()}
const timePickerOptions = {
  enableTime: true,
  noCalendar: true,
  dateFormat: "H:i",
  defaultDate: "13:45"
}
</script>
