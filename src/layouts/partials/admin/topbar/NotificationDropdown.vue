<template>
  <div class="md:flex hidden">
    <div class="hs-dropdown relative inline-flex [--placement:bottom-right]">
      <button id="hs-dropdown-with-header" type="button"
              class="hs-dropdown-toggle inline-flex flex-shrink-0 justify-center items-center gap-2 h-10 w-10 rounded-full font-medium text-default-700 align-middle bg-default-100 hover:text-primary transition-all text-xs">
        <BellIcon class="w-6 h-6"/>
        <span class="absolute top-0 end-1 h-4 w-4 bg-primary-500 rounded-full animate-ping"></span>
        <span
            class="absolute top-0 end-1 h-4 w-4 bg-primary-500 text-xs font-medium text-white rounded-full">2</span>
      </button>

      <div
          class="hs-dropdown-menu mt-2 transition-[opacity,margin] duration hs-dropdown-open:opacity-100 min-w-[20rem] shadow-md hidden opacity-0 rounded-lg border border-default-200 bg-white dark:bg-default-50">
        <div class="px-4 py-2 flex items-center justify-between">
          <h6 class="text-sm font-medium"> Notification</h6>
          <a href="javascript: void(0);" class="text-default-500">
            <small>Clear All</small>
          </a>
        </div>

        <div class="p-4 h-80 border-y border-dashed border-default-200" data-simplebar>

          <div v-for="(notification,idx) in notifications" :key="idx">
            <h5 class="mb-3 text-xs text-default-700">{{ getLabel(notification.createdAt.getDate()) }}</h5>
            <router-link to="" class="mb-4 flex items-center">
              <img :src="notification.avatar" alt="avatar" class="h-10 w-10 rounded-full"/>
              <div class="ms-2 flex-grow truncate">
                <div class="flex items-center justify-between">
                  <h5 class="text-sm font-medium text-default-800">{{ notification.name }}</h5>
                  <small class="inline-flex text-xs text-default-500">{{ timeSince(notification.createdAt) }}</small>
                </div>
                <small class="text-default-400">{{ notification.subText }}</small>
              </div>
            </router-link>
          </div>

        </div>

        <a href="javascript:void(0);" class="px-4 py-2 block text-center text-primary font-medium text-sm">
          View All
        </a>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {ref} from "vue";
import {BellIcon} from "lucide-vue-next";
import type {NotificationItem} from "@/types/other";

type NotificationDropDownProps = {
  notifications: Array<NotificationItem>
}

defineProps<NotificationDropDownProps>()

let previousDate = ref<null | number | Date>(null)

const timeSince = (date: Date) => {
  if (typeof date !== 'object') {
    date = new Date(date)
  }

  const seconds = Math.floor((new Date().valueOf() - date.valueOf()) / 1000)
  let intervalType: string

  let interval = Math.floor(seconds / 31536000)
  if (interval >= 1) {
    intervalType = 'year'
  } else {
    interval = Math.floor(seconds / 2592000)
    if (interval >= 1) {
      intervalType = 'month'
    } else {
      interval = Math.floor(seconds / 86400)
      if (interval >= 1) {
        intervalType = 'day'
      } else {
        interval = Math.floor(seconds / 3600)
        if (interval >= 1) {
          intervalType = 'hour'
        } else {
          interval = Math.floor(seconds / 60)
          if (interval >= 1) {
            intervalType = 'minute'
          } else {
            interval = seconds
            intervalType = 'second'
          }
        }
      }
    }
  }
  if (interval > 1 || interval === 0) {
    intervalType += 's'
  }
  return interval + ' ' + intervalType + ' ago'
}

const getLabel = (currentDate: any) => {
  const todayDate = new Date().getDate()
  let labelName = ''
  if (previousDate.value !== currentDate) {
    previousDate.value = currentDate
    if (todayDate === currentDate) {
      return labelName = 'Today'
    } else if (todayDate - currentDate === 1) {
      return labelName = 'Yesterday'
    } else {
      return labelName = `${new Date().toLocaleDateString()}`
    }
  }
}

</script>

