<template>
  <div>
    <h4 class="text-xl font-medium text-default-900 mb-4">Personal Details</h4>

    <div class="grid lg:grid-cols-5 gap-6">
      <div class="lg:col-span-1">
        <div class="w-60 h-60 relative">
          <img src="@/assets/images/avatars/avatar3.png" class="w-full h-full rounded-full">
          <div class="absolute bottom-2 end-4">
            <button
                class="w-11 h-11 flex items-center justify-center rounded-full bg-primary border-2 border-default-50">
              <CameraIcon  class="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      <div class="lg:col-span-4">
        <div class="grid lg:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="firstName">First Name</label>
            <input id="firstName"
                   class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                   type="text" placeholder="Enter Your First Name">
          </div>

          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="lastName">Last Name</label>
            <input id="lastName"
                   class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                   type="text" placeholder="Enter Your Last Name">
          </div>

          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="userName">User Name</label>
            <input id="userName"
                   class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                   type="text" placeholder="Enter Your User Name">
          </div>

          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="emailAddress">Email</label>
            <input id="emailAddress"
                   class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                   type="email" placeholder="demoexample@mail.com">
          </div>

          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="phone_number">Phone Number</label>
            <input id="phone_number"
                   class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                   type="tel" placeholder="+1-123-XXX-4567">
          </div>

          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="country">Country/Region</label>
            <select id="country"
                    class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50">
              <option value="United States" selected>United States</option>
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
            <select id="state"
                    class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50">
              <option value="Alabama" selected>Alabama</option>
              <option value="Alaska">Alaska</option>
              <option value="Arizona">Arizona</option>
              <option value="Arkansas">Arkansas</option>
              <option value="California">California</option>
              <option value="Colorado">Colorado</option>
              <option value="Connecticut">Connecticut</option>
              <option value="Delaware">Delaware</option>
              <option value="Florida">Florida</option>
              <option value="Georgia">Georgia</option>
              <option value="Hawaii">Hawaii</option>
              <option value="Idaho">Idaho</option>
              <option value="Illinois">Illinois</option>
              <option value="Indiana">Indiana</option>
              <option value="Iowa">Iowa</option>
              <option value="Kansas">Kansas</option>
              <option value="Kentucky">Kentucky</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-default-900 mb-2" for="zip_code">Zip Code</label>
            <input id="zip_code"
                   class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                   type="text" placeholder="35010">
          </div>

          <div>
            <button
                class="flex items-center justify-center gap-2 rounded-full border border-primary bg-primary px-6 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:border-primary-700 hover:bg-primary-500">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { CameraIcon } from 'lucide-vue-next';


</script>

