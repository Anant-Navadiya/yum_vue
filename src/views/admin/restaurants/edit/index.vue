<template>
  <AdminLayout>
    <AdminPageTitle title="Restaurant Edit" subtitle="Restaurant"/>

    <div>
      <nav class="flex flex-wrap justify-center gap-4 mb-6" aria-label="Tabs" role="tablist">
        <button type="button"
                class="hs-tab-active:bg-primary hs-tab-active:text-white py-3 px-20 inline-flex bg-primary/10 text-sm font-medium text-center text-primary rounded-full active"
                data-hs-tab="#tabBusinessDetail" aria-controls="tabBusinessDetail" role="tab">
          Business Detail
        </button>
        <button type="button"
                class="hs-tab-active:bg-primary hs-tab-active:text-white py-3 px-20 inline-flex bg-primary/10 text-sm font-medium text-center text-primary rounded-full"
                data-hs-tab="#tabPersonalDetail" aria-controls="tabPersonalDetail" role="tab">
          Company Detail
        </button>
        <button type="button"
                class="hs-tab-active:bg-primary hs-tab-active:text-white py-3 px-20 inline-flex bg-primary/10 text-sm font-medium text-center text-primary rounded-full"
                data-hs-tab="#tabBankDetail" aria-controls="tabBankDetail" role="tab">
          Bank Detail
        </button>
      </nav>

      <div class="p-6 border rounded-lg border-default-200">
        <div id="tabBusinessDetail" role="tabpanel">
          <h4 class="text-lg font-medium text-default-900 mb-6">Step 1:</h4>

          <div class="grid lg:grid-cols-2 gap-6 mb-6">
            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="firstName">First Name</label>
              <input id="firstName" v-model="businessDetails.firstName"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Your First Name">
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="lastName">Last Name</label>
              <input id="lastName" v-model="businessDetails.lastName"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Your Last Name">
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="contactNumber">Contact Number</label>
              <input id="contactNumber" v-model="businessDetails.contactNumber"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Your Contact Number">
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="phoneNumber">Phone Number</label>
              <input id="phoneNumber" v-model="businessDetails.phoneNumber"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Your Phone Number">
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="emailAddress">Email</label>
              <input id="emailAddress" v-model="businessDetails.email"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Email">
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="birthofDate">Birth of Date</label>
              <input id="birthofDate" v-model="businessDetails.dob"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Birth of Date">
            </div>
          </div>

          <div class="grid lg:grid-cols-3 gap-6 mb-6">
            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="city">City</label>
              <input id="city" v-model="businessDetails.city"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Your City">
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="country">Country</label>
              <input id="country" v-model="businessDetails.country"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Your Country" >
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="zipCode">Zip Code</label>
              <input id="zipCode" v-model="businessDetails.zipcode"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Zip Code">
            </div>

            <div class="lg:col-span-3">
              <label class="block text-sm font-medium text-default-900 mb-2" for="description">Description</label>
              <textarea id="description" v-model="businessDetails.description"
                        class="block w-full bg-transparent rounded-lg py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200"
                        rows="5" placeholder="Enter Description"></textarea>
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

        <div id="tabPersonalDetail" class="hidden" role="tabpanel">
          <h4 class="text-lg font-medium text-default-900 mb-6">Step 2:</h4>

          <div class="grid lg:grid-cols-2 gap-6 mb-6">
            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="companyName">Company Name</label>
              <input id="companyName" v-model="personalDetails.companyName"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Company Name">
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="companyType">Company Type</label>
              <input id="companyType" v-model="personalDetails.companyType"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Company Type">
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="panCardNumber">PAN Card Number</label>
              <input id="panCardNumber" v-model="personalDetails.panCardNo"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter PAN Card Number">
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="faxNumber">Fax Number</label>
              <input id="faxNumber" v-model="personalDetails.faxNo"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Fax Number" >
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="website">Website</label>
              <input id="website" v-model="personalDetails.website"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter website.com">
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="exercitation">Email</label>
              <input id="exercitation" v-model="personalDetails.email"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Email" >
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="companyNumber">Number</label>
              <input id="companyNumber" v-model="personalDetails.number"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Your Number" >
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="companyLogo">Company Logo</label>
              <input type="file" name="companyLogo" id="file-input"
                     class="block w-full bg-transparent border border-default-200 rounded-full focus:ring-transparent focus:outline-none focus:border-default-200 file:bg-default-100 file:border-0 file:me-4 file:py-2.5 file:px-4"
                     placeholder="Upload Your Company Logo">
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

        <div id="tabBankDetail" class="hidden" role="tabpanel">
          <h4 class="text-lg font-medium text-default-900 mb-6">Step 3:</h4>

          <div class="grid lg:grid-cols-2 gap-6 mb-6">
            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="bankName">Bank Name</label>
              <input id="bankName" v-model="bankDetails.bankName"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Your Bank Name" value="National Bank of Canada">
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="bankBranch">Branch</label>
              <input id="bankBranch"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Your Branch" value="Alberta">
            </div>

            <div class="lg:col-span-2">
              <label class="block text-sm font-medium text-default-900 mb-2" for="accountHolderName">Account Holder
                Name</label>
              <input id="accountHolderName"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Your Account Holder Name" value="Kianna Vetrovs">
            </div>


            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="accountNumber">Account Number</label>
              <input id="accountNumber"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter Your Account Number" value="378282246310005">
            </div>

            <div>
              <label class="block text-sm font-medium text-default-900 mb-2" for="IFSCCode">IFSC Code</label>
              <input id="IFSCCode"
                     class="block w-full bg-transparent rounded-full py-2.5 px-4 border border-default-200 focus:ring-transparent focus:border-default-200 dark:bg-default-50"
                     type="text" placeholder="Enter IFSC Code" value="BOFA0MM6205">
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

const businessDetails = reactive({
  firstName:'Kianna',
  lastName:'Vetrovs',
  contactNumber:'+(123) 456 7890',
  phoneNumber:'+(123) 456 7890',
  email:'kianna.vetrov@mail.com',
  dob:'04/12/1998',
  city:'Kitchener',
  country:'Canada',
  zipcode:453424,
  description:`Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.`
})

const personalDetails = reactive({
  companyName:'Healthy Feast Corner',
  companyType:'Partnership',
  panCardNo:'KGX5793RSD',
  faxNo:'+1 453 345 3424',
  website:'http://healthyfeastcorner.com',
  email:'kianna.vetrov@mail.com',
  number:'+(123) 456 7890'
})

const bankDetails = reactive({
  bankName  :'National Bank of Canada',
  branch:'Alberta',
  accountHolderName:'Kianna Vetrovs',
  accountNumber:378282246310005,
  ifscCode:'BOFA0MM6205'
})
</script>
