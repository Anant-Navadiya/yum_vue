<template>
  <div class="relative p-6 rounded-lg border border-default-200">
    <img :src="restaurant.logo" alt="" class="h-14 w-14 mx-auto mb-4">

    <h4 class="text-base uppercase font-medium text-center text-default-900">{{ restaurant.name }}</h4>
    <h4 v-if="seller.name != ''" class="text-base font-medium text-center text-default-600">{{ seller.name }}</h4>

    <div class="flex justify-around mt-10 mb-8">
      <div class="text-center">
        <h4 class="text-lg font-medium text-primary mb-2.5">{{ restaurant.totalDishes }}</h4>
        <h5 class="text-sm text-default-800">Total Product</h5>
      </div>
      <div class="border-s border-default-200"></div>
      <div class="text-center">
        <h4 class="text-lg font-medium text-primary mb-2.5">{{ restaurant.totalSales }}</h4>
        <h5 class="text-sm text-default-800">Total Sales</h5>
      </div>
    </div>

    <div class="space-y-5 mb-6">
      <div class="flex gap-3">
        <div class="flex-shrink">
          <MapPinIcon class="w-5 h-5 text-default-800" />
        </div>
        <p class="text-sm text-default-700 d">{{ restaurant.address }}</p>
      </div>

      <div class="flex gap-3">
        <div class="flex-shrink">
          <MailIcon class="w-5 h-5 text-default-800" />
        </div>
        <p class="text-sm text-default-700 d">{{ restaurant.email }}</p>
      </div>

      <div class="flex gap-3">
        <div class="flex-shrink">
          <PhoneIcon class="w-5 h-5 text-default-800" />
        </div>
        <p class="text-sm text-default-700 d">{{ restaurant.contactNo }}</p>
      </div>
    </div>
    <div class="text-center">
      <router-link :to="{ name: 'admin.restaurants.show', params: { id: restaurant.id } }"
        class="px-8 py-2.5 inline-flex rounded-lg font-medium text-white bg-primary transition-all hover:bg-primary-500">
        View
        Details
      </router-link>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { MapPinIcon, MailIcon, PhoneIcon } from "lucide-vue-next"
import { onMounted, type PropType, reactive } from "vue";
import { getSellerById } from "@/helpers/data";
import type { RestaurantType, SellerType } from "@/types/food";

const props = defineProps({
  restaurant: {
    type: Object as PropType<RestaurantType>,
    required: true
  }
})

let seller = reactive<SellerType>({
  contactNo: 0,
  email: "",
  id: 0,
  joiningDate: "",
  joiningTime: "",
  location: "",
  orderTotal: 0,
  orders: 0,
  photo: "",
  status: 'active',
  name: ''
})

onMounted(() => {
  (async () => {
    let id = props.restaurant?.sellerId
    if (id) {
      const foundSeller = await getSellerById(id)
      if (foundSeller) {
        seller.name = foundSeller.name
      }
    }
  })()
})
</script>
