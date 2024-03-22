<template>
  <AdminLayout>
    <AdminPageTitle title="Customers Edit" subtitle="Customers"/>

    <div class="border rounded-lg border-default-200">
      <div class="p-6">
        <div class="grid lg:grid-cols-2 gap-6 mb-6">
          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="firstName">First Name</label>
            <input id="firstName" v-model="customerData.firstName"
                   class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                   type="text" placeholder="Enter Your First Name">
          </div>

          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="lastName">Last Name</label>
            <input id="lastName" v-model="customerData.lastName"
                   class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                   type="text" placeholder="Enter Your Last Name">
          </div>

          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="userName">User Name</label>
            <input id="userName" v-model="customerData.userName"
                   class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                   type="text" placeholder="Enter Your User Name" >
          </div>

          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="e_mail">Email</label>
            <input id="e_mail" v-model="customerData.email"
                   class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                   type="email" placeholder="demoexample@mail.com">
          </div>

          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="phone_number">Phone Number</label>
            <input id="phone_number" v-model="customerData.phone"
                   class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                   type="tel" placeholder="+1-123-XXX-4567">
          </div>

          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="country">Country/Region</label>
            <select id="country"  v-model="customerData.country"
                    class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50">
              <option value="United States">United States</option>
              <option value="Canada">Canada</option>
              <option value="Australia">Australia</option>
              <option value="Germany">Germany</option>
              <option value="Bangladesh">Bangladesh</option>
              <option value="China">China</option>
              <option value="Argentina">Argentina</option>
              <option value="Bharat">Bharat</option>
              <option value="Afghanistan">Afghanistan</option>
              <option value="France">France</option>
              <option value="Brazil">Brazil</option>
              <option value="Belgium">Belgium</option>
              <option value="Colombia">Colombia</option>
              <option value="Albania">Albania</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="state">State</label>
            <select id="state" v-model="customerData.state"
                    class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50">
              <option value="Alabama">Alabama</option>
              <option value="Alaska">Alaska</option>
              <option value="Arizona">Arizona</option>
              <option value="Arkansas">Arkansas</option>
              <option value="California">California</option>
              <option value="Colorado">Colorado</option>
              <option value="Connecticut">Connecticut</option>
              <option value="Delaware">Delaware</option>
              <option value="Florida">Florida</option>
              <option value="Indiana">Indiana</option>
              <option value="Iowa">Iowa</option>
              <option value="Kansas">Kansas</option>
              <option value="Kentucky">Kentucky</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="zip_code">Zip Code</label>
            <input id="zip_code" v-model="customerData.zipcode"
                   class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                   type="text" placeholder="35010">
          </div>

          <div class="lg:col-span-2">
            <label class="block text-sm font-medium text-default-900 mb-2" for="description">Description</label>
            <textarea id="description" v-model="customerData.description"
                      class="block w-full bg-transparent rounded-lg py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200"
                      rows="5" placeholder="Enter Your Last Name"></textarea>
          </div>
        </div>

        <div class="flex justify-end gap-4">
          <button
              class="flex items-center justify-center gap-2 rounded-full bg-primary/10 px-6 py-2.5 text-center text-sm font-semibold text-primary shadow-sm transition-all duration-200 hover:bg-primary hover:text-white">
            <XIcon class="w-5 h-5"/>
            Close
          </button>
          <button
              class="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-primary-500">
            <SaveIcon class="w-5 h-5"/>
            Save
          </button>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script lang="ts" setup>
import AdminLayout from "@/layouts/AdminLayout.vue";
import AdminPageTitle from "@/layouts/partials/admin/AdminPageTitle.vue";
import {XIcon, SaveIcon} from "lucide-vue-next"

import {reactive} from "vue";
import {useRoute} from "vue-router";

const route = useRoute()
const id = route.params.id

const customerData = reactive({
  firstName: 'Tiana',
  lastName: 'Geidt',
  userName: 'tianageidt',
  email: 'tianageidt@mail.com',
  phone: '+1-123-999-4567',
  country: 'United States',
  state: 'Alabama',
  zipcode: '35010',
  description: `Hi, I'm Kaiya Botosh, it has been the industry's standard dummy text since the 1500s when an unknown printer took a galley of type.`
})
</script>
